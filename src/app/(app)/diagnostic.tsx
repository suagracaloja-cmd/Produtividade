import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Badge, Banner, Button, Card, EmptyState, ErrorState, Loading, ProgressBar, Screen, SectionHeader, Text } from '@/components/ui';
import { useAnswerDiagnostic, useDiagnosticAnswers, useDiagnosticQuestions, useDiagnosticSummary } from '@/features/diagnostic/hooks';
import { nextUnanswered } from '@/features/diagnostic/order';
import { AREA_LABEL, areaProgress, recommend } from '@/features/diagnostic/recommend';
import { useCatalog } from '@/features/learning/hooks';
import { toAppError } from '@/lib/errors';
import { useTheme } from '@/theme/ThemeProvider';

interface Feedback { questionId: string; selected: string; is_correct: boolean; correct_option: string; explanation: string }

export default function Diagnostic() {
  const questions = useDiagnosticQuestions();
  const answers = useDiagnosticAnswers();
  const summary = useDiagnosticSummary();
  const catalog = useCatalog();
  const answer = useAnswerDiagnostic();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answeredIds = useMemo(() => new Set((answers.data ?? []).map((a) => a.question_id)), [answers.data]);
  const all = useMemo(() => questions.data ?? [], [questions.data]);
  const current = useMemo(() => {
    if (feedback) return all.find((q) => q.id === feedback.questionId) ?? null;
    return nextUnanswered(all, answeredIds);
  }, [all, answeredIds, feedback]);

  if (questions.isLoading || answers.isLoading || summary.isLoading) return <Loading label="Preparando o diagnóstico…" />;
  const err = questions.error ?? answers.error ?? summary.error;
  if (err) return <ErrorState error={err} onRetry={() => { void questions.refetch(); void answers.refetch(); void summary.refetch(); }} />;
  if (!all.length) return <Screen><EmptyState icon="help-circle-outline" title="Diagnóstico indisponível" message="As perguntas ainda não foram publicadas." /></Screen>;

  const done = answeredIds.size;
  const finished = !current;

  if (showResults || finished) {
    return <Results summary={summary.data!} slugs={new Set((catalog.data?.courses ?? []).map((c) => c.slug))} courses={catalog.data?.courses ?? []} finished={finished} answered={done} total={all.length} onContinue={() => setShowResults(false)} />;
  }

  async function pick(optionId: string) {
    if (!current || feedback || answer.isPending) return;
    setError(null);
    try {
      const r = await answer.mutateAsync({ questionId: current.id, selected: optionId });
      setFeedback({ questionId: current.id, selected: optionId, ...r });
    } catch (e) { setError(toAppError(e).message); }
  }

  return (
    <Screen testID="diagnostic">
      <View style={{ gap: 4 }}>
        <Text variant="title">Diagnóstico inicial</Text>
        <Text color="textMuted">Algumas perguntas rápidas para sugerir por onde começar. Não vale nota e você pode parar quando quiser.</Text>
      </View>
      <ProgressBar value={Math.round((done / all.length) * 100)} label={`${done} de ${all.length} respondidas`} />
      <Text variant="caption" color="textMuted">{done} de {all.length} respondidas</Text>
      {error ? <Banner tone="danger" message={error} /> : null}
      {current ? (
        <Card style={{ gap: 12 }} testID="diagnostic-question">
          <Badge label={AREA_LABEL[current.area]} tone="info" />
          <Text variant="heading">{current.question}</Text>
          <View style={{ gap: 8 }}>
            {current.options_json.map((o) => <OptionRow key={o.id} id={o.id} text={o.text} feedback={feedback} disabled={!!feedback || answer.isPending} onPress={() => void pick(o.id)} />)}
          </View>
          {feedback ? (
            <View style={{ gap: 8 }}>
              <Banner tone={feedback.is_correct ? 'success' : 'info'} message={`${feedback.is_correct ? 'Isso mesmo. ' : 'Sem problema, é para isso que serve. '}${feedback.explanation}`} />
              <Button label="Próxima pergunta" onPress={() => setFeedback(null)} testID="diagnostic-next" />
            </View>
          ) : null}
        </Card>
      ) : null}
      {done > 0 ? <Button label="Ver sugestões com o que já respondi" variant="secondary" onPress={() => setShowResults(true)} testID="diagnostic-results" /> : null}
    </Screen>
  );
}

