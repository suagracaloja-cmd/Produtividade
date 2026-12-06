import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { planningService } from '@/services/planning';
import { useUserId } from '@/stores/session';
import { addDays, toLocalDate } from '@/lib/format';
import { minutesLeftToday, planDay, rebalanceDay } from '@/features/planner/planner';
import { planningCandidates } from '@/features/learning/progress';
import type { Catalog } from '@/services/learning';
import type { DashboardSummary, Enrollment, LessonProgress, Preferences, StudyTask } from '@/types/db';

export function useDashboard(day: string = toLocalDate()) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.dashboard(day), uid], queryFn: () => planningService.getDashboardSummary(day), enabled: !!uid });
}
export function useTasks(from: string, to: string) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.tasks(from, to), uid], queryFn: () => planningService.listTasks(from, to), enabled: !!uid });
}
export function useDueReviews() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.reviews, 'due', uid], queryFn: () => planningService.listDueReviews(50), enabled: !!uid });
}

/** Invalida tudo que depende de tarefas/dashboard após uma mudança. */
export function useInvalidatePlanning() {
  const qc = useQueryClient();
  return () => Promise.all([qc.invalidateQueries({ queryKey: qk.tasksAll }), qc.invalidateQueries({ queryKey: ['dashboard'] })]);
}
export function useToggleTask() {
  const invalidate = useInvalidatePlanning();
  return useMutation({ mutationFn: ({ id, done }: { id: string; done: boolean }) => planningService.setTaskDone(id, done), onSuccess: invalidate });
}


// ---------------------------------------------------------------------------------------------
// Ações do planejador: usam a lógica pura em features/planner e persistem via services.
// ---------------------------------------------------------------------------------------------

export interface PlanContext {
  today: string; prefs: Preferences; catalog: Catalog; enrollments: Enrollment[]; progress: LessonProgress[];
  dashboard: DashboardSummary; todayTasks: StudyTask[];
}

/** Calcula as tarefas sugeridas para hoje sem duplicar o que já existe. */
export function buildSuggestion(ctx: PlanContext) {
  const live = ctx.todayTasks.filter((t) => t.status === 'planned' || t.status === 'done');
  const taken = new Set(live.map((t) => t.lesson_id).filter(Boolean));
  const hasReview = live.some((t) => t.category === 'review');
  return planDay({
    date: ctx.today,
    availableMinutes: ctx.prefs.daily_available_minutes,
    priorities: ctx.prefs.priorities_json,
    candidates: planningCandidates(ctx.catalog, ctx.enrollments, ctx.progress).filter((c) => !taken.has(c.lessonId)),
    reviewsDue: hasReview ? 0 : ctx.dashboard.reviews_due,
    alreadyPlannedMinutes: live.reduce((s, t) => s + t.estimated_minutes, 0),
  });
}

export function useSuggestDay() {
  const uid = useUserId();
  const invalidate = useInvalidatePlanning();
  return useMutation({
    mutationFn: async (ctx: PlanContext) => {
      const tasks = buildSuggestion(ctx);
      if (!tasks.length) return 0;
      await planningService.createTasks(uid!, tasks);
      return tasks.length;
    },
    onSuccess: invalidate,
  });
}

/** "Reorganizar meu dia": mantém o que cabe hoje e reagenda o restante (nada é apagado). */
export function useRebalanceDay() {
  const invalidate = useInvalidatePlanning();
  return useMutation({
    mutationFn: async (ctx: PlanContext) => {
      const from = addDays(ctx.today, -7);
      const [recent, future] = await Promise.all([planningService.listTasks(from, ctx.today), planningService.listTasks(addDays(ctx.today, 1), addDays(ctx.today, 21))]);
      const pending = recent.filter((t) => t.status === 'planned');
      const doneMinutes = recent.filter((t) => t.scheduled_date === ctx.today && t.status === 'done').reduce((s, t) => s + t.estimated_minutes, 0);
      const futureLoad: Record<string, number> = {};
      for (const t of future) if (t.status === 'planned') futureLoad[t.scheduled_date] = (futureLoad[t.scheduled_date] ?? 0) + t.estimated_minutes;
      const result = rebalanceDay({
        today: ctx.today, pending,
        minutesRemainingToday: minutesLeftToday(ctx.prefs.daily_available_minutes, ctx.dashboard.minutes_studied_today, doneMinutes),
        dailyMinutes: ctx.prefs.daily_available_minutes, studyDays: ctx.prefs.preferred_study_days, priorities: ctx.prefs.priorities_json, futureLoad,
      });
      // tarefas atrasadas que cabem hoje voltam para hoje; o excedente vai para os próximos dias
      for (const id of result.keep) {
        const t = pending.find((p) => p.id === id)!;
        if (t.scheduled_date !== ctx.today) await planningService.rescheduleTask(id, ctx.today);
      }
      for (const m of result.moves) await planningService.rescheduleTask(m.id, m.toDate);
      return { kept: result.keep.length, moved: result.moves.length };
    },
    onSuccess: invalidate,
  });
}