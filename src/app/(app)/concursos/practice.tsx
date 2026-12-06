import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Badge, Banner, Button, Card, EmptyState, ErrorState, Icon, Loading, ProgressBar, Screen, Text } from '@/components/ui';
import { useInvalidateExamStats } from '@/features/exams/hooks';
import { buildSession, summarizeSession, type SessionAnswer } from '@/features/exams/session';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { DISCIPLINES, examsService } from '@/services/exams';
import { useTheme } from '@/theme/ThemeProvider';
import type { ExamAnswerResult, ExamQuestion } from '@/types/db';

/** Params: discipline=a,b | ids=x,y | targetId | subjectId | mode=practice|mock | count */
export default function ExamPractice() {
  const p = useLocalSearchParams<{ discipline?: string; ids?: string; targetId?: string; subjectId?: string; mode?: 'practice' | 'mock'; count?: string }>();
  const disciplines = useMemo(() => (p.discipline ? p.discipline.split(',').filter(Boolean) : []), [p.discipline]);
  const ids = useMemo(() => (p.ids ? p.ids.split(',').filter(Boolean) : []), [p.ids]);
  const count = Math.max(1, Math.min(Number(p.count) || 10, 40));
  const mode = p.mode === 'mock' ? 'mock' : 'practice';

  const pool = useQuery({
    queryKey: [...qk.exams, 'pool', disciplines.join(','), ids.join(',')],
    queryFn: () => (ids.length ? examsService.getQuestions(ids) : examsService.listQuestions(disciplines)),
    staleTime: 5 * 60_000,
  });
  const [round, setRound] = useState(0);
  // a sessão é sorteada uma vez por rodada (não muda a cada render)
  const session = useMemo(() => (pool.data ? buildSession(pool.data, count) : []), [pool.data, count, round]); // eslint-disable-line react-hooks/exhaustive-deps

  if (pool.isLoading) return <Loading label="Montando suas questões…" />;
  if (pool.isError) return <ErrorState error={pool.error} onRetry={() => void pool.refetch()} />;
  if (session.length === 0) {
    return (
      <Screen><Stack.Screen options={{ title: 'Questões' }} />
        <EmptyState icon="help-circle-outline" title="Sem questões disponíveis" message="Não há questões para esta seleção no banco. Escolha outra disciplina." actionLabel="Voltar" onAction={() => router.back()} />
      </Screen>
    );
  }
  return <Runner key={round} questions={session} mode={mode} targetId={p.targetId} subjectId={p.subjectId} onRestart={() => setRound((r) => r + 1)} />;
}

function Runner({ questions, mode, targetId, subjectId, onRestart }: { questions: ExamQuestion[]; mode: 'practice' | 'mock'; targetId?: string; subjectId?: string; onRestart: () => void }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<SessionAnswer[]>([]);
  const invalidate = useInvalidateExamStats();
  const q = questions[index];
  const [startedAt] = useState(() => Date.now());
  const [finishedAt, setFinishedAt] = useState<number | null>(null);

  if (!q) return <Summary answers={answers} total={questions.length} elapsedMs={(finishedAt ?? startedAt) - startedAt} mode={mode} onRestart={onRestart} />;
  return (
    <Screen testID="exam-practice">
      <Stack.Screen options={{ title: mode === 'mock' ? `Simulado ${index + 1}/${questions.length}` : `Questão ${index + 1}/${questions.length}` }} />
      <ProgressBar value={(index / questions.length) * 100} label={`Questão ${index + 1} de ${questions.length}`} />
      <QuestionCard key={q.id} q={q} mode={mode} targetId={targetId} subjectId={subjectId}
        onNext={(a) => { setAnswers((prev) => [...prev, a]); setIndex((i) => i + 1); if (index + 1 >= questions.length) setFinishedAt(Date.now()); void invalidate(); }} />
    </Screen>
  );
}

