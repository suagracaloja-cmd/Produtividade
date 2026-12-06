import React, { useMemo } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Badge, Button, Card, EmptyState, ErrorState, Icon, Loading, Screen, SectionHeader, Text } from '@/components/ui';
import { describeEvent, groupByDay } from '@/features/history/describe';
import { useHistory } from '@/features/history/hooks';
import { useCatalog } from '@/features/learning/hooks';
import type { HistoryEvent } from '@/types/db';

const TONE_ICON = { success: 'success', warning: 'warning', info: 'primary', neutral: 'textMuted' } as const;

/** Histórico de aprendizagem: aulas concluídas, exercícios, avaliações e sessões de estudo — só do próprio usuário. */
export default function History() {
  const h = useHistory();
  const catalog = useCatalog();
  const courseTitle = useMemo(() => new Map((catalog.data?.courses ?? []).map((c) => [c.id, c.title])), [catalog.data]);
  const events = useMemo(() => (h.data?.pages ?? []).flat(), [h.data]);
  const days = useMemo(() => groupByDay(events), [events]);

  if (h.isLoading) return <Loading label="Carregando seu histórico…" />;
  if (h.isError && events.length === 0) return <ErrorState error={h.error} onRetry={() => void h.refetch()} />;

  const open = (e: HistoryEvent) => {
    if (e.kind === 'lesson_completed') router.push(`/lesson/${e.ref_id}`);
    else if (e.course_id) router.push(`/course/${e.course_id}`);
  };

  return (
    <Screen testID="history" refreshing={h.isRefetching && !h.isFetchingNextPage} onRefresh={() => void h.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Seu histórico</Text>
        <Text color="textMuted">Tudo o que você estudou, em ordem. Só você vê estes dados.</Text>
      </View>
      {events.length === 0 ? (
        <EmptyState icon="time-outline" title="Nada por aqui ainda" message="Quando você concluir uma aula, resolver um exercício ou registrar uma sessão de estudo, ela aparece nesta linha do tempo." actionLabel="Ir para os cursos" onAction={() => router.push('/learn')} />
      ) : (
        days.map((d) => (
          <View key={d.day} style={{ gap: 8 }}>
            <SectionHeader title={d.label} />
            {d.items.map((e, i) => {
              const v = describeEvent(e);
              const course = e.course_id ? courseTitle.get(e.course_id) : null;
              return (
                <Card key={`${e.kind}-${e.ref_id}-${e.occurred_at}-${i}`} onPress={e.kind === 'study_session' ? undefined : () => open(e)} accessibilityLabel={`${v.label}. ${v.title}. ${v.subtitle}`} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }} testID={`history-${e.kind}`}>
                  <Icon name={v.icon} color={TONE_ICON[v.tone]} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text variant="label">{v.label}</Text>
                    <Text variant="bodySmall" numberOfLines={2}>{v.title}</Text>
                    <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                      <Badge label={v.subtitle} tone={v.tone === 'neutral' ? 'neutral' : v.tone} />
                      {course ? <Text variant="caption" color="textMuted" numberOfLines={1}>{course}</Text> : null}
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        ))
      )}
      {h.hasNextPage ? <Button label="Carregar mais" variant="secondary" loading={h.isFetchingNextPage} onPress={() => void h.fetchNextPage()} testID="history-more" /> : null}
      {h.isError && events.length > 0 ? <Text variant="caption" color="danger" accessibilityRole="alert">Não foi possível carregar mais. Tente de novo.</Text> : null}
    </Screen>
  );
}
