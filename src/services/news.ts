import { AppError, toAppError, unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { NewsArticle, NewsSource, NewsStatus, NewsSummary } from '@/types/db';

const ART = 'id, source_id, title, original_url, author, image_url, published_at, fetched_at, excerpt, category, language';
export interface ArticleQuery { category?: string | null; search?: string; ids?: string[]; limit?: number; before?: string | null; since?: string | null }

/** Remove caracteres que têm significado especial nos filtros do PostgREST/LIKE. */
export const sanitizeSearch = (s: string) => s.replace(/[%,()*\\]/g, ' ').trim().slice(0, 80);

export const newsService = {
  async listArticles(q: ArticleQuery = {}): Promise<NewsArticle[]> {
    let query = supabase.from('news_articles').select(ART).order('published_at', { ascending: false }).limit(q.limit ?? 30);
    if (q.category) query = query.eq('category', q.category);
    if (q.before) query = query.lt('published_at', q.before);
    if (q.since) query = query.gte('published_at', q.since);
    if (q.ids) query = query.in('id', q.ids.length ? q.ids : ['00000000-0000-0000-0000-000000000000']);
    const term = q.search ? sanitizeSearch(q.search) : '';
    if (term) query = query.ilike('title', `%${term}%`);
    return unwrap(await query) ?? [];
  },
  async getArticle(id: string): Promise<NewsArticle> {
    return unwrap(await supabase.from('news_articles').select(ART).eq('id', id).single());
  },
  async getSummary(articleId: string): Promise<NewsSummary | null> {
    const rows = unwrap(await supabase.from('news_summaries').select('id, article_id, summary, context, concepts_json, impact_analysis, comprehension_questions_json, ai_generated, generated_at, model_identifier').eq('article_id', articleId).limit(1));
    return (rows?.[0] as NewsSummary | undefined) ?? null;
  },
  async getStatus(): Promise<NewsStatus> {
    return unwrap(await supabase.rpc('get_news_status'));
  },
  async listSources(): Promise<NewsSource[]> {
    return unwrap(await supabase.from('news_sources').select('id, slug, name, base_url, category, is_active, verification_status, last_fetched_at, last_success_at, last_error').order('name')) ?? [];
  },
  async listBookmarkIds(): Promise<string[]> {
    return (unwrap(await supabase.from('news_bookmarks').select('article_id').order('created_at', { ascending: false })) ?? []).map((r: { article_id: string }) => r.article_id);
  },
  async setBookmark(userId: string, articleId: string, on: boolean): Promise<void> {
    if (on) {
      const res = await supabase.from('news_bookmarks').upsert({ user_id: userId, article_id: articleId }, { onConflict: 'user_id,article_id', ignoreDuplicates: true });
      unwrap(res);
    } else unwrap(await supabase.from('news_bookmarks').delete().eq('article_id', articleId).eq('user_id', userId));
  },
  async markRead(userId: string, articleId: string): Promise<void> {
    unwrap(await supabase.from('news_read_history').upsert({ user_id: userId, article_id: articleId, read_at: new Date().toISOString() }, { onConflict: 'user_id,article_id' }));
  },
  async listHistory(limit = 30): Promise<{ article_id: string; read_at: string }[]> {
    return unwrap(await supabase.from('news_read_history').select('article_id, read_at').order('read_at', { ascending: false }).limit(limit)) ?? [];
  },
  async listTopics(): Promise<{ id: string; topic: string }[]> {
    return unwrap(await supabase.from('news_topics').select('id, topic').order('created_at')) ?? [];
  },
  async addTopic(userId: string, topic: string): Promise<void> {
    const t = sanitizeSearch(topic);
    if (t.length < 2) throw new AppError('validation', 'Digite ao menos 2 letras para o assunto.');
    unwrap(await supabase.from('news_topics').upsert({ user_id: userId, topic: t }, { onConflict: 'user_id,topic', ignoreDuplicates: true }));
  },
  async removeTopic(id: string): Promise<void> {
    unwrap(await supabase.from('news_topics').delete().eq('id', id));
  },
  /** Gera a análise (IA) a partir do texto realmente recuperado. Requer provedor de IA configurado no backend. */
  async requestSummary(articleId: string): Promise<NewsSummary> {
    const { data, error } = await supabase.functions.invoke('ai-gateway', { body: { task: 'news_summary', article_id: articleId } });
    if (error) throw await mapFunctionError(error);
    return (data as { summary: NewsSummary }).summary;
  },
};

/** Traduz erros HTTP das Edge Functions para AppError. */
export async function mapFunctionError(error: unknown): Promise<AppError> {
  const ctx = (error as { context?: Response })?.context;
  if (ctx && typeof ctx.json === 'function') {
    try {
      const body = (await ctx.json()) as { code?: string };
      if (body.code === 'ai_not_configured') return new AppError('ai_not_configured');
      if (body.code === 'ai_quota') return new AppError('ai_quota');
      if (body.code === 'rate_limited') return new AppError('rate_limited');
      if (body.code === 'insufficient_content') return new AppError('insufficient_content');
      if (body.code === 'provider_error') return new AppError('provider_error');
      if (body.code === 'not_found') return new AppError('not_found');
      if (body.code === 'validation') return new AppError('validation');
    } catch { /* corpo não-JSON */ }
    if (ctx.status === 404) return new AppError('ai_not_configured');
    if (ctx.status === 429) return new AppError('rate_limited');
    if (ctx.status === 401) return new AppError('not_authenticated');
  }
  return toAppError(error);
}
