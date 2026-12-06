import React from 'react';
import { View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Badge, Card, EmptyState, QueryState, Screen, Text } from '@/components/ui';
import { usePrompts, useSubmissions } from '@/features/practice/hooks';
import type { PracticePrompt } from '@/types/db';

const LEVEL = ['', 'Fácil', 'Médio', 'Desafio'];

export default function PracticeList() {
  const { kind } = useLocalSearchParams<{ kind: PracticePrompt['kind'] }>();
  const k: PracticePrompt['kind'] = kind === 'communication_lab' ? 'communication_lab' : 'interview';
  const prompts = usePrompts(k);
  const submissions = useSubmissions();
  const done = new Set((submissions.data ?? []).map((s) => s.prompt_id));
  return (
    <Screen testID="practice-list">
      <Stack.Screen options={{ title: k === 'interview' ? 'Simulador de entrevista' : 'Laboratório de comunicação' }} />
      <QueryState query={prompts} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="chatbubbles-outline" title="Sem exercícios" message="Os exercícios de prática ainda não estão disponíveis neste ambiente. Quem administra o app precisa carregar o conteúdo." />}>
        {(list) => (
          <View style={{ gap: 12 }}>
            {list.map((p) => (
              <Card key={p.id} onPress={() => router.push(`/practice/prompt/${p.id}`)} accessibilityLabel={p.title} style={{ gap: 6 }} testID={`prompt-${p.slug}`}>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  <Badge tone="info" label={p.language === 'en' ? 'English' : 'Português'} />
                  <Badge label={LEVEL[p.difficulty] ?? ''} />
                  {done.has(p.id) ? <Badge tone="success" label="Já praticado" /> : null}
                </View>
                <Text variant="heading">{p.title}</Text>
                <Text variant="bodySmall" color="textMuted" numberOfLines={2}>{p.prompt}</Text>
              </Card>
            ))}
          </View>
        )}
      </QueryState>
    </Screen>
  );
}
