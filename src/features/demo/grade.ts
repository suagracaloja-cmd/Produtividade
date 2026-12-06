import type { Exercise as ContentExercise } from '@content/types';
import type { ExerciseFeedback } from '@/types/db';

/**
 * Correção LOCAL, só para o modo demonstração (sem servidor). Espelha `public.grade_answer` e `public.normalize_answer`
 * (supabase/migrations): múltipla escolha e V/F por igualdade, associação com nota parcial, resposta numérica com tolerância
 * e texto normalizado (minúsculas, espaços colapsados). Exercícios abertos são autoavaliados, como no servidor.
 */
export const normalizeAnswer = (s: unknown): string => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

export const isAutoExercise = (e: ContentExercise): boolean =>
  e.type === 'multiple_choice' || e.type === 'true_false' || e.type === 'matching' || e.type === 'problem_solving';

/** Nota 0–1 de um exercício auto-corrigível. */
export function scoreAnswer(ex: ContentExercise, answer: Record<string, unknown> | null | undefined): number {
  if (!answer || typeof answer !== 'object') return 0;
  switch (ex.type) {
    case 'multiple_choice':
      return typeof answer.choice === 'string' && answer.choice === ex.correct ? 1 : 0;
    case 'true_false':
      return typeof answer.value === 'boolean' && answer.value === ex.correct ? 1 : 0;
    case 'matching': {
      const keys = Object.keys(ex.pairs);
      if (keys.length === 0) return 0;
      const given = (answer.pairs ?? {}) as Record<string, string>;
      const ok = keys.filter((k) => given[k] === ex.pairs[k]).length;
      return Math.round((ok / keys.length) * 10000) / 10000;
    }
    case 'problem_solving': {
      let given = normalizeAnswer(answer.text);
      if (given === '') return 0;
      if (ex.numeric) {
        given = given.replace(',', '.');
        if (!/^-?[0-9]+(\.[0-9]+)?$/.test(given)) return 0;
        const n = Number(given);
        const tol = ex.tolerance ?? 0;
        return ex.accepted.some((a) => Math.abs(Number(a.replace(',', '.')) - n) <= tol) ? 1 : 0;
      }
      return ex.accepted.some((a) => normalizeAnswer(a) === given) ? 1 : 0;
    }
    default:
      return 0;
  }
}

/** Gabarito no mesmo formato que o servidor devolve (usado por `describeKey` do ExerciseCard). */
function answerKeyOf(ex: ContentExercise): unknown {
  switch (ex.type) {
    case 'multiple_choice': case 'true_false': return { correct: ex.correct };
    case 'matching': return { pairs: ex.pairs };
    case 'problem_solving': return { accepted: ex.accepted };
    default: return ex.modelAnswer;
  }
}

/** Equivalente local de `submit_exercise_attempt`: devolve o mesmo formato de feedback que o app já sabe exibir. */
export function gradeLocal(ex: ContentExercise, answer: Record<string, unknown>): ExerciseFeedback {
  if (isAutoExercise(ex)) {
    const score = scoreAnswer(ex, answer);
    return { attempt_id: 'demo', grading_method: 'auto', is_correct: score >= 1, score, explanation: 'explanation' in ex ? ex.explanation : '', answer_key: answerKeyOf(ex) };
  }
  const self = typeof answer.self_score === 'number' ? Math.min(1, Math.max(0, answer.self_score)) : 0;
  return { attempt_id: 'demo', grading_method: 'self_assessed', is_correct: null, score: self, explanation: ex.type === 'open_response' || ex.type === 'case_study' || ex.type === 'project' ? ex.modelAnswer : '', answer_key: answerKeyOf(ex) };
}

/** Mínimo de acertos para concluir a aula: 60% dos exercícios auto-corrigíveis (mesma regra de `complete_lesson`). */
export const requiredCorrect = (autoTotal: number): number => Math.ceil(autoTotal * 0.6);
