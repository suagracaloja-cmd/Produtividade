import type { TestDb } from './harness';

export interface CurriculumFixture {
  academyId: string;
  courseId: string;
  draftCourseId: string;
  lessonIds: string[];
  exercise: { mc: string; tf: string; matching: string; num: string; text: string; open: string };
  draftExerciseId: string;
  assessmentId: string;
}

/** Currículo mínimo de teste (NÃO é conteúdo do app). */
export async function seedCurriculumFixture(t: TestDb): Promise<CurriculumFixture> {
  const q = (sql: string, p: unknown[] = []) => t.db.query<any>(sql, p);
  const academy = (await q(`insert into public.academies (slug, name, description, category) values ('backend','Backend','d','career') returning id`)).rows[0].id;
  const course = (await q(
    `insert into public.courses (academy_id, slug, title, description, difficulty, status, published_at)
     values ($1,'logica','Lógica','d','beginner','published', now()) returning id`, [academy])).rows[0].id;
  const draft = (await q(
    `insert into public.courses (academy_id, slug, title, description, difficulty, status)
     values ($1,'rascunho','Rascunho','d','beginner','draft') returning id`, [academy])).rows[0].id;
  const mod = (await q(`insert into public.course_modules (course_id, title) values ($1,'M1') returning id`, [course])).rows[0].id;
  const draftMod = (await q(`insert into public.course_modules (course_id, title) values ($1,'MD') returning id`, [draft])).rows[0].id;
  const l1 = (await q(`insert into public.lessons (module_id, slug, title, content, display_order) values ($1,'l1','Aula 1','conteúdo',1) returning id`, [mod])).rows[0].id;
  const l2 = (await q(`insert into public.lessons (module_id, slug, title, content, display_order) values ($1,'l2','Aula 2','conteúdo',2) returning id`, [mod])).rows[0].id;
  const dl = (await q(`insert into public.lessons (module_id, slug, title, content) values ($1,'dl','Aula rascunho','x') returning id`, [draftMod])).rows[0].id;

  async function ex(lesson: string, type: string, options: unknown, key: unknown, order: number) {
    const id = (await q(`insert into public.exercises (lesson_id, exercise_type, question, options_json, display_order) values ($1,$2,'?',$3::jsonb,$4) returning id`,
      [lesson, type, JSON.stringify(options), order])).rows[0].id;
    await q(`insert into public.exercise_keys (exercise_id, answer_key, explanation) values ($1,$2::jsonb,'porque sim')`, [id, JSON.stringify(key)]);
    return id as string;
  }
  const mc = await ex(l1, 'multiple_choice', [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }], { correct: 'b' }, 1);
  const tf = await ex(l1, 'true_false', null, { correct: true }, 2);
  const matching = await ex(l1, 'matching', { left: [{ id: '1', text: 'x' }, { id: '2', text: 'y' }], right: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }] }, { pairs: { '1': 'a', '2': 'b' } }, 3);
  const num = await ex(l2, 'problem_solving', null, { accepted: ['42'], numeric: true, tolerance: 0.01 }, 1);
  const text = await ex(l2, 'problem_solving', null, { accepted: ['HTTP', 'http'] }, 2);
  const open = await ex(l2, 'open_response', null, { model_answer: 'modelo', criteria: ['a'] }, 3);
  const draftEx = await ex(dl, 'multiple_choice', [{ id: 'a', text: 'A' }], { correct: 'a' }, 1);

  const assessment = (await q(
    `insert into public.assessments (course_id, slug, title, passing_score, questions_json)
     values ($1,'final','Final',0.7,$2::jsonb) returning id`,
    [course, JSON.stringify([
      { id: 'q1', exercise_type: 'multiple_choice', question: '?', options_json: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }] },
      { id: 'q2', exercise_type: 'true_false', question: '?' },
    ])])).rows[0].id;
  await q(`insert into public.assessment_keys (assessment_id, keys_json) values ($1,$2::jsonb)`, [assessment, JSON.stringify({
    q1: { answer_key: { correct: 'a' }, explanation: 'e1' },
    q2: { answer_key: { correct: false }, explanation: 'e2' },
  })]);

  return { academyId: academy, courseId: course, draftCourseId: draft, lessonIds: [l1, l2], exercise: { mc, tf, matching, num, text, open }, draftExerciseId: draftEx, assessmentId: assessment };
}
