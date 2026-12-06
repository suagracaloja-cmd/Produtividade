import { TestDb } from './harness';

describe('notícias, concursos, diagnóstico, prática, pessoal e conta', () => {
  let t: TestDb;
  let alice: string;
  let bob: string;
  let src: string;
  let art: string;

  beforeAll(async () => {
    t = await TestDb.create();
    alice = await t.createUser('alice@example.com');
    bob = await t.createUser('bob@example.com');
    src = (await t.db.query<any>(`insert into public.news_sources (slug,name,base_url,feed_url,category) values ('s','Fonte','https://x.test','https://x.test/rss','brasil') returning id`)).rows[0].id;
    art = (await t.db.query<any>(`insert into public.news_articles (source_id, external_id, title, original_url, published_at, category, content_hash) values ($1,'1','Título','https://x.test/a', now(), 'brasil','h') returning id`, [src])).rows[0].id;
  });
  afterAll(() => t.close());

  describe('jornal', () => {
    it('clientes leem notícias mas não escrevem nem alteram fontes', async () => {
      expect((await t.as('authenticated', alice, (q) => q('select title from public.news_articles'))).rows).toHaveLength(1);
      expect(await t.rejects('authenticated', alice, `insert into public.news_articles (source_id, external_id, title, original_url, published_at, category, content_hash) values ($1,'2','Falsa','https://x.test/f', now(),'brasil','h2')`, [src])).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', alice, `update public.news_sources set is_active = false`)).toMatch(/permission denied/i);
      expect(await t.rejects('authenticated', alice, `select feed_url from public.news_sources`)).toMatch(/permission denied/i); // coluna não exposta
    });
    it('service_role escreve artigos; duplicatas por URL são rejeitadas pelo banco', async () => {
      const msg = await t.rejects('service_role', null, `insert into public.news_articles (source_id, external_id, title, original_url, published_at, category, content_hash) values ($1,'9','Dup','https://x.test/a', now(),'brasil','h')`, [src]);
      expect(msg).toMatch(/duplicate key/i);
    });
    it('favoritos e histórico são privados por usuário', async () => {
      await t.as('authenticated', alice, (q) => q(`insert into public.news_bookmarks (user_id, article_id) values ($1,$2)`, [alice, art]));
      await t.as('authenticated', alice, (q) => q(`insert into public.news_read_history (user_id, article_id) values ($1,$2)`, [alice, art]));
      expect((await t.as('authenticated', bob, (q) => q('select * from public.news_bookmarks'))).rows).toHaveLength(0);
      expect((await t.as('authenticated', bob, (q) => q('select * from public.news_read_history'))).rows).toHaveLength(0);
      expect(await t.rejects('authenticated', bob, `insert into public.news_bookmarks (user_id, article_id) values ($1,$2)`, [alice, art])).toMatch(/row-level security/i);
    });
    it('get_news_status reflete o estado real das fontes', async () => {
      await t.db.query(`update public.news_sources set verification_status='failing', last_error='timeout', last_fetched_at=now()`);
      const r = await t.as('authenticated', alice, async (q) => (await q('select public.get_news_status() as s')).rows[0].s);
      expect(r).toMatchObject({ sources_total: 1, sources_ok: 0, sources_failing: 1, articles_total: 1, last_success_at: null });
    });
  });

  describe('concursos', () => {
    let target: string; let subject: string; let q1: string; let q2: string;
    beforeAll(async () => {
      q1 = (await t.db.query<any>(`insert into public.exam_questions (discipline_key, topic, statement, options_json, source_type) values ('portugues','crase','Q1',$1::jsonb,'authored') returning id`, [JSON.stringify([{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }])])).rows[0].id;
      q2 = (await t.db.query<any>(`insert into public.exam_questions (discipline_key, topic, statement, options_json, source_type) values ('logica','tabela','Q2',$1::jsonb,'authored') returning id`, [JSON.stringify([{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }])])).rows[0].id;
      await t.db.query(`insert into public.exam_question_keys values ($1,'a','porque A'), ($2,'b','porque B')`, [q1, q2]);
      target = (await t.as('authenticated', alice, async (q) => (await q(`insert into public.exam_targets (user_id,title) values ($1,'Edital X') returning id`, [alice])).rows[0].id));
      subject = (await t.as('authenticated', alice, async (q) => (await q(`insert into public.exam_subjects (exam_target_id,user_id,name,discipline_key) values ($1,$2,'Português','portugues') returning id`, [target, alice])).rows[0].id));
    });
    it('gabarito de questão não é exposto; correção devolve explicação', async () => {
      expect(await t.rejects('authenticated', alice, 'select * from public.exam_question_keys')).toMatch(/permission denied/i);
      const r = await t.as('authenticated', alice, async (q) => (await q(`select public.submit_exam_answer($1,'b',$2,$3) as r`, [q1, target, subject])).rows[0].r);
      expect(r).toMatchObject({ is_correct: false, correct_answer: 'a', explanation: 'porque A' });
    });
    it('caderno de erros e estatísticas por disciplina refletem tentativas reais', async () => {
      await t.as('authenticated', alice, (q) => q(`select public.submit_exam_answer($1,'a',$2,null)`, [q2, target])); // q2 correta é 'b' → erro
      let nb = await t.as('authenticated', alice, (q) => q('select question_id, wrong_count from public.get_error_notebook($1)', [target]));
      expect(nb.rows.map((r: any) => r.question_id).sort()).toEqual([q1, q2].sort());
      await t.as('authenticated', alice, (q) => q(`select public.submit_exam_answer($1,'a',$2,$3)`, [q1, target, subject])); // acerta depois → sai do caderno
      nb = await t.as('authenticated', alice, (q) => q('select question_id from public.get_error_notebook($1)', [target]));
      expect(nb.rows.map((r: any) => r.question_id)).toEqual([q2]);
      const st = await t.as('authenticated', alice, (q) => q('select discipline_key, answered, correct, accuracy from public.get_exam_stats($1) order by 1', [target]));
      expect(st.rows.map((r: any) => ({ d: r.discipline_key, n: Number(r.answered), c: Number(r.correct), acc: Number(r.accuracy) }))).toEqual([
        { d: 'logica', n: 1, c: 0, acc: 0 },
        { d: 'portugues', n: 2, c: 1, acc: 0.5 },
      ]);
    });
    it('editais não se misturam entre usuários e matéria não aponta para edital alheio', async () => {
      expect((await t.as('authenticated', bob, (q) => q('select * from public.exam_targets'))).rows).toHaveLength(0);
      expect((await t.as('authenticated', bob, (q) => q('select * from public.get_error_notebook()'))).rows).toHaveLength(0);
      expect(await t.rejects('authenticated', bob, `insert into public.exam_subjects (exam_target_id,user_id,name) values ($1,$2,'invasão')`, [target, bob])).toMatch(/row-level security/i);
      expect(await t.rejects('authenticated', bob, `select public.submit_exam_answer($1,'a',$2)`, [q1, target])).toMatch(/target_not_found/);
    });
  });

  describe('diagnóstico', () => {
    it('estima nível de inglês só com dados suficientes, sem afirmar proficiência', async () => {
      const ids: string[] = [];
      for (const [i, lvl] of ['A1', 'A1', 'A2', 'A2', 'B1', 'B1'].entries()) {
        const id = (await t.db.query<any>(`insert into public.diagnostic_questions (slug, area, level_hint, question, options_json, display_order) values ($1,'english',$2,'?',$3::jsonb,$4) returning id`, [`en${i}`, lvl, JSON.stringify([{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }]), i])).rows[0].id;
        await t.db.query(`insert into public.diagnostic_keys values ($1,'a','e')`, [id]);
        ids.push(id);
      }
      let s = await t.as('authenticated', alice, async (q) => (await q('select public.get_diagnostic_summary() as s')).rows[0].s);
      expect(s.english).toMatchObject({ answered: 0, estimated_level: null });
      // acerta A1 e A2 (4/4), erra B1 (0/2) → estimativa A2
      for (const id of ids.slice(0, 4)) await t.as('authenticated', alice, (q) => q(`select public.submit_diagnostic_answer($1,'a')`, [id]));
      for (const id of ids.slice(4)) await t.as('authenticated', alice, (q) => q(`select public.submit_diagnostic_answer($1,'b')`, [id]));
      s = await t.as('authenticated', alice, async (q) => (await q('select public.get_diagnostic_summary() as s')).rows[0].s);
      expect(s.english).toMatchObject({ answered: 6, correct: 4, estimated_level: 'A2' });
      expect(s.programming.estimated_level).toBeNull();
    });
    it('cada pergunta só pode ser respondida uma vez (não dá para "tentar de novo" até acertar)', async () => {
      const id = (await t.db.query<any>(`select id from public.diagnostic_questions where slug='en0'`)).rows[0].id;
      await t.as('authenticated', alice, (q) => q(`select public.submit_diagnostic_answer($1,'b')`, [id]));
      const r = await t.as('authenticated', alice, (q) => q('select is_correct from public.diagnostic_answers where question_id=$1', [id]));
      expect(r.rows[0].is_correct).toBe(true);
    });
  });

  describe('prática, hábitos e diário', () => {
    it('submissões de prática são privadas e o cliente não escreve feedback de IA', async () => {
      const p = (await t.db.query<any>(`insert into public.practice_prompts (slug,kind,track,title,prompt) values ('p1','interview','behavioral','T','Fale sobre você') returning id`)).rows[0].id;
      await t.as('authenticated', alice, (q) => q(`insert into public.practice_submissions (user_id,prompt_id,answer_text) values ($1,$2,'minha resposta')`, [alice, p]));
      expect(await t.rejects('authenticated', alice, `insert into public.practice_submissions (user_id,prompt_id,answer_text,ai_feedback) values ($1,$2,'x','nota 10')`, [alice, p])).toMatch(/permission denied/i);
      expect((await t.as('authenticated', bob, (q) => q('select * from public.practice_submissions'))).rows).toHaveLength(0);
    });
    it('check-in de hábito só em hábito próprio; um por dia', async () => {
      const h = (await t.as('authenticated', alice, async (q) => (await q(`insert into public.habits (user_id,title) values ($1,'Ler 20 min') returning id`, [alice])).rows[0].id));
      await t.as('authenticated', alice, (q) => q(`insert into public.habit_checkins (user_id,habit_id,checkin_date) values ($1,$2,'2026-12-01')`, [alice, h]));
      expect(await t.rejects('authenticated', alice, `insert into public.habit_checkins (user_id,habit_id,checkin_date) values ($1,$2,'2026-12-01')`, [alice, h])).toMatch(/duplicate key/i);
      expect(await t.rejects('authenticated', bob, `insert into public.habit_checkins (user_id,habit_id,checkin_date) values ($1,$2,'2026-12-02')`, [bob, h])).toMatch(/row-level security/i);
    });
    it('diário: CRUD privado', async () => {
      await t.as('authenticated', alice, (q) => q(`insert into public.journal_entries (user_id,entry_type,body) values ($1,'diary','hoje aprendi')`, [alice]));
      expect((await t.as('authenticated', bob, (q) => q('select * from public.journal_entries'))).rows).toHaveLength(0);
      const r = await t.as('authenticated', bob, (q) => q(`update public.journal_entries set body='x'`));
      expect(r.affectedRows).toBe(0);
    });
  });

  describe('IA e limites', () => {
    it('cliente não insere mensagens de IA (apenas a função com service_role)', async () => {
      const c = (await t.db.query<any>(`insert into public.ai_conversations (user_id) values ($1) returning id`, [alice])).rows[0].id;
      expect(await t.rejects('authenticated', alice, `insert into public.ai_messages (conversation_id,user_id,role,content) values ($1,$2,'assistant','forjado')`, [c, alice])).toMatch(/permission denied/i);
      await t.as('service_role', null, (q) => q(`insert into public.ai_messages (conversation_id,user_id,role,content) values ($1,$2,'assistant','oi')`, [c, alice]));
      expect((await t.as('authenticated', bob, (q) => q('select * from public.ai_messages'))).rows).toHaveLength(0);
      expect((await t.as('authenticated', alice, (q) => q('select * from public.ai_messages'))).rows).toHaveLength(1);
    });
    it('rate limit: bloqueia após o máximo na janela', async () => {
      const calls = [];
      for (let i = 0; i < 4; i++) calls.push((await t.db.query<any>(`select public.check_rate_limit('k', 3, 60) as ok`)).rows[0].ok);
      expect(calls).toEqual([true, true, true, false]);
    });
  });

  describe('exclusão de conta', () => {
    it('remove o usuário e TODOS os dados privados associados, preservando os de outros', async () => {
      const carol = await t.createUser('carol@example.com', 'Carol');
      await t.as('authenticated', carol, (q) => q(`insert into public.user_goals (user_id,title) values ($1,'meta')`, [carol]));
      await t.as('authenticated', carol, (q) => q(`insert into public.news_bookmarks (user_id,article_id) values ($1,$2)`, [carol, art]));
      await t.as('authenticated', carol, (q) => q(`insert into public.journal_entries (user_id,entry_type,body) values ($1,'diary','x')`, [carol]));
      await t.as('authenticated', carol, (q) => q('select public.delete_my_account()'));
      for (const tbl of ['profiles:id', 'user_preferences:user_id', 'user_goals:user_id', 'news_bookmarks:user_id', 'journal_entries:user_id']) {
        const [name, col] = tbl.split(':');
        const r = await t.db.query<any>(`select count(*)::int as n from public.${name} where ${col} = $1`, [carol]);
        expect({ tbl, n: r.rows[0].n }).toEqual({ tbl, n: 0 });
      }
      expect((await t.db.query<any>(`select count(*)::int as n from public.profiles where id in ($1,$2)`, [alice, bob])).rows[0].n).toBe(2);
    });
    it('anon não consegue excluir conta', async () => {
      expect(await t.rejects('anon', null, 'select public.delete_my_account()')).toMatch(/permission denied/i);
    });
  });
});
