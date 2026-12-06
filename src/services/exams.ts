import { unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { ExamAnswerResult, ExamQuestion, ExamStat, ExamSubject, ExamTarget } from '@/types/db';

const TARGET = 'id, title, institution, exam_board, notice_url, exam_date, status';
const Q = 'id, discipline_key, topic, statement, options_json, exam_board, source_type, difficulty';

/** Disciplinas do banco de questões (chave → rótulo). */
export const DISCIPLINES: Record<string, string> = {
  portugues: 'Língua Portuguesa', matematica: 'Matemática', raciocinio_logico: 'Raciocínio lógico', informatica: 'Informática',
  direito_constitucional: 'Direito Constitucional', direito_administrativo: 'Direito Administrativo', conhecimentos_especificos: 'Conhecimentos específicos',
};

export const examsService = {
  async listTargets(): Promise<ExamTarget[]> {
    return unwrap(await supabase.from('exam_targets').select(TARGET).order('created_at', { ascending: false })) ?? [];
  },
  async getTarget(id: string): Promise<ExamTarget> {
    return unwrap(await supabase.from('exam_targets').select(TARGET).eq('id', id).single());
  },
  async createTarget(userId: string, t: Partial<Omit<ExamTarget, 'id' | 'status'>> & { title: string }): Promise<ExamTarget> {
    return unwrap(await supabase.from('exam_targets').insert({ user_id: userId, ...t }).select(TARGET).single());
  },
  async deleteTarget(id: string): Promise<void> {
    unwrap(await supabase.from('exam_targets').delete().eq('id', id));
  },
  async listSubjects(targetId: string): Promise<ExamSubject[]> {
    return unwrap(await supabase.from('exam_subjects').select('id, exam_target_id, name, discipline_key, syllabus, display_order').eq('exam_target_id', targetId).order('display_order').order('name')) ?? [];
  },
  async addSubject(userId: string, s: { exam_target_id: string; name: string; discipline_key?: string | null; syllabus?: string | null }): Promise<ExamSubject> {
    return unwrap(await supabase.from('exam_subjects').insert({ user_id: userId, ...s }).select('id, exam_target_id, name, discipline_key, syllabus, display_order').single());
  },
  async deleteSubject(id: string): Promise<void> {
    unwrap(await supabase.from('exam_subjects').delete().eq('id', id));
  },
  async listQuestions(disciplines: string[], limit = 120): Promise<ExamQuestion[]> {
    return (unwrap(await supabase.from('exam_questions').select(Q).in('discipline_key', disciplines).limit(limit)) ?? []) as ExamQuestion[];
  },
  async getQuestions(ids: string[]): Promise<ExamQuestion[]> {
    if (!ids.length) return [];
    return (unwrap(await supabase.from('exam_questions').select(Q).in('id', ids)) ?? []) as ExamQuestion[];
  },
  async listDisciplineCounts(): Promise<Record<string, number>> {
    const rows = (unwrap(await supabase.from('exam_questions').select('discipline_key')) ?? []) as { discipline_key: string }[];
    return rows.reduce<Record<string, number>>((acc, r) => ((acc[r.discipline_key] = (acc[r.discipline_key] ?? 0) + 1), acc), {});
  },
  async answer(p: { questionId: string; selected: string; targetId?: string | null; subjectId?: string | null; mode?: 'practice' | 'mock'; sessionId?: string | null }): Promise<ExamAnswerResult> {
    return unwrap(await supabase.rpc('submit_exam_answer', { p_question_id: p.questionId, p_selected: p.selected, p_target_id: p.targetId ?? null, p_subject_id: p.subjectId ?? null, p_mode: p.mode ?? 'practice', p_session_id: p.sessionId ?? null }));
  },
  async stats(targetId?: string | null): Promise<ExamStat[]> {
    const rows = unwrap(await supabase.rpc('get_exam_stats', { p_target_id: targetId ?? null })) as any[] | null;
    return (rows ?? []).map((r) => ({ ...r, answered: Number(r.answered), correct: Number(r.correct), accuracy: Number(r.accuracy ?? 0) }));
  },
  async errorNotebook(targetId?: string | null): Promise<(ExamQuestion & { last_selected: string; last_attempted_at: string; wrong_count: number })[]> {
    const rows = unwrap(await supabase.rpc('get_error_notebook', { p_target_id: targetId ?? null })) as any[] | null;
    return (rows ?? []).map((r) => ({ ...r, id: r.question_id, difficulty: 1, wrong_count: Number(r.wrong_count) }));
  },
};
