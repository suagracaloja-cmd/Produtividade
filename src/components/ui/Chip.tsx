import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { Icon, IconName } from './Icon';
import { Text } from './Text';

export function Chip({ label, selected, onPress, icon, testID }: { label: string; selected?: boolean; onPress?: () => void; icon?: IconName; testID?: string }) {
  const { colors, radius } = useTheme();
  const content = (
    <>
      {icon ? <Icon name={icon} size={15} color={selected ? 'onPrimary' : 'textMuted'} /> : null}
      <Text variant="caption" color={selected ? 'onPrimary' : 'text'}>{label}</Text>
    </>
  );
  const style = [styles.chip, { borderRadius: radius.pill, backgroundColor: selected ? colors.primary : colors.surface, borderColor: selected ? colors.primary : colors.border }];
  if (!onPress) return <View style={style}>{content}</View>;
  return (
    <Pressable testID={testID} onPress={onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: !!selected }} style={style} hitSlop={6}>
      {content}
    </Pressable>
  );
}

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' }) {
  const { colors, radius } = useTheme();
  const map = {
    neutral: { bg: colors.surfaceAlt, fg: 'textMuted' as const },
    success: { bg: colors.successBg, fg: 'success' as const },
    warning: { bg: colors.warningBg, fg: 'warning' as const },
    danger: { bg: colors.dangerBg, fg: 'danger' as const },
    info: { bg: colors.infoBg, fg: 'info' as const },
  }[tone];
  return (
    <View style={{ backgroundColor: map.bg, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' }}>
      <Text variant="caption" color={map.fg}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({ chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, minHeight: 36, borderWidth: 1 } });
