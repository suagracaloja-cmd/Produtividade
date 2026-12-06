import { unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type {
  Academy, Achievement, Assessment, AssessmentAttempt, AssessmentResult, CompleteLessonResult, Competency, Course, Enrollment,
  Exercise, ExerciseFeedback, HistoryEvent, Lesson, LessonLite, LessonProgress, Module, SearchHit, Unit,
} from '@/types/db';

export interface Catalog { academies: Academy[]; courses: Course[]; units: Unit[]; modules: Module[]; lessons: LessonLite[] }

const COURSE_COLS = 'id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order';
const EXERCISE_COLS = 'id, lesson_id, exercise_type, question, difficulty, display_order, options_json, rubric_json';

export const learningService = {
  /** Catálogo leve (sem o texto das aulas): usado para calcular progresso e navegação. */
  async getCatalog(): Promise<Catalog> {
    const [academies, courses, units, modules, lessons] = await Promise.all([
      supabase.from('academies').select('id, slug, name, description, category, icon, display_order').order('display_order'),
      supabase.from('courses').select(COURSE_COLS).order('display_order'),
      supabase.from('course_units').select('id, course_id, title, description, display_order').order('display_order'),
      supabase.from('course_modules').select('id, course_id, unit_id, title, description, display_order').order('display_order'),
      supabase.from('lessons').select('id, module_id, slug, title, estimated_minutes, display_order').order('display_order'),
    ]);
    return {
      academies: unwrap(academies) ?? [], courses: unwrap(courses) ?? [], units: unwrap(units) ?? [],
      modules: unwrap(modules) ?? [], lessons: unwrap(lessons) ?? [],
    };
  },
  async getLesson(id: string): Promise<Lesson> {
    return unwrap(await supabase.from('lessons').select('id, module_id, slug, title, estimated_minutes, display_order, objectives, prerequisites, content, examples, practical_application, summary, references_json').eq('id', id).single());
  },
  async listExercises(lessonId: string): Promise<Exercise[]> {
    return (unwrap(await supabase.from('exercises').select(EXERCISE_COLS).eq('lesson_id', lessonId).order('display_order')) ?? []) as Exercise[];
  },
  async listEnrollments(): Promise<Enrollment[]> {
    return unwrap(await supabase.from('user_enrollments').select('id, course_id, status, enrolled_at').order('enrolled_at', { ascending: false })) ?? [];
  },
  async listLessonProgress(): Promise<LessonProgress[]> {
    return unwrap(await supabase.from('lesson_progress').select('lesson_id, status, completed_at')) ?? [];
  },
  async enroll(courseId: string): Promise<Enrollment> {
    return unwrap(await supabase.rpc('enroll_in_course', { p_course_id: courseId }));
  },
  async startLesson(lessonId: string): Promise<LessonProgress> {
    return unwrap(await supabase.rpc('start_lesson', { p_lesson_id: lessonId }));
  },
  async submitExercise(exerciseId: string, answer: Record<string, unknown>, context: 'lesson' | 'review' = 'lesson'): Promise<ExerciseFeedback> {
    return unwrap(await supabase.rpc('submit_exercise_attempt', { p_exercise_id: exerciseId, p_answer: answer, p_context: context }));
  },
  async completeLesson(lessonId: string): Promise<CompleteLessonResult> {
    return unwrap(await supabase.rpc('complete_lesson', { p_lesson_id: lessonId }));
  },
  async getAssessmentForCourse(courseId: string): Promise<Assessment | null> {
    const rows = unwrap(await supabase.from('assessments').select('id, course_id, slug, title, description, passing_score, questions_json').eq('course_id', courseId).limit(1));
    return (rows?.[0] as Assessment | undefined) ?? null;
  },
  async getAssessment(id: string): Promise<Assessment> {
    return unwrap(await supabase.from('assessments').select('id, course_id, slug, title, description, passing_score, questions_json').eq('id', id).single()) as Assessment;
  },
  async submitAssessment(assessmentId: string, answers: Record<string, unknown>): Promise<AssessmentResult> {
    return unwrap(await supabase.rpc('submit_assessment', { p_assessment_id: assessmentId, p_answers: answers }));
  },
  async getAssessmentAttempt(id: string): Promise<AssessmentAttempt> {
    return unwrap(await supabase.from('assessment_attempts').select('id, assessment_id, score, passed, answers_json, results_json, completed_at').eq('id', id).single());
  },
  async listAssessmentAttempts(assessmentId: string): Promise<AssessmentAttempt[]> {
    return unwrap(await supabase.from('assessment_attempts').select('id, assessment_id, score, passed, answers_json, results_json, completed_at').eq('assessment_id', assessmentId).order('completed_at', { ascending: false })) ?? [];
  },
  async listCompetencies(): Promise<Competency[]> {
    return unwrap(await supabase.from('user_competencies').select('id, course_id, competency, current_level, evidence_json, assessed_at').order('assessed_at', { ascending: false })) ?? [];
  },
  async listAchievements(): Promise<Achievement[]> {
    return unwrap(await supabase.from('achievements').select('id, achievement_type, title, earned_at').order('earned_at', { ascending: false })) ?? [];
  },
  /** Busca em cursos e aulas publicados (RLS decide o que aparece). A consulta já chega normalizada (2–80 caracteres). */
  async searchContent(query: string, limit = 30): Promise<SearchHit[]> {
    return (unwrap(await supabase.rpc('search_content', { p_query: query, p_limit: limit })) ?? []) as SearchHit[];
  },
  /** Linha do tempo do próprio usuário; `before` = occurred_at do último item já carregado (paginação). */
  async listHistory(before: string | null, limit = 30): Promise<HistoryEvent[]> {
    return (unwrap(await supabase.rpc('learning_history', { p_before: before, p_limit: limit })) ?? []) as HistoryEvent[];
  },
};
