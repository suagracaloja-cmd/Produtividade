import React from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeProvider';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  /** reserva espaço para a barra de abas inferior */
  tabs?: boolean;
  footer?: React.ReactNode;
  testID?: string;
}

const MAX_WIDTH = 720;

export function Screen({ children, scroll = true, padded = true, refreshing, onRefresh, tabs, footer, testID }: ScreenProps) {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const content = (
    <View style={[styles.inner, padded && { paddingHorizontal: spacing.lg }, { paddingBottom: tabs ? spacing.xl : spacing.xxl + insets.bottom }]}>{children}</View>
  );
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} testID={testID}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingTop: spacing.md }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.primary} /> : undefined}
        >
          {content}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingTop: spacing.md }}>{content}</View>
      )}
      {footer ? <View style={[styles.footer, { backgroundColor: colors.bg, borderTopColor: colors.border, paddingBottom: Math.max(insets.bottom, spacing.md) }]}><View style={styles.footerInner}>{footer}</View></View> : null}
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  inner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', gap: 16, flexGrow: 1 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12, paddingHorizontal: 16 },
  footerInner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', gap: 8 },
});
