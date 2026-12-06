import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '@/theme/ThemeProvider';
import { Text } from './Text';

export function ProgressBar({ value, tone = 'primary', height = 8, label }: { value: number; tone?: 'primary' | 'accent'; height?: number; label?: string }) {
  const { colors } = useTheme();
  const v = Math.max(0, Math.min(100, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Progresso'}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v) }}
      style={[styles.track, { height, backgroundColor: colors.border, borderRadius: height }]}
    >
      <View style={{ width: `${v}%`, height, borderRadius: height, backgroundColor: tone === 'accent' ? colors.accent : colors.primary }} />
    </View>
  );
}

export function ProgressRing({ value, size = 96, stroke = 10, caption, onDark }: { value: number; size?: number; stroke?: number; caption?: string; onDark?: boolean }) {
  const { colors } = useTheme();
  const v = Math.max(0, Math.min(100, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <View
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
      accessibilityRole="progressbar"
      accessibilityLabel={caption ?? 'Progresso'}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v) }}
    >
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={onDark ? 'rgba(255,255,255,0.18)' : colors.border} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={r} stroke={colors.accent} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={`${c} ${c}`} strokeDashoffset={c * (1 - v / 100)} rotation={-90} originX={size / 2} originY={size / 2}
        />
      </Svg>
      <Text variant="heading" color={onDark ? 'onHero' : 'text'}>{Math.round(v)}%</Text>
    </View>
  );
}
const styles = StyleSheet.create({ track: { overflow: 'hidden', width: '100%' } });
