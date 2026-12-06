import { canonicalUrl, normalizeItem, truncateAtWord } from '../normalize';
import { MAX_FAILURES_BEFORE_DISABLE, assertSafeFeedUrl, effectiveIntervalMinutes, isDue } from '../schedule';

const NOW = new Date('2026-03-10T12:00:00Z');
const ctx = { sourceId: 's1', category: 'brasil', language: 'pt', now: NOW };
const raw = (o: Partial<Parameters<typeof normalizeItem>[0]> = {}) => ({
  guid: 'g1', title: 'Título da matéria de teste', link: 'https://x.test/a?utm_source=tw&id=7#frag', published: '2026-03-10T10:00:00Z',
  summary: 'Resumo curto', author: null, image: null, ...o,
});

describe('normalizeItem', () => {
  it('normaliza URL, data real e hash estável', async () => {
    const r = await normalizeItem(raw(), ctx);
    if ('rejected' in r) throw new Error('rejeitado');
    expect(r.row.original_url).toBe('https://x.test/a?id=7');
    expect(r.row.published_at).toBe('2026-03-10T10:00:00.000Z');
    expect(r.row.content_hash).toMatch(/^[0-9a-f]{64}$/);
    const again = await normalizeItem(raw({ title: 'TÍTULO da matéria de teste!' }), ctx);
    if ('rejected' in again) throw new Error('rejeitado');
    expect(again.row.content_hash).toBe(r.row.content_hash);   // acentos/caixa/pontuação não mudam o hash
  });
  it('NÃO inventa data: sem data válida o item é rejeitado', async () => {
    expect(await normalizeItem(raw({ published: null }), ctx)).toEqual({ rejected: 'bad_date' });
    expect(await normalizeItem(raw({ published: 'ontem' }), ctx)).toEqual({ rejected: 'bad_date' });
  });
  it('rejeita datas futuras (>1h) e notícias antigas demais (nunca apresentadas como atuais)', async () => {
    expect(await normalizeItem(raw({ published: '2026-03-12T00:00:00Z' }), ctx)).toEqual({ rejected: 'future_date' });
    expect(await normalizeItem(raw({ published: '2026-01-01T00:00:00Z' }), ctx)).toEqual({ rejected: 'too_old' });
    expect('row' in (await normalizeItem(raw({ published: '2026-03-10T12:30:00Z' }), ctx))).toBe(true); // 30 min à frente: tolerância de fuso
  });
  it('rejeita sem título ou sem URL válida', async () => {
    expect(await normalizeItem(raw({ title: 'ok' }), ctx)).toEqual({ rejected: 'no_title' });
    expect(await normalizeItem(raw({ link: null }), ctx)).toEqual({ rejected: 'no_url' });
  });
  it('descarta resumo idêntico ao título e trunca resumos longos', async () => {
    const same = await normalizeItem(raw({ summary: 'Título da matéria de teste' }), ctx);
    if ('rejected' in same) throw new Error('rejeitado');
    expect(same.row.excerpt).toBeNull();
    const long = await normalizeItem(raw({ summary: 'palavra '.repeat(200) }), ctx);
    if ('rejected' in long) throw new Error('rejeitado');
    expect(long.row.excerpt!.length).toBeLessThanOrEqual(501);
    expect(long.row.excerpt!.endsWith('…')).toBe(true);
  });
  it('canonicalUrl e truncateAtWord', () => {
    expect(canonicalUrl('ftp://x.test')).toBeNull();
    expect(canonicalUrl('https://x.test/p?fbclid=1&a=2')).toBe('https://x.test/p?a=2');
    expect(truncateAtWord('curto', 10)).toBe('curto');
  });
});

describe('agendamento e segurança de feeds', () => {
  const base = { is_active: true, min_interval_minutes: 60, consecutive_failures: 0, last_fetched_at: null as string | null };
  it('nunca coletada → vence; respeita o intervalo mínimo', () => {
    expect(isDue(base, NOW)).toBe(true);
    expect(isDue({ ...base, last_fetched_at: '2026-03-10T11:30:00Z' }, NOW)).toBe(false);
    expect(isDue({ ...base, last_fetched_at: '2026-03-10T10:59:00Z' }, NOW)).toBe(true);
    expect(isDue({ ...base, is_active: false }, NOW)).toBe(false);
  });
  it('backoff exponencial com teto de 24h', () => {
    expect(effectiveIntervalMinutes(60, 0)).toBe(60);
    expect(effectiveIntervalMinutes(60, 2)).toBe(240);
    expect(effectiveIntervalMinutes(60, 10)).toBe(1440);
    expect(isDue({ ...base, consecutive_failures: 3, last_fetched_at: '2026-03-10T09:00:00Z' }, NOW)).toBe(false); // 8h de espera, passaram 3h
    expect(MAX_FAILURES_BEFORE_DISABLE).toBeGreaterThan(5);
  });
  it('assertSafeFeedUrl bloqueia http, hosts internos e credenciais', () => {
    expect(() => assertSafeFeedUrl('https://agenciabrasil.ebc.com.br/rss/x.xml')).not.toThrow();
    for (const bad of ['http://a.test/x', 'https://localhost/x', 'https://127.0.0.1/x', 'https://10.0.0.5/x', 'https://192.168.1.1/x', 'https://169.254.169.254/x', 'https://172.16.0.1/x', 'https://intranet/x', 'https://u:p@a.test/x', 'https://[::1]/x']) {
      expect(() => assertSafeFeedUrl(bad)).toThrow();
    }
  });
});
