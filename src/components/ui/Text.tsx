import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { TextVariant, typography } from '@/theme/tokens';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: 'text' | 'textMuted' | 'primary' | 'onPrimary' | 'onHero' | 'onHeroMuted' | 'success' | 'danger' | 'warning' | 'info' | 'onAccent';
  align?: TextStyle['textAlign'];
}

export function Text({ variant = 'body', color = 'text', align, style, children, ...rest }: TextProps) {
  const { colors, fonts, scale } = useTheme();
  const t = typography[variant];
  return (
    <RNText
      maxFontSizeMultiplier={1.4}
      accessibilityRole={variant === 'display' || variant === 'title' ? 'header' : rest.accessibilityRole}
      {...rest}
      style={[{ color: colors[color], fontFamily: fonts[t.font], fontSize: t.size * scale, lineHeight: t.line * scale, textAlign: align }, style]}
    >
      {children}
    </RNText>
  );
}
