// Edge Function (Deno): coleta de notícias via RSS/Atom. Chamada pelo agendador com o cabeçalho x-cron-secret.
// Variáveis (injetadas/configuradas no Supabase, NUNCA no app): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CRON_SECRET.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { fetchFeedText } from '../_shared/news/fetch.ts';
import { refreshAll } from '../_shared/news/refresh.ts';
import { supabaseNewsStore } from '../_shared/news/supabase-store.ts';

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

// download com limite de 2 MB, prazo de 12 s e revalidação (https + host público) a cada redirecionamento
const fetchText = async (url: string) => {
  const r = await fetchFeedText(url, { userAgent: UA });
  return { status: r.status, text: r.text };
};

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
