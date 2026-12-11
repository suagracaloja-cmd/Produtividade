import { darkColors, lightColors, ThemeColors } from '../tokens';

/** Luminância relativa WCAG 2.x de '#RRGGBB'. */
function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// pares texto/fundo que o app realmente usa (Text, Button, Badge, Banner, Card, abas)
const PARES: [keyof ThemeColors, keyof ThemeColors][] = [
  ['text', 'bg'], ['text', 'surface'], ['text', 'surfaceAlt'],
  ['textMuted', 'bg'], ['textMuted', 'surface'], ['textMuted', 'surfaceAlt'],
  ['onHero', 'hero'], ['onHeroMuted', 'hero'],
  ['onPrimary', 'primary'], ['onAccent', 'accent'],
  ['primary', 'bg'], ['primary', 'surface'],
  ['info', 'bg'], ['info', 'surface'], ['info', 'infoBg'],
  ['success', 'successBg'], ['warning', 'warningBg'], ['danger', 'dangerBg'],
  ['success', 'surface'], ['danger', 'surface'],
];

describe.each([['claro (maré)', lightColors], ['escuro (mar profundo)', darkColors]] as const)('contraste do tema %s', (_nome, cores) => {
  it.each(PARES)('%s sobre %s ≥ 4,5:1', (fg, bg) => {
    expect(ratio(cores[fg] as string, cores[bg] as string)).toBeGreaterThanOrEqual(4.5);
  });
  it('o fundo é realmente azul (canal azul domina)', () => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt((cores.hero as string).slice(i, i + 2), 16));
    expect(b).toBeGreaterThan(r + 30);
    expect(b).toBeGreaterThan(g);
  });
});
