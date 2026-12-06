// Edge Function (Deno): coleta de notícias via RSS/Atom. Chamada pelo agendador com o cabeçalho x-cron-secret.
// Variáveis (injetadas/configuradas no Supabase, NUNCA no app): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CRON_SECRET.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { refreshAll } from '../_shared/news/refresh.ts';
import { supabaseNewsStore } from '../_shared/news/supabase-store.ts';

const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 12_000;
const UA = 'OLVE-NewsReader/1.0 (leitor de RSS educacional; respeita o intervalo mínimo por fonte)';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

function safeEqual(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) diff |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return diff === 0;
}

async function fetchText(url: string): Promise<{ status: number; text: string }> {
  const res = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'user-agent': UA, accept: 'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.1' },
  });
  // lê no máximo MAX_BYTES (um feed gigante ou malicioso não pode estourar a memória)
  const reader = res.body?.getReader();
  if (!reader) return { status: res.status, text: '' };
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > MAX_BYTES) { await reader.cancel(); throw new Error('Feed maior que o limite de 2 MB'); }
    chunks.push(value);
  }
  const all = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { all.set(c, off); off += c.length; }
  return { status: res.status, text: new TextDecoder('utf-8').decode(all) };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json(405, { code: 'method_not_allowed' });
  const secret = Deno.env.get('CRON_SECRET');
  if (!secret) return json(503, { code: 'not_configured', message: 'CRON_SECRET não configurado' });
  if (!safeEqual(req.headers.get('x-cron-secret') ?? '', secret)) return json(401, { code: 'unauthorized' });

  const url = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return json(503, { code: 'not_configured', message: 'Credenciais do Supabase ausentes' });

  const body = await req.json().catch(() => ({})) as { force?: boolean; slug?: string };
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const report = await refreshAll(
      { store: supabaseNewsStore(client), fetchText, now: () => new Date() },
      { force: body.force === true, onlySlug: typeof body.slug === 'string' ? body.slug : undefined },
    );
    return json(200, report);
  } catch (e) {
    console.error('news-refresh failed', e instanceof Error ? e.message : e);
    return json(500, { code: 'refresh_failed' });
  }
});
