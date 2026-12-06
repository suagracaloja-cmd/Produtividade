import { addDays, parseLocalDate, startOfWeek, toLocalDate } from '@/lib/format';
import type { StudyTask } from '@/types/db';

/** Os 7 dias da semana (domingo a sábado) que contém `anchor`. */
export function weekDates(anchor: string): string[] {
  const start = startOfWeek(anchor);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

/** Grade do mês em semanas (domingo a sábado). Dias fora do mês vêm como null. */
export function monthGrid(year: number, month0: number): (string | null)[][] {
  const first = new Date(year, month0, 1);
  const daysInMonth = new Date(year, month0 + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: first.getDay() }, () => null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(toLocalDate(new Date(year, month0, d)));
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

export function monthRange(year: number, month0: number): { from: string; to: string } {
  return { from: toLocalDate(new Date(year, month0, 1)), to: toLocalDate(new Date(year, month0 + 1, 0)) };
}

export interface DaySummary { total: number; done: number; plannedMinutes: number; doneMinutes: number }

/** Agrupa tarefas por data, ignorando as ignoradas (skipped) — elas não contam como carga do dia. */
export function summarizeByDate(tasks: Pick<StudyTask, 'scheduled_date' | 'status' | 'estimated_minutes'>[]): Record<string, DaySummary> {
  const out: Record<string, DaySummary> = {};
  for (const t of tasks) {
    if (t.status === 'skipped') continue;
    const s = (out[t.scheduled_date] ??= { total: 0, done: 0, plannedMinutes: 0, doneMinutes: 0 });
    s.total += 1; s.plannedMinutes += t.estimated_minutes;
    if (t.status === 'done') { s.done += 1; s.doneMinutes += t.estimated_minutes; }
  }
  return out;
}

export function shiftMonth(year: number, month0: number, delta: number): { year: number; month0: number } {
  const d = new Date(year, month0 + delta, 1);
  return { year: d.getFullYear(), month0: d.getMonth() };
}

export const MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
export const isSameMonth = (date: string, year: number, month0: number) => { const d = parseLocalDate(date); return d.getFullYear() === year && d.getMonth() === month0; };
