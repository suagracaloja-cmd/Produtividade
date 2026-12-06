import { ProviderError, createProvider } from '../provider.ts';
import { formatTutorContext, parseNewsSummary, TUTOR_SYSTEM, NEWS_SUMMARY_SYSTEM } from '../prompts.ts';

const okResponse = (json: unknown) => ({ ok: true, status: 200, json: async () => json, text: async () => JSON.stringify(json) });

describe('createProvider (configuração por ambiente)', () => {
  it('retorna null quando falta qualquer variável (IA não configurada)', () => {
    expect(createProvider({})).toBeNull();
    expect(createProvider({ AI_PROVIDER: 'anthropic', AI_API_KEY: 'k' })).toBeNull();
    expect(createProvider({ AI_PROVIDER: 'anthropic', AI_MODEL: 'm' })).toBeNull();
    expect(createProvider({ AI_PROVIDER: 'desconhecido', AI_API_KEY: 'k', AI_MODEL: 'm' })).toBeNull();
    expect(createProvider({ AI_PROVIDER: 'openai_compatible', AI_API_KEY: 'k', AI_MODEL: 'm' })).toBeNull(); // exige AI_BASE_URL
  });

  it('anthropic: monta a requisição correta e lê texto e uso', async () => {
    const fetchImpl = jest.fn(async () => okResponse({ model: 'm-1', content: [{ type: 'text', text: 'Olá' }, { type: 'text', text: ' mundo' }], usage: { input_tokens: 11, output_tokens: 7 } }));
    const p = createProvider({ AI_PROVIDER: 'anthropic', AI_API_KEY: 'segredo', AI_MODEL: 'm-1' }, fetchImpl as never)!;
    const out = await p.complete({ system: 'sys', messages: [{ role: 'user', content: 'oi' }], maxTokens: 100 });
    expect(out).toEqual({ text: 'Olá mundo', inputTokens: 11, outputTokens: 7, model: 'm-1' });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, { headers: Record<string, string>; body: string }];
    expect(url).toBe('https://api.anthropic.com/v1/messages');
    expect(init.headers['x-api-key']).toBe('segredo');
    expect(JSON.parse(init.body)).toMatchObject({ model: 'm-1', max_tokens: 100, system: 'sys', messages: [{ role: 'user', content: 'oi' }] });
  });

  it('openai: injeta o system como primeira mensagem e usa Bearer', async () => {
    const fetchImpl = jest.fn(async () => okResponse({ choices: [{ message: { content: 'resposta' } }], usage: { prompt_tokens: 5, completion_tokens: 3 } }));
    const p = createProvider({ AI_PROVIDER: 'openai', AI_API_KEY: 'k', AI_MODEL: 'gpt-x' }, fetchImpl as never)!;
    const out = await p.complete({ system: 'sys', messages: [{ role: 'user', content: 'oi' }], maxTokens: 50, temperature: 0.2 });
    expect(out).toMatchObject({ text: 'resposta', inputTokens: 5, outputTokens: 3 });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, { headers: Record<string, string>; body: string }];
    expect(url).toBe('https://api.openai.com/v1/chat/completions');
    expect(init.headers.authorization).toBe('Bearer k');
    expect(JSON.parse(init.body).messages[0]).toEqual({ role: 'system', content: 'sys' });
  });

  it('erros do provedor NÃO vazam corpo nem chave na mensagem', async () => {
    const fetchImpl = jest.fn(async () => ({ ok: false, status: 401, json: async () => ({ error: 'invalid key segredo' }), text: async () => 'invalid key segredo' }));
    const p = createProvider({ AI_PROVIDER: 'anthropic', AI_API_KEY: 'segredo', AI_MODEL: 'm' }, fetchImpl as never)!;
    const err = await p.complete({ system: 's', messages: [{ role: 'user', content: 'x' }], maxTokens: 10 }).catch((e) => e);
    expect(err).toBeInstanceOf(ProviderError);
    expect(err.status).toBe(401);
    expect(String(err.message)).not.toContain('segredo');
  });

  it('falha de rede vira ProviderError sem status', async () => {
    const p = createProvider({ AI_PROVIDER: 'anthropic', AI_API_KEY: 'k', AI_MODEL: 'm' }, (async () => { throw new Error('ECONNRESET k'); }) as never)!;
    const err = await p.complete({ system: 's', messages: [{ role: 'user', content: 'x' }], maxTokens: 10 }).catch((e) => e);
    expect(err).toBeInstanceOf(ProviderError);
    expect(err.status).toBeNull();
    expect(err.message).not.toContain('ECONNRESET');
  });
});

describe('prompts', () => {
  it('o prompt do tutor proíbe atribuir domínio, recomendar candidatos e inventar fatos', () => {
    expect(TUTOR_SYSTEM).toMatch(/NUNCA invente/);
    expect(TUTOR_SYSTEM).toMatch(/não atribui nível de domínio/);
    expect(TUTOR_SYSTEM).toMatch(/NUNCA recomende candidatos, partidos ou ideologias/);
  });
  it('o prompt de notícias restringe o resumo ao texto recuperado e separa fato/contexto/análise', () => {
    expect(NEWS_SUMMARY_SYSTEM).toMatch(/SOMENTE esse texto/);
    expect(NEWS_SUMMARY_SYSTEM).toMatch(/impact_analysis/);
  });
  it('formatTutorContext só usa dados fornecidos e limita listas', () => {
    const txt = formatTutorContext({ displayName: 'Ana', courses: Array.from({ length: 9 }, (_, i) => ({ title: `C${i}`, academy: 'english', progressPct: 33.3 })), dueReviews: 4, recentMistakes: [] });
    expect(txt).toContain('Nome: Ana');
    expect(txt).toContain('Revisões pendentes hoje: 4');
    expect(txt).not.toContain('C6');
    expect(formatTutorContext({ courses: [], dueReviews: 0, recentMistakes: [] })).toContain('Ainda não iniciou cursos');
  });
  it('parseNewsSummary aceita JSON com ruído ao redor e rejeita saída inválida', () => {
    const ok = parseNewsSummary('Claro!\n{"summary":"O texto relata que o governo anunciou a medida.","context":"c","concepts":["a","b"],"impact_analysis":"i","comprehension_questions":["q1?"]}\nFim');
    expect(ok).toMatchObject({ concepts: ['a', 'b'], comprehension_questions: ['q1?'] });
    expect(parseNewsSummary('sem json')).toBeNull();
    expect(parseNewsSummary('{"summary":"curto"}')).toBeNull();
    expect(parseNewsSummary('{quebrado')).toBeNull();
  });
});
