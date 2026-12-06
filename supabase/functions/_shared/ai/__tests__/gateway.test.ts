import { handleGateway, type Article, type GatewayDeps, type SummaryRow } from '../gateway.ts';
import { ProviderError, type AiProvider } from '../provider.ts';

const U = '11111111-1111-4111-8111-111111111111';
const ART = '22222222-2222-4222-8222-222222222222';
const CONV = '33333333-3333-4333-8333-333333333333';
const SUB = '44444444-4444-4444-8444-444444444444';
const LONG = 'O governo anunciou nesta segunda-feira um pacote de medidas para ampliar o acesso à educação técnica em todo o país.';

function setup(over: { provider?: AiProvider | null; article?: Partial<Article> | null; summary?: SummaryRow | null; quota?: { allowed: boolean; requests: number; limit: number }; rate?: boolean; providerText?: string; providerFails?: boolean } = {}) {
  const calls = { complete: 0, reserve: 0, release: 0, tokens: 0, saved: [] as unknown[], messages: [] as unknown[], feedback: [] as string[] };
  const provider: AiProvider | null = over.provider === undefined ? {
    name: 'fake', model: 'fake-1',
    async complete(req) {
      calls.complete++;
      if (over.providerFails) throw new ProviderError('boom', 500);
      (calls as any).lastRequest = req;
      return { text: over.providerText ?? 'Resposta do tutor', inputTokens: 10, outputTokens: 5, model: 'fake-1' };
    },
  } : over.provider;
  const article = over.article === null ? null : { id: ART, title: 'Governo anuncia pacote', excerpt: LONG, published_at: '2026-03-10T10:00:00Z', source_name: 'Agência X', ...over.article };
  const deps: GatewayDeps = {
    provider,
    limits: { dailyRequests: 5, perMinute: 8 },
    hash: async (s) => `h:${s.length}`,
    rateLimitOk: async () => over.rate ?? true,
    reserve: async () => { calls.reserve++; return over.quota ?? { allowed: true, requests: 1, limit: 5 }; },
    release: async () => { calls.release++; },
    recordTokens: async () => { calls.tokens++; },
    data: {
      getArticle: async () => article as Article | null,
      getSummary: async () => over.summary ?? null,
      saveSummary: async (row) => { calls.saved.push(row); return { ...row, generated_at: 'now' }; },
      findConversation: async (id, uid) => (id === CONV && uid === U ? { id: CONV } : null),
      createConversation: async () => ({ id: CONV }),
      listMessages: async () => [{ role: 'user', content: 'antes' }, { role: 'assistant', content: 'resposta antes' }],
      insertMessages: async (rows) => { calls.messages.push(...rows); return rows.map((_, i) => ({ id: `m${i}`, created_at: '2026-03-10T10:00:00Z' })); },
      touchConversation: async () => {},
      tutorContext: async () => ({ displayName: 'Ana', courses: [], dueReviews: 2, recentMistakes: [] }),
      getSubmission: async (id, uid) => (id === SUB && uid === U ? { id: SUB, prompt_id: 'p1', answer_text: 'minha resposta' } : null),
      getPrompt: async () => ({ title: 'E-mail', prompt: 'Escreva...', criteria: [{ label: 'Tom', description: 'Cordial' }] }),
      saveFeedback: async (_id, f) => { calls.feedback.push(f); },
    },
  };
  return { deps, calls };
}

describe('ai-gateway: autenticação e validação', () => {
  it('sem usuário → 401', async () => {
    expect((await handleGateway(null, { task: 'tutor_chat', message: 'oi' }, setup().deps)).status).toBe(401);
  });
  it('tarefa desconhecida ou corpo inválido → 400', async () => {
    const { deps } = setup();
    expect((await handleGateway(U, { task: 'hack' }, deps)).status).toBe(400);
    expect((await handleGateway(U, null, deps)).status).toBe(400);
  });
  it('mensagem vazia, longa demais ou conversa inválida → 400 SEM gastar cota', async () => {
    const { deps, calls } = setup();
    expect((await handleGateway(U, { task: 'tutor_chat', message: '   ' }, deps)).status).toBe(400);
    expect((await handleGateway(U, { task: 'tutor_chat', message: 'x'.repeat(4001) }, deps)).status).toBe(400);
    expect((await handleGateway(U, { task: 'tutor_chat', message: 'oi', conversation_id: 'nao-uuid' }, deps)).status).toBe(400);
    expect(calls.reserve).toBe(0);
  });
});

describe('ai-gateway: sem provedor o app continua funcionando', () => {
  it('→ 501 ai_not_configured e nenhuma cota consumida', async () => {
    const { deps, calls } = setup({ provider: null });
    const r = await handleGateway(U, { task: 'tutor_chat', message: 'oi' }, deps);
    expect(r).toMatchObject({ status: 501, body: { code: 'ai_not_configured' } });
    expect(calls.reserve).toBe(0);
  });
  it('resumo já em cache continua disponível mesmo sem provedor', async () => {
    const cached = { article_id: ART, summary: 'cache', context: null, concepts_json: [], impact_analysis: null, comprehension_questions_json: [], ai_generated: true, source_text_hash: 'h', model_identifier: 'm' };
    const r = await handleGateway(U, { task: 'news_summary', article_id: ART }, setup({ provider: null, summary: cached }).deps);
    expect(r).toMatchObject({ status: 200, body: { cached: true } });
  });
});

