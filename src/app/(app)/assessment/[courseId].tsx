import React, { useState } from 'react';
import { View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Banner, Button, Card, EmptyState, ErrorState, Loading, Markdown, ProgressBar, Screen, Text } from '@/components/ui';
import { AnswerInput } from '@/features/learning/ExerciseCard';
import { AnswerState, buildAnswer } from '@/features/learning/answers';
import { useAssessment, useInvalidateLearning } from '@/features/learning/hooks';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { learningService } from '@/services/learning';
import { useQueryClient } from '@tanstack/react-query';

export default function AssessmentScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const q = useAssessment(courseId);
  const invalidate = useInvalidateLearning();
  const qc = useQueryClient();
  const [states, setStates] = useState<Record<string, AnswerState>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (q.isLoading) return <Loading label="Preparando a avaliação…" />;
  if (q.isError) return <ErrorState error={q.error} onRetry={() => void q.refetch()} />;
  const a = q.data;
  if (!a) return <EmptyState icon="document-text-outline" title="Este curso não tem avaliação final" actionLabel="Voltar" onAction={() => router.back()} />;

  const answers: Record<string, Record<string, unknown>> = {};
  for (const question of a.questions_json) {
    const built = buildAnswer(question, states[question.id] ?? {});
    if (built) answers[question.id] = built;
  }
  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === a.questions_json.length;

  async function submit() {
    setBusy(true); setError(null);
    try {
      const r = await learningService.submitAssessment(a!.id, answers);
      qc.setQueryData(qk.attempt(r.attempt_id), { id: r.attempt_id, assessment_id: a!.id, score: r.score, passed: r.passed, answers_json: answers, results_json: r.results, completed_at: new Date().toISOString() });
      await invalidate();
      router.replace(`/assessment/result/${r.attempt_id}`);
    } catch (e) { setError(toAppError(e).message); setBusy(false); }
  }

  return (
    <Screen
      testID="assessment"
      footer={
        <>
          {error ? <Banner tone="danger" message={error} /> : null}
          <Button label={complete ? 'Enviar avaliação' : `Responda todas (${answeredCount}/${a.questions_json.length})`} onPress={submit} disabled={!complete} loading={busy} testID="submit-assessment" />
        </>
      }
    >
      <Stack.Screen options={{ title: 'Avaliação' }} />
      <Text variant="title">{a.title}</Text>
      {a.description ? <Text color="textMuted">{a.description}</Text> : null}
      <ProgressBar value={(answeredCount / a.questions_json.length) * 100} label={`${answeredCount} de ${a.questions_json.length} respondidas`} />
      <Banner tone="info" message={`Aprovação a partir de ${Math.round(a.passing_score * 100)}%. A correção acontece no servidor; o gabarito aparece depois do envio.`} />
      {a.questions_json.map((question, i) => (
        <Card key={question.id} style={{ gap: 12 }} testID={`question-${i + 1}`}>
          <Text variant="caption" color="textMuted">Questão {i + 1} de {a.questions_json.length}</Text>
          <Markdown source={question.question} />
          <AnswerInput exercise={question} state={states[question.id] ?? {}} onChange={(p) => setStates((s) => ({ ...s, [question.id]: { ...(s[question.id] ?? {}), ...p } }))} />
        </Card>
      ))}
      <View style={{ height: 8 }} />
    </Screen>
  );
}
