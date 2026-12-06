// Edge Function (Deno): único ponto de acesso à IA. O app envia apenas a intenção; histórico, contexto de aprendizagem,
// cota diária e chave do provedor ficam aqui. Variáveis: AI_PROVIDER, AI_API_KEY, AI_MODEL, [AI_BASE_URL],
// [AI_DAILY_LIMIT=40], [AI_PER_MINUTE=8], SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (injetadas).
import { createClient } from 'npm:@supabase/supabase-js@2';
import { handleGateway, type GatewayDeps } from '../_shared/ai/gateway.ts';
import { createProvider } from '../_shared/ai/provider.ts';
import { sha256Hex } from '../_shared/news/normalize.ts';

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type',
  'access-control-allow-methods': 'POST, OPTIONS',
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const intEnv = (name: string, fallback: number) => {
  const n = Number(Deno.env.get(name));
  return Number.isInteger(n) && n > 0 ? n : fallback;
};
const must = <T>(r: { data: T; error: { message: string } | null }): T => {
  if (r.error) throw new Error(r.error.message);
  return r.data;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return json(405, { code: 'method_not_allowed' });

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return json(503, { code: 'not_configured' });
  const db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // identidade SEMPRE vem do JWT verificado; nunca do corpo da requisição
  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  let userId: string | null = null;
  if (token) {
    const { data } = await db.auth.getUser(token);
    userId = data.user?.id ?? null;
  }
  const body = await req.json().catch(() => null);

  const deps: GatewayDeps = {
    provider: createProvider(Deno.env.toObject()),
    limits: { dailyRequests: intEnv('AI_DAILY_LIMIT', 40), perMinute: intEnv('AI_PER_MINUTE', 8) },
    hash: sha256Hex,
    rateLimitOk: async (uid, max) => Boolean(must(await db.rpc('check_rate_limit', { p_key: `ai:${uid}`, p_max: max, p_window_seconds: 60 }))),
    reserve: async (uid, limit) => must(await db.rpc('reserve_ai_request', { p_user: uid, p_daily_limit: limit })) as { allowed: boolean; requests: number; limit: number },
    release: async (uid) => { must(await db.rpc('release_ai_request', { p_user: uid })); },
    recordTokens: async (uid, i, o) => { must(await db.rpc('record_ai_tokens', { p_user: uid, p_input: i, p_output: o })); },
    data: {
      async getArticle(id) {
        const r = must(await db.from('news_articles').select('id, title, excerpt, published_at, news_sources(name)').eq('id', id).maybeSingle()) as
          { id: string; title: string; excerpt: string | null; published_at: string; news_sources: { name: string } | null } | null;
        return r ? { id: r.id, title: r.title, excerpt: r.excerpt, published_at: r.published_at, source_name: r.news_sources?.name ?? 'Fonte' } : null;
      },
      async getSummary(articleId) {
        return must(await db.from('news_summaries').select('article_id, summary, context, concepts_json, impact_analysis, comprehension_questions_json, ai_generated, source_text_hash, model_identifier, generated_at').eq('article_id', articleId).maybeSingle());
      },
      async saveSummary(row) {
        return must(await db.from('news_summaries').upsert(row, { onConflict: 'article_id' }).select().single());
      },
      async findConversation(id, uid) {
        return must(await db.from('ai_conversations').select('id').eq('id', id).eq('user_id', uid).maybeSingle());
      },
      async createConversation(uid, title) {
        return must(await db.from('ai_conversations').insert({ user_id: uid, title }).select('id').single());
      },
      async listMessages(convId, limit) {
        const rows = must(await db.from('ai_messages').select('role, content').eq('conversation_id', convId).order('created_at', { ascending: false }).limit(limit)) as { role: 'user' | 'assistant'; content: string }[] | null;
        return (rows ?? []).reverse();
      },
      async insertMessages(rows) {
        return must(await db.from('ai_messages').insert(rows).select('id, created_at')) as { id: string; created_at: string }[];
      },
      async touchConversation(id) {
        must(await db.from('ai_conversations').update({ updated_at: new Date().toISOString() }).eq('id', id));
      },
      async tutorContext(uid) {
        const profile = must(await db.from('profiles').select('display_name').eq('id', uid).maybeSingle()) as { display_name: string | null } | null;
        const enr = (must(await db.from('user_enrollments').select('course_id, courses(title, academies(slug))').eq('user_id', uid).eq('status', 'active').limit(6)) ?? []) as
          { course_id: string; courses: { title: string; academies: { slug: string } | null } | null }[];
        const courses = [];
        for (const e of enr) {
          const total = (await db.from('lessons').select('id, course_modules!inner(course_id)', { count: 'exact', head: true }).eq('course_modules.course_id', e.course_id)).count ?? 0;
          const done = (await db.from('lesson_progress').select('id, lessons!inner(course_modules!inner(course_id))', { count: 'exact', head: true }).eq('user_id', uid).eq('status', 'completed').eq('lessons.course_modules.course_id', e.course_id)).count ?? 0;
          courses.push({ title: e.courses?.title ?? 'Curso', academy: e.courses?.academies?.slug ?? '', progressPct: total ? (done / total) * 100 : 0 });
        }
        const due = (await db.from('review_items').select('id', { count: 'exact', head: true }).eq('user_id', uid).lte('next_review_at', new Date().toISOString())).count ?? 0;
        const wrong = (must(await db.from('exercise_attempts').select('exercises(question, lessons(title))').eq('user_id', uid).eq('is_correct', false).order('attempted_at', { ascending: false }).limit(5)) ?? []) as
          { exercises: { question: string; lessons: { title: string } | null } | null }[];
        return {
          displayName: profile?.display_name ?? null, courses, dueReviews: due,
          recentMistakes: wrong.filter((w) => w.exercises).map((w) => ({ lesson: w.exercises!.lessons?.title ?? 'Aula', question: w.exercises!.question })),
        };
      },
      async getSubmission(id, uid) {
        return must(await db.from('practice_submissions').select('id, prompt_id, answer_text').eq('id', id).eq('user_id', uid).maybeSingle());
      },
      async getPrompt(id) {
        const r = must(await db.from('practice_prompts').select('title, prompt, criteria_json').eq('id', id).maybeSingle()) as { title: string; prompt: string; criteria_json: { label: string; description: string }[] } | null;
        return r ? { title: r.title, prompt: r.prompt, criteria: r.criteria_json } : null;
      },
      async saveFeedback(id, feedback) {
        must(await db.from('practice_submissions').update({ ai_feedback: feedback, ai_generated: true }).eq('id', id));
      },
    },
  };

  try {
    const res = await handleGateway(userId, body, deps);
    return json(res.status, res.body);
  } catch (e) {
    console.error('ai-gateway failed', e instanceof Error ? e.message : e);
    return json(500, { code: 'unknown', message: 'Erro inesperado.' });
  }
});
