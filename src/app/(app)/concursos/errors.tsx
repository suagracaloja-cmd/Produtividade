import React from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Badge, Button, Card, EmptyState, QueryState, Screen, Text } from '@/components/ui';
import { useErrorNotebook } from '@/features/exams/hooks';
import { formatShortDate } from '@/lib/format';
import { DISCIPLINES } from '@/services/exams';

export default function ErrorNotebook() {
  const { targetId } = useLocalSearchParams<{ targetId?: string }>();
  const notebook = useErrorNotebook(targetId ?? null);
  return (
    <Screen testID="error-notebook" refreshing={notebook.isRefetching} onRefresh={() => void notebook.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Caderno de erros</Text>
        <Text color="textMuted">Questões que você errou na última tentativa. Refaça até acertar: acertou, ela sai do caderno.</Text>
      </View>
      <QueryState query={notebook} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="happy-outline" title="Caderno vazio" message="Você não tem questões erradas pendentes. Quando errar uma questão, ela aparece aqui para revisão." actionLabel="Praticar questões" onAction={() => router.replace('/concursos')} />}>
        {(rows) => (
          <View style={{ gap: 12 }}>
            <Button label={`Refazer ${Math.min(rows.length, 15)} ${rows.length === 1 ? 'questão' : 'questões'}`} icon="refresh" onPress={() => router.push({ pathname: '/concursos/practice', params: { ids: rows.slice(0, 15).map((r) => r.id).join(','), mode: 'practice', count: '15', ...(targetId ? { targetId } : {}) } })} testID="redo-errors" />
            {rows.map((r) => (
              <Card key={r.id} style={{ gap: 6 }} testID={`error-${r.id}`}>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  <Badge tone="info" label={DISCIPLINES[r.discipline_key] ?? r.discipline_key} />
                  <Badge tone="danger" label={`${r.wrong_count} ${r.wrong_count === 1 ? 'erro' : 'erros'}`} />
                </View>
                <Text variant="bodySmall">{r.statement}</Text>
                <Text variant="caption" color="textMuted">Última tentativa: {formatShortDate(r.last_attempted_at)} · você marcou {r.last_selected.toUpperCase()}</Text>
              </Card>
            ))}
          </View>
        )}
      </QueryState>
    </Screen>
  );
}
