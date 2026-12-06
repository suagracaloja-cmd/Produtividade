import type { ArticleRow } from '../normalize';
import { refreshAll, type NewsSourceRow, type NewsStore } from '../refresh';
import { supabaseNewsStore } from '../supabase-store';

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

describe('supabaseNewsStore (contra um cliente simulado)', () => {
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
