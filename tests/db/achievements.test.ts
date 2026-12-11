import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TestDb } from './harness';
import { CurriculumFixture, seedCurriculumFixture } from './fixtures';

describe('migration 0012: conquistas com título legível e marcos de aulas', () => {
  let t: TestDb;
  let f: CurriculumFixture;
  let bob: string;
  let carol: string;

  beforeAll(async () => {
    t = await TestDb.create();
    f = await seedCurriculumFixture(t);
    bob = await t.createUser('bob@example.com');
    carol = await t.createUser('carol@example.com');
  });
  afterAll(() => t.close());

  const mine = (user: string) => t.as('authenticated', user, async (q) => (await q('select achievement_type, title from public.achievements order by achievement_type')).rows as { achievement_type: string; title: string }[]);
  const answer = (user: string, id: string, a: unknown) => t.as('authenticated', user, (q) => q('select public.submit_exercise_attempt($1,$2::jsonb)', [id, JSON.stringify(a)]));
  const complete = (user: string, lesson: string) => t.as('authenticated', user, async (q) => (await q('select public.complete_lesson($1) r', [lesson])).rows[0].r);

  it('curso concluído usa o NOME do curso (não o slug) e avaliação aprovada diz de qual curso', async () => {
    await answer(bob, f.exercise.mc, { choice: 'b' });
    await answer(bob, f.exercise.tf, { value: true });
    await answer(bob, f.exercise.matching, { pairs: { '1': 'a', '2': 'b' } });
    await answer(bob, f.exercise.num, { text: '42' });
    await answer(bob, f.exercise.text, { text: 'http' });
    expect((await complete(bob, f.lessonIds[0]!)).completed).toBe(true);
    expect((await complete(bob, f.lessonIds[1]!)).completed).toBe(true);
    await t.as('authenticated', bob, (q) => q('select public.submit_assessment($1,$2::jsonb)', [f.assessmentId, JSON.stringify({ q1: { choice: 'a' }, q2: { value: false } })]));
    const rows = await mine(bob);
    const byType = Object.fromEntries(rows.map((r) => [r.achievement_type, r.title]));
    expect(byType['first_lesson']).toBe('Primeira aula concluída');
    expect(byType['course_completed:logica']).toBe('Curso concluído: Lógica');
    expect(byType[`assessment_passed:${f.assessmentId}`]).toBe('Avaliação aprovada: Lógica');
    expect(rows.every((r) => !/\blogica\b/.test(r.title))).toBe(true); // nenhum título expõe o slug técnico
  });

  it('marcos: 10, 25, 50 e 100 aulas concluídas, cada um uma vez só', async () => {
    const mod = (await t.db.query<any>(`select id from public.course_modules where course_id = $1`, [f.courseId])).rows[0].id;
    const ids: string[] = [];
    for (let i = 1; i <= 100; i++) {
      ids.push((await t.db.query<any>(`insert into public.lessons (module_id, slug, title, content, display_order) values ($1,$2,$3,'x',$4) returning id`, [mod, `m${i}`, `Aula m${i}`, 10 + i])).rows[0].id);
    }
    const types = async () => (await mine(carol)).map((r) => r.achievement_type).filter((x) => x.startsWith('lessons_'));
    const finish = (lesson: string) => t.db.query(`insert into public.lesson_progress (user_id, lesson_id, status, completed_at) values ($1,$2,'completed', now())`, [carol, lesson]);
    for (let i = 0; i < 9; i++) await finish(ids[i]!);
    expect(await types()).toEqual([]);
    await finish(ids[9]!);
    expect(await types()).toEqual(['lessons_10']);
    for (let i = 10; i < 25; i++) await finish(ids[i]!);
    expect(await types()).toEqual(['lessons_10', 'lessons_25']);
    for (let i = 25; i < 100; i++) await finish(ids[i]!);
    const all = await mine(carol);
    expect(all.filter((r) => r.achievement_type.startsWith('lessons_')).map((r) => r.title)).toEqual(['10 aulas concluídas', '100 aulas concluídas', '25 aulas concluídas', '50 aulas concluídas']);
    // reabrir e concluir de novo não duplica (unique + on conflict do nothing)
    await t.db.query(`update public.lesson_progress set status = 'in_progress' where user_id = $1 and lesson_id = $2`, [carol, ids[0]]);
    await t.db.query(`update public.lesson_progress set status = 'completed' where user_id = $1 and lesson_id = $2`, [carol, ids[0]]);
    expect((await mine(carol)).filter((r) => r.achievement_type.startsWith('lessons_'))).toHaveLength(4);
  });

  it('o backfill da migration corrige títulos antigos já gravados (slug → nome do curso)', async () => {
    const frank = await t.createUser('frank@example.com');
    await t.db.query(`insert into public.achievements (user_id, achievement_type, title) values ($1,'course_completed:logica','Curso concluído: logica'), ($1,$2,'Avaliação aprovada')`, [frank, `assessment_passed:${f.assessmentId}`]);
    const sql = readFileSync(join(__dirname, '..', '..', 'supabase', 'migrations', '20261206001200_achievements.sql'), 'utf8');
    const start = sql.indexOf('update public.achievements a');
    const end = sql.indexOf('-- ----', start);
    await t.db.exec(sql.slice(start, end));
    const rows = (await t.db.query<any>(`select title from public.achievements where user_id = $1 order by title`, [frank])).rows.map((r) => r.title);
    expect(rows).toEqual(['Avaliação aprovada: Lógica', 'Curso concluído: Lógica']);
  });

  it('aula apenas aberta (em andamento) não conta para marcos', async () => {
    const dave = await t.createUser('dave@example.com');
    await t.as('authenticated', dave, (q) => q('select * from public.start_lesson($1)', [f.lessonIds[0]]));
    expect(await mine(dave)).toEqual([]);
  });

  it('cada usuário só vê as próprias conquistas e não consegue criar, alterar ou apagar nenhuma', async () => {
    const erin = await t.createUser('erin@example.com');
    expect(await mine(erin)).toEqual([]);
    expect(await t.rejects('authenticated', erin, `insert into public.achievements (user_id, achievement_type, title) values ($1,'lessons_100','100 aulas concluídas')`, [erin])).toMatch(/permission denied/i);
    expect(await t.rejects('authenticated', bob, `update public.achievements set title = 'forjada'`)).toMatch(/permission denied/i);
    expect(await t.rejects('authenticated', bob, `delete from public.achievements`)).toMatch(/permission denied/i);
    expect(await t.rejects('authenticated', bob, `select public._award($1,'x','forjada')`, [bob])).toMatch(/permission denied/i);
    expect(await t.rejects('authenticated', bob, `select public._lesson_milestones()`)).toMatch(/permission denied|trigger/i);
  });
});
