import type { ArticleRow } from '../normalize';
import { refreshAll, type NewsSourceRow, type NewsStore } from '../refresh';
import { chunkUrls, supabaseNewsStore } from '../supabase-store';

const NOW = new Date('2026-03-10T12:00:00Z');
const src = (o: Partial<NewsSourceRow> = {}): NewsSourceRow => ({
  id: 's1', slug: 'fonte-1', feed_url: 'https://feed.test/rss.xml', category: 'brasil', language: 'pt',
  is_active: true, min_interval_minutes: 60, consecutive_failures: 0, last_fetched_at: null, ...o,
});
const rss = (items: string) => `<rss version="2.0"><channel><title>t</title>${items}</channel></rss>`;
const item = (n: number, date = '2026-03-10T10:00:00Z') => `<item><title>Matéria número ${n}</title><link>https://feed.test/m/${n}</link><guid>g${n}</guid><pubDate>${date}</pubDate><description>Resumo ${n}</description></item>`;

function memoryStore(sources: NewsSourceRow[], preset: string[] = []) {
  const articles = new Map<string, ArticleRow>(preset.map((u) => [u, { original_url: u } as ArticleRow]));
  const state = new Map(sources.map((s) => [s.id, { ...s, last_error: null as string | null, verification: 'unverified' as string }]));
  const store: NewsStore = {
    async listSources() { return [...state.values()]; },
    async existingUrls(urls) { return new Set(urls.filter((u) => articles.has(u))); },
    async insertArticles(rows) { rows.forEach((r) => articles.set(r.original_url, r)); return rows.length; },
    async promoteCategory(urls, category) {
      let n = 0;
      for (const u of urls) { const a = articles.get(u); if (a && (a.category === 'geral' || a.category === 'brasil')) { a.category = category; n++; } }
      return n;
    },
    async markSuccess(id, at) { Object.assign(state.get(id)!, { last_fetched_at: at.toISOString(), consecutive_failures: 0, last_error: null, verification: 'ok' }); },
    async markFailure(id, at, error, failures, disable) { Object.assign(state.get(id)!, { last_fetched_at: at.toISOString(), last_error: error, consecutive_failures: failures, verification: 'failing', ...(disable ? { is_active: false } : {}) }); },
  };
  return { store, articles, state };
}

