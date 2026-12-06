import { Linking } from 'react-native';

/** Só http(s): URLs vêm de feeds, conteúdo e campos digitados pelo usuário e nunca devem acionar outros esquemas (javascript:, intent:, file:…). */
export function safeHttpUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try { const u = new URL(url.trim()); return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null; } catch { return null; }
}

/** Abre um link externo se (e somente se) for http(s) válido. Devolve se abriu; nunca lança. */
export async function openExternal(url: string | null | undefined): Promise<boolean> {
  const safe = safeHttpUrl(url);
  if (!safe) return false;
  try { await Linking.openURL(safe); return true; } catch { return false; }
}
