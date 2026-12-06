import { TestDb } from './harness';

describe('endurecimento (migration 0010)', () => {
  let t: TestDb;
  let alice: string;
  let bob: string;
  const day = (offset = 0) => (t.db.query<{ d: string }>(`select (current_date + $1::int)::text d`, [offset]).then((r) => r.rows[0]!.d));

  beforeAll(async () => {
    t = await TestDb.create();
    alice = await t.createUser('alice@example.com', 'Alice');
    bob = await t.createUser('bob@example.com', 'Bob');
  });
  afterAll(() => t.close());

  describe('exclusão de conta', () => {
    it('apaga também os contadores de rate limit do usuário (e só os dele)', async () => {
      const carol = await t.createUser('carol@example.com');
      await t.as('service_role', null, async (q) => {
        for (const k of [`ai:${carol}`, `exam:${carol}`, `exercise:${carol}`, `ai:${bob}`]) await q('select public.check_rate_limit($1, 10, 60)', [k]);
      });
      await t.as('authenticated', carol, (q) => q('select public.delete_my_account()'));
      const left = await t.db.query<{ key: string }>(`select key from public.rate_limits where key like '%' || $1 || '%'`, [carol]);
      expect(left.rows).toEqual([]);
      const bobs = await t.db.query(`select 1 from public.rate_limits where key = $1`, [`ai:${bob}`]);
      expect(bobs.rows).toHaveLength(1);
      expect((await t.db.query(`select 1 from auth.users where id = $1`, [carol])).rows).toHaveLength(0);
    });
  });

  describe('sessões de estudo', () => {
    const insert = (uid: string, startOffset: string, endOffset: string, seconds: number) =>
      t.as('authenticated', uid, (q) => q(
        `insert into public.study_sessions (user_id, category, started_at, ended_at, duration_seconds)
         values ($1, 'other', now() + $2::interval, now() + $3::interval, $4)`, [uid, startOffset, endOffset, seconds]));

    it('aceita uma sessão recente e coerente', async () => {
      await insert(alice, '-30 minutes', '-10 minutes', 1200);
    });
    it('recusa sessão no futuro e sessão com mais de 2 dias', async () => {
      await expect(insert(alice, '1 hour', '2 hours', 3600)).rejects.toThrow(/row-level security/i);
      await expect(insert(alice, '-3 days', '-3 days +30 minutes', 1800)).rejects.toThrow(/row-level security/i);
    });
    it('continua recusando sessão em nome de outro usuário e duração maior que o tempo decorrido', async () => {
      await expect(t.as('authenticated', alice, (q) => q(
        `insert into public.study_sessions (user_id, category, started_at, ended_at, duration_seconds) values ($1,'other', now() - interval '20 minutes', now() - interval '10 minutes', 100)`, [bob]))).rejects.toThrow(/row-level security/i);
      await expect(insert(alice, '-20 minutes', '-10 minutes', 4000)).rejects.toThrow(/check constraint|violates/i);
    });
  });

  describe('reagendar tarefa', () => {
    let taskId: string;
    beforeAll(async () => {
      const r = await t.as('authenticated', alice, (q) => q(
        `insert into public.study_tasks (user_id, title, category, scheduled_date, estimated_minutes) values ($1,'Estudar','other', current_date, 30) returning id`, [alice]));
      taskId = r.rows[0].id;
    });
    it('recusa datas implausíveis (passado distante, futuro distante, nula)', async () => {
      for (const d of [await day(-5), await day(731), null]) {
        await expect(t.as('authenticated', alice, (q) => q('select public.reschedule_task($1, $2)', [taskId, d]))).rejects.toThrow(/olve:invalid_date/);
      }
    });
    it('aceita amanhã, mantém a original como "rescheduled" e não permite reagendar duas vezes a mesma', async () => {
      const tomorrow = await day(1);
      const r = await t.as('authenticated', alice, (q) => q('select * from public.reschedule_task($1, $2)', [taskId, tomorrow]));
      expect(r.rows[0]).toMatchObject({ status: 'planned', rescheduled_from: taskId });
      const old = await t.as('authenticated', alice, (q) => q('select status from public.study_tasks where id = $1', [taskId]));
      expect(old.rows[0].status).toBe('rescheduled');
      await expect(t.as('authenticated', alice, (q) => q('select public.reschedule_task($1, $2)', [taskId, tomorrow]))).rejects.toThrow(/olve:task_not_pending/);
    });
    it('outro usuário não reagenda tarefa alheia', async () => {
      const mine = await t.as('authenticated', alice, (q) => q(`insert into public.study_tasks (user_id, title, category, scheduled_date, estimated_minutes) values ($1,'X','other', current_date, 10) returning id`, [alice]));
      await expect(t.as('authenticated', bob, (q) => q('select public.reschedule_task($1, $2)', [mine.rows[0].id, '2099-01-01']))).rejects.toThrow(/olve:invalid_date|olve:task_not_found/);
      await expect(t.as('authenticated', bob, (q) => q('select public.reschedule_task($1, current_date + 1)', [mine.rows[0].id]))).rejects.toThrow(/olve:task_not_found/);
    });
  });

  describe('painel com fuso do usuário', () => {
    let dana: string;
    let today: string;
    beforeAll(async () => {
      dana = await t.createUser('dana@example.com');
      today = await day(0);
      // 23:00 do dia ANTERIOR em São Paulo = 02:00 UTC de "hoje": para UTC é hoje, para o usuário é ontem
      await t.db.query(
        `insert into public.study_sessions (user_id, category, started_at, ended_at, duration_seconds)
         values ($1, 'other', ($2::date::timestamp at time zone 'America/Sao_Paulo') - interval '1 hour', ($2::date::timestamp at time zone 'America/Sao_Paulo') - interval '50 minutes', 600)`, [dana, today]);
      await t.db.query(
        `insert into public.study_sessions (user_id, category, started_at, ended_at, duration_seconds)
         values ($1, 'other', ($2::date::timestamp at time zone 'America/Sao_Paulo') + interval '1 hour', ($2::date::timestamp at time zone 'America/Sao_Paulo') + interval '1 hour 20 minutes', 1200)`, [dana, today]);
    });
    const summary = (tz: string | null) => t.as('authenticated', dana, (q) => q('select public.get_dashboard_summary($1::date, $2) s', [today, tz])).then((r) => r.rows[0].s);

    it('com America/Sao_Paulo, só a sessão de hoje conta como hoje (20 min) e há 2 dias ativos na semana', async () => {
      const s = await summary('America/Sao_Paulo');
      expect(s.minutes_studied_today).toBe(20);
      expect(s.active_days_last_7).toBe(2);
    });
    it('em UTC a sessão das 23h locais do dia anterior vira "hoje" — era o comportamento antigo, agora opcional', async () => {
      const s = await summary('UTC');
      expect(s.minutes_studied_today).toBe(30);
    });
    it('fuso desconhecido ou nulo cai para UTC sem erro', async () => {
      expect((await summary('Marte/Phobos')).minutes_studied_today).toBe(30);
      expect((await summary(null)).minutes_studied_today).toBe(30);
    });
    it('existe uma única versão da função (a antiga de 1 argumento foi removida) e anon não a executa', async () => {
      const r = await t.db.query(`select oid::regprocedure::text p from pg_proc where proname = 'get_dashboard_summary' and pronamespace = 'public'::regnamespace`);
      expect(r.rows.map((x: any) => x.p)).toEqual(['get_dashboard_summary(date,text)']);
      await expect(t.as('anon', null, (q) => q('select public.get_dashboard_summary()'))).rejects.toThrow(/permission denied/i);
    });
  });

  describe('avatar', () => {
    it('só aceita https curto', async () => {
      const set = (v: string | null) => t.as('authenticated', alice, (q) => q('update public.profiles set avatar_url = $1 where id = $2', [v, alice]));
      await set('https://cdn.example.com/a.png');
      await set(null);
      for (const bad of ['http://x.example/a.png', 'javascript:alert(1)', 'https://x.example/a b', `https://x.example/${'a'.repeat(600)}`]) {
        await expect(set(bad)).rejects.toThrow(/profiles_avatar_url_https|check constraint/i);
      }
    });
  });

  describe('desempenho', () => {
    it('toda chave estrangeira tem índice de apoio (evita seq scan em RLS e em exclusão em cascata)', async () => {
      const r = await t.db.query<{ tbl: string; col: string }>(`
        select c.conrelid::regclass::text tbl, a.attname col
        from pg_constraint c
        join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
        where c.contype = 'f' and c.connamespace = 'public'::regnamespace
          and not exists (select 1 from pg_index i where i.indrelid = c.conrelid and i.indkey[0] = c.conkey[1])`);
      expect(r.rows).toEqual([]);
    });
  });
});