describe('refreshAll', () => {
  it('coleta, grava só o que é novo e marca a fonte como ok', async () => {
    const m = memoryStore([src()], ['https://feed.test/m/1']);
    const report = await refreshAll({ store: m.store, now: () => NOW, fetchText: async () => ({ status: 200, text: rss(item(1) + item(2) + item(3)) }) });
    expect(report.inserted).toBe(2);
    expect(report.sources[0]).toMatchObject({ outcome: 'ok', fetched: 3, inserted: 2, duplicates: 1 });
    expect(m.state.get('s1')).toMatchObject({ verification: 'ok', consecutive_failures: 0, last_error: null });
  });

  it('rodar duas vezes seguidas não duplica (idempotente)', async () => {
    const m = memoryStore([src()]);
    const deps = { store: m.store, now: () => NOW, fetchText: async () => ({ status: 200, text: rss(item(1) + item(2)) }) };
    await refreshAll(deps, { force: true });
    const second = await refreshAll(deps, { force: true });
    expect(second.inserted).toBe(0);
    expect(m.articles.size).toBe(2);
  });

  it('falha de rede PRESERVA as notícias antigas, registra o erro e aumenta o backoff', async () => {
    const m = memoryStore([src()], ['https://feed.test/m/1', 'https://feed.test/m/2']);
    const report = await refreshAll({ store: m.store, now: () => NOW, fetchText: async () => { throw new Error('timeout'); } });
    expect(report.failed).toBe(1);
    expect(m.articles.size).toBe(2);
    expect(m.state.get('s1')).toMatchObject({ verification: 'failing', consecutive_failures: 1, last_error: 'timeout' });
  });

  it('HTTP 403/500 e HTML no lugar do feed contam como falha (sem inserir lixo)', async () => {
    for (const res of [{ status: 403, text: 'no' }, { status: 200, text: '<html>Cloudflare</html>' }]) {
      const m = memoryStore([src()]);
      const r = await refreshAll({ store: m.store, now: () => NOW, fetchText: async () => res });
      expect(r.sources[0]!.outcome).toBe('failed');
      expect(m.articles.size).toBe(0);
    }
  });

  it('respeita a frequência: fonte consultada há pouco é ignorada, salvo force', async () => {
    const recent = src({ last_fetched_at: '2026-03-10T11:50:00Z' });
    const fetchText = jest.fn(async () => ({ status: 200, text: rss(item(1)) }));
    const m = memoryStore([recent]);
    const r1 = await refreshAll({ store: m.store, now: () => NOW, fetchText });
    expect(r1.skipped).toBe(1);
    expect(fetchText).not.toHaveBeenCalled();
    const r2 = await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true });
    expect(r2.inserted).toBe(1);
  });

  it('desativa a fonte após falhas consecutivas demais', async () => {
    const m = memoryStore([src({ consecutive_failures: 11 })]);
    await refreshAll({ store: m.store, now: () => NOW, fetchText: async () => ({ status: 500, text: '' }) }, { force: true });
    expect(m.state.get('s1')).toMatchObject({ is_active: false, verification: 'failing' });
  });

  it('descarta itens com data futura/antiga e URL duplicada dentro do feed, sem falhar a fonte', async () => {
    const m = memoryStore([src()]);
    const xml = rss(item(1) + item(1) + item(2, '2027-01-01T00:00:00Z') + item(3, '2025-01-01T00:00:00Z'));
    const r = await refreshAll({ store: m.store, now: () => NOW, fetchText: async () => ({ status: 200, text: xml }) });
    expect(r.sources[0]).toMatchObject({ outcome: 'ok', inserted: 1, rejected: { future_date: 1, too_old: 1 } });
  });

  it('bloqueia feed apontando para a rede interna sem sequer fazer a requisição', async () => {
    const m = memoryStore([src({ feed_url: 'https://169.254.169.254/latest' })]);
    const fetchText = jest.fn();
    const r = await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true });
    expect(fetchText).not.toHaveBeenCalled();
    expect(r.sources[0]!.outcome).toBe('failed');
  });
});

