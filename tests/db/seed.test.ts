import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { TestDb } from './harness';

const SEED_DIR = join(__dirname, '..', '..', 'supabase', 'seed');

/** Monta a resposta "perfeita" a partir do gabarito gravado no banco. */
function perfectAnswer(type: string, key: any): unknown {
  switch (type) {
    case 'multiple_choice': return { choice: key.correct };
    case 'true_false': return { value: key.correct };
    case 'matching': return { pairs: key.pairs };
    case 'problem_solving': return { text: key.accepted[0] };
    default: return { text: 'resposta aberta', self_score: 1 };
  }
}

describe('seed do currículo real', () => {
  let t: TestDb;
  beforeAll(async () => { t = await TestDb.create({ seed: true }); });
  afterAll(() => t.close());

  it('academias e cursos publicados existem; nenhum curso vazio', async () => {
    const a = await t.db.query<any>('select count(*)::int n from public.academies where is_active');
    expect(a.rows[0].n).toBe(8);
    const empty = await t.db.query<any>(`
      select c.slug from public.courses c
      where c.status = 'published' and (
        not exists (select 1 from public.course_modules m join public.lessons l on l.module_id = m.id where m.course_id = c.id)
        or not exists (select 1 from public.assessments s where s.course_id = c.id))`);
    expect(empty.rows).toEqual([]);
  });

  it('toda aula tem exercícios, ao menos um auto-corrigível, e referências', async () => {
    const bad = await t.db.query<any>(`
      select l.slug from public.lessons l
      where (select count(*) from public.exercises e where e.lesson_id = l.id) < 2
         or not exists (select 1 from public.exercises e where e.lesson_id = l.id
                        and e.exercise_type in ('multiple_choice','true_false','matching','problem_solving'))
         or jsonb_array_length(l.references_json) < 1
         or char_length(l.content) < 600`);
    expect(bad.rows).toEqual([]);
  });

  it('todo gabarito é coerente: a resposta perfeita tira nota 1 em cada exercício e questão de avaliação', async () => {
    const ex = await t.db.query<any>(`select e.exercise_type t, k.answer_key k, e.id from public.exercises e join public.exercise_keys k on k.exercise_id = e.id
                                       where e.exercise_type in ('multiple_choice','true_false','matching','problem_solving')`);
    expect(ex.rows.length).toBeGreaterThan(20);
    for (const r of ex.rows) {
      const score = await t.db.query<any>(`select public.grade_answer($1,$2::jsonb,$3::jsonb) s`, [r.t, JSON.stringify(r.k), JSON.stringify(perfectAnswer(r.t, r.k))]);
      expect({ id: r.id, s: Number(score.rows[0].s) }).toEqual({ id: r.id, s: 1 });
    }
    const as = await t.db.query<any>(`select a.id, a.questions_json q, k.keys_json k from public.assessments a join public.assessment_keys k on k.assessment_id = a.id`);
    for (const a of as.rows) {
      for (const q of a.q) {
        const key = a.k[q.id].answer_key;
        const s = await t.db.query<any>(`select public.grade_answer($1,$2::jsonb,$3::jsonb) s`, [q.exercise_type, JSON.stringify(key), JSON.stringify(perfectAnswer(q.exercise_type, key))]);
        expect({ a: a.id, q: q.id, s: Number(s.rows[0].s) }).toEqual({ a: a.id, q: q.id, s: 1 });
      }
    }
  });

  it('questões de avaliação não vazam gabarito em questions_json', async () => {
    const r = await t.db.query<any>(`select questions_json::text t from public.assessments`);
    for (const row of r.rows) expect(row.t).not.toMatch(/"correct"|"accepted"|"pairs"\s*:\s*\{\s*"1"/);
  });

  it('diagnóstico, banco de questões e prompts de prática: gabarito válido, origem autoral e cobertura por área', async () => {
    const areas = await t.db.query<any>(`select area, count(*)::int n from public.diagnostic_questions group by area order by area`);
    expect(areas.rows.map((r: any) => r.area)).toEqual(['communication', 'corporate', 'english', 'logic', 'programming']);
    for (const r of areas.rows) expect(r.n).toBeGreaterThanOrEqual(4);
    const badDiag = await t.db.query<any>(`select q.slug from public.diagnostic_questions q join public.diagnostic_keys k on k.question_id = q.id
      where not exists (select 1 from jsonb_array_elements(q.options_json) o where o ->> 'id' = k.correct_option)`);
    expect(badDiag.rows).toEqual([]);
    const badExam = await t.db.query<any>(`select q.id from public.exam_questions q join public.exam_question_keys k on k.question_id = q.id
      where q.source_type <> 'authored' or not exists (select 1 from jsonb_array_elements(q.options_json) o where o ->> 'id' = k.correct_answer)`);
    expect(badExam.rows).toEqual([]);
    const disc = await t.db.query<any>(`select count(distinct discipline_key)::int n from public.exam_questions`);
    expect(disc.rows[0].n).toBeGreaterThanOrEqual(6);
    const perDisc = await t.db.query<any>(`select discipline_key d, count(*)::int n from public.exam_questions group by 1 order by 1`);
    expect(perDisc.rows.map((r: any) => r.d)).toEqual(['direito_administrativo', 'direito_constitucional', 'informatica', 'matematica', 'portugues', 'raciocinio_logico']);
    for (const r of perDisc.rows) expect({ d: r.d, ok: r.n >= 10 }).toEqual({ d: r.d, ok: true });
    const total = await t.db.query<any>(`select count(*)::int n from public.exam_questions`);
    expect(total.rows[0].n).toBeGreaterThanOrEqual(90);
    const prompts = await t.db.query<any>(`select count(*)::int n, bool_and(jsonb_array_length(criteria_json) >= 3) ok from public.practice_prompts`);
    expect(prompts.rows[0]).toEqual({ n: 10, ok: true });
  });

  it('re-executar o seed é idempotente (mesmos IDs, mesmas contagens)', async () => {
    const before = await t.db.query<any>(`select (select count(*) from public.lessons)::int l, (select count(*) from public.exercises)::int e, (select md5(string_agg(id::text, ',' order by id)) from public.lessons) h`);
    for (const f of readdirSync(SEED_DIR).filter((x) => x.endsWith('.sql')).sort()) await t.db.exec(readFileSync(join(SEED_DIR, f), 'utf8'));
    const after = await t.db.query<any>(`select (select count(*) from public.lessons)::int l, (select count(*) from public.exercises)::int e, (select md5(string_agg(id::text, ',' order by id)) from public.lessons) h`);
    expect(after.rows[0]).toEqual(before.rows[0]);
  });

  it('jornada completa de um aluno em CADA curso: matrícula → exercícios → aulas → avaliação → competência proficiente', async () => {
    const courses = await t.db.query<any>(`select id, slug from public.courses where status='published' order by slug`);
    expect(courses.rows.length).toBeGreaterThan(0);
    for (const c of courses.rows) {
      const user = await t.createUser(`${c.slug}@example.com`);
      await t.as('authenticated', user, (q) => q('select * from public.enroll_in_course($1)', [c.id]));
      const lessons = await t.db.query<any>(`select l.id from public.lessons l join public.course_modules m on m.id = l.module_id where m.course_id = $1 order by m.display_order, l.display_order`, [c.id]);
      for (const l of lessons.rows) {
        const exs = await t.db.query<any>(`select e.id, e.exercise_type t, k.answer_key k from public.exercises e join public.exercise_keys k on k.exercise_id = e.id where e.lesson_id = $1`, [l.id]);
        for (const e of exs.rows) {
          const res = await t.as('authenticated', user, async (q) => (await q(`select public.submit_exercise_attempt($1,$2::jsonb) r`, [e.id, JSON.stringify(perfectAnswer(e.t, e.k))])).rows[0].r);
          if (['multiple_choice', 'true_false', 'matching', 'problem_solving'].includes(e.t)) expect(res.is_correct).toBe(true);
        }
        const done = await t.as('authenticated', user, async (q) => (await q('select public.complete_lesson($1) r', [l.id])).rows[0].r);
        expect(done.completed).toBe(true);
      }
      const en = await t.as('authenticated', user, (q) => q('select status from public.user_enrollments where course_id = $1', [c.id]));
      expect(en.rows[0].status).toBe('completed');
      const asm = await t.db.query<any>(`select a.id, a.questions_json q, k.keys_json k from public.assessments a join public.assessment_keys k on k.assessment_id = a.id where a.course_id = $1`, [c.id]);
      const answers: Record<string, unknown> = {};
      for (const q of asm.rows[0].q) answers[q.id] = perfectAnswer(q.exercise_type, asm.rows[0].k[q.id].answer_key);
      const r = await t.as('authenticated', user, async (q) => (await q('select public.submit_assessment($1,$2::jsonb) r', [asm.rows[0].id, JSON.stringify(answers)])).rows[0].r);
      expect(r.passed).toBe(true);
      const comp = await t.as('authenticated', user, (q) => q('select current_level from public.user_competencies where course_id = $1', [c.id]));
      expect(comp.rows[0].current_level).toBe('proficient');
    }
  });
});
