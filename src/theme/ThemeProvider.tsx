import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { usePrefs } from '@/stores/prefs';
import { darkColors, fonts, lightColors, radius, spacing, textScales, ThemeColors } from './tokens';

interface Theme {
  colors: ThemeColors;
  scheme: 'light' | 'dark';
  spacing: typeof spacing;
  radius: typeof radius;
  fonts: typeof fonts;
  scale: number;
}
const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const pref = usePrefs((s) => s.theme);
  const size = usePrefs((s) => s.textSize);
  const scheme: 'light' | 'dark' = pref === 'system' ? (system === 'dark' ? 'dark' : 'light') : pref;
  const value = useMemo<Theme>(
    () => ({ colors: scheme === 'dark' ? darkColors : lightColors, scheme, spacing, radius, fonts, scale: textScales[size] }),
    [scheme, size],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const t = useContext(ThemeContext);
  if (!t) throw new Error('useTheme deve ser usado dentro de <ThemeProvider>');
  return t;
}
