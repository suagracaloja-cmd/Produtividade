import { unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { DashboardSummary, ReviewItem, StudySession, StudyTask } from '@/types/db';

const TASK_COLS = 'id, plan_id, title, category, scheduled_date, estimated_minutes, status, completed_at, rescheduled_from, source, lesson_id, course_id';
export type NewTask = Pick<StudyTask, 'title' | 'category' | 'scheduled_date' | 'estimated_minutes'> & Partial<Pick<StudyTask, 'source' | 'lesson_id' | 'course_id'>>;

export const planningService = {
  async getDashboardSummary(today: string): Promise<DashboardSummary> {
    // o fuso do aparelho define o que é "hoje" e os "dias ativos" (o banco cai para UTC se o nome for desconhecido)
    const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } })();
    return unwrap(await supabase.rpc('get_dashboard_summary', { p_today: today, p_tz: tz }));
  },
  async listTasks(from: string, to: string): Promise<StudyTask[]> {
    return (unwrap(await supabase.from('study_tasks').select(TASK_COLS).gte('scheduled_date', from).lte('scheduled_date', to).order('scheduled_date').order('created_at')) ?? []) as StudyTask[];
  },
  async createTasks(userId: string, tasks: NewTask[]): Promise<StudyTask[]> {
    if (!tasks.length) return [];
    return (unwrap(await supabase.from('study_tasks').insert(tasks.map((t) => ({ user_id: userId, ...t }))).select(TASK_COLS)) ?? []) as StudyTask[];
  },
  async setTaskDone(id: string, done: boolean): Promise<void> {
    unwrap(await supabase.from('study_tasks').update({ status: done ? 'done' : 'planned', completed_at: done ? new Date().toISOString() : null }).eq('id', id));
  },
  async skipTask(id: string): Promise<void> {
    unwrap(await supabase.from('study_tasks').update({ status: 'skipped' }).eq('id', id));
  },
  async deleteTask(id: string): Promise<void> {
    unwrap(await supabase.from('study_tasks').delete().eq('id', id));
  },
  async rescheduleTask(id: string, newDate: string): Promise<StudyTask> {
    return unwrap(await supabase.rpc('reschedule_task', { p_task_id: id, p_new_date: newDate }));
  },
  async recordSession(userId: string, s: { category: string; started_at: string; ended_at: string; duration_seconds: number; related_lesson_id?: string | null }): Promise<void> {
    unwrap(await supabase.from('study_sessions').insert({ user_id: userId, ...s }));
  },
  async listSessions(sinceIso: string): Promise<StudySession[]> {
    return unwrap(await supabase.from('study_sessions').select('id, category, started_at, ended_at, duration_seconds, related_lesson_id').gte('started_at', sinceIso).order('started_at', { ascending: false })) ?? [];
  },
  async listDueReviews(limit = 20): Promise<ReviewItem[]> {
    return unwrap(await supabase.from('review_items').select('id, lesson_id, ease_factor, review_interval, repetitions, lapses, last_reviewed_at, next_review_at').lte('next_review_at', new Date().toISOString()).order('next_review_at').limit(limit)) ?? [];
  },
  async listReviewItems(): Promise<ReviewItem[]> {
    return unwrap(await supabase.from('review_items').select('id, lesson_id, ease_factor, review_interval, repetitions, lapses, last_reviewed_at, next_review_at').order('next_review_at')) ?? [];
  },
  async gradeReview(itemId: string, quality: number): Promise<ReviewItem> {
    return unwrap(await supabase.rpc('grade_review', { p_item_id: itemId, p_quality: quality }));
  },
};
