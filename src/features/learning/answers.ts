import type { Exercise, ExerciseFeedback, Option } from '@/types/db';
import { isAutoGradable } from '@/types/db';

/** Qualquer coisa que se responde: exercício de aula, de revisão ou pergunta de avaliação. */
export type Answerable = Pick<Exercise, 'exercise_type' | 'options_json'> & { rubric_json?: string[] | null };

/** Estado de resposta do usuário na tela (antes de enviar). */
export interface AnswerState {
  choice?: string;
  value?: boolean;
  pairs?: Record<string, string>;
  text?: string;
  /** índices dos critérios da rubrica que o usuário afirma ter cumprido (exercícios abertos) */
  rubric?: number[];
  /** autoavaliação 0 | 0.5 | 1 quando não há rubrica */
  selfScore?: number;
}

const MIN_OPEN_TEXT = 10;

export const isOptionList = (o: Exercise['options_json']): o is Option[] => Array.isArray(o);
export const isMatching = (o: Exercise['options_json']): o is { left: Option[]; right: Option[] } => !!o && !Array.isArray(o) && 'left' in o;

/** Pontuação de autoavaliação (0–1): proporção da rubrica cumprida, ou a escolha direta quando não há rubrica. */
export function selfScoreOf(ex: Answerable, st: AnswerState): number | null {
  if (ex.rubric_json && ex.rubric_json.length > 0) return (st.rubric?.length ?? 0) / ex.rubric_json.length;
  return typeof st.selfScore === 'number' ? st.selfScore : null;
}

/** Monta o payload aceito por `submit_exercise_attempt`; `null` enquanto a resposta estiver incompleta. */
export function buildAnswer(ex: Answerable, st: AnswerState): Record<string, unknown> | null {
  switch (ex.exercise_type) {
    case 'multiple_choice':
      return st.choice ? { choice: st.choice } : null;
    case 'true_false':
      return typeof st.value === 'boolean' ? { value: st.value } : null;
    case 'matching': {
      if (!isMatching(ex.options_json)) return null;
      const pairs = st.pairs ?? {};
      const complete = ex.options_json.left.every((l) => !!pairs[l.id]);
      return complete ? { pairs } : null;
    }
    case 'problem_solving': {
      const t = (st.text ?? '').trim();
      return t ? { text: t } : null;
    }
    default: {
      const t = (st.text ?? '').trim();
      const score = selfScoreOf(ex, st);
      if (t.length < MIN_OPEN_TEXT || score === null) return null;
      return { text: t, self_score: Math.round(score * 1000) / 1000 };
    }
  }
}

/** Texto legível do gabarito (mostrado só depois da correção, quando o servidor o devolve). */
export function describeKey(ex: Answerable, key: unknown): string | null {
  if (key == null || !isAutoGradable(ex.exercise_type)) return typeof key === 'string' ? key : null;
  const k = key as Record<string, any>;
  switch (ex.exercise_type) {
    case 'multiple_choice':
      return isOptionList(ex.options_json) ? ex.options_json.find((o) => o.id === k.correct)?.text ?? null : null;
    case 'true_false':
      return k.correct === true ? 'Verdadeiro' : k.correct === false ? 'Falso' : null;
    case 'matching': {
      if (!isMatching(ex.options_json)) return null;
      const { left, right } = ex.options_json;
      return left.map((l) => `${l.text} → ${right.find((r) => r.id === k.pairs?.[l.id])?.text ?? '?'}`).join('\n');
    }
    case 'problem_solving':
      return Array.isArray(k.accepted) && k.accepted.length ? String(k.accepted[0]) : null;
    default:
      return null;
  }
}

export type FeedbackTone = 'correct' | 'partial' | 'incorrect' | 'self';
export function feedbackTone(f: ExerciseFeedback): FeedbackTone {
  if (f.grading_method === 'self_assessed') return 'self';
  if (f.is_correct) return 'correct';
  return f.score > 0 ? 'partial' : 'incorrect';
}
export const FEEDBACK_TITLE: Record<FeedbackTone, string> = {
  correct: 'Correto!', partial: 'Quase — acertou parte', incorrect: 'Ainda não', self: 'Compare com a resposta-modelo',
};
