/* Uso: npm run videos:verify
 *
 * Confere, no YouTube de verdade, cada vídeo de content/videos.data.ts pelo oEmbed público (sem chave, sem custo, sem login):
 *   200 = existe e pode ser incorporado · 401 = o dono desativou a incorporação · 404 = removido ou privado.
 * Também avisa se o título/canal mudaram desde a curadoria (o catálogo guarda o que o YouTube devolveu na época).
 * Código de saída: 0 se todos responderam 200; 1 se algum falhou. Não escreve nada em lugar nenhum.
 * Precisa de internet. Atrás de proxy (Node 22+): NODE_USE_ENV_PROXY=1 npm run videos:verify */
import { VIDEO_META, YOUTUBE_ID_RE, youtubeWatchUrl } from '../content/videos';

async function check(id: string): Promise<{ id: string; status: number; note: string }> {
  if (!YOUTUBE_ID_RE.test(id)) return { id, status: 0, note: 'ID com formato inválido' };
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(youtubeWatchUrl(id))}&format=json`;
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'OLVE-VideoCheck/1.0 (+verificacao-de-videos)' } });
    if (res.status !== 200) return { id, status: res.status, note: res.status === 401 ? 'incorporação desativada' : res.status === 404 ? 'removido ou privado' : 'resposta inesperada' };
    const j = (await res.json()) as { title?: string; author_name?: string };
    const meta = VIDEO_META[id]!;
    const norm = (s: string | undefined) => String(s ?? '').replace(/\s+/g, ' ').trim(); // mesma normalização usada ao catalogar
    const changed = norm(j.title) !== meta.title || norm(j.author_name) !== meta.channel;
    return { id, status: 200, note: changed ? `título/canal mudaram: "${j.title}" — ${j.author_name}` : '' };
  } catch (e) {
    return { id, status: -1, note: `ERRO de rede: ${e instanceof Error ? e.message : String(e)}` };
  }
}

async function main() {
  const ids = Object.keys(VIDEO_META);
  console.log(`Verificando ${ids.length} vídeo(s) em ${new Date().toISOString()}\n`);
  const results: Awaited<ReturnType<typeof check>>[] = [];
  const queue = [...ids];
  await Promise.all(Array.from({ length: 6 }, async () => { for (let id = queue.shift(); id; id = queue.shift()) results.push(await check(id)); }));
  const bad = results.filter((r) => r.status !== 200);
  const changed = results.filter((r) => r.status === 200 && r.note);
  for (const r of bad) console.log(`FALHA ${r.id} (HTTP ${r.status}) ${VIDEO_META[r.id]?.title ?? ''} — ${r.note}`);
  for (const r of changed) console.log(`AVISO ${r.id} ${r.note}`);
  console.log(`\n${results.length - bad.length}/${results.length} vídeos no ar e incorporáveis.${changed.length ? ` ${changed.length} com título/canal alterado.` : ''}`);
  if (bad.length) console.log('Troque ou remova os que falharam em content/videos.data.ts (e nas listas de aulas/módulos).');
  process.exit(bad.length ? 1 : 0);
}
void main();
