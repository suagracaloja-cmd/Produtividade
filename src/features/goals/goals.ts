/** Metas do usuário (user_goals): lógica pura de prazo, agrupamento e resumo. Sem acesso a rede nem a estado. */
import { addDays, parseLocalDate, toLocalDate } from '@/lib/format';
import type { Goal } from '@/types/db';

export const GOAL_TITLE_MAX = 160;
export const GOAL_CATEGORIES: readonly (readonly [string, string])[] = [
  ['career', 'Carreira'], ['study', 'Estudos'], ['language', 'Idiomas'], ['exam', 'Concursos'], ['intellectual', 'Intelectual'], ['personal', 'Pessoal'],
];
export const categoryLabel = (c: string) => GOAL_CATEGORIES.find(([k]) => k === c)?.[1] ?? 'Outra';

/** Prazos oferecidos na tela (sem seletor de data): o prazo é gravado como data absoluta no fuso do aparelho. */
export const DEADLINES: readonly { key: string; label: string; days: number | null }[] = [
  { key: 'none', label: 'Sem prazo', days: null },
  { key: '30', label: '30 dias', days: 30 },
  { key: '90', label: '3 meses', days: 90 },
  { key: '180', label: '6 meses', days: 180 },
  { key: '365', label: '1 ano', days: 365 },
];
export const deadlineDate = (days: number | null, today: string = toLocalDate()): string | null => (days === null ? null : addDays(today, days));

/** `null` = título válido. */
export function validateGoalTitle(raw: string): string | null {
  const t = raw.trim();
  if (t.length < 3) return 'Descreva a meta em ao menos 3 letras.';
  if (t.length > GOAL_TITLE_MAX) return `A meta pode ter no máximo ${GOAL_TITLE_MAX} caracteres.`;
  return null;
}

export type DeadlineState = 'none' | 'ok' | 'soon' | 'overdue';
const DAY = 86_400_000;
/** Dias até o prazo (negativo = vencido), contando por datas do calendário local. */
export function daysLeft(target: string, today: string = toLocalDate()): number {
  return Math.round((parseLocalDate(target).getTime() - parseLocalDate(today).getTime()) / DAY);
}
/** Só metas ativas "vencem"; "em breve" = faltam 7 dias ou menos. */
export function deadlineState(g: Pick<Goal, 'target_date' | 'status'>, today: string = toLocalDate()): DeadlineState {
  if (!g.target_date || g.status !== 'active') return 'none';
  const d = daysLeft(g.target_date, today);
  return d < 0 ? 'overdue' : d <= 7 ? 'soon' : 'ok';
}
export function deadlineLabel(g: Pick<Goal, 'target_date' | 'status'>, today: string = toLocalDate()): string | null {
  if (!g.target_date) return null;
  const d = daysLeft(g.target_date, today);
  if (g.status !== 'active') return `Prazo: ${g.target_date.split('-').reverse().join('/')}`;
  if (d < 0) return `Prazo vencido há ${-d} ${-d === 1 ? 'dia' : 'dias'}`;
  if (d === 0) return 'Prazo termina hoje';
  return `Faltam ${d} ${d === 1 ? 'dia' : 'dias'}`;
}

export interface GroupedGoals { active: Goal[]; paused: Goal[]; achieved: Goal[] }
/** Ativas por prazo mais próximo (sem prazo por último); pausadas e concluídas das mais recentes às mais antigas. "Desistidas" não aparecem. */
export function groupGoals(goals: Goal[]): GroupedGoals {
  const byRecent = (a: Goal, b: Goal) => b.created_at.localeCompare(a.created_at);
  const active = goals.filter((g) => g.status === 'active').sort((a, b) => {
    if (a.target_date && b.target_date) return a.target_date.localeCompare(b.target_date) || byRecent(a, b);
    if (a.target_date) return -1;
    if (b.target_date) return 1;
    return byRecent(a, b);
  });
  return { active, paused: goals.filter((g) => g.status === 'paused').sort(byRecent), achieved: goals.filter((g) => g.status === 'achieved').sort(byRecent) };
}

export interface GoalSummary { active: number; paused: number; achieved: number; overdue: number; tracked: number; achievedPct: number }
export function summarizeGoals(goals: Goal[], today: string = toLocalDate()): GoalSummary {
  const g = groupGoals(goals);
  const tracked = g.active.length + g.paused.length + g.achieved.length;
  return {
    active: g.active.length, paused: g.paused.length, achieved: g.achieved.length, tracked,
    overdue: g.active.filter((x) => deadlineState(x, today) === 'overdue').length,
    achievedPct: tracked === 0 ? 0 : Math.round((g.achieved.length / tracked) * 100),
  };
}
