import { TestDb } from './harness';
import { CurriculumFixture, seedCurriculumFixture } from './fixtures';

describe('motor educacional: leitura, correção, progresso e competência', () => {
  let t: TestDb;
  let f: CurriculumFixture;
  let alice: string;
  let bob: string;

  beforeAll(async () => {
    t = await TestDb.create();
    f = await seedCurriculumFixture(t);
    alice = await t.createUser('alice@example.com');
    bob = await t.createUser('bob@example.com');
  });
  afterAll(() => t.close());

  const answer = (user: string, exercise: string, ans: unknown, ctx = 'lesson') =>
    t.as('authenticated', user, async (q) => (await q(`select public.submit_exercise_attempt($1,$2::jsonb,$3) as r`, [exercise, JSON.stringify(ans), ctx])).rows[0].r);

  describe('acesso ao currículo', () => {
    it('autenticado lê apenas cursos publicados e o conteúdo encadeado', async () => {
      const c = await t.as('authenticated', alice, (q) => q('select slug from public.courses order by slug'));
      expect(c.rows.map((r: any) => r.slug)).toEqual(['logica']);
      const l = await t.as('authenticated', alice, (q) => q('select slug from public.lessons order by slug'));
      expect(l.rows.map((r: any) => r.slug)).toEqual(['l1', 'l2']); // sem a aula do rascunho
      const e = await t.as('authenticated', alice, (q) => q('select id from public.exercises'));
      expect(e.rows).toHaveLength(6);
    });

    it('anon não lê currículo', async () => {
      expect(await t.rejects('anon', null, 'select * from public.courses')).toMatch(/permission denied/i);
    });

    it('gabaritos são inacessíveis a clientes (exercise_keys e assessment_keys)', async () => {
      expect(await t.rejects('authenticated', alice, 'select * from public.exercise_keys')).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', alice, 'select * from public.assessment_keys')).toMatch(/permission denied/i);
      // exercises não possui coluna de gabarito
      const cols = await t.db.query<any>(`select column_name from information_schema.columns where table_schema='public' and table_name='exercises'`);
      expect(cols.rows.map((r: any) => r.column_name)).not.toContain('answer_key');
    });

    it('cliente não consegue alterar currículo', async () => {
      expect(await t.rejects('authenticated', alice, `update public.lessons set title='x'`)).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', alice, `insert into public.academies (slug,name,description,category) values ('x','x','x','x')`)).toMatch(/permission denied/i);
    });
  });

  describe('correção de exercícios', () => {
    it('múltipla escolha: acerto e erro, devolvendo explicação e gabarito só após responder', async () => {
      const wrong = await answer(alice, f.exercise.mc, { choice: 'a' });
      expect(wrong).toMatchObject({ is_correct: false, score: 0, grading_method: 'auto', explanation: 'porque sim' });
      expect(wrong.answer_key).toEqual({ correct: 'b' });
      const ok = await answer(alice, f.exercise.mc, { choice: 'b' });
      expect(ok).toMatchObject({ is_correct: true, score: 1 });
    });

    it('verdadeiro/falso, associação (nota parcial), numérico com tolerância e texto normalizado', async () => {
      expect((await answer(alice, f.exercise.tf, { value: true })).is_correct).toBe(true);
      expect((await answer(alice, f.exercise.tf, { value: 'true' })).is_correct).toBe(false);
      const partial = await answer(alice, f.exercise.matching, { pairs: { '1': 'a', '2': 'a' } });
      expect(Number(partial.score)).toBeCloseTo(0.5);
      expect(partial.is_correct).toBe(false);
      expect((await answer(alice, f.exercise.num, { text: '42,005' })).is_correct).toBe(true);
      expect((await answer(alice, f.exercise.num, { text: '43' })).is_correct).toBe(false);
      expect((await answer(alice, f.exercise.num, { text: 'abc' })).is_correct).toBe(false);
      expect((await answer(alice, f.exercise.text, { text: '  HTTP ' })).is_correct).toBe(true);
    });

    it('resposta aberta é autoavaliada e NÃO conta como evidência', async () => {
      const r = await answer(alice, f.exercise.open, { text: 'minha resposta', self_score: 1 });
      expect(r).toMatchObject({ grading_method: 'self_assessed', is_correct: null });
      const msg = await t.rejects('authenticated', alice, `select public.submit_exercise_attempt($1,'{"text":"x"}'::jsonb)`, [f.exercise.open]);
      expect(msg).toMatch(/self_score_required/);
    });

    it('rejeita exercício de curso não publicado, contexto inválido e resposta malformada', async () => {
      expect(await t.rejects('authenticated', alice, `select public.submit_exercise_attempt($1,'{"choice":"a"}'::jsonb)`, [f.draftExerciseId])).toMatch(/exercise_not_found/);
      expect(await t.rejects('authenticated', alice, `select public.submit_exercise_attempt($1,'{"choice":"a"}'::jsonb,'diagnostic')`, [f.exercise.mc])).toMatch(/invalid_context/);
      expect(await t.rejects('authenticated', alice, `select public.submit_exercise_attempt($1,'[1]'::jsonb)`, [f.exercise.mc])).toMatch(/invalid_answer/);
    });

    it('anon não executa RPC', async () => {
      expect(await t.rejects('anon', null, `select public.submit_exercise_attempt($1,'{"choice":"a"}'::jsonb)`, [f.exercise.mc])).toMatch(/permission denied/i);
    });

    it('cliente não forja tentativas nem lê as de outro usuário', async () => {
      expect(await t.rejects('authenticated', alice, `insert into public.exercise_attempts (user_id, exercise_id, answer_json, grading_method, is_correct, score) values ($1,$2,'{}',  'auto', true, 1)`, [alice, f.exercise.mc])).toMatch(/permission denied/i);
      const bobSees = await t.as('authenticated', bob, (q) => q('select count(*)::int as n from public.exercise_attempts'));
      expect(bobSees.rows[0].n).toBe(0);
    });

    it('erro em exercício agenda revisão da aula', async () => {
      const r = await t.as('authenticated', alice, (q) => q('select lesson_id, next_review_at from public.review_items'));
      expect(r.rows.length).toBeGreaterThan(0);
    });
  });

  describe('conclusão de aula, competência e avaliações', () => {
    it('exige ≥ 60% de acertos nos exercícios auto-corrigíveis', async () => {
      // bob ainda não acertou nada na aula 2 (2 exercícios auto: num + texto → exige 2)
      await answer(bob, f.exercise.num, { text: '42' });
      const r = await t.as('authenticated', bob, async (q) => (await q(`select public.complete_lesson($1) as r`, [f.lessonIds[1]])).rows[0].r);
      expect(r).toMatchObject({ completed: false, reason: 'needs_practice', correct: 1, total: 2, required: 2 });
      await answer(bob, f.exercise.text, { text: 'http' });
      const ok = await t.as('authenticated', bob, async (q) => (await q(`select public.complete_lesson($1) as r`, [f.lessonIds[1]])).rows[0].r);
      expect(ok).toMatchObject({ completed: true, lessons_done: 1, lessons_total: 2 });
    });

    it('conclusão inscreve no curso, cria revisão D+1 e registra a conquista', async () => {
      const en = await t.as('authenticated', bob, (q) => q('select status from public.user_enrollments'));
      expect(en.rows[0].status).toBe('active');
      const rv = await t.as('authenticated', bob, (q) => q(`select review_interval, repetitions, next_review_at > now() as future from public.review_items where lesson_id = $1`, [f.lessonIds[1]]));
      expect(rv.rows[0]).toMatchObject({ review_interval: 0, repetitions: 0, future: true });
      const ach = await t.as('authenticated', bob, (q) => q('select achievement_type from public.achievements'));
      expect(ach.rows.map((r: any) => r.achievement_type)).toContain('first_lesson');
    });

    it('abrir uma aula (start_lesson) nunca a marca como concluída nem rebaixa uma concluída', async () => {
      const s = await t.as('authenticated', bob, async (q) => (await q(`select * from public.start_lesson($1)`, [f.lessonIds[1]])).rows[0]);
      expect(s.status).toBe('completed');
      const s2 = await t.as('authenticated', bob, async (q) => (await q(`select * from public.start_lesson($1)`, [f.lessonIds[0]])).rows[0]);
      expect(s2.status).toBe('in_progress');
    });

    it('competência: apenas "started" com 1 de 2 aulas e sem avaliação; nunca por abrir aula', async () => {
      const c = await t.as('authenticated', bob, (q) => q('select current_level, evidence_json from public.user_competencies'));
      expect(c.rows).toHaveLength(1);
      expect(c.rows[0].current_level).toBe('developing'); // 1/2 = 50% ≥ 40%
      expect(c.rows[0].evidence_json).toMatchObject({ lessons_completed: 1, lessons_total: 2 });
      // alice só abriu/tentou: nenhuma competência
      const none = await t.as('authenticated', alice, (q) => q('select * from public.user_competencies'));
      expect(none.rows).toHaveLength(0);
    });

    it('cliente não escreve competência nem progresso diretamente', async () => {
      expect(await t.rejects('authenticated', bob, `update public.user_competencies set current_level = 'proficient'`)).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', bob, `insert into public.user_competencies (user_id, course_id, competency, current_level) values ($1,$2,'x','proficient')`, [bob, f.courseId])).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', bob, `insert into public.lesson_progress (user_id, lesson_id, status) values ($1,$2,'completed')`, [bob, f.lessonIds[0]])).toMatch(/permission denied/i);
    });

    it('avaliação: nota, aprovação, explicações e competência "proficient" só com aulas + aprovação', async () => {
      await answer(bob, f.exercise.mc, { choice: 'b' });
      await answer(bob, f.exercise.tf, { value: true });
      await answer(bob, f.exercise.matching, { pairs: { '1': 'a', '2': 'b' } });
      await t.as('authenticated', bob, (q) => q(`select public.complete_lesson($1)`, [f.lessonIds[0]]));
      const fail = await t.as('authenticated', bob, async (q) => (await q(`select public.submit_assessment($1,$2::jsonb) as r`, [f.assessmentId, JSON.stringify({ q1: { choice: 'b' }, q2: { value: true } })])).rows[0].r);
      expect(fail).toMatchObject({ passed: false });
      expect(Number(fail.score)).toBe(0);
      let c = await t.as('authenticated', bob, (q) => q('select current_level from public.user_competencies'));
      expect(c.rows[0].current_level).not.toBe('proficient');

      const pass = await t.as('authenticated', bob, async (q) => (await q(`select public.submit_assessment($1,$2::jsonb) as r`, [f.assessmentId, JSON.stringify({ q1: { choice: 'a' }, q2: { value: false } })])).rows[0].r);
      expect(pass).toMatchObject({ passed: true });
      expect(Number(pass.score)).toBe(1);
      expect(pass.results[0]).toMatchObject({ question_id: 'q1', is_correct: true, explanation: 'e1' });
      c = await t.as('authenticated', bob, (q) => q('select current_level, evidence_json from public.user_competencies'));
      expect(c.rows[0].current_level).toBe('proficient');
      expect(c.rows[0].evidence_json.best_assessment_score).toBe(1);
    });

    it('concluir todas as aulas conclui a matrícula', async () => {
      const en = await t.as('authenticated', bob, (q) => q('select status from public.user_enrollments'));
      expect(en.rows[0].status).toBe('completed');
    });

    it('questões em branco valem zero (resposta ausente não quebra a correção)', async () => {
      const r = await t.as('authenticated', alice, async (q) => (await q(`select public.submit_assessment($1,'{}'::jsonb) as r`, [f.assessmentId])).rows[0].r);
      expect(Number(r.score)).toBe(0);
    });
  });

  describe('revisão espaçada (SM-2)', () => {
    it('intervalos 1 → 6 → ×EF e lapso volta a 1 dia, com histórico', async () => {
      const item = (await t.as('authenticated', bob, (q) => q('select id from public.review_items limit 1'))).rows[0].id;
      const grade = (qlt: number) => t.as('authenticated', bob, async (q) => (await q('select * from public.grade_review($1,$2)', [item, qlt])).rows[0]);
      const r1 = await grade(4);
      expect([r1.repetitions, r1.review_interval]).toEqual([1, 1]);
      const r2 = await grade(4);
      expect([r2.repetitions, r2.review_interval]).toEqual([2, 6]);
      const r3 = await grade(5);
      expect(r3.repetitions).toBe(3);
      expect(r3.review_interval).toBe(Math.round(6 * Number(r2.ease_factor)));
      const lapse = await grade(1);
      expect([lapse.repetitions, lapse.review_interval, lapse.lapses]).toEqual([0, 1, 1]);
      expect(Number(lapse.ease_factor)).toBeGreaterThanOrEqual(1.3);
      const logs = await t.as('authenticated', bob, (q) => q('select quality from public.review_logs order by reviewed_at, quality'));
      expect(logs.rows).toHaveLength(4);
    });

    it('não permite revisar item de outro usuário nem qualidade inválida', async () => {
      const item = (await t.as('authenticated', bob, (q) => q('select id from public.review_items limit 1'))).rows[0].id;
      expect(await t.rejects('authenticated', alice, 'select * from public.grade_review($1,4)', [item])).toMatch(/review_not_found/);
      expect(await t.rejects('authenticated', bob, 'select * from public.grade_review($1,9)', [item])).toMatch(/invalid_quality/);
    });
  });

  describe('matrícula', () => {
    it('enroll_in_course funciona para curso publicado e falha para rascunho', async () => {
      const e = await t.as('authenticated', alice, async (q) => (await q('select * from public.enroll_in_course($1)', [f.courseId])).rows[0]);
      expect(e.status).toBe('active');
      expect(await t.rejects('authenticated', alice, 'select * from public.enroll_in_course($1)', [f.draftCourseId])).toMatch(/course_not_found/);
    });
  });
});
