/* Uso: npm run news:verify [-- slug-da-fonte]
 *
 * Teste de ponta a ponta do PARSER REAL contra os feeds REAIS (sem banco, sem Supabase): baixa cada feed de
 * content/reference/news-sources.ts, passa pelo mesmo parseFeed/normalizeItem da Edge Function e imprime, por fonte,
 * quantos itens foram interpretados, aceitos e rejeitados (e por quê), além da data do item mais recente.
 * Precisa de acesso à internet (o ambiente de build do projeto não tinha) e de Node 20+.
 * Código de saída: 0 se todas as fontes tiveram ao menos 1 item aceito; 1 caso contrário. Não escreve nada em lugar nenhum.
 */
import { newsSources } from '../content/reference/news-sources';
import { fetchFeedText } from '../supabase/functions/_shared/news/fetch';
import { parseFeed } from '../supabase/functions/_shared/news/feed';
import { normalizeItem, type Rejection } from '../supabase/functions/_shared/news/normalize';

const UA = 'OLVE-NewsBot/1.0 (+verificacao-de-fontes)';

interface Line { slug: string; status: string; items: number; accepted: number; rejected: string; newest: string; ok: boolean }

async function check(s: (typeof newsSources)[number]): Promise<Line> {
  const base = { slug: s.slug, items: 0, accepted: 0, rejected: '-', newest: '-' };
  try {
    const res = await fetchFeedText(s.feedUrl, { userAgent: UA });
    if (res.status < 200 || res.status >= 300) return { ...base, status: `HTTP ${res.status}`, ok: false };
    const feed = parseFeed(res.text);
    const rej: Partial<Record<Rejection, number>> = {};
    let accepted = 0; let newest = 0;
    for (const raw of feed.items) {
      const n = await normalizeItem(raw, { sourceId: s.slug, category: s.category, language: s.language, now: new Date() });
      if ('rejected' in n) { rej[n.rejected] = (rej[n.rejected] ?? 0) + 1; continue; }
      accepted += 1;
      newest = Math.max(newest, Date.parse(n.row.published_at));
    }
    return {
      ...base, status: `HTTP ${res.status} (${feed.kind}${res.redirects ? `, ${res.redirects} redir.` : ''})`, items: feed.items.length, accepted,
      rejected: Object.entries(rej).map(([k, v]) => `${k}:${v}`).join(' ') || '-',
      newest: newest ? new Date(newest).toISOString().slice(0, 16) : '-',
      ok: accepted > 0,
    };
  } catch (e) {
    return { ...base, status: `ERRO: ${e instanceof Error ? e.message : String(e)}`, ok: false };
  }
}

async function main() {
  const only = process.argv[2];
  const list = only ? newsSources.filter((s) => s.slug === only) : newsSources;
  if (!list.length) { console.error(`Fonte desconhecida: ${only}`); process.exit(2); }
  console.log(`Verificando ${list.length} fonte(s) em ${new Date().toISOString()}\n`);
  const lines: Line[] = [];
  for (const s of list) {
    const l = await check(s);
    lines.push(l);
    console.log(`${l.ok ? 'OK  ' : 'FALHA'} ${s.slug.padEnd(28)} ${l.status.padEnd(18)} itens=${String(l.items).padStart(3)} aceitos=${String(l.accepted).padStart(3)} rejeitados=${l.rejected.padEnd(22)} mais_recente=${l.newest}`);
  }
  const bad = lines.filter((l) => !l.ok);
  console.log(`\n${lines.length - bad.length}/${lines.length} fontes com pelo menos um item aceito.`);
  if (bad.length) console.log('Revise as que falharam (URL, bloqueio, formato ou feed desatualizado):', bad.map((b) => b.slug).join(', '));
  process.exit(bad.length ? 1 : 0);
}
void main();
