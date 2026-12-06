import type { DiagnosticQuestion } from '@/types/db';

/**
 * Intercala as áreas (1ª de cada área, depois a 2ª de cada…), mantendo a ordem original dentro de cada uma.
 * Assim, quem interrompe o diagnóstico no meio já tem uma amostra de várias áreas, não só da primeira.
 */
export function interleaveByArea<T extends Pick<DiagnosticQuestion, 'area'>>(questions: T[]): T[] {
  const groups = new Map<string, T[]>();
  for (const q of questions) {
    const g = groups.get(q.area);
    if (g) g.push(q); else groups.set(q.area, [q]);
  }
  const lists = [...groups.values()];
  const out: T[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) out.push(l[i]!);
  return out;
}

/** Próxima pergunta ainda não respondida (na ordem intercalada) ou null quando acabou. */
export function nextUnanswered<T extends Pick<DiagnosticQuestion, 'area' | 'id'>>(questions: T[], answeredIds: Set<string>): T | null {
  return interleaveByArea(questions).find((q) => !answeredIds.has(q.id)) ?? null;
}