describe('refreshAll — saúde das fontes e deduplicação', () => {
  const run = (m: ReturnType<typeof memoryStore>, text: string) =>
    refreshAll({ store: m.store, now: () => NOW, fetchText: async () => ({ status: 200, text }) }, { force: true });

  it('feed ABANDONADO (só itens antigos) conta como falha com a data real do item mais recente — não "ok"', async () => {
    const m = memoryStore([src()]);
    const r = await run(m, rss(item(1, '2024-08-09T12:00:00Z') + item(2, '2024-08-01T12:00:00Z')));
    expect(r.sources[0]).toMatchObject({ outcome: 'failed', reason: 'Feed desatualizado: item mais recente de 2024-08-09' });
    expect(m.state.get('s1')).toMatchObject({ verification: 'failing', consecutive_failures: 1 });
    expect(m.articles.size).toBe(0);
  });

  it('feed vazio conta como falha', async () => {
    const m = memoryStore([src()]);
    const r = await run(m, rss(''));
    expect(r.sources[0]).toMatchObject({ outcome: 'failed', reason: 'Feed vazio (nenhum item)' });
  });

  it('feed só com itens sem data ou sem link conta como falha (nunca inventamos data)', async () => {
    const m = memoryStore([src()]);
    const semData = '<item><title>Matéria sem data alguma</title><link>https://feed.test/m/9</link></item>';
    const r = await run(m, rss(semData));
    expect(r.sources[0]!.outcome).toBe('failed');
    expect(m.articles.size).toBe(0);
  });

  it('feed com 1 item novo e vários antigos continua ok (só o novo entra)', async () => {
    const m = memoryStore([src()]);
    const r = await run(m, rss(item(1) + item(2, '2024-01-01T00:00:00Z')));
    expect(r.sources[0]).toMatchObject({ outcome: 'ok', inserted: 1, rejected: { too_old: 1 } });
  });

  it('a mesma matéria em duas fontes (mesma URL, com rastreamento diferente) é gravada uma única vez', async () => {
    const m = memoryStore([src({ id: 's1', slug: 'a' }), src({ id: 's2', slug: 'b', feed_url: 'https://feed.test/b.xml' })]);
    const mk = (link: string) => rss(`<item><title>Matéria compartilhada entre fontes</title><link>${link}</link><guid>${link}</guid><pubDate>2026-03-10T10:00:00Z</pubDate></item>`);
    const fetchText = async (url: string) => ({ status: 200, text: url.endsWith('b.xml') ? mk('https://feed.test/m/1?utm_source=rss&fbclid=abc#topo') : mk('https://feed.test/m/1?utm_medium=x') });
    const r = await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, concurrency: 1 });
    expect(m.articles.size).toBe(1);
    expect([...m.articles.keys()]).toEqual(['https://feed.test/m/1']);
    expect(r.sources.map((x) => x.inserted).sort()).toEqual([0, 1]);
  });

  it('o ciclo seguinte à falha respeita o backoff exponencial (não martela a fonte quebrada)', async () => {
    const m = memoryStore([src()]);
    const fetchText = jest.fn(async () => ({ status: 500, text: '' }));
    let now = NOW;
    const deps = { store: m.store, now: () => now, fetchText };
    await refreshAll(deps);                                           // falha 1 → intervalo efetivo 120 min
    now = new Date(NOW.getTime() + 90 * 60_000);
    expect((await refreshAll(deps)).skipped).toBe(1);                 // 90 min < 120 min
    now = new Date(NOW.getTime() + 121 * 60_000);
    expect((await refreshAll(deps)).failed).toBe(1);                  // venceu
    expect(fetchText).toHaveBeenCalledTimes(2);
  });
});

describe('refreshAll — categoria da matéria que sai na capa e na editoria', () => {
  const link = 'https://feed.test/m/1';
  const feedOf = (url: string) => rss(`<item><title>Matéria que sai na capa e na editoria</title><link>${link}</link><guid>${link}</guid><pubDate>2026-03-10T10:00:00Z</pubDate></item>`).replace('<title>t</title>', `<title>${url}</title>`);
  const geral = src({ id: 'g', slug: 'capa', feed_url: 'https://feed.test/capa.xml', category: 'geral' });
  const pol = src({ id: 'p', slug: 'pol', feed_url: 'https://feed.test/pol.xml', category: 'politica' });
  const eco = src({ id: 'e', slug: 'eco', feed_url: 'https://feed.test/eco.xml', category: 'economia' });
  const fetchText = async (url: string) => ({ status: 200, text: feedOf(url) });

  it('no mesmo ciclo, a editoria vence a capa mesmo que a capa seja listada (e coletada) primeiro', async () => {
    const m = memoryStore([geral, pol]);
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, concurrency: 1 });
    expect(m.articles.get(link)!.category).toBe('politica');
  });

  it('capa coletada em um ciclo anterior: a editoria depois PROMOVE a categoria e reporta recategorized', async () => {
    const m = memoryStore([geral, pol]);
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'capa' });
    expect(m.articles.get(link)!.category).toBe('geral');
    const r = await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'pol' });
    expect(m.articles.get(link)!.category).toBe('politica');
    expect(r.sources[0]).toMatchObject({ outcome: 'ok', inserted: 0, duplicates: 1, recategorized: 1 });
  });

  it('a capa nunca rebaixa uma editoria, e a segunda editoria não sobrescreve a primeira (estável)', async () => {
    const m = memoryStore([geral, pol, eco]);
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'pol' });
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'capa' });
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'eco' });
    expect(m.articles.get(link)!.category).toBe('politica');
  });

  it('erro ao recategorizar não derruba a coleta (refinamento, não requisito)', async () => {
    const m = memoryStore([geral, pol]);
    await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'capa' });
    m.store.promoteCategory = async () => { throw new Error('boom'); };
    const r = await refreshAll({ store: m.store, now: () => NOW, fetchText }, { force: true, onlySlug: 'pol' });
    expect(r.sources[0]).toMatchObject({ outcome: 'ok', recategorized: 0 });
    expect(m.state.get('p')).toMatchObject({ verification: 'ok' });
  });
});

