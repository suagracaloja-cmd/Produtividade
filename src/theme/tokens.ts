/**
 * Tokens do design system OLVE: azul-marinho (azul do mar) com acento água-marinha.
 * Contrastes de texto verificados (≥ 4,5:1) por src/theme/__tests__/contrast.test.ts.
 */
export const lightColors = {
  bg: '#EAF2F9',
  surface: '#FFFFFF',
  surfaceAlt: '#DCE8F3',
  hero: '#0A2F57',          // cartão de destaque: azul-marinho
  onHero: '#F2F8FF',
  onHeroMuted: '#B3CDE6',
  text: '#0B2036',
  textMuted: '#455F7A',
  border: '#C3D5E6',
  primary: '#0A3D73',
  onPrimary: '#F2F8FF',
  accent: '#4CC9F0',        // água clara
  onAccent: '#062B45',
  success: '#13744A',
  successBg: '#DDF3E8',
  warning: '#8A5A12',
  warningBg: '#FBF0D9',
  danger: '#A63A2B',
  dangerBg: '#F8E2DE',
  info: '#0B5A8E',
  infoBg: '#D6E8F7',
  overlay: 'rgba(5,20,38,0.5)',
};
export type ThemeColors = typeof lightColors;

/** Tema padrão: mar profundo. */
export const darkColors: ThemeColors = {
  bg: '#04101D',
  surface: '#0A1F35',
  surfaceAlt: '#102A45',
  hero: '#0D4F85',
  onHero: '#F2F8FF',
  onHeroMuted: '#B4D3EE',
  text: '#E6F0FA',
  textMuted: '#93ACC4',
  border: '#1B3F63',
  primary: '#4DA8FF',
  onPrimary: '#04182B',
  accent: '#3FE0D0',
  onAccent: '#03232A',
  success: '#58D6A0',
  successBg: '#0C3028',
  warning: '#F2C46D',
  warningBg: '#352A10',
  danger: '#FF9A94',
  dangerBg: '#3B1B20',
  info: '#82C8FF',
  infoBg: '#0F3352',
  overlay: 'rgba(2,10,20,0.7)',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radius = { sm: 8, md: 12, lg: 18, xl: 24, pill: 999 } as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  serif: 'Fraunces_600SemiBold',
} as const;

export type TextVariant = 'display' | 'title' | 'heading' | 'body' | 'bodySmall' | 'caption' | 'label' | 'mono';
export const typography: Record<TextVariant, { size: number; line: number; font: keyof typeof fonts; weight?: '400' | '500' | '600' | '700' }> = {
  display: { size: 32, line: 38, font: 'serif' },
  title: { size: 24, line: 30, font: 'serif' },
  heading: { size: 18, line: 24, font: 'semibold' },
  body: { size: 16, line: 25, font: 'regular' },
  bodySmall: { size: 14, line: 21, font: 'regular' },
  caption: { size: 12.5, line: 17, font: 'medium' },
  label: { size: 14, line: 18, font: 'semibold' },
  mono: { size: 13.5, line: 20, font: 'regular' },
};

export const textScales = { normal: 1, large: 1.15, xlarge: 1.3 } as const;
export type TextSize = keyof typeof textScales;
export type ThemePref = 'system' | 'light' | 'dark';
export const MIN_TOUCH = 44;
