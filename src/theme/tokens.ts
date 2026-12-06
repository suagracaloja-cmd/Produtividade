/** Tokens do design system OLVE: oliva/verde-floresta + creme. Contrastes verificados (≥ 4.5:1 para texto). */
export const lightColors = {
  bg: '#F6F4EE',
  surface: '#FFFFFF',
  surfaceAlt: '#EFEDE4',
  hero: '#0E3B2E',          // cartão de destaque
  onHero: '#F6F4EE',
  onHeroMuted: '#B9CDBF',
  text: '#14231C',
  textMuted: '#55655C',
  border: '#E1DED3',
  primary: '#0E3B2E',
  onPrimary: '#F6F4EE',
  accent: '#CDE88A',        // lima
  onAccent: '#0E3B2E',
  success: '#2D7A4B',
  successBg: '#E3F1E7',
  warning: '#8A5A12',
  warningBg: '#FBF0D9',
  danger: '#A63A2B',
  dangerBg: '#F8E2DE',
  info: '#245F7F',
  infoBg: '#E0EEF5',
  overlay: 'rgba(14,35,28,0.45)',
};
export type ThemeColors = typeof lightColors;

export const darkColors: ThemeColors = {
  bg: '#0B1612',
  surface: '#12221B',
  surfaceAlt: '#183029',
  hero: '#1A3A2E',
  onHero: '#EAF1EC',
  onHeroMuted: '#9FB8AA',
  text: '#EAF1EC',
  textMuted: '#9DB0A5',
  border: '#223B31',
  primary: '#CDE88A',
  onPrimary: '#0E2A20',
  accent: '#CDE88A',
  onAccent: '#0E2A20',
  success: '#7CCB98',
  successBg: '#16302A',
  warning: '#E3B966',
  warningBg: '#33290F',
  danger: '#F09A8B',
  dangerBg: '#3A1D19',
  info: '#8CC4E0',
  infoBg: '#16303D',
  overlay: 'rgba(0,0,0,0.6)',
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
