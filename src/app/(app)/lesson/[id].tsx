import React, { useEffect, useState } from 'react';
import {View} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Badge, Banner, Button, Card, EmptyState, ErrorState, Icon, Loading, Markdown, Screen, SectionHeader, Text } from '@/components/ui';
import { ExerciseCard } from '@/features/learning/ExerciseCard';
import { VideoLessons } from '@/features/learning/VideoLessons';
import { useCatalog, useExercises, useInvalidateLearning, useLesson, useLessonProgress } from '@/features/learning/hooks';
import { orderedLessons } from '@/features/learning/progress';
import { useStudyTimer } from '@/features/learning/useStudyTimer';
import { formatMinutes } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { learningService } from '@/services/learning';
import type { CompleteLessonResult, ExerciseFeedback } from '@/types/db';
import { openExternal } from '@/lib/external-link';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = useLesson(id);
  const exercises = useExercises(id);
  const catalog = useCatalog();
  const progress = useLessonProgress();
  const invalidate = useInvalidateLearning();
  const [result, setResult] = useState<CompleteLessonResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [answered, setAnswered] = useState<Record<string, ExerciseFeedback>>({});

  const module_ = catalog.data?.modules.find((m) => m.id === lesson.data?.module_id);
  const course = catalog.data?.courses.find((c) => c.id === module_?.course_id);
  const academy = catalog.data?.academies.find((a) => a.id === course?.academy_id);
  const isDone = !!progress.data?.some((p) => p.lesson_id === id && p.status === 'completed') || result?.completed === true;

  // abrir a aula registra "em andamento" (nunca "concluída") e matricula no curso
  useEffect(() => {
    if (!id) return;
    learningService.startLesson(id).then(() => invalidate()).catch(() => { /* não bloqueia a leitura */ });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useStudyTimer({ category: academy?.slug, lessonId: id, enabled: !!academy });

  if (lesson.isLoading || exercises.isLoading) return <Loading label="Abrindo a aula…" />;
  if (lesson.isError) return <ErrorState error={lesson.error} onRetry={() => void lesson.refetch()} />;
  const l = lesson.data!;
  const list = exercises.data ?? [];

  const next = catalog.data && course ? (() => {
    const all = orderedLessons(catalog.data, course.id);
    return all[all.findIndex((x) => x.id === id) + 1] ?? null;
  })() : null;

  async function complete() {
    setBusy(true); setError(null);
    try { setResult(await learningService.completeLesson(id)); await invalidate(); } catch (e) { setError(toAppError(e).message); } finally { setBusy(false); }
  }

  return (
    <Screen testID="lesson">
      <Stack.Screen options={{ title: 'Aula' }} />
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          {course ? <Badge label={course.title} tone="info" /> : null}
          <Badge label={formatMinutes(l.estimated_minutes)} />
          {isDone ? <Badge label="Concluída" tone="success" /> : null}
        </View>
        <Text variant="title">{l.title}</Text>
      </View>

      {l.objectives.length > 0 ? (
        <Card tone="alt" style={{ gap: 6 }}>
          <Text variant="label">Objetivos da aula</Text>
          {l.objectives.map((o, i) => <View key={i} style={{ flexDirection: 'row', gap: 8 }}><Icon name="flag-outline" size={16} color="primary" /><Text variant="bodySmall" style={{ flex: 1 }}>{o}</Text></View>)}
          {l.prerequisites.length > 0 ? <Text variant="caption" color="textMuted">Pré-requisitos: {l.prerequisites.join('; ')}</Text> : null}
        </Card>
      ) : null}

      <VideoLessons lessonSlug={l.slug} />

      <Markdown source={l.content} />
      {l.examples ? <><SectionHeader title="Exemplos" /><Markdown source={l.examples} /></> : null}
      {l.practical_application ? <><SectionHeader title="Na prática" /><Markdown source={l.practical_application} /></> : null}
      {l.summary ? <Card tone="alt" style={{ gap: 6 }}><Text variant="heading">Resumo</Text><Markdown source={l.summary} /></Card> : null}

      {l.references_json.length > 0 ? (
        <View style={{ gap: 6 }}>
          <SectionHeader title="Para ir além" />
          {l.references_json.map((r, i) => (
            <Text key={i} variant="bodySmall" color={r.url ? 'info' : 'textMuted'} accessibilityRole={r.url ? 'link' : undefined} onPress={r.url ? () => void openExternal(r.url) : undefined}>
              {r.title}{r.note ? ` — ${r.note}` : ''}
            </Text>
          ))}
        </View>
      ) : null}

      <SectionHeader title="Exercícios" />
      {exercises.isError ? <ErrorState error={exercises.error} onRetry={() => void exercises.refetch()} /> : null}
      {list.length === 0 && !exercises.isError ? <EmptyState icon="create-outline" title="Esta aula não tem exercícios" message="Você pode concluí-la diretamente." /> : null}
      {list.map((ex, i) => (
        <ExerciseCard key={ex.id} exercise={ex} index={i} total={list.length}
          onSubmit={(a) => learningService.submitExercise(ex.id, a)}
          onResult={(f) => { setAnswered((s) => ({ ...s, [ex.id]: f })); void invalidate(); }} />
      ))}

      {error ? <Banner tone="danger" message={error} /> : null}
      {result && !result.completed ? (
        <Banner tone="warning" title="Falta um pouco de prática" message={`Acerte pelo menos ${result.required} dos ${result.total} exercícios corrigidos automaticamente (você acertou ${result.correct}). Releia o trecho e tente de novo.`} />
      ) : null}
      {result?.completed ? (
        <Banner tone="success" title="Aula concluída!" message={`${result.lessons_done} de ${result.lessons_total} aulas do curso. Uma revisão foi agendada para amanhã.`} />
      ) : null}

      {!isDone ? (
        <Button label="Concluir aula" onPress={complete} loading={busy} testID="complete-lesson"
          accessibilityHint="A aula só é concluída se você acertar pelo menos 60% dos exercícios corrigidos automaticamente" />
      ) : next ? (
        <Button label="Próxima aula" onPress={() => router.replace(`/lesson/${next.id}`)} testID="next-lesson" />
      ) : course ? (
        <Button label="Voltar ao curso" variant="secondary" onPress={() => router.replace(`/course/${course.id}`)} />
      ) : null}
      {Object.keys(answered).length > 0 && !isDone ? <Text variant="caption" color="textMuted" align="center">{Object.keys(answered).length} de {list.length} exercícios respondidos</Text> : null}
    </Screen>
  );
}
