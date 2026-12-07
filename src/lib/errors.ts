export type ErrorCode =
  | 'network' | 'not_authenticated' | 'invalid_credentials' | 'email_not_confirmed' | 'user_exists' | 'weak_password'
  | 'rate_limited' | 'email_not_authorized' | 'email_rate_limit' | 'email_invalid' | 'not_found' | 'forbidden' | 'validation' | 'ai_not_configured' | 'ai_quota' | 'insufficient_content' | 'provider_error' | 'unknown';

const MESSAGES: Record<ErrorCode, string> = {
  network: 'Sem conexão com o servidor. Verifique sua internet e tente novamente.',
  not_authenticated: 'Sua sessão expirou. Entre novamente.',
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar. Procure a mensagem de confirmação na sua caixa de entrada.',
  user_exists: 'Já existe uma conta com este e-mail.',
  weak_password: 'Senha fraca. Use ao menos 8 caracteres, com letras e números.',
  rate_limited: 'Muitas tentativas em pouco tempo. Aguarde um instante e tente de novo.',
  email_not_authorized: 'Este e-mail ainda não está liberado neste servidor de teste. Use o e-mail do administrador do OLVE ou peça a liberação.',
  email_rate_limit: 'O servidor atingiu o limite de envio de e-mails por hora. Tente de novo daqui a cerca de uma hora.',
  email_invalid: 'Este e-mail não foi aceito. Confira o endereço e tente de novo.',
  not_found: 'Não encontramos o que você procura. Pode ter sido removido.',
  forbidden: 'Você não tem permissão para esta ação.',
  validation: 'Dados inválidos. Revise os campos e tente novamente.',
  ai_not_configured: 'O Professor IA ainda não foi configurado neste ambiente. O restante do app funciona normalmente.',
  ai_quota: 'Você atingiu o limite diário de uso da IA. Volte amanhã.',
  insufficient_content: 'O feed da fonte não trouxe texto suficiente para uma análise fiel. Leia a matéria original.',
  provider_error: 'O serviço de IA está indisponível no momento. Tente novamente em instantes.',
  unknown: 'Algo deu errado. Tente novamente em instantes.',
};

export class AppError extends Error {
  constructor(public readonly code: ErrorCode, message?: string, public readonly cause?: unknown) {
    super(message ?? MESSAGES[code]);
    this.name = 'AppError';
  }
}

/** Códigos curtos devolvidos pelas RPCs do banco (mensagem "olve:<codigo>"). */
const RPC_CODES: Record<string, ErrorCode> = {
  not_authenticated: 'not_authenticated',
  rate_limited: 'rate_limited',
  course_not_found: 'not_found', lesson_not_found: 'not_found', exercise_not_found: 'not_found',
  assessment_not_found: 'not_found', review_not_found: 'not_found', task_not_found: 'not_found',
  question_not_found: 'not_found', target_not_found: 'not_found', subject_not_found: 'not_found',
  invalid_answer: 'validation', invalid_context: 'validation', self_score_required: 'validation', invalid_quality: 'validation',
  invalid_mode: 'validation', task_not_pending: 'validation', invalid_date: 'validation', invalid_input: 'validation',
};

interface ErrorLike { message?: string; code?: string; status?: number; name?: string; details?: string }

export function toAppError(e: unknown): AppError {
  if (e instanceof AppError) return e;
  const err = (e ?? {}) as ErrorLike;
  const msg = String(err.message ?? '');
  const lower = msg.toLowerCase();

  if (lower.includes('network request failed') || lower.includes('failed to fetch') || lower.includes('networkerror') ||
      lower.includes('load failed') || err.name === 'AuthRetryableFetchError') return new AppError('network', undefined, e);

  const rpc = /olve:([a-z_]+)/.exec(msg);
  if (rpc) return new AppError(RPC_CODES[rpc[1]!] ?? 'unknown', undefined, e);

  // Auth hospedado no plano gratuito: o e-mail embutido só entrega para membros da organização e tem limite por hora.
  if (err.code === 'email_address_not_authorized' || lower.includes('email address not authorized')) return new AppError('email_not_authorized', undefined, e);
  if (err.code === 'over_email_send_rate_limit' || lower.includes('email rate limit exceeded')) return new AppError('email_rate_limit', undefined, e);
  if (err.code === 'email_address_invalid' || (lower.includes('email address') && lower.includes('is invalid'))) return new AppError('email_invalid', undefined, e);
  if (lower.includes('invalid login credentials')) return new AppError('invalid_credentials', undefined, e);
  if (lower.includes('email not confirmed')) return new AppError('email_not_confirmed', undefined, e);
  if (lower.includes('already registered') || lower.includes('user_already_exists')) return new AppError('user_exists', undefined, e);
  if (lower.includes('password') && (lower.includes('weak') || lower.includes('at least'))) return new AppError('weak_password', undefined, e);
  // Storage (supabase-js: StorageApiError.status = HTTP): arquivo grande demais / tipo recusado pelo bucket
  if (err.status === 413 || lower.includes('exceeded the maximum allowed size') || lower.includes('payload too large')) return new AppError('validation', 'A imagem é grande demais. O limite é 2 MB.', e);
  if (err.status === 415 || lower.includes('mime type') && lower.includes('not supported')) return new AppError('validation', 'Formato de imagem não aceito. Use JPG, PNG ou WebP.', e);
  if (err.status === 429 || lower.includes('rate limit') || lower.includes('too many')) return new AppError('rate_limited', undefined, e);
  if (err.status === 401 || lower.includes('jwt expired') || lower.includes('not authenticated')) return new AppError('not_authenticated', undefined, e);
  if (err.status === 403 || err.code === '42501' || lower.includes('permission denied') || lower.includes('row-level security')) return new AppError('forbidden', undefined, e);
  if (err.code === 'PGRST116') return new AppError('not_found', undefined, e);
  return new AppError('unknown', undefined, e);
}

/** Desembrulha respostas do supabase-js ({data, error}) lançando AppError. */
export function unwrap<T>(res: { data: T | null; error: unknown }): T {
  if (res.error) throw toAppError(res.error);
  return res.data as T;
}

/** Erros que não valem nova tentativa automática. */
export const isPermanent = (e: unknown) => {
  const c = toAppError(e).code;
  return c !== 'network' && c !== 'unknown';
};
