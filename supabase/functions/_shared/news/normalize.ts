import type { RawFeedItem } from './feed.ts';

export interface ArticleRow {
  source_id: string;
  external_id: string;
  title: string;
  original_url: string;
  author: string | null;
  image_url: string | null;
  published_at: string;       // ISO — SEMPRE a data real publicada pela fonte
  excerpt: string | null;
  category: string;
  content_hash: string;
  language: string;
}
export type Rejection = 'no_title' | 'no_url' | 'bad_date' | 'future_date' | 'too_old';
export interface NormalizeContext { sourceId: string; category: string; language: string; now: Date; maxAgeDays?: number }

const TRACKING = /^(utm_[a-z]+|fbclid|gclid|mc_cid|mc_eid|ref|ref_src|igshid|cmpid|ocid|at_medium|at_campaign)$/i;

/** URL canônica: https/http, sem fragmento e sem parâmetros de rastreamento. */
export function canonicalUrl(raw: string): string | null {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    u.hash = '';
    for (const k of [...u.searchParams.keys()]) if (TRACKING.test(k)) u.searchParams.delete(k);
    return u.toString();
  } catch { return null; }
}

export const normalizeForHash = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export async function sha256Hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function truncateAtWord(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s.,;:!?-]+$/, '')}…`;
}

export async function normalizeItem(raw: RawFeedItem, ctx: NormalizeContext): Promise<{ row: ArticleRow } | { rejected: Rejection }> {
  const title = raw.title.replace(/\s+/g, ' ').trim();
  if (title.length < 5) return { rejected: 'no_title' };
  const url = raw.link ? canonicalUrl(raw.link) : null;
  if (!url) return { rejected: 'no_url' };

  const t = raw.published ? Date.parse(raw.published) : NaN;
  if (!Number.isFinite(t)) return { rejected: 'bad_date' };          // nunca inventamos data de publicação
  const now = ctx.now.getTime();
  if (t > now + 60 * 60 * 1000) return { rejected: 'future_date' };
  if (t < now - (ctx.maxAgeDays ?? 30) * 86_400_000) return { rejected: 'too_old' };

  const excerpt = raw.summary ? truncateAtWord(raw.summary, 500) : null;
  return {
    row: {
      source_id: ctx.sourceId,
      external_id: (raw.guid && raw.guid.length <= 500 ? raw.guid : url).slice(0, 500),
      title: title.slice(0, 300),
      original_url: url,
      author: raw.author ? raw.author.slice(0, 120) : null,
      image_url: raw.image,
      published_at: new Date(t).toISOString(),
      excerpt: excerpt && excerpt.toLowerCase() !== title.toLowerCase() ? excerpt : null,
      category: ctx.category,
      content_hash: await sha256Hex(`${normalizeForHash(title)}|${normalizeForHash(excerpt ?? '')}`),
      language: ctx.language,
    },
  };
}
