import React, { useState } from 'react';
import { View } from 'react-native';
import { Banner, Button, Card, Chip, Icon, Markdown, Text, TextField } from '@/components/ui';
import { toAppError } from '@/lib/errors';
import type { Exercise, ExerciseFeedback } from '@/types/db';
import { Answerable, AnswerState, buildAnswer, describeKey, FEEDBACK_TITLE, feedbackTone, isMatching, isOptionList } from './answers';

const TYPE_LABEL: Record<Exercise['exercise_type'], string> = {
  multiple_choice: 'Múltipla escolha', true_false: 'Verdadeiro ou falso', matching: 'Associação', problem_solving: 'Resolução de problema',
  open_response: 'Resposta aberta', project: 'Projeto prático', case_study: 'Estudo de caso',
};
const SELF_OPTIONS = [{ v: 0, l: 'Não consegui' }, { v: 0.5, l: 'Em parte' }, { v: 1, l: 'Consegui' }];

/** Campos de resposta de qualquer tipo de exercício (usado em exercícios de aula, revisão e avaliações). */
export function AnswerInput({ exercise: ex, state: st, onChange, locked }: { exercise: Answerable; state: AnswerState; onChange: (p: Partial<AnswerState>) => void; locked?: boolean }) {
  const patch = onChange;
  return (
    <>
      {ex.exercise_type === 'multiple_choice' && isOptionList(ex.options_json) ? (
        <View style={{ gap: 8 }} accessibilityRole="radiogroup">
          {ex.options_json.map((o) => (
            <Chip key={o.id} label={o.text} selected={st.choice === o.id} onPress={locked ? undefined : () => patch({ choice: o.id })} testID={`option-${o.id}`} />
          ))}
        </View>
      ) : null}

      {ex.exercise_type === 'true_false' ? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Chip label="Verdadeiro" selected={st.value === true} onPress={locked ? undefined : () => patch({ value: true })} testID="option-true" />
          <Chip label="Falso" selected={st.value === false} onPress={locked ? undefined : () => patch({ value: false })} testID="option-false" />
        </View>
      ) : null}

      {ex.exercise_type === 'matching' && isMatching(ex.options_json) ? (
        <View style={{ gap: 12 }}>
          {ex.options_json.left.map((l) => (
            <View key={l.id} style={{ gap: 6 }}>
              <Text variant="label">{l.text}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {(ex.options_json as { right: { id: string; text: string }[] }).right.map((r) => (
                  <Chip key={r.id} label={r.text} selected={st.pairs?.[l.id] === r.id} onPress={locked ? undefined : () => patch({ pairs: { ...(st.pairs ?? {}), [l.id]: r.id } })} />
                ))}
              </View>
            </View>
          ))}
        </View>
      ) : null}

      {ex.exercise_type === 'problem_solving' ? (
        <TextField label="Sua resposta" value={st.text ?? ''} onChangeText={(t) => patch({ text: t })} editable={!locked} autoCapitalize="none" testID="answer-text" />
      ) : null}

      {ex.exercise_type === 'open_response' || ex.exercise_type === 'case_study' || ex.exercise_type === 'project' ? (
        <View style={{ gap: 12 }}>
          <TextField label="Sua resposta" multiline value={st.text ?? ''} onChangeText={(t) => patch({ text: t })} editable={!locked} hint="Escreva com suas palavras (mínimo de 10 caracteres)." testID="answer-text" />
          {ex.rubric_json && ex.rubric_json.length > 0 ? (
            <View style={{ gap: 8 }}>
              <Text variant="label">Critérios — marque o que sua resposta cumpre</Text>
              {ex.rubric_json.map((c, i) => {
                const on = st.rubric?.includes(i) ?? false;
                return (
                  <Chip key={i} label={c} icon={on ? 'checkbox' : 'square-outline'} selected={on}
                    onPress={locked ? undefined : () => patch({ rubric: on ? (st.rubric ?? []).filter((x) => x !== i) : [...(st.rubric ?? []), i] })} />
                );
              })}
            </View>
          ) : (
            <View style={{ gap: 8 }}>
              <Text variant="label">Como você avalia sua resposta?</Text>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {SELF_OPTIONS.map((o) => <Chip key={o.v} label={o.l} selected={st.selfScore === o.v} onPress={locked ? undefined : () => patch({ selfScore: o.v })} />)}
              </View>
            </View>
          )}
          <Text variant="caption" color="textMuted">Exercícios abertos são autoavaliados: ajudam a aprender, mas não contam como prova de domínio.</Text>
        </View>
      ) : null}
    </>
  );
}

interface Props {
  exercise: Exercise;
  index: number;
  total: number;
  /** envia a resposta ao servidor (que corrige e devolve gabarito/explicação) */
  onSubmit: (answer: Record<string, unknown>) => Promise<ExerciseFeedback>;
  onResult?: (f: ExerciseFeedback) => void;
}

/** Um exercício de qualquer tipo. O gabarito só aparece DEPOIS do envio, devolvido pelo servidor. */
export function ExerciseCard({ exercise: ex, index, total, onSubmit, onResult }: Props) {
  const [st, setSt] = useState<AnswerState>({});
  const [feedback, setFeedback] = useState<ExerciseFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const answer = buildAnswer(ex, st);
  const locked = !!feedback;
  const patch = (p: Partial<AnswerState>) => setSt((s) => ({ ...s, ...p }));

  async function send() {
    if (!answer) return;
    setBusy(true); setError(null);
    try { const f = await onSubmit(answer); setFeedback(f); onResult?.(f); } catch (e) { setError(toAppError(e).message); } finally { setBusy(false); }
  }
  function retry() { setFeedback(null); setSt({}); setError(null); }

  const tone = feedback ? feedbackTone(feedback) : null;
  const keyText = feedback ? describeKey(ex, feedback.answer_key) : null;

  return (
    <Card style={{ gap: 12 }} testID={`exercise-${index + 1}`}>
      <Text variant="caption" color="textMuted">Exercício {index + 1} de {total} · {TYPE_LABEL[ex.exercise_type]}</Text>
      <Markdown source={ex.question} />

      <AnswerInput exercise={ex} state={st} onChange={patch} locked={locked} />

      {error ? <Banner tone="danger" message={error} /> : null}

      {!feedback ? (
        <Button label="Enviar resposta" onPress={send} disabled={!answer} loading={busy} testID="submit-answer" />
      ) : (
        <View style={{ gap: 10 }} accessibilityLiveRegion="polite" testID="feedback">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={tone === 'correct' ? 'checkmark-circle' : tone === 'self' ? 'create-outline' : tone === 'partial' ? 'remove-circle' : 'close-circle'} size={24} color={tone === 'correct' ? 'success' : tone === 'incorrect' ? 'danger' : tone === 'partial' ? 'warning' : 'info'} />
            <Text variant="heading">{FEEDBACK_TITLE[tone!]}</Text>
          </View>
          {keyText && tone !== 'correct' ? <Banner tone="info" title={tone === 'self' ? 'Resposta-modelo' : 'Resposta correta'} message={keyText} /> : null}
          {feedback.explanation ? <Markdown source={feedback.explanation} /> : null}
          {tone !== 'correct' && tone !== 'self' ? <Button label="Tentar de novo" variant="secondary" onPress={retry} testID="retry" /> : null}
        </View>
      )}
    </Card>
  );
}
