/** Tipos das linhas/retornos usados pelo app (espelham as migrations em supabase/migrations). */
export type AcademySlug = 'corporate' | 'backend' | 'english' | 'communication' | 'intellectual' | 'politics' | 'concurso' | 'personal-development';

export interface Profile {
  id: string; full_name: string | null; avatar_url: string | null; avatar_path: string | null; avatar_updated_at: string | null; onboarding_completed_at: string | null;
}
export interface Preferences {
  user_id: string; theme: 'system' | 'light' | 'dark'; text_size: 'normal' | 'large' | 'xlarge'; language: string;
  daily_available_minutes: number; preferred_study_days: number[]; notifications_enabled: boolean; reminder_minutes: number; priorities_json: Record<string, number>;
}
export interface Goal { id: string; title: string; description: string | null; category: string; target_date: string | null; status: 'active' | 'achieved' | 'paused' | 'dropped'; created_at: string }

export interface Academy { id: string; slug: AcademySlug; name: string; description: string; category: string; icon: string | null; display_order: number }
export interface Course {
  id: string; academy_id: string; slug: string; title: string; description: string; syllabus: string | null; objectives: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced'; level_code: string | null; estimated_minutes: number; display_order: number;
}
export interface Unit { id: string; course_id: string; title: string; description: string | null; display_order: number }
export interface Module { id: string; course_id: string; unit_id: string | null; title: string; description: string | null; display_order: number }
export interface LessonLite { id: string; module_id: string; slug: string; title: string; estimated_minutes: number; display_order: number }
export interface Lesson extends LessonLite {
  objectives: string[]; prerequisites: string[]; content: string; examples: string | null; practical_application: string | null;
  summary: string | null; references_json: { title: string; url?: string; note?: string }[];
}
export type ExerciseType = 'multiple_choice' | 'true_false' | 'matching' | 'problem_solving' | 'open_response' | 'project' | 'case_study';
export interface Option { id: string; text: string }
export interface Exercise {
  id: string; lesson_id: string; exercise_type: ExerciseType; question: string; difficulty: number; display_order: number;
  options_json: Option[] | { left: Option[]; right: Option[] } | null; rubric_json: string[] | null;
}
export const isAutoGradable = (t: ExerciseType) => t === 'multiple_choice' || t === 'true_false' || t === 'matching' || t === 'problem_solving';

export interface AssessmentQuestion { id: string; exercise_type: ExerciseType; question: string; options_json: Exercise['options_json'] }
export interface Assessment { id: string; course_id: string; slug: string; title: string; description: string | null; passing_score: number; questions_json: AssessmentQuestion[] }
export interface AssessmentResultItem { question_id: string; score: number; is_correct: boolean; answer_key: unknown; explanation: string }
export interface AssessmentResult { attempt_id: string; score: number; passed: boolean; passing_score: number; results: AssessmentResultItem[] }
export interface AssessmentAttempt { id: string; assessment_id: string; score: number; passed: boolean; answers_json: Record<string, unknown>; results_json: AssessmentResultItem[]; completed_at: string }

export interface Enrollment { id: string; course_id: string; status: 'active' | 'completed' | 'paused' | 'dropped'; enrolled_at: string }
export interface LessonProgress { lesson_id: string; status: 'in_progress' | 'completed'; completed_at: string | null }
export interface ExerciseFeedback { attempt_id: string; grading_method: 'auto' | 'self_assessed'; is_correct: boolean | null; score: number; explanation: string; answer_key: any }
export interface CompleteLessonResult { completed: boolean; reason?: 'needs_practice'; correct: number; total: number; required: number; lessons_done?: number; lessons_total?: number }
export interface Competency { id: string; course_id: string; competency: string; current_level: 'started' | 'developing' | 'proficient'; evidence_json: Record<string, any>; assessed_at: string }
export interface Achievement { id: string; achievement_type: string; title: string; earned_at: string }

export interface ReviewItem { id: string; lesson_id: string; ease_factor: number; review_interval: number; repetitions: number; lapses: number; last_reviewed_at: string | null; next_review_at: string }
export interface StudyTask {
  id: string; plan_id: string | null; title: string; category: string; scheduled_date: string; estimated_minutes: number;
  status: 'planned' | 'done' | 'rescheduled' | 'skipped'; completed_at: string | null; rescheduled_from: string | null;
  source: 'manual' | 'suggested'; lesson_id: string | null; course_id: string | null;
}
export interface StudySession { id: string; category: string; started_at: string; ended_at: string; duration_seconds: number; related_lesson_id: string | null }
export interface DashboardSummary {
  lessons_completed: number; lessons_total: number; minutes_studied_week: number; minutes_studied_today: number; reviews_due: number;
  tasks_today_total: number; tasks_today_done: number; assessments_passed: number; competencies: number; active_days_last_7: number;
}

