import React from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Card, Icon, SectionHeader, Text } from '@/components/ui';
import { TOOLS } from './tools';

/** `compact`: faixa horizontal de atalhos (topo da aba Aprender). Sem `compact`: lista completa com descrições. */
export function ToolsGrid({ title = 'Ferramentas de estudo', compact }: { title?: string; compact?: boolean }) {
  if (compact) {
    return (
      <View style={{ gap: 8 }} testID="tools-strip">
        <SectionHeader title={title} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 10 }}>
          {TOOLS.map((t) => (
            <Card key={t.key} onPress={() => router.push(t.route)} accessibilityLabel={`${t.title}. ${t.description}`} style={{ width: 132, gap: 8, padding: 12 }} testID={`tool-${t.key}`}>
              <Icon name={t.icon} color="primary" />
              <Text variant="label" numberOfLines={2}>{t.title}</Text>
            </Card>
          ))}
        </ScrollView>
      </View>
    );
  }
  return (
    <View style={{ gap: 8 }} testID="tools-grid">
      <SectionHeader title={title} />
      {TOOLS.map((t) => (
        <Card key={t.key} onPress={() => router.push(t.route)} accessibilityLabel={`${t.title}. ${t.description}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID={`tool-${t.key}`}>
          <Icon name={t.icon} color="primary" />
          <View style={{ flex: 1 }}>
            <Text variant="label">{t.title}</Text>
            <Text variant="caption" color="textMuted">{t.description}</Text>
          </View>
          <Icon name="chevron-forward" size={18} color="textMuted" />
        </Card>
      ))}
    </View>
  );
}
