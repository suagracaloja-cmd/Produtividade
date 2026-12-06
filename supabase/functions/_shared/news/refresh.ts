import { parseFeed } from './feed.ts';
import { normalizeItem, type ArticleRow, type Rejection } from './normalize.ts';
import { MAX_FAILURES_BEFORE_DISABLE, assertSafeFeedUrl, isDue, isGenericCategory } from './schedule.ts';

export interface NewsSourceRow {
  id: string; slug: string; feed_url: string; category: string; language: string;
  is_active: boolean; min_interval_minutes: number; consecutive_failures: number; last_fetched_at: string | null;
}
export interface NewsStore {
  listSources(): Promise<NewsSourceRow[]>;
  /** URLs originais já gravadas (deduplicação entre execuções e entre fontes). */
  existingUrls(urls: string[]): Promise<Set<string>>;
  insertArticles(rows: ArticleRow[]): Promise<number>;
  /**
   * Troca a categoria GERAL ('geral'/'brasil') por `category` nas matérias já gravadas com essas URLs. Nunca altera uma categoria
   * específica já definida (a primeira editoria específica vence). Devolve quantas linhas mudaram.
   */
  promoteCategory(urls: string[], category: string): Promise<number>;
  markSuccess(sourceId: string, at: Date): Promise<void>;
  markFailure(sourceId: string, at: Date, error: string, failures: number, disable: boolean): Promise<void>;
}
export interface FetchResult { status: number; text: string }
export interface RefreshDeps {
  store: NewsStore;
  fetchText(url: string): Promise<FetchResult>;
  now(): Date;
}
export interface SourceReport {
  slug: string;
  outcome: 'ok' | 'failed' | 'skipped';
  reason?: string;
  fetched?: number;
  inserted?: number;
  duplicates?: number;
  /** Matérias que estavam em categoria geral e passaram para a editoria desta fonte. */
  recategorized?: number;
  rejected?: Partial<Record<Rejection, number>>;
}
export interface RefreshReport { startedAt: string; sources: SourceReport[]; inserted: number; failed: number; skipped: number }

const shortError = (e: unknown) => String(e instanceof Error ? e.message : e).replace(/\s+/g, ' ').slice(0, 300);

export async function refreshSource(src: NewsSourceRow, deps: RefreshDeps): Promise<SourceReport> {
  const now = deps.now();
  const fail = async (reason: string): Promise<SourceReport> => {
    const failures = src.consecutive_failures + 1;
    // falha NUNCA apaga o que já foi coletado: só registramos o erro e aumentamos o backoff
    await deps.store.markFailure(src.id, now, reason, failures, failures >= MAX_FAILURES_BEFORE_DISABLE);
    return { slug: src.slug, outcome: 'failed', reason };
  };
  try {
    assertSafeFeedUrl(src.feed_url);
    const res = await deps.fetchText(src.feed_url);
    if (res.status < 200 || res.status >= 300) return await fail(`HTTP ${res.status}`);
    const feed = parseFeed(res.text);

    const rejected: Partial<Record<Rejection, number>> = {};
    const rows: ArticleRow[] = [];
    const seen = new Set<string>();
    for (const raw of feed.items) {
      const n = await normalizeItem(raw, { sourceId: src.id, category: src.category, language: src.language, now });
      if ('rejected' in n) { rejected[n.rejected] = (rejected[n.rejected] ?? 0) + 1; continue; }
      if (seen.has(n.row.original_url)) continue;           // duplicado dentro do mesmo feed
      seen.add(n.row.original_url);
      rows.push(n.row);
    }
    // Um feed que "responde 200" mas não entrega nada aproveitável NÃO é uma fonte saudável: sem isto o feed abandonado do G1
    // Ciência (último item em 2024) seria marcado 'ok' para sempre.
    if (feed.items.length === 0) return await fail('Feed vazio (nenhum item)');
    if (rows.length === 0) {
      const newest = Math.max(...feed.items.map((it) => Date.parse(it.published ?? '')).filter(Number.isFinite), -Infinity);
      if ((rejected.too_old ?? 0) > 0 && Number.isFinite(newest)) return await fail(`Feed desatualizado: item mais recente de ${new Date(newest).toISOString().slice(0, 10)}`);
      return await fail('Feed sem itens utilizáveis (links, títulos ou datas ausentes ou inválidos)');
    }
    const existing = await deps.store.existingUrls(rows.map((r) => r.original_url));
    const fresh = rows.filter((r) => !existing.has(r.original_url));
    const inserted = fresh.length ? await deps.store.insertArticles(fresh) : 0;
    // A mesma matéria vinda de uma editoria (ex.: G1 Política) e da capa (G1 geral): fica com a categoria específica, qualquer
    // que seja a ordem de coleta. É um refinamento — se falhar, a coleta em si não deve ser considerada falha.
    let recategorized = 0;
    if (!isGenericCategory(src.category)) {
      const dupUrls = rows.filter((r) => existing.has(r.original_url)).map((r) => r.original_url);
      if (dupUrls.length) recategorized = await deps.store.promoteCategory(dupUrls, src.category).catch(() => 0);
    }
    await deps.store.markSuccess(src.id, now);
    return { slug: src.slug, outcome: 'ok', fetched: feed.items.length, inserted, duplicates: rows.length - fresh.length, recategorized, rejected };
  } catch (e) {
    return await fail(shortError(e));
  }
}

export async function refreshAll(deps: RefreshDeps, opts: { force?: boolean; onlySlug?: string; concurrency?: number } = {}): Promise<RefreshReport> {
  const now = deps.now();
  const sources = (await deps.store.listSources()).filter((s) => !opts.onlySlug || s.slug === opts.onlySlug);
  const reports: SourceReport[] = [];
  const queue = sources.filter((s) => {
    if (opts.force ? s.is_active : isDue(s, now)) return true;
    reports.push({ slug: s.slug, outcome: 'skipped', reason: s.is_active ? 'not_due' : 'inactive' });
    return false;
  });
  const concurrency = Math.max(1, opts.concurrency ?? 4);
  // Duas fases: editorias específicas primeiro, depois as fontes gerais. Assim, quando ambas vencem no mesmo ciclo, a matéria
  // entra já com a categoria da editoria (sem depender de qual requisição terminou antes).
  for (const phase of [queue.filter((s) => !isGenericCategory(s.category)), queue.filter((s) => isGenericCategory(s.category))]) {
    let i = 0;
    await Promise.all(Array.from({ length: Math.min(concurrency, phase.length) }, async () => {
      while (i < phase.length) reports.push(await refreshSource(phase[i++]!, deps));
    }));
  }
  return {
    startedAt: now.toISOString(),
    sources: reports,
    inserted: reports.reduce((n, r) => n + (r.inserted ?? 0), 0),
    failed: reports.filter((r) => r.outcome === 'failed').length,
    skipped: reports.filter((r) => r.outcome === 'skipped').length,
  };
}