export interface NewsSource { id: string; slug: string; name: string; base_url: string; category: string; is_active: boolean; verification_status: 'unverified' | 'ok' | 'failing'; last_fetched_at: string | null; last_success_at: string | null; last_error: string | null }
export interface NewsArticle { id: string; source_id: string; title: string; original_url: string; author: string | null; image_url: string | null; published_at: string; fetched_at: string; excerpt: string | null; category: string; language: string }
export interface NewsSummary { id: string; article_id: string; summary: string; context: string | null; concepts_json: { term: string; explanation: string }[]; impact_analysis: string | null; comprehension_questions_json: string[]; ai_generated: boolean; generated_at: string; model_identifier: string }
export interface NewsStatus { last_success_at: string | null; last_attempt_at: string | null; sources_total: number; sources_ok: number; sources_failing: number; articles_total: number }

export interface ExamTarget { id: string; title: string; institution: string | null; exam_board: string | null; notice_url: string | null; exam_date: string | null; status: 'studying' | 'registered' | 'taken' | 'dropped' }
export interface ExamSubject { id: string; exam_target_id: string; name: string; discipline_key: string | null; syllabus: string | null; display_order: number }
export interface ExamQuestion { id: string; discipline_key: string; topic: string; statement: string; options_json: Option[]; exam_board: string | null; source_type: 'authored' | 'official'; difficulty: number }
export interface ExamAnswerResult { is_correct: boolean; correct_answer: string; explanation: string }
export interface ExamStat { discipline_key: string; answered: number; correct: number; accuracy: number; last_attempt_at: string | null }

export interface DiagnosticQuestion { id: string; slug: string; area: 'english' | 'programming' | 'corporate' | 'logic' | 'communication'; level_hint: string | null; question: string; options_json: Option[] }
export interface DiagnosticAreaSummary { total: number; answered: number; correct: number; estimated_level: string | null }
export type DiagnosticSummary = Record<DiagnosticQuestion['area'], DiagnosticAreaSummary>;

export interface PracticePrompt { id: string; slug: string; kind: 'interview' | 'communication_lab'; track: string; language: string; title: string; prompt: string; guidance: string | null; criteria_json: { id: string; label: string; description: string }[]; model_outline: string | null; difficulty: number }
export interface PracticeSubmission { id: string; prompt_id: string; answer_text: string; self_scores_json: Record<string, number>; ai_feedback: string | null; created_at: string }

export interface Habit { id: string; title: string; description: string | null; cadence: 'daily' | 'weekly'; target_per_period: number; is_active: boolean }
export interface HabitCheckin { id: string; habit_id: string; checkin_date: string; note: string | null }
export interface JournalEntry { id: string; entry_type: 'diary' | 'weekly_goals' | 'monthly_review'; entry_date: string; title: string | null; body: string; created_at: string }
export interface PortfolioProject { id: string; course_id: string | null; title: string; description: string | null; repository_url: string | null; technologies_json: string[]; status: 'planned' | 'in_progress' | 'completed'; completed_at: string | null; created_at: string }

export interface AiConversation { id: string; title: string; created_at: string; updated_at: string }
export interface AiMessage { id: string; conversation_id: string; role: 'user' | 'assistant'; content: string; created_at: string }
export interface AiUsage { usage_date: string; requests: number; input_tokens: number; output_tokens: number }
export interface PoliticalConcept { id: string; term: string; definition: string; historical_context: string | null; related_concepts_json: string[]; references_json: { title: string; url?: string }[] }
export interface PoliticalReading { id: string; title: string; author: string; description: string; source_url: string | null; reading_type: string; publication_date: string | null }
export interface PoliticalCase { id: string; title: string; historical_period: string | null; description: string; perspectives_json: { label: string; view: string }[]; references_json: { title: string; url?: string }[] }

/** Retorno de `search_content` (nunca inclui gabarito). */
export interface SearchHit { kind: 'course' | 'lesson'; id: string; course_id: string; academy_id: string; title: string; snippet: string; score: number }
/** Retorno de `learning_history`: linha do tempo do próprio usuário. */
export type HistoryKind = 'lesson_completed' | 'exercise' | 'assessment' | 'study_session';
export interface HistoryEvent { kind: HistoryKind; occurred_at: string; ref_id: string; course_id: string | null; title: string; detail: Record<string, unknown> }
