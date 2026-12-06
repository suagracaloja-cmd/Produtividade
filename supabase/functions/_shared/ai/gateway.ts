import { ProviderError, type AiProvider, type ChatMessage } from './provider.ts';
import {
  NEWS_MIN_SOURCE_CHARS, NEWS_SUMMARY_SYSTEM, PRACTICE_FEEDBACK_SYSTEM, TUTOR_SYSTEM, formatTutorContext, newsSummaryUserMessage,
  parseNewsSummary, practiceFeedbackUserMessage, type TutorContext,
} from './prompts.ts';

export type GatewayCode = 'unauthorized' | 'validation' | 'not_found' | 'ai_not_configured' | 'ai_quota' | 'rate_limited' | 'insufficient_content' | 'provider_error';
export interface GatewayResponse { status: number; body: Record<string, unknown> }
const fail = (status: number, code: GatewayCode, message: string): GatewayResponse => ({ status, body: { code, message } });

export interface Article { id: string; title: string; excerpt: string | null; published_at: string; source_name: string }
export interface SummaryRow { article_id: string; summary: string; context: string | null; concepts_json: string[]; impact_analysis: string | null; comprehension_questions_json: string[]; ai_generated: boolean; source_text_hash: string; model_identifier: string; generated_at?: string }
export interface PromptRow { title: string; prompt: string; criteria: { label: string; description: string }[] }

export interface GatewayDeps {
  provider: AiProvider | null;
  limits: { dailyRequests: number; perMinute: number };
  hash(text: string): Promise<string>;
  rateLimitOk(userId: string, max: number): Promise<boolean>;
  reserve(userId: string, dailyLimit: number): Promise<{ allowed: boolean; requests: number; limit: number }>;
  release(userId: string): Promise<void>;
  recordTokens(userId: string, input: number, output: number): Promise<void>;
  data: {
    getArticle(id: string): Promise<Article | null>;
    getSummary(articleId: string): Promise<SummaryRow | null>;
    saveSummary(row: SummaryRow): Promise<SummaryRow>;
    findConversation(id: string, userId: string): Promise<{ id: string } | null>;
    createConversation(userId: string, title: string): Promise<{ id: string }>;
    listMessages(conversationId: string, limit: number): Promise<ChatMessage[]>;
    insertMessages(rows: { conversation_id: string; user_id: string; role: 'user' | 'assistant'; content: string; model_identifier?: string; input_tokens?: number; output_tokens?: number }[]): Promise<{ id: string; created_at: string }[]>;
    touchConversation(id: string): Promise<void>;
    tutorContext(userId: string): Promise<TutorContext>;
    getSubmission(id: string, userId: string): Promise<{ id: string; prompt_id: string; answer_text: string } | null>;
    getPrompt(id: string): Promise<PromptRow | null>;
    saveFeedback(submissionId: string, feedback: string): Promise<void>;
  };
}

const isUuid = (v: unknown): v is string => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

