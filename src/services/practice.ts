import { mapFunctionError } from './news';
import { unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type {
  DiagnosticQuestion, DiagnosticSummary, Habit, HabitCheckin, JournalEntry, PoliticalCase, PoliticalConcept, PoliticalReading,
  PortfolioProject, PracticePrompt, PracticeSubmission,
} from '@/types/db';

export const practiceService = {
  async listPrompts(kind: PracticePrompt['kind']): Promise<PracticePrompt[]> {
    return unwrap(await supabase.from('practice_prompts').select('id, slug, kind, track, language, title, prompt, guidance, criteria_json, model_outline, difficulty').eq('kind', kind).order('display_order')) ?? [];
  },
  async submit(userId: string, s: { prompt_id: string; answer_text: string; self_scores_json: Record<string, number> }): Promise<PracticeSubmission> {
    return unwrap(await supabase.from('practice_submissions').insert({ user_id: userId, ...s }).select('id, prompt_id, answer_text, self_scores_json, ai_feedback, created_at').single());
  },
  async listSubmissions(): Promise<PracticeSubmission[]> {
    return unwrap(await supabase.from('practice_submissions').select('id, prompt_id, answer_text, self_scores_json, ai_feedback, created_at').order('created_at', { ascending: false }).limit(100)) ?? [];
  },
  async requestFeedback(submissionId: string): Promise<string> {
    const { data, error } = await supabase.functions.invoke('ai-gateway', { body: { task: 'practice_feedback', submission_id: submissionId } });
    if (error) throw await mapFunctionError(error);
    return (data as { feedback: string }).feedback;
  },
};

export const diagnosticService = {
  async listQuestions(): Promise<DiagnosticQuestion[]> {
    return (unwrap(await supabase.from('diagnostic_questions').select('id, slug, area, level_hint, question, options_json').order('slug')) ?? []) as DiagnosticQuestion[];
  },
  async listAnswers(): Promise<{ question_id: string; selected: string; is_correct: boolean }[]> {
    return unwrap(await supabase.from('diagnostic_answers').select('question_id, selected, is_correct')) ?? [];
  },
  async answer(questionId: string, selected: string): Promise<{ is_correct: boolean; correct_option: string; explanation: string }> {
    return unwrap(await supabase.rpc('submit_diagnostic_answer', { p_question_id: questionId, p_selected: selected }));
  },
  async summary(): Promise<DiagnosticSummary> {
    return unwrap(await supabase.rpc('get_diagnostic_summary'));
  },
};

export const personalService = {
  async listHabits(): Promise<Habit[]> {
    return unwrap(await supabase.from('habits').select('id, title, description, cadence, target_per_period, is_active').eq('is_active', true).order('created_at')) ?? [];
  },
  async addHabit(userId: string, h: { title: string; description?: string; cadence?: Habit['cadence']; target_per_period?: number }): Promise<Habit> {
    return unwrap(await supabase.from('habits').insert({ user_id: userId, ...h }).select('id, title, description, cadence, target_per_period, is_active').single());
  },
  async archiveHabit(id: string): Promise<void> {
    unwrap(await supabase.from('habits').update({ is_active: false }).eq('id', id));
  },
  async listCheckins(sinceDate: string): Promise<HabitCheckin[]> {
    return unwrap(await supabase.from('habit_checkins').select('id, habit_id, checkin_date, note').gte('checkin_date', sinceDate)) ?? [];
  },
  async setCheckin(userId: string, habitId: string, date: string, on: boolean): Promise<void> {
    if (on) unwrap(await supabase.from('habit_checkins').upsert({ user_id: userId, habit_id: habitId, checkin_date: date }, { onConflict: 'habit_id,checkin_date', ignoreDuplicates: true }));
    else unwrap(await supabase.from('habit_checkins').delete().eq('habit_id', habitId).eq('checkin_date', date));
  },
  async listJournal(type?: JournalEntry['entry_type']): Promise<JournalEntry[]> {
    let q = supabase.from('journal_entries').select('id, entry_type, entry_date, title, body, created_at').order('entry_date', { ascending: false }).order('created_at', { ascending: false }).limit(60);
    if (type) q = q.eq('entry_type', type);
    return unwrap(await q) ?? [];
  },
  async addJournal(userId: string, e: { entry_type: JournalEntry['entry_type']; entry_date: string; title?: string; body: string }): Promise<JournalEntry> {
    return unwrap(await supabase.from('journal_entries').insert({ user_id: userId, ...e }).select('id, entry_type, entry_date, title, body, created_at').single());
  },
  async deleteJournal(id: string): Promise<void> {
    unwrap(await supabase.from('journal_entries').delete().eq('id', id));
  },
};

const PROJECT = 'id, course_id, title, description, repository_url, technologies_json, status, completed_at, created_at';
export const portfolioService = {
  async list(): Promise<PortfolioProject[]> {
    return unwrap(await supabase.from('portfolio_projects').select(PROJECT).order('created_at', { ascending: false })) ?? [];
  },
  async add(userId: string, p: Pick<PortfolioProject, 'title'> & Partial<Pick<PortfolioProject, 'description' | 'repository_url' | 'technologies_json' | 'status' | 'course_id'>>): Promise<PortfolioProject> {
    const completed_at = p.status === 'completed' ? new Date().toISOString() : null;
    return unwrap(await supabase.from('portfolio_projects').insert({ user_id: userId, ...p, completed_at }).select(PROJECT).single());
  },
  async setStatus(id: string, status: PortfolioProject['status']): Promise<void> {
    unwrap(await supabase.from('portfolio_projects').update({ status, completed_at: status === 'completed' ? new Date().toISOString() : null }).eq('id', id));
  },
  async remove(id: string): Promise<void> {
    unwrap(await supabase.from('portfolio_projects').delete().eq('id', id));
  },
};

export const politicsService = {
  async concepts(): Promise<PoliticalConcept[]> {
    return unwrap(await supabase.from('political_concepts').select('id, term, definition, historical_context, related_concepts_json, references_json').order('term')) ?? [];
  },
  async readings(): Promise<PoliticalReading[]> {
    return unwrap(await supabase.from('political_readings').select('id, title, author, description, source_url, reading_type, publication_date').order('title')) ?? [];
  },
  async cases(): Promise<PoliticalCase[]> {
    return unwrap(await supabase.from('political_case_studies').select('id, title, historical_period, description, perspectives_json, references_json').order('title')) ?? [];
  },
};
