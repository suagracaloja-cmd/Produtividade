import React from 'react';
import { View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Badge, Banner, Button, Card, EmptyState, ErrorState, Icon, Loading, ProgressBar, Screen, SectionHeader, Text } from '@/components/ui';
import { useAssessment, useEnroll, useLearningState } from '@/features/learning/hooks';
import { orderedLessons } from '@/features/learning/progress';
import { formatMinutes } from '@/lib/format';
import { toAppError } from '@/lib/errors';

export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const learning = useLearningState();
  const enroll = useEnroll();
  const assessment = useAssessment(id);
  const catalog = learning.catalog.data;

  if (learning.isLoading) return <Loading />;
  if (learning.error || !catalog) return <ErrorState error={learning.error} onRetry={() => void learning.refetch()} />;
  const course = catalog.courses.find((c) => c.id === id);
  if (!course) return <EmptyState icon="alert-circle-outline" title="Curso não encontrado" message="Ele pode ter sido removido ou ainda não foi publicado." actionLabel="Voltar" onAction={() => router.back()} />;

  const p = learning.courseProgress(course.id)!;
  const enrolled = !!learning.enrollments.data?.some((e) => e.course_id === course.id);
  const done = new Set(learning.progress.data?.filter((x) => x.status === 'completed').map((x) => x.lesson_id));
  const started = new Set(learning.progress.data?.map((x) => x.lesson_id));
  const lessons = orderedLessons(catalog, course.id);
  const units = catalog.units.filter((u) => u.course_id === course.id).sort((a, b) => a.display_order - b.display_order);
  const modules = catalog.modules.filter((m) => m.course_id === course.id).sort((a, b) => a.display_order - b.display_order);
  const allDone = p.lessonsTotal > 0 && p.lessonsDone === p.lessonsTotal;

  const lessonRow = (l: (typeof lessons)[number]) => {
    const isDone = done.has(l.id);
    const isStarted = started.has(l.id);
    return (
      <Card key={l.id} onPress={() => router.push(`/lesson/${l.id}`)} accessibilityLabel={`${l.title}, ${isDone ? 'concluída' : isStarted ? 'em andamento' : 'não iniciada'}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }} testID={`lesson-${l.slug}`}>
        <Icon name={isDone ? 'checkmark-circle' : isStarted ? 'play-circle-outline' : 'ellipse-outline'} size={24} color={isDone ? 'success' : isStarted ? 'info' : 'textMuted'} />
        <View style={{ flex: 1 }}>
          <Text variant="label">{l.title}</Text>
          <Text variant="caption" color="textMuted">{formatMinutes(l.estimated_minutes)}</Text>
        </View>
        <Icon name="chevron-forward" color="textMuted" />
      </Card>
    );
  };

  return (
    <Screen
      testID="course"
      footer={
        enroll.error ? <Banner tone="danger" message={toAppError(enroll.error).message} /> :
        !enrolled ? <Button label="Matricular-me neste curso" onPress={() => enroll.mutate(course.id)} loading={enroll.isPending} testID="enroll" /> :
        p.nextLesson ? <Button label={p.started ? 'Continuar curso' : 'Começar curso'} onPress={() => router.push(`/lesson/${p.nextLesson!.id}`)} testID="continue-course" /> : undefined
      }
    >
      <Stack.Screen options={{ title: course.title }} />
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          <Badge label={course.difficulty === 'beginner' ? 'Iniciante' : course.difficulty === 'intermediate' ? 'Intermediário' : 'Avançado'} />
          <Badge label={`${p.lessonsTotal} aulas`} />
          <Badge label={formatMinutes(course.estimated_minutes)} />
          {enrolled ? <Badge label="Matriculado" tone="success" /> : null}
        </View>
        <Text variant="title">{course.title}</Text>
        <Text color="textMuted">{course.description}</Text>
        {enrolled ? <ProgressBar value={p.percent} label={`Progresso: ${p.percent}%`} /> : null}
        {enrolled ? <Text variant="caption" color="textMuted">{p.lessonsDone}/{p.lessonsTotal} aulas concluídas{p.minutesLeft ? ` · faltam ${formatMinutes(p.minutesLeft)}` : ''}</Text> : null}
      </View>

      {course.objectives.length > 0 ? (
        <Card style={{ gap: 6 }}>
          <Text variant="heading">O que você vai aprender</Text>
          {course.objectives.map((o, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 8 }}><Icon name="checkmark" size={18} color="success" /><Text variant="bodySmall" style={{ flex: 1 }}>{o}</Text></View>
          ))}
        </Card>
      ) : null}

      <SectionHeader title="Conteúdo" />
      {units.length > 0 ? units.map((u) => (
        <View key={u.id} style={{ gap: 8 }}>
          <Text variant="label">{u.title}</Text>
          {u.description ? <Text variant="caption" color="textMuted">{u.description}</Text> : null}
          {modules.filter((m) => m.unit_id === u.id).map((m) => (
            <View key={m.id} style={{ gap: 6 }}>
              <Text variant="caption" color="textMuted">Módulo: {m.title}</Text>
              {catalog.lessons.filter((l) => l.module_id === m.id).sort((a, b) => a.display_order - b.display_order).map(lessonRow)}
            </View>
          ))}
        </View>
      )) : lessons.map(lessonRow)}

      {assessment.data ? (
        <Card tone="alt" style={{ gap: 8 }}>
          <Text variant="heading">{assessment.data.title}</Text>
          {assessment.data.description ? <Text variant="bodySmall" color="textMuted">{assessment.data.description}</Text> : null}
          <Text variant="caption" color="textMuted">{assessment.data.questions_json.length} questões · aprovação a partir de {Math.round(assessment.data.passing_score * 100)}%</Text>
          {!allDone ? <Text variant="caption" color="warning">Recomendado: conclua as aulas antes de fazer a avaliação final.</Text> : null}
          <Button label="Fazer avaliação final" variant="secondary" onPress={() => router.push(`/assessment/${course.id}`)} testID="start-assessment" />
        </Card>
      ) : null}
    </Screen>
  );
}
