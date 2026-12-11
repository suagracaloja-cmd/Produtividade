import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Badge, Card, Chip, EmptyState, ErrorState, Icon, Loading, ProgressBar, Screen, Text } from '@/components/ui';
import { useLearningState } from '@/features/learning/hooks';
import { ToolsGrid } from '@/features/tools/ToolsGrid';
import { formatMinutes } from '@/lib/format';

const DIFFICULTY = { beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' } as const;

export default function Learn() {
  const learning = useLearningState();
  const [academyId, setAcademyId] = useState<string | null>(null);
  const catalog = learning.catalog.data;

  const courses = useMemo(() => (catalog?.courses ?? []).filter((c) => !academyId || c.academy_id === academyId), [catalog, academyId]);
  if (learning.isLoading) return <Loading label="Carregando cursos…" />;
  if (learning.error || !catalog) return <ErrorState error={learning.error} onRetry={() => void learning.refetch()} />;
  const academyById = new Map(catalog.academies.map((a) => [a.id, a]));
  const academy = academyId ? academyById.get(academyId) : null;

  return (
    <Screen tabs testID="learn" refreshing={learning.catalog.isRefetching} onRefresh={() => void learning.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Aprender</Text>
        <Text color="textMuted">Trilhas completas, do zero ao avançado. Cada aula tem exercícios e o progresso só avança com prática.</Text>
      </View>
      <Card onPress={() => router.push('/search')} accessibilityLabel="Buscar cursos e aulas" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID="open-search">
        <Icon name="search-outline" color="primary" />
        <Text color="textMuted" style={{ flex: 1 }}>Buscar cursos e aulas…</Text>
      </Card>
      <ToolsGrid compact />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8 }} accessibilityRole="tablist">
        <Chip label="Todas" selected={!academyId} onPress={() => setAcademyId(null)} testID="academy-all" />
        {catalog.academies.map((a) => <Chip key={a.id} label={a.name} selected={academyId === a.id} onPress={() => setAcademyId(a.id)} testID={`academy-${a.slug}`} />)}
      </ScrollView>
      {academy ? <Text variant="bodySmall" color="textMuted">{academy.description}</Text> : null}

      {courses.length === 0 ? (
        <EmptyState icon="library-outline" title="Nenhum curso publicado aqui" message="Esta academia ainda não tem cursos publicados. Veja as outras academias enquanto isso." actionLabel="Ver todas" onAction={() => setAcademyId(null)} />
      ) : courses.map((c) => {
        const p = learning.courseProgress(c.id);
        const enrolled = learning.enrollments.data?.some((e) => e.course_id === c.id);
        return (
          <Card key={c.id} onPress={() => router.push(`/course/${c.id}`)} accessibilityLabel={`${c.title}. ${p?.percent ?? 0}% concluído`} style={{ gap: 8 }} testID={`course-${c.slug}`}>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              <Badge label={academyById.get(c.academy_id)?.name ?? ''} tone="info" />
              <Badge label={DIFFICULTY[c.difficulty]} />
              {enrolled ? <Badge label="Matriculado" tone="success" /> : null}
            </View>
            <Text variant="heading">{c.title}</Text>
            <Text variant="bodySmall" color="textMuted" numberOfLines={3}>{c.description}</Text>
            <Text variant="caption" color="textMuted">{p?.lessonsTotal ?? 0} aulas · {formatMinutes(c.estimated_minutes)}</Text>
            {enrolled && p ? <ProgressBar value={p.percent} label={`${c.title}: ${p.percent}% concluído`} /> : null}
          </Card>
        );
      })}
    </Screen>
  );
}
