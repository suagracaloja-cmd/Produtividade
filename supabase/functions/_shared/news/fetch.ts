/**
 * Download seguro de feeds (Deno e Node): cada salto de redirecionamento é revalidado (https + host público), o corpo tem
 * limite de bytes, há um prazo total e o texto é decodificado pelo charset declarado (cabeçalho ou prólogo XML).
 * Antes isto vivia só no index.ts da Edge Function — sem testes e seguindo redirecionamentos sem revalidar o destino (SSRF).
 */
import { assertSafeFeedUrl } from './schedule.ts';

export interface FetchFeedOptions {
  userAgent: string;
  fetchImpl?: typeof fetch;
  maxBytes?: number;
  timeoutMs?: number;
  maxRedirects?: number;
}
export interface FetchedFeed { status: number; text: string; finalUrl: string; redirects: number }

const REDIRECT_STATUS = new Set([301, 302, 303, 307, 308]);
const ACCEPT = 'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.1';

/** Decodifica pelo charset do cabeçalho, senão do prólogo `<?xml encoding=…?>`, senão UTF-8. Rótulo desconhecido cai para UTF-8. */
export function decodeFeedBytes(bytes: Uint8Array, contentType: string | null): string {
  const fromHeader = /charset\s*=\s*"?([\w.:-]+)"?/i.exec(contentType ?? '')?.[1];
  const head = new TextDecoder('latin1').decode(bytes.subarray(0, 200));
  const fromProlog = /<\?xml[^>]*\bencoding\s*=\s*["']([\w.:-]+)["']/i.exec(head)?.[1];
  for (const label of [fromHeader, fromProlog, 'utf-8']) {
    if (!label) continue;
    try { return new TextDecoder(label).decode(bytes); } catch { /* rótulo desconhecido: tenta o próximo */ }
  }
  return new TextDecoder().decode(bytes);
}

async function readCapped(res: Response, maxBytes: number): Promise<Uint8Array> {
  const reader = res.body?.getReader();
  if (!reader) {
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.byteLength > maxBytes) throw new Error(`Feed maior que o limite de ${maxBytes} bytes`);
    return buf;
  }
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > maxBytes) { await reader.cancel(); throw new Error(`Feed maior que o limite de ${maxBytes} bytes`); }
    chunks.push(value);
  }
  const all = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { all.set(c, off); off += c.length; }
  return all;
}

export async function fetchFeedText(url: string, opts: FetchFeedOptions): Promise<FetchedFeed> {
  const doFetch = opts.fetchImpl ?? fetch;
  const maxBytes = opts.maxBytes ?? 2 * 1024 * 1024;
  const maxRedirects = opts.maxRedirects ?? 3;
  const signal = AbortSignal.timeout(opts.timeoutMs ?? 12_000);   // prazo TOTAL, incluindo todos os saltos
  let current = url;
  for (let hop = 0; ; hop++) {
    const safe = assertSafeFeedUrl(current);                        // https + host público, a CADA salto
    const res = await doFetch(safe.toString(), { redirect: 'manual', signal, headers: { 'user-agent': opts.userAgent, accept: ACCEPT } });
    if (REDIRECT_STATUS.has(res.status)) {
      const location = res.headers.get('location');
      await res.body?.cancel().catch(() => undefined);
      if (!location) return { status: res.status, text: '', finalUrl: safe.toString(), redirects: hop };
      if (hop >= maxRedirects) throw new Error(`Redirecionamentos demais (mais de ${maxRedirects})`);
      current = new URL(location, safe).toString();
      continue;
    }
    const bytes = await readCapped(res, maxBytes);
    return { status: res.status, text: decodeFeedBytes(bytes, res.headers.get('content-type')), finalUrl: safe.toString(), redirects: hop };
  }
}