function QuestionCard({ q, mode, targetId, subjectId, onNext }: { q: ExamQuestion; mode: 'practice' | 'mock'; targetId?: string; subjectId?: string; onNext: (a: SessionAnswer) => void }) {
  const { colors, radius } = useTheme();
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<ExamAnswerResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    if (!selected) return;
    setBusy(true); setError(null);
    try { setResult(await examsService.answer({ questionId: q.id, selected, targetId: targetId ?? null, subjectId: subjectId ?? null, mode })); }
    catch (e) { setError(toAppError(e).message); } finally { setBusy(false); }
  }
  const done = result != null;
  const next = () => onNext({ questionId: q.id, discipline: q.discipline_key, selected: selected!, correct: !!result?.is_correct });

  return (
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
        <Badge tone="info" label={DISCIPLINES[q.discipline_key] ?? q.discipline_key} />
        <Badge label={q.topic} />
        <Badge tone="neutral" label={q.source_type === 'authored' ? 'Autoria OLVE' : 'Oficial'} />
      </View>
      <Text variant="heading" selectable>{q.statement}</Text>
      <View style={{ gap: 8 }} accessibilityRole="radiogroup">
        {q.options_json.map((o) => {
          const isSel = selected === o.id;
          const isKey = done && result!.correct_answer.toLowerCase() === o.id.toLowerCase();
          const isWrong = done && isSel && !result!.is_correct;
          const border = isKey ? colors.success : isWrong ? colors.danger : isSel ? colors.primary : colors.border;
          return (
            <Pressable key={o.id} onPress={() => !done && setSelected(o.id)} accessibilityRole="radio" accessibilityState={{ selected: isSel, disabled: done }} accessibilityLabel={`${o.id.toUpperCase()}) ${o.text}`} testID={`opt-${o.id}`}
              style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 14, minHeight: 52, borderRadius: radius.md, borderWidth: isSel || isKey ? 2 : 1, borderColor: border, backgroundColor: isKey ? colors.successBg : isWrong ? colors.dangerBg : colors.surface }}>
              <View style={{ width: 18 }}><Text variant="label" color={isSel ? 'primary' : 'textMuted'}>{o.id.toUpperCase()}</Text></View>
              <Text style={{ flex: 1 }}>{o.text}</Text>
              {isKey ? <Icon name="checkmark-circle" color="success" /> : isWrong ? <Icon name="close-circle" color="danger" /> : null}
            </Pressable>
          );
        })}
      </View>
      {error ? <Banner tone="danger" message={error} /> : null}
      {done ? (
        <Card tone="alt" style={{ gap: 6 }} testID="exam-feedback">
          <Text variant="label" color={result!.is_correct ? 'success' : 'danger'}>{result!.is_correct ? 'Correto!' : `Resposta correta: ${result!.correct_answer.toUpperCase()}`}</Text>
          <Text variant="bodySmall">{result!.explanation}</Text>
        </Card>
      ) : null}
      {!done ? <Button label="Responder" onPress={confirm} disabled={!selected} loading={busy} testID="exam-confirm" /> : <Button label="Continuar" onPress={next} testID="exam-next" />}
    </View>
  );
}

function Summary({ answers, total, elapsedMs, mode, onRestart }: { answers: SessionAnswer[]; total: number; elapsedMs: number; mode: 'practice' | 'mock'; onRestart: () => void }) {
  const s = summarizeSession(answers);
  const minutes = Math.max(1, Math.round(elapsedMs / 60000));
  return (
    <Screen testID="exam-summary">
      <Stack.Screen options={{ title: mode === 'mock' ? 'Resultado do simulado' : 'Resultado' }} />
      <Text variant="title">{Math.round(s.accuracy * 100)}% de acertos</Text>
      <Text color="textMuted">{s.correct} de {total} questões em cerca de {minutes} min. Os erros foram para o seu caderno de erros.</Text>
      <ProgressBar value={s.accuracy * 100} label={`${Math.round(s.accuracy * 100)}% de acertos`} />
      {s.byDiscipline.length > 1 ? (
        <Card style={{ gap: 8 }}>
          <Text variant="label">Por matéria (da que mais precisa de atenção para a mais forte)</Text>
          {s.byDiscipline.map((d) => <Text key={d.discipline} variant="bodySmall">{DISCIPLINES[d.discipline] ?? d.discipline}: {d.correct}/{d.total} ({Math.round(d.accuracy * 100)}%)</Text>)}
        </Card>
      ) : null}
      <Button label="Praticar de novo" onPress={onRestart} testID="exam-again" />
      <Button label="Ver caderno de erros" variant="secondary" onPress={() => router.replace('/concursos/errors')} />
      <Button label="Concluir" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}
