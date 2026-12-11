export const MIN_QUERY = 2;
export const MAX_QUERY = 80;

/** Espaços colapsados, pontas aparadas, tamanho limitado — o mesmo contrato que `search_content` valida no servidor. */
export function normalizeQuery(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_QUERY);
}
export const isSearchable = (q: string) => q.length >= MIN_QUERY;

/** O trecho vem de Markdown cru: tira marcações para exibir texto limpo e abre/fecha com reticências quando cortado. */
export function cleanSnippet(raw: string, max = 140): string {
  let t = raw
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')   // [texto](url) → texto
    .replace(/^#{1,6}\s*/gm, '')                  // títulos
    .replace(/^\s*[-*+>]\s+/gm, '')               // listas e citações
    .replace(/[*_`~]+/g, '')                      // ênfase e código
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return '';
  const cut = t.length > max;
  if (cut) t = t.slice(0, max).replace(/\s+\S*$/, '');
  const startsMid = /^[a-zà-ú]/.test(t);
  return `${startsMid ? '… ' : ''}${t}${cut ? '…' : ''}`;
}
