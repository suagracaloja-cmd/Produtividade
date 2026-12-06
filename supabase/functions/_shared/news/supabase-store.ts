import type { ArticleRow } from './normalize.ts';
import type { NewsSourceRow, NewsStore } from './refresh.ts';
import { GENERIC_CATEGORIES } from './schedule.ts';

/** Subconjunto estrutural do cliente supabase-js usado aqui (evita acoplar o módulo ao pacote e facilita testes). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SupabaseLike = { from(table: string): any };

const CHUNK = 100;
/** `in.(…)` vai na URL (GET/PATCH). O gateway do Supabase recusa linhas de requisição acima de ~8 KB ("URI too long"): o G1 tem ~50 itens
 *  de ~110 caracteres por feed, o que estourava o limite com lotes de 100. Então o lote é limitado também pelo tamanho codificado. */
const MAX_ENCODED_CHARS = 4000;
const encodedLen = (v: string) => encodeURIComponent(`"${v}"`).length + 3; // aspas + vírgula (codificada)
export function chunkUrls(values: string[], maxItems = CHUNK, maxChars = MAX_ENCODED_CHARS): string[][] {
  const out: string[][] = [];
  let cur: string[] = [];
  let size = 0;
  for (const v of values) {
    const len = encodedLen(v);
    if (cur.length > 0 && (cur.length >= maxItems || size + len > maxChars)) { out.push(cur); cur = []; size = 0; }
    cur.push(v); size += len;
  }
  if (cur.length > 0) out.push(cur);
  return out;
}
const chunks = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const must = <T,>(res: { data: T; error: { message: string } | null }): T => {
  if (res.error) throw new Error(res.error.message);
  return res.data;
};

/** Implementação do NewsStore sobre o PostgREST. Roda apenas na Edge Function, com a service_role. */
export function supabaseNewsStore(client: SupabaseLike): NewsStore {
  return {
    async listSources() {
      const data = must(await client.from('news_sources')
        .select('id, slug, feed_url, category, language, is_active, min_interval_minutes, consecutive_failures, last_fetched_at')) as NewsSourceRow[] | null;
      return data ?? [];
    },
    async existingUrls(urls) {
      const found = new Set<string>();
      for (const part of chunkUrls(urls)) {
        const rows = must(await client.from('news_articles').select('original_url').in('original_url', part)) as { original_url: string }[] | null;
        for (const r of rows ?? []) found.add(r.original_url);
      }
      return found;
    },
    async insertArticles(rows: ArticleRow[]) {
      let n = 0;
      for (const part of chunks(rows, CHUNK)) {
        // ignoreDuplicates: uma corrida entre execuções não derruba a coleta (UNIQUE em original_url e em source+external_id)
        const data = must(await client.from('news_articles').upsert(part, { onConflict: 'original_url', ignoreDuplicates: true }).select('id')) as { id: string }[] | null;
        n += data?.length ?? 0;
      }
      return n;
    },
    async promoteCategory(urls, category) {
      let n = 0;
      for (const part of chunkUrls(urls)) {
        // só linhas ainda em categoria geral: uma categoria específica já definida nunca é sobrescrita (idempotente)
        const data = must(await client.from('news_articles').update({ category }).in('original_url', part).in('category', [...GENERIC_CATEGORIES]).select('id')) as { id: string }[] | null;
        n += data?.length ?? 0;
      }
      return n;
    },
    async markSuccess(sourceId, at) {
      must(await client.from('news_sources').update({
        last_fetched_at: at.toISOString(), last_success_at: at.toISOString(), last_error: null,
        consecutive_failures: 0, verification_status: 'ok',
      }).eq('id', sourceId));
    },
    async markFailure(sourceId, at, error, failures, disable) {
      must(await client.from('news_sources').update({
        last_fetched_at: at.toISOString(), last_error: error, consecutive_failures: failures, verification_status: 'failing',
        ...(disable ? { is_active: false } : {}),
      }).eq('id', sourceId));
    },
  };
}
