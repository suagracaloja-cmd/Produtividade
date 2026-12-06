import { createHash } from 'node:crypto';
import { z } from 'zod';
import {
  Academy, Course, DiagnosticQuestion, ExamQuestion, Exercise, PracticePrompt, academySchema, courseSchema,
  diagnosticQuestionSchema, examQuestionSchema, practicePromptSchema,
} from './types';

const AUTO = new Set(['multiple_choice', 'true_false', 'matching', 'problem_solving']);
export const isAuto = (t: string) => AUTO.has(t);

/** Verificações semânticas que o Zod não cobre (gabarito existe, sem conteúdo repetido, etc.). */
function checkExercise(where: string, ex: Exercise | { type: string; [k: string]: any }, errors: string[]) {
  const e = ex as any;
  if (e.type === 'multiple_choice') {
    const ids = e.options.map((o: any) => o.id);
    if (new Set(ids).size !== ids.length) errors.push(`${where}: ids de alternativas duplicados`);
    if (!ids.includes(e.correct)) errors.push(`${where}: gabarito "${e.correct}" não existe entre as alternativas`);
    const texts = e.options.map((o: any) => o.text.trim().toLowerCase());
    if (new Set(texts).size !== texts.length) errors.push(`${where}: alternativas com texto repetido`);
  }
  if (e.type === 'matching') {
    const l = e.left.map((o: any) => o.id);
    const r = e.right.map((o: any) => o.id);
    for (const [k, v] of Object.entries(e.pairs as Record<string, string>)) {
      if (!l.includes(k) || !r.includes(v)) errors.push(`${where}: par inválido ${k}→${v}`);
    }
    if (Object.keys(e.pairs).length !== l.length) errors.push(`${where}: todo item da esquerda precisa de um par`);
  }
  if (e.type === 'problem_solving' && e.numeric) {
    for (const a of e.accepted) {
      if (Number.isNaN(Number(String(a).replace(',', '.')))) errors.push(`${where}: resposta numérica inválida "${a}"`);
    }
  }
}

export interface ContentBundle {
  academies: Academy[];
  courses: Course[];
  diagnostic: DiagnosticQuestion[];
  examQuestions: ExamQuestion[];
  practice: PracticePrompt[];
}

export function validateBundle(raw: ContentBundle): { ok: boolean; errors: string[]; stats: Record<string, number> } {
  const errors: string[] = [];
  const parse = <T>(schema: z.ZodType<T>, value: unknown, label: string): T | null => {
    const r = schema.safeParse(value);
    if (!r.success) {
      for (const i of r.error.issues) errors.push(`${label}: ${i.path.join('.')} — ${i.message}`);
      return null;
    }
    return r.data;
  };

  const academies = raw.academies.map((a) => parse(academySchema, a, `academia ${a.slug}`)).filter(Boolean) as Academy[];
  const academySlugs = new Set(academies.map((a) => a.slug));
  if (academySlugs.size !== academies.length) errors.push('academias com slug repetido');

  const courseSlugs = new Set<string>();
  const lessonSlugs = new Set<string>();
  const assessmentSlugs = new Set<string>();
  const bodies = new Map<string, string>();
  let lessons = 0;
  let exercises = 0;
  let words = 0;

  for (const rc of raw.courses) {
    const c = parse(courseSchema, rc, `curso ${rc.slug}`);
    if (!c) continue;
    if (!academySlugs.has(c.academy)) errors.push(`curso ${c.slug}: academia "${c.academy}" inexistente`);
    if (courseSlugs.has(c.slug)) errors.push(`curso ${c.slug}: slug repetido`);
    courseSlugs.add(c.slug);
    if (assessmentSlugs.has(c.assessment.slug)) errors.push(`avaliação ${c.assessment.slug}: slug repetido`);
    assessmentSlugs.add(c.assessment.slug);
    c.assessment.questions.forEach((q, i) => checkExercise(`${c.slug}/avaliação/q${i + 1}`, q, errors));

    for (const u of c.units) {
      for (const m of u.modules) {
        for (const l of m.lessons) {
          lessons++;
          const where = `${c.slug}/${l.slug}`;
          if (lessonSlugs.has(l.slug)) errors.push(`${where}: slug de aula repetido (deve ser único globalmente)`);
          lessonSlugs.add(l.slug);
          const h = createHash('sha1').update(l.content.replace(/\s+/g, ' ').trim()).digest('hex');
          if (bodies.has(h)) errors.push(`${where}: conteúdo idêntico ao de ${bodies.get(h)}`);
          bodies.set(h, where);
          words += l.content.split(/\s+/).length;
          if (!l.exercises.some((e) => isAuto(e.type))) errors.push(`${where}: precisa de ao menos 1 exercício auto-corrigível`);
          if (/lorem ipsum|\bem breve\b|\ba definir\b/i.test(l.content) || /\b(TODO|TBD|FIXME)\b/.test(l.content)) errors.push(`${where}: texto provisório/genérico detectado`);
          l.exercises.forEach((e, i) => {
            exercises++;
            checkExercise(`${where}/ex${i + 1}`, e, errors);
          });
        }
      }
    }
  }

  const diag = raw.diagnostic.map((d) => parse(diagnosticQuestionSchema, d, `diagnóstico ${d.slug}`)).filter(Boolean) as DiagnosticQuestion[];
  for (const d of diag) {
    if (!d.options.some((o) => o.id === d.correct)) errors.push(`diagnóstico ${d.slug}: gabarito inexistente`);
  }
  if (new Set(diag.map((d) => d.slug)).size !== diag.length) errors.push('diagnóstico com slug repetido');

  const exam = raw.examQuestions.map((q) => parse(examQuestionSchema, q, `questão ${q.key}`)).filter(Boolean) as ExamQuestion[];
  for (const q of exam) {
    if (!q.options.some((o) => o.id === q.correct)) errors.push(`questão ${q.key}: gabarito inexistente`);
  }
  if (new Set(exam.map((q) => q.key)).size !== exam.length) errors.push('questões com key repetida');

  const practice = raw.practice.map((p) => parse(practicePromptSchema, p, `prática ${p.slug}`)).filter(Boolean) as PracticePrompt[];
  if (new Set(practice.map((p) => p.slug)).size !== practice.length) errors.push('prompts de prática com slug repetido');

  return {
    ok: errors.length === 0,
    errors,
    stats: { academies: academies.length, courses: courseSlugs.size, lessons, exercises, words, diagnostic: diag.length, examQuestions: exam.length, practice: practice.length },
  };
}