/** Todas as regras do Evolve AI (cota, rate limit, grounding, propriedade dos dados) em um só lugar testável. */
export async function handleGateway(userId: string | null, body: unknown, deps: GatewayDeps): Promise<GatewayResponse> {
  if (!userId) return fail(401, 'unauthorized', 'Sessão inválida. Entre novamente.');
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const task = b.task;
  if (task !== 'tutor_chat' && task !== 'news_summary' && task !== 'practice_feedback') return fail(400, 'validation', 'Tarefa desconhecida.');

  // notícia já resumida volta do cache sem custo, mesmo sem provedor configurado
  if (task === 'news_summary') {
    if (!isUuid(b.article_id)) return fail(400, 'validation', 'Artigo inválido.');
    const cached = await deps.data.getSummary(b.article_id);
    if (cached) return { status: 200, body: { summary: cached, cached: true } };
  }

  if (!deps.provider) return fail(501, 'ai_not_configured', 'Nenhum provedor de IA foi configurado neste ambiente.');

  // validação de entrada ANTES de gastar cota
  let tutorMsg = '';
  if (task === 'tutor_chat') {
    tutorMsg = typeof b.message === 'string' ? b.message.trim() : '';
    if (!tutorMsg || tutorMsg.length > 4000) return fail(400, 'validation', 'A mensagem deve ter de 1 a 4000 caracteres.');
    if (b.conversation_id != null && !isUuid(b.conversation_id)) return fail(400, 'validation', 'Conversa inválida.');
  }
  if (task === 'practice_feedback' && !isUuid(b.submission_id)) return fail(400, 'validation', 'Envio inválido.');

  let article: Article | null = null;
  if (task === 'news_summary') {
    article = await deps.data.getArticle(b.article_id as string);
    if (!article) return fail(404, 'not_found', 'Notícia não encontrada.');
    if ((article.excerpt ?? '').trim().length < NEWS_MIN_SOURCE_CHARS) {
      return fail(422, 'insufficient_content', 'O feed da fonte não trouxe texto suficiente para uma análise fiel. Leia a matéria original.');
    }
  }
  let submission: Awaited<ReturnType<GatewayDeps['data']['getSubmission']>> = null;
  let promptRow: PromptRow | null = null;
  if (task === 'practice_feedback') {
    submission = await deps.data.getSubmission(b.submission_id as string, userId);
    if (!submission) return fail(404, 'not_found', 'Envio não encontrado.');
    promptRow = await deps.data.getPrompt(submission.prompt_id);
    if (!promptRow) return fail(404, 'not_found', 'Exercício não encontrado.');
  }
  let conversationId: string | null = null;
  if (task === 'tutor_chat' && b.conversation_id) {
    const c = await deps.data.findConversation(b.conversation_id as string, userId);
    if (!c) return fail(404, 'not_found', 'Conversa não encontrada.');
    conversationId = c.id;
  }

  if (!(await deps.rateLimitOk(userId, deps.limits.perMinute))) return fail(429, 'rate_limited', 'Muitas solicitações em pouco tempo. Aguarde um instante.');
  const quota = await deps.reserve(userId, deps.limits.dailyRequests);
  if (!quota.allowed) return fail(429, 'ai_quota', `Você atingiu o limite diário de ${quota.limit} usos do Professor IA. Ele volta amanhã.`);

  try {
    if (task === 'tutor_chat') {
      const ctx = await deps.data.tutorContext(userId);
      const history = conversationId ? await deps.data.listMessages(conversationId, 12) : [];
      const messages: ChatMessage[] = [...history, { role: 'user', content: tutorMsg }];
      const out = await deps.provider.complete({ system: `${TUTOR_SYSTEM}\n\n${formatTutorContext(ctx)}`, messages, maxTokens: 900, temperature: 0.4 });
      if (!conversationId) conversationId = (await deps.data.createConversation(userId, tutorMsg.replace(/\s+/g, ' ').slice(0, 60))).id;
      const saved = await deps.data.insertMessages([
        { conversation_id: conversationId, user_id: userId, role: 'user', content: tutorMsg },
        { conversation_id: conversationId, user_id: userId, role: 'assistant', content: out.text.slice(0, 19000), model_identifier: out.model, input_tokens: out.inputTokens, output_tokens: out.outputTokens },
      ]);
      await deps.data.touchConversation(conversationId);
      await deps.recordTokens(userId, out.inputTokens, out.outputTokens);
      const a = saved[1];
      return { status: 200, body: {
        conversation_id: conversationId,
        message: { id: a?.id, conversation_id: conversationId, role: 'assistant', content: out.text, created_at: a?.created_at ?? new Date().toISOString() },
        usage: { requests_today: quota.requests, limit: quota.limit },
      } };
    }

    if (task === 'news_summary' && article) {
      const excerpt = (article.excerpt ?? '').trim();
      const out = await deps.provider.complete({
        system: NEWS_SUMMARY_SYSTEM, maxTokens: 900, temperature: 0.2,
        messages: [{ role: 'user', content: newsSummaryUserMessage({ title: article.title, source: article.source_name, publishedAt: article.published_at, excerpt }) }],
      });
      const parsed = parseNewsSummary(out.text);
      if (!parsed) { await deps.release(userId); return fail(502, 'provider_error', 'Não foi possível gerar uma análise confiável agora. Tente novamente mais tarde.'); }
      const row = await deps.data.saveSummary({
        article_id: article.id, summary: parsed.summary, context: parsed.context || null, concepts_json: parsed.concepts,
        impact_analysis: parsed.impact_analysis || null, comprehension_questions_json: parsed.comprehension_questions,
        ai_generated: true, source_text_hash: await deps.hash(`${article.title}\n${excerpt}`), model_identifier: out.model,
      });
      await deps.recordTokens(userId, out.inputTokens, out.outputTokens);
      return { status: 200, body: { summary: row, cached: false } };
    }

    if (task === 'practice_feedback' && submission && promptRow) {
      const out = await deps.provider.complete({
        system: PRACTICE_FEEDBACK_SYSTEM, maxTokens: 600, temperature: 0.3,
        messages: [{ role: 'user', content: practiceFeedbackUserMessage({ ...promptRow, answer: submission.answer_text }) }],
      });
      await deps.data.saveFeedback(submission.id, out.text.slice(0, 6000));
      await deps.recordTokens(userId, out.inputTokens, out.outputTokens);
      return { status: 200, body: { feedback: out.text } };
    }
    return fail(400, 'validation', 'Tarefa inválida.');
  } catch (e) {
    // falha do provedor não consome a cota da pessoa
    await deps.release(userId);
    if (e instanceof ProviderError) return fail(502, 'provider_error', 'O serviço de IA está indisponível no momento. Tente novamente em instantes.');
    throw e;
  }
}
