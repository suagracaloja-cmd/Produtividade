import { TestDb } from './harness';
import { CurriculumFixture, seedCurriculumFixture } from './fixtures';

describe('migration 0011: busca, histórico, lembrete e avatar', () => {
  let t: TestDb;
  let f: CurriculumFixture;
  let alice: string;
  let bob: string;

  beforeAll(async () => {
    t = await TestDb.create();
    f = await seedCurriculumFixture(t);
    alice = await t.createUser('alice@example.com');
    bob = await t.createUser('bob@example.com');
    // conteúdo com acento e um termo raro para a busca
    await t.db.query(`update public.lessons set title = 'Comunicação assertiva', content = 'Falar com clareza reduz ruído. Use exemplos concretos.', summary = 'resumo da aula' where slug = 'l1'`);
    await t.db.query(`update public.lessons set title = 'Depuração de erros', content = 'Reproduza o erro antes de corrigir.' where slug = 'l2'`);
    await t.db.query(`update public.lessons set title = 'Segredo do rascunho', content = 'comunicação oculta' where slug = 'dl'`);
  });
  afterAll(() => t.close());

  const search = (user: string | null, q: string, limit?: number, role: 'authenticated' | 'anon' = 'authenticated') =>
    t.as(role, user, async (r) => (await r(`select * from public.search_content($1, $2)`, [q, limit ?? 30])).rows as any[]);

  describe('fold_text', () => {
    it('tira acentos e caixa sem mudar o comprimento', async () => {
      const r = await t.db.query<any>(`select public.fold_text('Comunicação Ótima ÇÑ') as a, char_length('Comunicação Ótima ÇÑ') as n, char_length(public.fold_text('Comunicação Ótima ÇÑ')) as m`);
      expect(r.rows[0]).toEqual({ a: 'comunicacao otima cn', n: 20, m: 20 });
    });
  });

  describe('search_content', () => {
    it('acha aula e curso ignorando acentos e caixa', async () => {
      const rows = await search(alice, 'COMUNICACAO');
      expect(rows.map((r) => r.title)).toContain('Comunicação assertiva');
      expect(rows.every((r) => ['course', 'lesson'].includes(r.kind))).toBe(true);
    });

    it('não mostra conteúdo de rascunho (a RLS do currículo vale dentro da busca)', async () => {
      const rows = await search(alice, 'rascunho');
      expect(rows.map((r) => r.title)).not.toContain('Segredo do rascunho');
      const hidden = await search(alice, 'oculta');
      expect(hidden).toEqual([]);
    });

    it('todos os termos precisam aparecer (AND) e a ordem não importa', async () => {
      expect((await search(alice, 'erros depuracao')).map((r) => r.title)).toEqual(['Depuração de erros']);
      expect(await search(alice, 'depuracao inexistente')).toEqual([]);
    });

    it('título pontua mais que corpo e traz um trecho', async () => {
      const rows = await search(alice, 'clareza');
      const l = rows.find((r) => r.title === 'Comunicação assertiva')!;
      expect(l.score).toBe(1);
      expect(l.snippet.toLowerCase()).toContain('clareza');
      const byTitle = await search(alice, 'comunicacao assertiva');
      expect(byTitle[0].title).toBe('Comunicação assertiva');
      expect(byTitle[0].score).toBeGreaterThanOrEqual(3);
    });

    it('curingas do usuário são tratados como texto (não casam tudo)', async () => {
      expect(await search(alice, '%%')).toEqual([]);
      expect(await search(alice, '__')).toEqual([]);
      expect(await search(alice, 'a\\')).toEqual([]);
    });

    it('valida tamanho da consulta e limita o resultado', async () => {
      expect(await t.rejects('authenticated', alice, `select * from public.search_content('a')`)).toMatch(/olve:invalid_input/);
      expect(await t.rejects('authenticated', alice, `select * from public.search_content($1)`, ['x'.repeat(81)])).toMatch(/olve:invalid_input/);
      expect((await search(alice, 'aula', 1)).length).toBeLessThanOrEqual(1);
    });

    it('anon não executa e o retorno não expõe gabarito', async () => {
      expect(await t.rejects('anon', null, `select * from public.search_content('aula')`)).toMatch(/permission denied/i);
      const rows = await search(alice, 'clareza');
      expect(Object.keys(rows[0])).toEqual(['kind', 'id', 'course_id', 'academy_id', 'title', 'snippet', 'score']);
    });
  });

  describe('learning_history', () => {
    beforeAll(async () => {
      const q = (sql: string, p: unknown[] = []) => t.db.query<any>(sql, p);
      await q(`insert into public.lesson_progress (user_id, lesson_id, status, completed_at) values ($1,$2,'completed','2026-12-01T10:00:00Z')`, [alice, f.lessonIds[0]]);
      await q(`insert into public.exercise_attempts (user_id, exercise_id, answer_json, grading_method, is_correct, score, context, attempted_at)
               values ($1,$2,'{}'::jsonb,'auto',true,1,'lesson','2026-12-02T10:00:00Z')`, [alice, f.exercise.mc]);
      await q(`insert into public.assessment_attempts (user_id, assessment_id, score, passed, answers_json, results_json, completed_at)
               values ($1,$2,0.8,true,'{}'::jsonb,'[]'::jsonb,'2026-12-03T10:00:00Z')`, [alice, f.assessmentId]);
      await q(`insert into public.study_sessions (user_id, category, started_at, ended_at, duration_seconds)
               values ($1,'Leitura','2026-12-04T10:00:00Z','2026-12-04T10:30:00Z',1800)`, [alice]);
      await q(`insert into public.exercise_attempts (user_id, exercise_id, answer_json, grading_method, is_correct, score, context, attempted_at)
               values ($1,$2,'{}'::jsonb,'auto',false,0,'lesson','2026-12-05T10:00:00Z')`, [bob, f.exercise.mc]);
    });
    const hist = (user: string | null, before?: string | null, limit = 30, role: 'authenticated' | 'anon' = 'authenticated') =>
      t.as(role, user, async (r) => (await r(`select * from public.learning_history($1::timestamptz, $2)`, [before ?? null, limit])).rows as any[]);

    it('lista só os eventos do próprio usuário, do mais novo para o mais antigo', async () => {
      const rows = await hist(alice);
      expect(rows.map((r) => r.kind)).toEqual(['study_session', 'assessment', 'exercise', 'lesson_completed']);
      expect(rows[3].title).toBe('Comunicação assertiva');
      expect(rows[1].detail).toMatchObject({ passed: true });
      expect(rows[3].course_id).toBe(f.courseId);
      const bobRows = await hist(bob);
      expect(bobRows.map((r) => r.kind)).toEqual(['exercise']);
    });

    it('pagina por data (p_before) e respeita o limite', async () => {
      const first = await hist(alice, null, 2);
      expect(first.map((r) => r.kind)).toEqual(['study_session', 'assessment']);
      const next = await hist(alice, first[1].occurred_at instanceof Date ? first[1].occurred_at.toISOString() : first[1].occurred_at, 2);
      expect(next.map((r) => r.kind)).toEqual(['exercise', 'lesson_completed']);
      expect((await hist(alice, null, 1000)).length).toBe(4); // limite máximo 100, nada além do que existe
    });

    it('anon e usuário sem sessão não leem; o detalhe não traz respostas', async () => {
      expect(await t.rejects('anon', null, `select * from public.learning_history()`)).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', null, `select * from public.learning_history()`)).toMatch(/olve:not_authenticated/);
      const rows = await hist(alice);
      expect(JSON.stringify(rows)).not.toMatch(/answer|gabarito|explanation/i);
    });
  });

  describe('reminder_minutes', () => {
    it('o usuário altera o próprio horário (0–1439) e só o próprio', async () => {
      await t.as('authenticated', alice, (q) => q(`update public.user_preferences set reminder_minutes = 450 where user_id = $1`, [alice]));
      const mine = await t.as('authenticated', alice, (q) => q(`select reminder_minutes from public.user_preferences`));
      expect(mine.rows).toEqual([{ reminder_minutes: 450 }]);
      const other = await t.as('authenticated', alice, (q) => q(`update public.user_preferences set reminder_minutes = 1 where user_id = $1`, [bob]));
      expect(other.affectedRows).toBe(0);
      expect(await t.rejects('authenticated', alice, `update public.user_preferences set reminder_minutes = 1440 where user_id = $1`, [alice])).toMatch(/check constraint/i);
      expect((await t.db.query<any>(`select reminder_minutes from public.user_preferences where user_id=$1`, [alice])).rows[0].reminder_minutes).toBe(450);
    });

    it('padrão 20:00', async () => {
      expect((await t.db.query<any>(`select reminder_minutes from public.user_preferences where user_id=$1`, [bob])).rows[0].reminder_minutes).toBe(1200);
    });
  });

  describe('profiles.avatar_path', () => {
    it('o dono marca o próprio avatar e só o caminho <uid>/avatar é aceito', async () => {
      await t.as('authenticated', alice, (q) => q(`update public.profiles set avatar_path = $1, avatar_updated_at = now() where id = $2`, [`${alice}/avatar`, alice]));
      const r = await t.as('authenticated', alice, (q) => q(`select avatar_path from public.profiles where id = $1`, [alice]));
      expect(r.rows).toEqual([{ avatar_path: `${alice}/avatar` }]);
      for (const bad of [`${bob}/avatar`, `${alice}/outro`, 'avatar', `${alice}/avatar/../x`]) {
        expect(await t.rejects('authenticated', alice, `update public.profiles set avatar_path = $1 where id = $2`, [bad, alice])).toMatch(/profiles_avatar_path_own|check constraint/i);
      }
      await t.as('authenticated', alice, (q) => q(`update public.profiles set avatar_path = null, avatar_updated_at = null where id = $1`, [alice]));
    });
    it('não altera o avatar de outro usuário', async () => {
      const r = await t.as('authenticated', alice, (q) => q(`update public.profiles set avatar_path = $1 where id = $2`, [`${bob}/avatar`, bob]));
      expect(r.affectedRows).toBe(0);
    });
  });

  describe('Storage: bucket avatars', () => {
    it('bucket privado, 2 MB, só imagens', async () => {
      const b = (await t.db.query<any>(`select * from storage.buckets where id = 'avatars'`)).rows[0];
      expect(b).toMatchObject({ public: false, file_size_limit: 2097152, allowed_mime_types: ['image/jpeg', 'image/png', 'image/webp'] });
    });

    const put = (user: string, name: string) =>
      t.as('authenticated', user, (q) => q(`insert into storage.objects (bucket_id, name) values ('avatars', $1)`, [name]));

    it('cada usuário grava somente <uid>/avatar', async () => {
      await put(alice, `${alice}/avatar`);
      expect(await t.rejects('authenticated', alice, `insert into storage.objects (bucket_id, name) values ('avatars', $1)`, [`${bob}/avatar`])).toMatch(/row-level security/i);
      expect(await t.rejects('authenticated', alice, `insert into storage.objects (bucket_id, name) values ('avatars', $1)`, [`${alice}/outro-arquivo`])).toMatch(/row-level security/i);
      expect(await t.rejects('authenticated', alice, `insert into storage.objects (bucket_id, name) values ('avatars', $1)`, ['avatar'])).toMatch(/row-level security/i);
    });

    it('lê, troca e apaga só o próprio; o dos outros é invisível', async () => {
      await put(bob, `${bob}/avatar`);
      const seen = await t.as('authenticated', alice, (q) => q(`select name from storage.objects where bucket_id = 'avatars'`));
      expect(seen.rows).toEqual([{ name: `${alice}/avatar` }]);
      const upd = await t.as('authenticated', alice, (q) => q(`update storage.objects set metadata = '{"v":2}'::jsonb where bucket_id='avatars' and name = $1`, [`${bob}/avatar`]));
      expect(upd.affectedRows).toBe(0);
      const del = await t.as('authenticated', alice, (q) => q(`delete from storage.objects where bucket_id='avatars' and name = $1`, [`${bob}/avatar`]));
      expect(del.affectedRows).toBe(0);
      const mine = await t.as('authenticated', alice, (q) => q(`update storage.objects set metadata = '{"v":2}'::jsonb where bucket_id='avatars' and name = $1`, [`${alice}/avatar`]));
      expect(mine.affectedRows).toBe(1);
      const gone = await t.as('authenticated', alice, (q) => q(`delete from storage.objects where bucket_id='avatars' and name = $1`, [`${alice}/avatar`]));
      expect(gone.affectedRows).toBe(1);
    });

    it('anon não acessa o bucket e a política de outro bucket não vale', async () => {
      expect(await t.rejects('anon', null, `select * from storage.objects`)).toMatch(/permission denied/i);
      await t.db.query(`insert into storage.buckets (id, name) values ('outro','outro')`);
      expect(await t.rejects('authenticated', alice, `insert into storage.objects (bucket_id, name) values ('outro', $1)`, [`${alice}/avatar`])).toMatch(/row-level security/i);
    });
  });
});
