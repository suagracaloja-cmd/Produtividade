import React from 'react';
import { View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Badge, Banner, Button, Card, ErrorState, Icon, Loading, Markdown, ProgressRing, Screen, Text } from '@/components/ui';
import { describeKey } from '@/features/learning/answers';
import { qk } from '@/lib/query-client';
import { learningService } from '@/services/learning';

export default function AssessmentResult() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const attempt = useQuery({ queryKey: qk.attempt(id), queryFn: () => learningService.getAssessmentAttempt(id), enabled: !!id });
  const assessmentId = attempt.data?.assessment_id;
  const a = useQuery({ queryKey: ['assessment-by-id', assessmentId], queryFn: () => learningService.getAssessment(assessmentId!), enabled: !!assessmentId, staleTime: 10 * 60_000 });

  if (attempt.isLoading || a.isLoading) return <Loading label="Carregando resultado…" />;
  if (attempt.isError) return <ErrorState error={attempt.error} onRetry={() => void attempt.refetch()} />;
  const r = attempt.data!;
  const assessment = a.data;
  const pct = Math.round(r.score * 100);

  return (
    <Screen testID="assessment-result" footer={<Button label="Voltar aos cursos" onPress={() => router.replace('/learn')} />}>
      <Stack.Screen options={{ title: 'Resultado', headerBackVisible: false }} />
      <View style={{ alignItems: 'center', gap: 10 }}>
        <ProgressRing value={pct} size={120} caption={`Nota ${pct}%`} />
        <Badge label={r.passed ? 'Aprovado' : 'Ainda não aprovado'} tone={r.passed ? 'success' : 'warning'} />
        <Text variant="title" align="center">{r.passed ? 'Parabéns! Você demonstrou domínio.' : 'Quase lá — revise e tente de novo.'}</Text>
      </View>
      {!r.passed ? <Banner tone="info" message="Veja abaixo o gabarito comentado das questões, releia as aulas relacionadas e tente novamente quando quiser." /> : <Banner tone="success" message="Sua competência neste curso foi atualizada com base nesta avaliação aprovada e nas aulas concluídas." />}
      {r.results_json.map((res, i) => {
        const question = assessment?.questions_json.find((q) => q.id === res.question_id);
        return (
          <Card key={res.question_id} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name={res.is_correct ? 'checkmark-circle' : res.score > 0 ? 'remove-circle' : 'close-circle'} size={22} color={res.is_correct ? 'success' : res.score > 0 ? 'warning' : 'danger'} />
              <Text variant="label">Questão {i + 1}</Text>
            </View>
            {question ? <Markdown source={question.question} /> : null}
            {question && !res.is_correct ? <Banner tone="info" title="Resposta correta" message={describeKey(question, res.answer_key) ?? ''} /> : null}
            <Markdown source={res.explanation} />
          </Card>
        );
      })}
    </Screen>
  );
}
