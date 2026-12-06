import type { AutoExercise, Exercise, Lesson } from './types';
import { opts } from './types';

/** Converte a notação de autoria para Markdown padrão: «código» → `código` e linhas ~~~ → ``` (cerca de código). */
export function md(text: string): string {
  return text
    .replace(/^\n+/, '')
    .replace(/\s+$/, '')
    .replace(/«/g, '`')
    .replace(/»/g, '`')
    .replace(/^~~~/gm, '```');
}

type D = 1 | 2 | 3;
export const mc = (question: string, options: string[], correctIndex: number, explanation: string, difficulty: D = 1): AutoExercise => ({
  type: 'multiple_choice', question, options: opts(...options), correct: String.fromCharCode(97 + correctIndex), explanation, difficulty,
});
export const tf = (question: string, correct: boolean, explanation: string, difficulty: D = 1): AutoExercise => ({
  type: 'true_false', question, correct, explanation, difficulty,
});
export const num = (question: string, answer: number | string, explanation: string, tolerance = 0, difficulty: D = 1): AutoExercise => ({
  type: 'problem_solving', question, accepted: [String(answer)], numeric: true, tolerance, explanation, difficulty,
});
export const txt = (question: string, accepted: string[], explanation: string, difficulty: D = 1): AutoExercise => ({
  type: 'problem_solving', question, accepted, numeric: false, explanation, difficulty,
});
/** Pares [esquerda, direita]. A coluna da direita é embaralhada de forma determinística para não ficar alinhada ao gabarito. */
export const match = (question: string, pairs: [string, string][], explanation: string, difficulty: D = 1): AutoExercise => {
  const left = pairs.map(([t], i) => ({ id: String(i + 1), text: t }));
  const rightAll = pairs.map(([, t], i) => ({ id: String.fromCharCode(97 + i), text: t }));
  const shift = Math.max(1, Math.floor(pairs.length / 2));
  const right = rightAll.map((_, i) => rightAll[(i + shift) % rightAll.length]!);
  const mapping: Record<string, string> = {};
  left.forEach((l, i) => (mapping[l.id] = rightAll[i]!.id));
  return { type: 'matching', question, left, right, pairs: mapping, explanation, difficulty };
};
export const open = (
  question: string, rubric: string[], modelAnswer: string,
  type: 'open_response' | 'case_study' | 'project' = 'open_response', difficulty: D = 2,
): Exercise => ({ type, question, rubric, modelAnswer, difficulty });

export const ref = (title: string, url?: string, note?: string) => ({ title, ...(url ? { url } : {}), ...(note ? { note } : {}) });

export type LessonInput = Omit<Lesson, 'prerequisites' | 'content' | 'examples' | 'practice' | 'summary'> & {
  prerequisites?: string[]; content: string; examples?: string; practice: string; summary: string;
};
export const lesson = (l: LessonInput): Lesson => ({
  ...l,
  prerequisites: l.prerequisites ?? [],
  content: md(l.content),
  examples: l.examples ? md(l.examples) : undefined,
  practice: md(l.practice),
  summary: md(l.summary),
});
