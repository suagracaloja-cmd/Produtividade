import { addDays, parseLocalDate } from '@/lib/format';
import type { NewTask } from '@/services/planning';
import type { StudyTask } from '@/types/db';

/** Prioridade padrão: CARREIRA primeiro (pesos relativos; o usuário pode alterar). */
export const DEFAULT_PRIORITIES: Record<string, number> = {
  backend: 30, corporate: 20, english: 20, communication: 10, intellectual: 8, politics: 5, concurso: 4, 'personal-development': 3,
};

export interface LessonCandidate { lessonId: string; courseId: string; title: string; courseTitle: string; category: string; minutes: number }

export interface PlanInput {
  date: string;
  availableMinutes: number;
  priorities: Record<string, number>;
  /** Próximas aulas, na ordem em que devem ser estudadas (várias por curso, em sequência). */
  candidates: LessonCandidate[];
  reviewsDue: number;
  /** Minutos já planejados/feitos hoje (não sobrecarregar o dia). */
  alreadyPlannedMinutes: number;
}

const REVIEW_MIN_PER_ITEM = 4;
const MIN_BUDGET = 10;

/** Sugere o dia SEM ultrapassar a disponibilidade informada. Determinístico e sem efeitos colaterais. */
export function planDay(input: PlanInput): NewTask[] {
  const budget = Math.floor(input.availableMinutes - input.alreadyPlannedMinutes);
  if (budget < MIN_BUDGET) return [];
  const tasks: NewTask[] = [];
  let used = 0;

  if (input.reviewsDue > 0) {
    const cap = Math.floor(budget * 0.25);
    const minutes = Math.max(5, Math.min(input.reviewsDue * REVIEW_MIN_PER_ITEM, cap));
    if (minutes <= budget) {
      tasks.push({ title: `Revisar ${input.reviewsDue} ${input.reviewsDue === 1 ? 'aula' : 'aulas'} (revisão espaçada)`, category: 'review', scheduled_date: input.date, estimated_minutes: minutes, source: 'suggested' });
      used += minutes;
    }
  }

  const byCategory = new Map<string, LessonCandidate[]>();
  for (const c of input.candidates) {
    if ((input.priorities[c.category] ?? 0) <= 0) continue;
    byCategory.set(c.category, [...(byCategory.get(c.category) ?? []), c]);
  }
  const cats = [...byCategory.keys()].sort((a, b) => (input.priorities[b]! - input.priorities[a]!) || a.localeCompare(b));
  const sumW = cats.reduce((s, c) => s + input.priorities[c]!, 0);
  const remaining = budget - used;

  for (const cat of cats) {
    const allocated = Math.floor((remaining * input.priorities[cat]!) / sumW);
    let spent = 0;
    let picked = 0;
    for (const l of byCategory.get(cat)!) {
      const fitsAllocation = allocated - spent >= 0.6 * l.minutes;
      const fitsBudget = used + l.minutes <= budget;
      if (!fitsAllocation || !fitsBudget) break;
      tasks.push({ title: l.title, category: cat, scheduled_date: input.date, estimated_minutes: l.minutes, source: 'suggested', lesson_id: l.lessonId, course_id: l.courseId });
      spent += l.minutes; used += l.minutes; picked++;
    }
    if (!picked) {
      // nenhuma aula inteira cabe: reserva um bloco de foco na próxima aula, limitado ao que sobrou
      const first = byCategory.get(cat)![0]!;
      const block = Math.min(allocated, budget - used);
      if (block >= 10) {
        tasks.push({ title: `Começar: ${first.title}`, category: cat, scheduled_date: input.date, estimated_minutes: block, source: 'suggested', lesson_id: first.lessonId, course_id: first.courseId });
        used += block;
      }
    }
  }
  return tasks;
}

/** Próximos dias de estudo preferidos a partir de `from` (exclusive). */
export function nextStudyDays(from: string, studyDays: number[], count: number, horizon = 28): string[] {
  const days = studyDays.length ? studyDays : [1, 2, 3, 4, 5];
  const out: string[] = [];
  for (let i = 1; i <= horizon && out.length < count; i++) {
    const d = addDays(from, i);
    if (days.includes(parseLocalDate(d).getDay())) out.push(d);
  }
  return out;
}

export interface RebalanceInput {
  today: string;
  /** Tarefas ainda 'planned' de hoje e de dias anteriores. */
  pending: Pick<StudyTask, 'id' | 'category' | 'estimated_minutes' | 'scheduled_date'>[];
  minutesRemainingToday: number;
  dailyMinutes: number;
  studyDays: number[];
  priorities: Record<string, number>;
  /** Minutos já planejados nos próximos dias (data → minutos). */
  futureLoad: Record<string, number>;
}
export interface RebalanceResult { keep: string[]; moves: { id: string; toDate: string }[] }

