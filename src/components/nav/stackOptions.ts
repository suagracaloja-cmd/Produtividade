import { useMemo } from 'react';
import { useTheme } from '@/theme/ThemeProvider';

/** Opções de cabeçalho padronizadas para telas empilhadas. */
export function useStackOptions() {
  const { colors, fonts } = useTheme();
  return useMemo(() => ({
    headerShown: true,
    headerStyle: { backgroundColor: colors.bg },
    headerTintColor: colors.text,
    headerTitleStyle: { fontFamily: fonts.semibold, color: colors.text },
    headerShadowVisible: false,
    headerBackTitle: 'Voltar',
    contentStyle: { backgroundColor: colors.bg },
  }), [colors, fonts]);
}
