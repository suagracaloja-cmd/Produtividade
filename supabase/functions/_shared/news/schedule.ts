export const MAX_FAILURES_BEFORE_DISABLE = 12;

/**
 * Categorias de fontes "gerais" (capa/últimas). Uma mesma matéria costuma sair no feed geral e no da editoria; como
 * `original_url` é único, só uma linha existe — e ela deve carregar a categoria MAIS específica, nunca a geral.
 */
export const GENERIC_CATEGORIES = ['geral', 'brasil'] as const;
export const isGenericCategory = (category: string) => (GENERIC_CATEGORIES as readonly string[]).includes(category);
const DAY = 24 * 60;

export interface SchedulableSource {
  is_active: boolean;
  min_interval_minutes: number;
  consecutive_failures: number;
  last_fetched_at: string | null;
}

/** Intervalo efetivo: base × 2^falhas (máx. 6 dobros), limitado a 24 h. Evita martelar fontes quebradas. */
export function effectiveIntervalMinutes(base: number, failures: number): number {
  return Math.min(base * 2 ** Math.min(Math.max(failures, 0), 6), DAY);
}

export function isDue(src: SchedulableSource, now: Date): boolean {
  if (!src.is_active) return false;
  if (!src.last_fetched_at) return true;
  const last = Date.parse(src.last_fetched_at);
  if (!Number.isFinite(last)) return true;
  return now.getTime() - last >= effectiveIntervalMinutes(src.min_interval_minutes, src.consecutive_failures) * 60_000;
}

/** Bloqueia URLs de feed que apontem para a rede interna (SSRF) ou que não sejam https. */
export function assertSafeFeedUrl(raw: string): URL {
  const u = new URL(raw);
  if (u.protocol !== 'https:') throw new Error('Somente https é permitido para feeds');
  const h = u.hostname.toLowerCase();
  const privateHost =
    h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || h === '[::1]' || h.startsWith('[') ||
    /^(127|10|0)\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || !h.includes('.');
  if (privateHost) throw new Error('Host não permitido');
  if (u.username || u.password) throw new Error('Credenciais na URL não são permitidas');
  return u;
}