function OptionRow({ id, text, feedback, disabled, onPress }: { id: string; text: string; feedback: Feedback | null; disabled: boolean; onPress: () => void }) {
  const { colors, radius } = useTheme();
  const isSelected = feedback?.selected === id;
  const isCorrect = !!feedback && feedback.correct_option === id;
  const border = isCorrect ? colors.success : isSelected ? colors.danger : colors.border;
  return (
    <Card onPress={disabled ? undefined : onPress} accessibilityLabel={`${text}${isCorrect ? ' — resposta correta' : isSelected ? ' — sua resposta' : ''}`} style={{ borderColor: border, borderWidth: isCorrect || isSelected ? 2 : 1, borderRadius: radius.md }} testID={`diag-option-${id}`}>
      <Text>{text}</Text>
    </Card>
  );
}

function Results({ summary, slugs, courses, finished, answered, total, onContinue }: {
  summary: Parameters<typeof recommend>[0]; slugs: Set<string>; courses: { id: string; slug: string; title: string }[];
  finished: boolean; answered: number; total: number; onContinue: () => void;
}) {
  const recs = recommend(summary, slugs);
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  return (
    <Screen testID="diagnostic-results-screen">
      <View style={{ gap: 4 }}>
        <Text variant="title">{finished ? 'Diagnóstico concluído' : 'Suas sugestões até aqui'}</Text>
        <Text color="textMuted">É um ponto de partida, não um rótulo. Seu nível real aparece conforme você pratica e faz as avaliações dos cursos.</Text>
      </View>
      <SectionHeader title="Por área" />
      {areaProgress(summary).map((a) => {
        const s = summary[a.area];
        return (
          <Card key={a.area} style={{ gap: 6 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text variant="label">{AREA_LABEL[a.area]}</Text>
              <Text variant="caption" color="textMuted">{a.answered}/{a.total} respondidas</Text>
            </View>
            {a.answered > 0 ? <ProgressBar value={Math.round((s.correct / a.answered) * 100)} label={`${AREA_LABEL[a.area]}: ${s.correct} de ${a.answered} corretas`} /> : <Text variant="caption" color="textMuted">Ainda sem respostas nesta área.</Text>}
            {s.estimated_level ? <Text variant="caption" color="textMuted">Estimativa inicial: {s.estimated_level}</Text> : a.answered > 0 ? <Text variant="caption" color="textMuted">Responda ao menos 3 perguntas desta área para uma estimativa.</Text> : null}
          </Card>
        );
      })}
      <SectionHeader title="Por onde começar" />
      {recs.length === 0 ? <EmptyState icon="compass-outline" title="Sem sugestões ainda" message="Responda algumas perguntas para eu sugerir cursos." /> : recs.map((r) => {
        const course = bySlug.get(r.courseSlug);
        return course ? (
          <Card key={r.area} onPress={() => router.push(`/course/${course.id}`)} style={{ gap: 4 }} testID={`rec-${r.area}`}>
            <Badge label={AREA_LABEL[r.area]} tone="info" />
            <Text variant="heading">{course.title}</Text>
            <Text variant="bodySmall" color="textMuted">{r.reason}</Text>
          </Card>
        ) : null;
      })}
      {!finished ? <Button label={`Continuar o diagnóstico (${answered}/${total})`} variant="secondary" onPress={onContinue} /> : null}
      <Button label="Ir para Aprender" variant="ghost" onPress={() => router.replace('/learn')} />
    </Screen>
  );
}
