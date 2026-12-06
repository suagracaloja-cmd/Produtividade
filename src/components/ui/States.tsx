import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { toAppError } from '@/lib/errors';
import { useTheme } from '@/theme/ThemeProvider';
import { Button } from './Button';
import { Icon, IconName } from './Icon';
import { Text } from './Text';

export function Loading({ label = 'Carregando…' }: { label?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.center} accessibilityRole="progressbar" accessibilityLabel={label} testID="loading">
      <ActivityIndicator color={colors.primary} />
      <Text variant="bodySmall" color="textMuted">{label}</Text>
    </View>
  );
}

export function EmptyState({ icon = 'albums-outline', title, message, actionLabel, onAction }: { icon?: IconName; title: string; message?: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <View style={styles.center} testID="empty-state">
      <Icon name={icon} size={34} color="textMuted" />
      <Text variant="heading" align="center">{title}</Text>
      {message ? <Text variant="bodySmall" color="textMuted" align="center">{message}</Text> : null}
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} fullWidth={false} variant="secondary" size="sm" /> : null}
    </View>
  );
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const e = toAppError(error);
  return (
    <View style={styles.center} accessibilityRole="alert" testID="error-state">
      <Icon name={e.code === 'network' ? 'cloud-offline-outline' : 'alert-circle-outline'} size={34} color="danger" />
      <Text variant="heading" align="center">{e.code === 'network' ? 'Sem conexão' : 'Não foi possível carregar'}</Text>
      <Text variant="bodySmall" color="textMuted" align="center">{e.message}</Text>
      {onRetry ? <Button label="Tentar novamente" onPress={onRetry} fullWidth={false} variant="secondary" size="sm" /> : null}
    </View>
  );
}

export function Skeleton({ height = 16, width = '100%' }: { height?: number; width?: number | `${number}%` }) {
  const { colors, radius } = useTheme();
  return <View style={{ height, width, borderRadius: radius.sm, backgroundColor: colors.surfaceAlt }} />;
}

export function Banner({ tone = 'info', title, message, children }: { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string; message?: string; children?: React.ReactNode }) {
  const { colors, radius } = useTheme();
  const map = {
    info: { bg: colors.infoBg, fg: 'info' as const, icon: 'information-circle-outline' as IconName },
    success: { bg: colors.successBg, fg: 'success' as const, icon: 'checkmark-circle-outline' as IconName },
    warning: { bg: colors.warningBg, fg: 'warning' as const, icon: 'warning-outline' as IconName },
    danger: { bg: colors.dangerBg, fg: 'danger' as const, icon: 'alert-circle-outline' as IconName },
  }[tone];
  return (
    <View style={[styles.banner, { backgroundColor: map.bg, borderRadius: radius.md }]} accessibilityRole={tone === 'danger' ? 'alert' : undefined} accessibilityLiveRegion="polite">
      <Icon name={map.icon} size={20} color={map.fg} />
      <View style={{ flex: 1, gap: 4 }}>
        {title ? <Text variant="label" color={map.fg}>{title}</Text> : null}
        {message ? <Text variant="bodySmall" color="text">{message}</Text> : null}
        {children}
      </View>
    </View>
  );
}

interface QueryLike<T> { data: T | undefined; isLoading: boolean; isError: boolean; error: unknown; refetch: () => unknown }
/** Padroniza carregamento / erro / vazio / sucesso de qualquer consulta. */
export function QueryState<T>({ query, isEmpty, empty, children, loadingLabel }: {
  query: QueryLike<T>;
  isEmpty?: (data: T) => boolean;
  empty?: React.ReactNode;
  loadingLabel?: string;
  children: (data: T) => React.ReactNode;
}) {
  if (query.isLoading) return <Loading label={loadingLabel} />;
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  if (query.data === undefined) return <Loading label={loadingLabel} />;
  if (isEmpty?.(query.data)) return <>{empty}</>;
  return <>{children(query.data)}</>;
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text variant="heading" accessibilityRole="header">{title}</Text>
      {action && onAction ? <Button label={action} onPress={onAction} variant="ghost" size="sm" fullWidth={false} /> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 36, paddingHorizontal: 16 },
  banner: { flexDirection: 'row', gap: 10, padding: 14, alignItems: 'flex-start' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
