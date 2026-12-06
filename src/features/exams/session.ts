import type { ExamQuestion } from '@/types/db';

/** PRNG determinístico (mulberry32) para sorteios reproduzíveis em testes. */
export function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], rnd: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/**
 * Monta uma sessão de questões. Em simulado, distribui o total entre as disciplinas de forma equilibrada
 * (round-robin sobre cada banco embaralhado) para não concentrar tudo em uma matéria.
 */
export function buildSession(questions: ExamQuestion[], count: number, rnd: () => number = Math.random): ExamQuestion[] {
  const n = Math.max(1, Math.min(count, questions.length));
  const byDiscipline = new Map<string, ExamQuestion[]>();
  for (const q of questions) byDiscipline.set(q.discipline_key, [...(byDiscipline.get(q.discipline_key) ?? []), q]);
  const pools = shuffle([...byDiscipline.keys()], rnd).map((k) => shuffle(byDiscipline.get(k)!, rnd));
  const out: ExamQuestion[] = [];
  while (out.length < n && pools.some((p) => p.length)) {
    for (const p of pools) {
      const q = p.shift();
      if (q) out.push(q);
      if (out.length >= n) break;
    }
  }
  return shuffle(out, rnd);
}

export interface SessionAnswer { questionId: string; discipline: string; selected: string; correct: boolean }
export interface SessionSummary { total: number; correct: number; accuracy: number; byDiscipline: { discipline: string; total: number; correct: number; accuracy: number }[] }

export function summarizeSession(answers: SessionAnswer[]): SessionSummary {
  const by = new Map<string, { total: number; correct: number }>();
  for (const a of answers) {
    const cur = by.get(a.discipline) ?? { total: 0, correct: 0 };
    cur.total += 1;
    if (a.correct) cur.correct += 1;
    by.set(a.discipline, cur);
  }
  const correct = answers.filter((a) => a.correct).length;
  return {
    total: answers.length,
    correct,
    accuracy: answers.length ? correct / answers.length : 0,
    byDiscipline: [...by.entries()].map(([discipline, v]) => ({ discipline, ...v, accuracy: v.total ? v.correct / v.total : 0 })).sort((a, b) => a.accuracy - b.accuracy),
  };
}

/** Dias inteiros até a data da prova (data local). null se não há data; negativo se já passou. */
export function daysUntil(examDate: string | null, today: string): number | null {
  if (!examDate) return null;
  const toUtc = (s: string) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y!, (m ?? 1) - 1, d ?? 1); };
  return Math.round((toUtc(examDate) - toUtc(today)) / 86_400_000);
}
