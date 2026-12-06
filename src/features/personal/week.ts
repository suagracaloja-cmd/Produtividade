import { addDays } from '@/lib/format';
import type { Habit, HabitCheckin } from '@/types/db';

/** Os 7 dias terminando em `today` (ordem cronológica). */
export function lastSevenDays(today: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
}

export interface HabitWeek { days: { date: string; done: boolean }[]; doneCount: number; target: number; metTarget: boolean }

/**
 * Progresso da semana de um hábito. SEM "sequência" que zera: o que importa é quanto foi feito nos últimos 7 dias,
 * para que uma falha nunca apague o histórico nem gere culpa.
 */
export function habitWeek(habit: Pick<Habit, 'id' | 'cadence' | 'target_per_period'>, checkins: Pick<HabitCheckin, 'habit_id' | 'checkin_date'>[], today: string): HabitWeek {
  const done = new Set(checkins.filter((c) => c.habit_id === habit.id).map((c) => c.checkin_date));
  const days = lastSevenDays(today).map((date) => ({ date, done: done.has(date) }));
  const doneCount = days.filter((d) => d.done).length;
  const target = habit.cadence === 'daily' ? Math.max(1, Math.min(7, habit.target_per_period)) : Math.max(1, habit.target_per_period);
  return { days, doneCount, target, metTarget: doneCount >= target };
}

export function weekMessage(w: HabitWeek): string {
  if (w.doneCount === 0) return 'Semana nova, recomeço leve: um dia já conta.';
  if (w.metTarget) return `Meta da semana atingida: ${w.doneCount} ${w.doneCount === 1 ? 'dia' : 'dias'}. Bom ritmo!`;
  return `${w.doneCount} ${w.doneCount === 1 ? 'dia' : 'dias'} feitos. Cada dia conta.`;
}
