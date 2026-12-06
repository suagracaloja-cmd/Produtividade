import { TestDb } from './harness';

describe('cota diária de IA (reserve_ai_request)', () => {
  let t: TestDb;
  let alice: string;
  let bob: string;
  beforeAll(async () => { t = await TestDb.create(); alice = await t.createUser('alice@example.com'); bob = await t.createUser('bob@example.com'); });
  afterAll(() => t.close());

  const reserve = async (u: string, limit: number) => (await t.as('service_role', null, async (q) => (await q('select public.reserve_ai_request($1,$2) r', [u, limit])).rows[0].r)) as { allowed: boolean; requests: number; limit: number };

  it('permite até o limite e bloqueia depois, sem passar do teto', async () => {
    expect(await reserve(alice, 2)).toEqual({ allowed: true, requests: 1, limit: 2 });
    expect(await reserve(alice, 2)).toEqual({ allowed: true, requests: 2, limit: 2 });
    expect(await reserve(alice, 2)).toEqual({ allowed: false, requests: 2, limit: 2 });
    expect(await reserve(alice, 2)).toEqual({ allowed: false, requests: 2, limit: 2 });
  });

  it('a cota é por pessoa', async () => {
    expect((await reserve(bob, 2)).allowed).toBe(true);
  });

  it('release devolve uma reserva e record_ai_tokens soma o consumo', async () => {
    await t.as('service_role', null, (q) => q('select public.release_ai_request($1)', [alice]));
    expect((await reserve(alice, 2)).requests).toBe(2);
    await t.as('service_role', null, (q) => q('select public.record_ai_tokens($1,$2,$3)', [alice, 100, 40]));
    await t.as('service_role', null, (q) => q('select public.record_ai_tokens($1,$2,$3)', [alice, 5, 1]));
    const r = await t.db.query<any>('select requests, input_tokens::int i, output_tokens::int o from public.ai_usage where user_id = $1', [alice]);
    expect(r.rows[0]).toMatchObject({ requests: 2, i: 105, o: 41 });
  });

  it('limite inválido é rejeitado', async () => {
    const msg = await t.rejects('service_role', null, 'select public.reserve_ai_request($1, 0)', [alice]);
    expect(msg).toMatch(/olve:validation/);
  });

  it('clientes autenticados e anônimos não conseguem manipular a cota', async () => {
    for (const role of ['authenticated', 'anon'] as const) {
      const msg = await t.rejects(role, role === 'authenticated' ? alice : null, 'select public.reserve_ai_request($1, 1000)', [alice]);
      expect(msg).toMatch(/permission denied/i);
    }
    const msg = await t.rejects('authenticated', alice, `update public.ai_usage set requests = 0 where user_id = '${alice}'`);
    expect(msg).toMatch(/permission denied/i);
  });
});
