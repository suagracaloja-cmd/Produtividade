/** Só abre links http(s): fontes de leitura vêm do conteúdo e nunca devem acionar esquemas arbitrários. */
export function safeHttpUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try { const u = new URL(url); return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null; } catch { return null; }
}
export const POLITICS_NOTICE = 'A Escola de Ciência Política é apartidária e plural: apresenta conceitos, história e perspectivas diferentes, com fontes. Não recomenda candidatos, partidos ou posições; a conclusão é sua.';
