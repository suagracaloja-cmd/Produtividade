/**
 * Parser mínimo e seguro de RSS 2.0, RDF/RSS 1.0 e Atom. Sem dependências (roda em Deno e Node).
 * O conteúdo do feed é NÃO CONFIÁVEL: texto sai sem HTML e URLs só são aceitas se forem http(s).
 */
export interface RawFeedItem {
  guid: string | null;
  title: string;
  link: string | null;
  published: string | null;
  summary: string | null;
  author: string | null;
  image: string | null;
}
export interface ParsedFeed { kind: 'rss' | 'atom'; items: RawFeedItem[] }

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, g: string) => {
    if (g[0] === '#') {
      const code = g[1]!.toLowerCase() === 'x' ? parseInt(g.slice(2), 16) : parseInt(g.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : m;
    }
    return NAMED[g.toLowerCase()] ?? m;
  });
}

const stripCdata = (s: string) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');

/** Texto simples: remove scripts/estilos/tags, decodifica entidades e colapsa espaços. */
export function toPlainText(html: string): string {
  const noCdata = stripCdata(html);
  const decodedOnce = /<[a-z!/]/i.test(noCdata) ? noCdata : decodeEntities(noCdata); // feeds às vezes escapam o HTML
  const stripped = decodedOnce
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6])>/gi, ' ')
    .replace(/<[^>]*>/g, ' ');
  return decodeEntities(stripped).replace(/\s+/g, ' ').trim();
}

const escapeTag = (t: string) => t.replace(/[.*+?^${}()|[\]\\:]/g, '\\$&');

function tagText(block: string, tag: string): string | null {
  const m = new RegExp(`<${escapeTag(tag)}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapeTag(tag)}>`, 'i').exec(block);
  return m ? m[1]! : null;
}

function attrs(tagSrc: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tagSrc.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) out[m[1]!.toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? '');
  return out;
}

export function safeHttpUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const t = decodeEntities(stripCdata(raw)).trim();
  try {
    const u = new URL(t);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.toString() : null;
  } catch { return null; }
}

function pickImage(block: string, htmlFragments: (string | null)[]): string | null {
  for (const m of block.matchAll(/<(media:content|media:thumbnail|enclosure)\b([^>]*)>/gi)) {
    const a = attrs(m[2]!);
    const isImage = m[1]!.toLowerCase() === 'media:thumbnail' || (a.type ?? '').startsWith('image/') || a.medium === 'image' || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(a.url ?? '');
    const url = isImage ? safeHttpUrl(a.url) : null;
    if (url) return url;
  }
  for (const frag of htmlFragments) {
    if (!frag) continue;
    const im = /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i.exec(decodeEntities(stripCdata(frag)));
    const url = safeHttpUrl(im?.[1]);
    if (url) return url;
  }
  return null;
}

function atomLink(block: string): string | null {
  let fallback: string | null = null;
  for (const m of block.matchAll(/<link\b([^>]*)>/gi)) {
    const a = attrs(m[1]!);
    const url = safeHttpUrl(a.href);
    if (!url) continue;
    if (!a.rel || a.rel === 'alternate') return url;
    fallback ??= url;
  }
  return fallback;
}

export function parseFeed(xmlRaw: string): ParsedFeed {
  const xml = xmlRaw.replace(/^﻿/, '');
  const isAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
  const isRss = /<rss[\s>]|<rdf:RDF[\s>]|<channel[\s>]/i.test(xml);
  if (!isAtom && !isRss) throw new Error('Formato não reconhecido (esperado RSS ou Atom)');

  const itemTag = isAtom ? 'entry' : 'item';
  const blocks = [...xml.matchAll(new RegExp(`<${itemTag}[\\s>][\\s\\S]*?</${itemTag}>`, 'gi'))].map((m) => m[0]);
  const items: RawFeedItem[] = blocks.map((b) => {
    const title = tagText(b, 'title');
    const desc = tagText(b, isAtom ? 'summary' : 'description');
    const content = tagText(b, isAtom ? 'content' : 'content:encoded');
    const guid = tagText(b, isAtom ? 'id' : 'guid');
    const rssLink = tagText(b, 'link');
    const link = isAtom ? atomLink(b) : safeHttpUrl(rssLink) ?? (guid && /isPermaLink="?true/i.test(b) ? safeHttpUrl(guid) : null);
    const authorBlock = isAtom ? tagText(b, 'author') : null;
    const author = isAtom ? (authorBlock ? tagText(authorBlock, 'name') : null) : tagText(b, 'dc:creator') ?? tagText(b, 'author');
    return {
      guid: guid ? toPlainText(guid) || null : null,
      title: title ? toPlainText(title) : '',
      link,
      published: toPlainText(tagText(b, isAtom ? 'published' : 'pubDate') ?? tagText(b, 'updated') ?? tagText(b, 'dc:date') ?? '') || null,
      summary: desc ? toPlainText(desc) : content ? toPlainText(content) : null,
      author: author ? toPlainText(author) || null : null,
      image: pickImage(b, [content, desc]),
    };
  });
  return { kind: isAtom ? 'atom' : 'rss', items };
}
