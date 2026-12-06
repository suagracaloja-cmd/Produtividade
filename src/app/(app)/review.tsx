import React, { useState } from 'react';
import { View } from 'react-native';
import { Stack, router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { Banner, Button, Card, EmptyState, ErrorState, Loading, Markdown, ProgressBar, Screen, Text } from '@/components/ui';
import { ExerciseCard } from '@/features/learning/ExerciseCard';
import { useCatalog, useExercises, useLesson } from '@/features/learning/hooks';
import { useDueReviews } from '@/features/planning/hooks';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { learningService } from '@/services/learning';
import { planningService } from '@/services/planning';
import type { ReviewItem } from '@/types/db';

const QUALITY = [
  { q: 1, label: 'Esqueci', hint: 'volta amanhã' },
  { q: 3, label: 'Difícil', hint: 'lembrei com esforço' },
  { q: 4, label: 'Bom', hint: 'lembrei bem' },
  { q: 5, label: 'Fácil', hint: 'sem hesitar' },
] as const;

export default function ReviewScreen() {
  const due = useDueReviews();
  const qc = useQueryClient();
  const [index, setIndex] = useState(0);
  const [reviewed, setReviewed] = useState(0);

  if (due.isLoading) return <Loading label="Buscando revisões…" />;
  if (due.isError) return <ErrorState error={due.error} onRetry={() => void due.refetch()} />;
  const items = due.data ?? [];
  const item = items[index];

  if (!item) {
    return (
      <Screen testID="review-empty">
        <Stack.Screen options={{ title: 'Revisão' }} />
        <EmptyState icon="checkmark-done-outline" title={reviewed ? 'Revisão concluída!' : 'Nada para revisar agora'} message={reviewed ? `Você revisou ${reviewed} ${reviewed === 1 ? 'aula' : 'aulas'}. As próximas datas foram reagendadas conforme o seu desempenho.` : 'Quando você concluir aulas, elas voltam aqui no momento certo para fixar o conteúdo.'} actionLabel="Voltar ao início" onAction={() => router.replace('/')} />
      </Screen>
    );
  }
  return (
    <Screen testID="review">
      <Stack.Screen options={{ title: `Revisão ${index + 1}/${items.length}` }} />
      <ProgressBar value={(index / items.length) * 100} label={`Revisão ${index + 1} de ${items.length}`} />
      <ReviewCard key={item.id} item={item} onGraded={() => { setReviewed((n) => n + 1); setIndex((i) => i + 1); void qc.invalidateQueries({ queryKey: qk.reviews }); void qc.invalidateQueries({ queryKey: ['dashboard'] }); }} />
    </Screen>
  );
}

function ReviewCard({ item, onGraded }: { item: ReviewItem; onGraded: () => void }) {
  const lesson = useLesson(item.lesson_id);
  const exercises = useExercises(item.lesson_id);
  const catalog = useCatalog();
  const [revealed, setRevealed] = useState(false);
  const [practiced, setPracticed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // um exercício auto-corrigível por revisão (o primeiro que o usuário errou antes seria ideal; aqui: o primeiro disponível)
  const exercise = exercises.data?.find((e) => ['multiple_choice', 'true_false', 'matching', 'problem_solving'].includes(e.exercise_type));
  const course = catalog.data?.courses.find((c) => c.id === catalog.data?.modules.find((m) => m.id === lesson.data?.module_id)?.course_id);

  if (lesson.isLoading || exercises.isLoading) return <Loading />;
  if (lesson.isError) return <ErrorState error={lesson.error} onRetry={() => void lesson.refetch()} />;
  const l = lesson.data!;

  async function grade(q: number) {
    setBusy(true); setError(null);
    try { await planningService.gradeReview(item.id, q); onGraded(); } catch (e) { setError(toAppError(e).message); setBusy(false); }
  }

  return (
    <View style={{ gap: 16 }}>
      <View style={{ gap: 4 }}>
        {course ? <Text variant="caption" color="textMuted">{course.title}</Text> : null}
        <Text variant="title">{l.title}</Text>
        <Text color="textMuted">Antes de olhar o resumo, tente lembrar os pontos principais desta aula.</Text>
      </View>

      {!revealed ? (
        <Button label="Mostrar resumo" variant="secondary" onPress={() => setRevealed(true)} testID="reveal" />
      ) : (
        <Card tone="alt" style={{ gap: 8 }}>
          {l.objectives.length > 0 ? <Text variant="label">Objetivos</Text> : null}
          {l.objectives.map((o, i) => <Text key={i} variant="bodySmall">• {o}</Text>)}
          {l.summary ? <Markdown source={l.summary} /> : null}
        </Card>
      )}

      {exercise ? (
        <ExerciseCard exercise={exercise} index={0} total={1} onSubmit={(a) => learningService.submitExercise(exercise.id, a, 'review')} onResult={() => setPracticed(true)} />
      ) : null}

      {error ? <Banner tone="danger" message={error} /> : null}
      {(practiced || !exercise) && revealed ? (
        <View style={{ gap: 8 }}>
          <Text variant="label">Como foi lembrar?</Text>
          {QUALITY.map((o) => <Button key={o.q} label={`${o.label} — ${o.hint}`} variant={o.q === 1 ? 'secondary' : 'primary'} onPress={() => grade(o.q)} disabled={busy} testID={`quality-${o.q}`} />)}
        </View>
      ) : <Text variant="caption" color="textMuted">{!revealed ? 'Mostre o resumo' : 'Responda o exercício'} para avaliar sua lembrança.</Text>}
    </View>
  );
}
