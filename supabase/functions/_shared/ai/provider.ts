/**
 * Abstração de provedor de IA. O app NUNCA fala com o provedor: só a Edge Function ai-gateway, que lê a configuração
 * de variáveis de ambiente do backend (AI_PROVIDER, AI_API_KEY, AI_MODEL, AI_BASE_URL opcional). Trocar de provedor
 * não exige mudar o app. Sem configuração, createProvider devolve null e o gateway responde 501 ai_not_configured.
 */
export interface ChatMessage { role: 'user' | 'assistant'; content: string }
export interface CompletionRequest { system: string; messages: ChatMessage[]; maxTokens: number; temperature?: number }
export interface CompletionResult { text: string; inputTokens: number; outputTokens: number; model: string }
export interface AiProvider { readonly name: string; readonly model: string; complete(req: CompletionRequest): Promise<CompletionResult> }

export class ProviderError extends Error {
  constructor(message: string, readonly status: number | null) { super(message); this.name = 'ProviderError'; }
}

type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body: string; signal: AbortSignal }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown>; text(): Promise<string> }>;
const TIMEOUT_MS = 45_000;

async function post(fetchImpl: FetchLike, url: string, headers: Record<string, string>, body: unknown): Promise<any> {
  let res;
  try {
    res = await fetchImpl(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new ProviderError('Falha de rede ao contatar o provedor de IA', null);
  }
  if (!res.ok) {
    // não repassamos o corpo do erro (pode conter trechos da requisição); só o status
    throw new ProviderError(`Provedor de IA respondeu ${res.status}`, res.status);
  }
  try { return await res.json(); } catch { throw new ProviderError('Resposta inválida do provedor de IA', res.status); }
}

export function anthropicProvider(apiKey: string, model: string, fetchImpl: FetchLike, baseUrl = 'https://api.anthropic.com'): AiProvider {
  return {
    name: 'anthropic', model,
    async complete(req) {
      const data = await post(fetchImpl, `${baseUrl.replace(/\/$/, '')}/v1/messages`, { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' }, {
        model, max_tokens: req.maxTokens, system: req.system, messages: req.messages, ...(req.temperature != null ? { temperature: req.temperature } : {}),
      });
      const text = Array.isArray(data?.content) ? data.content.filter((b: any) => b?.type === 'text').map((b: any) => b.text).join('') : '';
      if (!text) throw new ProviderError('O provedor de IA não retornou texto', 200);
      return { text, inputTokens: Number(data?.usage?.input_tokens ?? 0), outputTokens: Number(data?.usage?.output_tokens ?? 0), model: String(data?.model ?? model) };
    },
  };
}

/** Qualquer API compatível com /chat/completions (OpenAI, OpenRouter, Groq, Together, servidores locais...). */
export function openAiCompatibleProvider(name: string, apiKey: string, model: string, baseUrl: string, fetchImpl: FetchLike): AiProvider {
  return {
    name, model,
    async complete(req) {
      const data = await post(fetchImpl, `${baseUrl.replace(/\/$/, '')}/chat/completions`, { authorization: `Bearer ${apiKey}` }, {
        model, max_tokens: req.maxTokens, ...(req.temperature != null ? { temperature: req.temperature } : {}),
        messages: [{ role: 'system', content: req.system }, ...req.messages],
      });
      const text = data?.choices?.[0]?.message?.content;
      if (typeof text !== 'string' || !text) throw new ProviderError('O provedor de IA não retornou texto', 200);
      return { text, inputTokens: Number(data?.usage?.prompt_tokens ?? 0), outputTokens: Number(data?.usage?.completion_tokens ?? 0), model: String(data?.model ?? model) };
    },
  };
}

export type Env = Record<string, string | undefined>;

/** null = IA não configurada neste ambiente (o app continua funcionando sem ela). */
export function createProvider(env: Env, fetchImpl: FetchLike = fetch as unknown as FetchLike): AiProvider | null {
  const kind = env.AI_PROVIDER?.trim().toLowerCase();
  const key = env.AI_API_KEY?.trim();
  const model = env.AI_MODEL?.trim();
  if (!kind || !key || !model) return null;
  switch (kind) {
    case 'anthropic': return anthropicProvider(key, model, fetchImpl, env.AI_BASE_URL?.trim() || undefined);
    case 'openai': return openAiCompatibleProvider('openai', key, model, env.AI_BASE_URL?.trim() || 'https://api.openai.com/v1', fetchImpl);
    case 'openai_compatible': {
      const base = env.AI_BASE_URL?.trim();
      return base ? openAiCompatibleProvider('openai_compatible', key, model, base, fetchImpl) : null;
    }
    default: return null;
  }
}
