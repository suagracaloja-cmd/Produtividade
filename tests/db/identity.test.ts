import { TestDb } from './harness';

describe('identidade: perfil, preferências e objetivos', () => {
  let t: TestDb;
  let alice: string;
  let bob: string;

  beforeAll(async () => {
    t = await TestDb.create();
    alice = await t.createUser('alice@example.com', 'Alice');
    bob = await t.createUser('bob@example.com');
  });
  afterAll(() => t.close());

  it('cria perfil e preferências ao cadastrar usuário', async () => {
    const r = await t.as('authenticated', alice, (q) => q('select id, full_name from public.profiles'));
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0]).toMatchObject({ id: alice, full_name: 'Alice' });
    const p = await t.as('authenticated', alice, (q) => q('select daily_available_minutes, priorities_json from public.user_preferences'));
    expect(p.rows[0].daily_available_minutes).toBe(60);
    expect(p.rows[0].priorities_json.backend).toBeGreaterThan(p.rows[0].priorities_json['personal-development']);
  });

  it('usuário não enxerga dados de outro usuário', async () => {
    const r = await t.as('authenticated', bob, (q) => q('select id from public.profiles'));
    expect(r.rows.map((x: any) => x.id)).toEqual([bob]);
  });

  it('anon não lê nada', async () => {
    const msg = await t.rejects('anon', null, 'select * from public.profiles');
    expect(msg).toMatch(/permission denied/i);
  });

  it('UPDATE não consegue transferir a propriedade do perfil (WITH CHECK)', async () => {
    const msg = await t.rejects('authenticated', alice, 'update public.profiles set id = $1 where id = $2', [bob, alice]);
    expect(msg).toMatch(/permission denied|row-level security/i);
  });

  it('UPDATE em linha alheia não afeta nada', async () => {
    const r = await t.as('authenticated', alice, (q) => q(`update public.profiles set full_name = 'hack' where id = $1`, [bob]));
    expect(r.affectedRows).toBe(0);
  });

  it('metas: CRUD apenas do dono; não pode inserir em nome de outro', async () => {
    await t.as('authenticated', alice, (q) => q(`insert into public.user_goals (user_id, title) values ($1, 'Vaga em multinacional')`, [alice]));
    const msg = await t.rejects('authenticated', alice, `insert into public.user_goals (user_id, title) values ($1, 'x')`, [bob]);
    expect(msg).toMatch(/row-level security/i);
    const mine = await t.as('authenticated', alice, (q) => q('select title from public.user_goals'));
    const theirs = await t.as('authenticated', bob, (q) => q('select title from public.user_goals'));
    expect(mine.rows).toHaveLength(1);
    expect(theirs.rows).toHaveLength(0);
  });

  it('valida faixa de minutos diários', async () => {
    const msg = await t.rejects('authenticated', alice, 'update public.user_preferences set daily_available_minutes = 2');
    expect(msg).toMatch(/check constraint/i);
  });
});