describe('ai-gateway: limites de uso', () => {
  it('rate limit por minuto → 429 rate_limited', async () => {
    const { deps, calls } = setup({ rate: false });
    expect(await handleGateway(U, { task: 'tutor_chat', message: 'oi' }, deps)).toMatchObject({ status: 429, body: { code: 'rate_limited' } });
    expect(calls.complete).toBe(0);
  });
  it('cota diária esgotada → 429 ai_quota e o provedor não é chamado', async () => {
    const { deps, calls } = setup({ quota: { allowed: false, requests: 5, limit: 5 } });
    expect(await handleGateway(U, { task: 'tutor_chat', message: 'oi' }, deps)).toMatchObject({ status: 429, body: { code: 'ai_quota' } });
    expect(calls.complete).toBe(0);
  });
  it('falha do provedor → 502 e a reserva de cota é devolvida', async () => {
    const { deps, calls } = setup({ providerFails: true });
    expect(await handleGateway(U, { task: 'tutor_chat', message: 'oi' }, deps)).toMatchObject({ status: 502, body: { code: 'provider_error' } });
    expect(calls.release).toBe(1);
  });
});

describe('ai-gateway: tutor', () => {
  it('cria conversa, grava as duas mensagens, registra tokens e devolve uso', async () => {
    const { deps, calls } = setup();
    const r = await handleGateway(U, { task: 'tutor_chat', message: ' Explique juros compostos ' }, deps);
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ conversation_id: CONV, usage: { requests_today: 1, limit: 5 } });
    expect((r.body.message as any).content).toBe('Resposta do tutor');
    expect(calls.messages).toHaveLength(2);
    expect(calls.messages[0]).toMatchObject({ role: 'user', content: 'Explique juros compostos', user_id: U });
    expect(calls.tokens).toBe(1);
  });
  it('envia ao provedor o prompt de sistema com regras + contexto real, e o histórico da conversa', async () => {
    const { deps, calls } = setup();
    await handleGateway(U, { task: 'tutor_chat', message: 'e agora?', conversation_id: CONV }, deps);
    const req = (calls as any).lastRequest;
    expect(req.system).toMatch(/Professor IA/);
    expect(req.system).toMatch(/Revisões pendentes hoje: 2/);
    expect(req.messages.map((m: any) => m.content)).toEqual(['antes', 'resposta antes', 'e agora?']);
  });
  it('conversa de outra pessoa → 404 (propriedade verificada no servidor)', async () => {
    const { deps } = setup();
    const other = '99999999-9999-4999-8999-999999999999';
    expect((await handleGateway(other, { task: 'tutor_chat', message: 'oi', conversation_id: CONV }, deps)).status).toBe(404);
  });
});

describe('ai-gateway: resumo de notícias só a partir do texto recuperado', () => {
  const good = JSON.stringify({ summary: 'O texto relata que o governo anunciou um pacote para a educação técnica.', context: 'Educação técnica é...', concepts: ['educação técnica'], impact_analysis: 'Poderia ampliar vagas.', comprehension_questions: ['Quem anunciou?'] });

  it('gera, grava com hash do texto-fonte e marca como gerado por IA', async () => {
    const { deps, calls } = setup({ providerText: good });
    const r = await handleGateway(U, { task: 'news_summary', article_id: ART }, deps);
    expect(r).toMatchObject({ status: 200, body: { cached: false } });
    expect(calls.saved[0]).toMatchObject({ article_id: ART, ai_generated: true, model_identifier: 'fake-1' });
    expect((calls.saved[0] as SummaryRow).source_text_hash).toMatch(/^h:/);
    const req = (calls as any).lastRequest;
    expect(req.messages[0].content).toContain(LONG);
    expect(req.messages[0].content).toContain('Agência X');
  });
  it('trecho curto demais → 422 insufficient_content e NENHUMA chamada à IA (sem inventar)', async () => {
    const { deps, calls } = setup({ article: { excerpt: 'curto' }, providerText: good });
    expect(await handleGateway(U, { task: 'news_summary', article_id: ART }, deps)).toMatchObject({ status: 422, body: { code: 'insufficient_content' } });
    expect(calls.complete).toBe(0);
    expect(calls.reserve).toBe(0);
  });
  it('sem excerpt → 422; artigo inexistente → 404', async () => {
    expect((await handleGateway(U, { task: 'news_summary', article_id: ART }, setup({ article: { excerpt: null } }).deps)).status).toBe(422);
    expect((await handleGateway(U, { task: 'news_summary', article_id: ART }, setup({ article: null }).deps)).status).toBe(404);
  });
  it('saída do modelo fora do formato → 502 e cota devolvida (nada é salvo)', async () => {
    const { deps, calls } = setup({ providerText: 'não sou JSON' });
    expect((await handleGateway(U, { task: 'news_summary', article_id: ART }, deps)).status).toBe(502);
    expect(calls.saved).toHaveLength(0);
    expect(calls.release).toBe(1);
  });
  it('article_id inválido → 400', async () => {
    expect((await handleGateway(U, { task: 'news_summary', article_id: '1; drop table' }, setup().deps)).status).toBe(400);
  });
});

describe('ai-gateway: feedback de prática', () => {
  it('gera e salva o feedback no envio da própria pessoa', async () => {
    const { deps, calls } = setup({ providerText: 'Bom trabalho! Pontos fortes...' });
    const r = await handleGateway(U, { task: 'practice_feedback', submission_id: SUB }, deps);
    expect(r).toMatchObject({ status: 200, body: { feedback: 'Bom trabalho! Pontos fortes...' } });
    expect(calls.feedback).toHaveLength(1);
    expect((calls as any).lastRequest.messages[0].content).toContain('minha resposta');
  });
  it('envio de outra pessoa → 404', async () => {
    const other = '99999999-9999-4999-8999-999999999999';
    expect((await handleGateway(other, { task: 'practice_feedback', submission_id: SUB }, setup().deps)).status).toBe(404);
  });
});