/**
 * "Reorganizar meu dia": mantém hoje o que cabe no tempo restante (revisões e prioridades maiores primeiro)
 * e REAGENDA o resto para os próximos dias de estudo. Nada é apagado; o histórico fica preservado.
 */
export function rebalanceDay(input: RebalanceInput): RebalanceResult {
  const weight = (cat: string) => (cat === 'review' ? Number.MAX_SAFE_INTEGER : input.priorities[cat] ?? 0);
  const ordered = [...input.pending].sort((a, b) =>
    weight(b.category) - weight(a.category) || a.scheduled_date.localeCompare(b.scheduled_date));
  const keep: string[] = [];
  const overflow: typeof ordered = [];
  let left = Math.max(0, input.minutesRemainingToday);
  for (const t of ordered) {
    if (t.estimated_minutes <= left) { keep.push(t.id); left -= t.estimated_minutes; } else overflow.push(t);
  }
  const days = nextStudyDays(input.today, input.studyDays, 14);
  const load = { ...input.futureLoad };
  const moves: RebalanceResult['moves'] = [];
  for (const t of overflow) {
    // cabe em algum dia? usa o primeiro que couber; se nada couber (tarefa maior que o dia ou agenda cheia), usa o dia MENOS carregado
    // (empate → o mais cedo), em vez de empilhar tudo no primeiro dia
    const fits = days.find((d) => (load[d] ?? 0) + t.estimated_minutes <= input.dailyMinutes);
    const leastLoaded = days.reduce<string | undefined>((best, d) => (best === undefined || (load[d] ?? 0) < (load[best] ?? 0) ? d : best), undefined);
    const target = fits ?? leastLoaded ?? addDays(input.today, 1);
    load[target] = (load[target] ?? 0) + t.estimated_minutes;
    moves.push({ id: t.id, toDate: target });
  }
  return { keep, moves };
}

/** Quantos minutos o usuário ainda tem hoje, dado o que já estudou/fez. */
export const minutesLeftToday = (availableMinutes: number, studiedMinutesToday: number, doneTaskMinutes: number) =>
  Math.max(0, availableMinutes - Math.max(studiedMinutesToday, doneTaskMinutes));

/** O dia (YYYY-MM-DD) é um dos dias de estudo preferidos? Lista vazia = padrão de segunda a sexta. */
export function isStudyDay(date: string, studyDays: number[]): boolean {
  const days = studyDays.length ? studyDays : [1, 2, 3, 4, 5];
  return days.includes(parseLocalDate(date).getDay());
}

export interface SuggestionInput {
  today: string;
  availableMinutes: number;
  priorities: Record<string, number>;
  candidates: LessonCandidate[];
  reviewsDue: number;
  /** Tarefas de hoje (qualquer status; só 'planned' e 'done' contam). */
  todayTasks: Pick<StudyTask, 'status' | 'category' | 'estimated_minutes' | 'lesson_id'>[];
  /** Minutos efetivamente estudados hoje (aulas abertas fora de tarefas também gastam o tempo do dia). */
  minutesStudiedToday: number;
}

/**
 * "Sugerir meu dia": monta o que ainda cabe hoje SEM ultrapassar a disponibilidade informada.
 * O tempo já comprometido = tarefas ainda planejadas + o que já foi consumido hoje (o maior entre minutos estudados e minutos de tarefas feitas,
 * para não contar duas vezes uma tarefa estudada). Não repete aulas já planejadas/feitas hoje nem uma segunda tarefa de revisão.
 */
export function suggestForToday(i: SuggestionInput): NewTask[] {
  const live = i.todayTasks.filter((t) => t.status === 'planned' || t.status === 'done');
  const taken = new Set(live.map((t) => t.lesson_id).filter(Boolean));
  const hasReview = live.some((t) => t.category === 'review');
  const pendingMinutes = live.filter((t) => t.status === 'planned').reduce((s, t) => s + t.estimated_minutes, 0);
  const doneMinutes = live.filter((t) => t.status === 'done').reduce((s, t) => s + t.estimated_minutes, 0);
  return planDay({
    date: i.today,
    availableMinutes: i.availableMinutes,
    priorities: i.priorities,
    candidates: i.candidates.filter((c) => !taken.has(c.lessonId)),
    reviewsDue: hasReview ? 0 : i.reviewsDue,
    alreadyPlannedMinutes: pendingMinutes + Math.max(i.minutesStudiedToday, doneMinutes),
  });
}
