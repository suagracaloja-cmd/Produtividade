import { z } from 'zod';

/** Tipos e validação do conteúdo autoral. O gerador de seed só emite SQL se tudo aqui passar. */

const option = z.object({ id: z.string().min(1).max(8), text: z.string().min(1) });
const difficulty = z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1);
const reference = z.object({ title: z.string().min(3), url: z.string().url().optional(), note: z.string().optional() });

const mc = z.object({
  type: z.literal('multiple_choice'),
  question: z.string().min(8),
  options: z.array(option).min(2).max(6),
  correct: z.string(),
  explanation: z.string().min(20),
  difficulty,
});
const tf = z.object({
  type: z.literal('true_false'),
  question: z.string().min(8),
  correct: z.boolean(),
  explanation: z.string().min(20),
  difficulty,
});
const matching = z.object({
  type: z.literal('matching'),
  question: z.string().min(8),
  left: z.array(option).min(2),
  right: z.array(option).min(2),
  pairs: z.record(z.string(), z.string()),
  explanation: z.string().min(20),
  difficulty,
});
const problem = z.object({
  type: z.literal('problem_solving'),
  question: z.string().min(8),
  accepted: z.array(z.string().min(1)).min(1),
  numeric: z.boolean().optional(),
  tolerance: z.number().optional(),
  explanation: z.string().min(20),
  difficulty,
});
const selfAssessed = z.object({
  type: z.enum(['open_response', 'case_study', 'project']),
  question: z.string().min(20),
  rubric: z.array(z.string().min(8)).min(3),
  modelAnswer: z.string().min(40),
  difficulty,
});

export const autoExerciseSchema = z.discriminatedUnion('type', [mc, tf, matching, problem]);
export const exerciseSchema = z.discriminatedUnion('type', [mc, tf, matching, problem, selfAssessed]);
export type Exercise = z.infer<typeof exerciseSchema>;
export type AutoExercise = z.infer<typeof autoExerciseSchema>;

export const lessonSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(5),
  minutes: z.number().int().min(3).max(60),
  objectives: z.array(z.string().min(8)).min(2),
  prerequisites: z.array(z.string()).default([]),
  content: z.string().min(600),               // markdown autoral: mínimo para não aceitar texto raso
  examples: z.string().optional(),
  practice: z.string().min(40),               // aplicação prática
  summary: z.string().min(40),
  references: z.array(reference).min(1),
  exercises: z.array(exerciseSchema).min(2),
});
export type Lesson = z.infer<typeof lessonSchema>;

const moduleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(3),
  description: z.string().optional(),
  lessons: z.array(lessonSchema).min(1),
});
const unitSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  modules: z.array(moduleSchema).min(1),
});

const assessmentQuestion = autoExerciseSchema;
export const courseSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  academy: z.string(),
  title: z.string().min(5),
  description: z.string().min(40),
  syllabus: z.string().min(80),               // ementa
  objectives: z.array(z.string().min(8)).min(3),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  levelCode: z.string().optional(),
  order: z.number().int(),
  units: z.array(unitSchema).min(1),
  assessment: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().min(5),
    passingScore: z.number().min(0.5).max(1),
    questions: z.array(assessmentQuestion).min(5),
  }),
});
export type Course = z.infer<typeof courseSchema>;

export const academySchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string().min(30),
  category: z.enum(['career', 'knowledge', 'exam', 'personal']),
  icon: z.string(),
  order: z.number().int(),
});
export type Academy = z.infer<typeof academySchema>;

// ---------------------------------------------------------------- material de referência
export const diagnosticQuestionSchema = z.object({
  slug: z.string(),
  area: z.enum(['english', 'programming', 'corporate', 'logic', 'communication']),
  levelHint: z.string().optional(),
  question: z.string().min(8),
  options: z.array(option).min(2),
  correct: z.string(),
  explanation: z.string().min(15),
});
export type DiagnosticQuestion = z.infer<typeof diagnosticQuestionSchema>;

export const examQuestionSchema = z.object({
  key: z.string(),                              // chave estável p/ UUID determinístico
  discipline: z.string(),
  topic: z.string(),
  statement: z.string().min(15),
  options: z.array(option).min(4).max(5),
  correct: z.string(),
  explanation: z.string().min(20),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  source: z.enum(['authored']),                // questões oficiais só entram com fonte verificada; não há nenhuma
});
export type ExamQuestion = z.infer<typeof examQuestionSchema>;

export const practicePromptSchema = z.object({
  slug: z.string(),
  kind: z.enum(['interview', 'communication_lab']),
  track: z.string(),
  language: z.enum(['pt', 'en']).default('pt'),
  title: z.string(),
  prompt: z.string().min(20),
  guidance: z.string().min(20),
  criteria: z.array(z.object({ id: z.string(), label: z.string(), description: z.string() })).min(3),
  modelOutline: z.string().min(30),
  difficulty: difficulty,
});
export type PracticePrompt = z.infer<typeof practicePromptSchema>;

export const politicalConceptSchema = z.object({
  term: z.string(),
  definition: z.string().min(40),
  historicalContext: z.string().min(20),
  related: z.array(z.string()),
  references: z.array(reference).min(1),
});
export const politicalReadingSchema = z.object({
  title: z.string(),
  author: z.string(),
  description: z.string().min(30),
  sourceUrl: z.string().url().optional(),
  type: z.enum(['primary_source', 'academic', 'institutional_document', 'book']),
  publicationDate: z.string().optional(),
});
export const politicalCaseSchema = z.object({
  title: z.string(),
  period: z.string(),
  description: z.string().min(60),
  perspectives: z.array(z.object({ label: z.string(), view: z.string().min(30) })).min(2),
  references: z.array(reference).min(1),
});

export const newsSourceSchema = z.object({
  slug: z.string(),
  name: z.string(),
  baseUrl: z.string().url(),
  feedUrl: z.string().url(),
  category: z.string(),
  language: z.string().default('pt'),
  minIntervalMinutes: z.number().int().min(15).default(60),
  licenseNote: z.string(),
});
export type NewsSourceSeed = z.infer<typeof newsSourceSchema>;

export type Q = AutoExercise;
export const opts = (...texts: string[]) => texts.map((text, i) => ({ id: String.fromCharCode(97 + i), text }));
