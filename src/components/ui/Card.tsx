import React from 'react';
import { Pressable, StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

interface CardProps extends ViewProps {
  tone?: 'surface' | 'hero' | 'alt';
  onPress?: () => void;
  padded?: boolean;
  accessibilityLabel?: string;
}

export function Card({ tone = 'surface', onPress, padded = true, style, children, accessibilityLabel, ...rest }: CardProps) {
  const { colors, radius } = useTheme();
  const bg = tone === 'hero' ? colors.hero : tone === 'alt' ? colors.surfaceAlt : colors.surface;
  const base = [styles.card, { backgroundColor: bg, borderRadius: radius.lg, borderColor: tone === 'hero' ? colors.hero : colors.border }, padded && styles.padded, style];
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} testID={rest.testID} style={({ pressed }) => [base, { opacity: pressed ? 0.9 : 1 }]}>
        {children}
      </Pressable>
    );
  }
  return <View {...rest} style={base}>{children}</View>;
}
const styles = StyleSheet.create({ card: { borderWidth: StyleSheet.hairlineWidth }, padded: { padding: 16 } });