describe('supabaseNewsStore (contra um cliente simulado)', () => {
  it('chunkUrls: URLs longas (como as do G1) nunca estouram o limite da linha de requisição (regressão "URI too long")', () => {
    const urls = Array.from({ length: 60 }, (_, i) => `https://g1.globo.com/mundo/noticia/2026/12/06/titulo-bem-comprido-da-noticia-numero-${i}-sobre-um-assunto-qualquer.ghtml`);
    const parts = chunkUrls(urls);
    expect(parts.flat()).toEqual(urls);
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(p.map((u) => encodeURIComponent(`"${u}"`).length + 3).reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(4000);
  });
  it('chunkUrls: uma URL maior que o orçamento vai sozinha e listas vazias não geram lotes', () => {
    expect(chunkUrls([])).toEqual([]);
    const big = 'https://a.test/' + 'x'.repeat(5000);
    expect(chunkUrls(['https://a.test/1', big, 'https://a.test/2'])).toEqual([['https://a.test/1'], [big], ['https://a.test/2']]);
  });
  it('promoteCategory só atualiza linhas ainda em categoria geral, em lotes', async () => {
    const calls: { set?: unknown; inCols: [string, string[]][] }[] = [];
    const client = { from: () => { const c: { set?: unknown; inCols: [string, string[]][] } = { inCols: [] }; calls.push(c); const chain: any = { update: (u: unknown) => { c.set = u; return chain; }, in: (col: string, v: string[]) => { c.inCols.push([col, v]); return chain; }, select: async () => ({ data: [{ id: 'x' }], error: null }) }; return chain; } };
    const urls = Array.from({ length: 250 }, (_, i) => `https://feed.test/m/${i}`);
    const n = await supabaseNewsStore(client).promoteCategory(urls, 'politica');
    expect(n).toBe(calls.length); // um "id" simulado por lote
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.flatMap((c) => c.inCols[0]![1])).toEqual(urls); // nenhuma URL perdida nem repetida
    for (const c of calls) {
      expect(c.inCols[0]![1].length).toBeLessThanOrEqual(100);
      expect(c.set).toEqual({ category: 'politica' });
      expect(c.inCols[1]).toEqual(['category', ['geral', 'brasil']]);
    }
  });
  it('propaga erros do PostgREST como exceção', async () => {
    const client = { from: () => ({ select: async () => ({ data: null, error: { message: 'permission denied' } }) }) };
    await expect(supabaseNewsStore(client).listSources()).rejects.toThrow('permission denied');
  });
  it('markFailure marca failing e só desativa quando pedido', async () => {
    const updates: unknown[] = [];
    const client = { from: () => ({ update: (u: unknown) => { updates.push(u); return { eq: async () => ({ data: null, error: null }) }; } }) };
    const store = supabaseNewsStore(client);
    await store.markFailure('s1', NOW, 'x', 2, false);
    await store.markFailure('s1', NOW, 'x', 12, true);
    expect(updates[0]).toMatchObject({ verification_status: 'failing', consecutive_failures: 2 });
    expect(updates[0]).not.toHaveProperty('is_active');
    expect(updates[1]).toMatchObject({ is_active: false });
  });
});
