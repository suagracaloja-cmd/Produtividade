import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Card, Icon, SectionHeader, Text } from '@/components/ui';
import { TOOLS } from './tools';

export function ToolsGrid({ title = 'Ferramentas de estudo' }: { title?: string }) {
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
