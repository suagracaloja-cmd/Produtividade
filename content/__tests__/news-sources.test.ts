import { newsSources } from '../reference/news-sources';
import { assertSafeFeedUrl } from '../../supabase/functions/_shared/news/schedule';

describe('fontes de notícias (catálogo)', () => {
  it('são 14 fontes, com slugs e URLs de feed únicos (o banco tem UNIQUE nos dois)', () => {
    expect(newsSources).toHaveLength(14);
    expect(new Set(newsSources.map((s) => s.slug)).size).toBe(newsSources.length);
    expect(new Set(newsSources.map((s) => s.feedUrl.toLowerCase())).size).toBe(newsSources.length);
  });

  it('todo feed passa na validação anti-SSRF (https, host público) e o site-base é https', () => {
    for (const s of newsSources) {
      expect(() => assertSafeFeedUrl(s.feedUrl)).not.toThrow();
      expect(s.baseUrl.startsWith('https://')).toBe(true);
    }
  });

  it('frequência respeita o mínimo do banco (≥ 15 min) e não passa de 1 dia; há nota de licença e categoria', () => {
    for (const s of newsSources) {
      expect(s.minIntervalMinutes).toBeGreaterThanOrEqual(15);
      expect(s.minIntervalMinutes).toBeLessThanOrEqual(1440);
      expect(s.licenseNote.length).toBeGreaterThan(10);
      expect(s.category.length).toBeGreaterThan(1);
    }
  });

  it('o feed abandonado do G1 Ciência (último item em 2024) não voltou ao catálogo', () => {
    expect(newsSources.map((s) => s.slug)).not.toContain('g1-ciencia');
    expect(newsSources.map((s) => s.feedUrl).join(' ')).not.toMatch(/ciencia-e-saude/);
  });
});
