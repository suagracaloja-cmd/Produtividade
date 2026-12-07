import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TestDb } from './harness';

describe('migration 0013: handle_new_user não é chamável pela API', () => {
  let t: TestDb;
  beforeAll(async () => { t = await TestDb.create(); });
  afterAll(() => t.close());

  const canRun = async (role: string) => (await t.db.query<{ ok: boolean }>(`select has_function_privilege($1, 'public.handle_new_user()', 'execute') ok`, [role])).rows[0]!.ok;

  it('anon e authenticated não executam a função de gatilho, mesmo com os privilégios padrão do Supabase hospedado', async () => {
    // O PGlite não traz os privilégios padrão do Supabase; reproduzimos o estado do projeto hospedado e reaplicamos o SQL da migration.
    await t.db.exec('grant execute on function public.handle_new_user() to anon, authenticated');
    expect(await canRun('anon')).toBe(true);
    expect(await canRun('authenticated')).toBe(true);
    await t.db.exec(readFileSync(join(__dirname, '..', '..', 'supabase', 'migrations', '20261207000100_trigger_function_grants.sql'), 'utf8'));
    expect(await canRun('anon')).toBe(false);
    expect(await canRun('authenticated')).toBe(false);
  });

  it('o cadastro continua criando perfil e preferências (o gatilho não depende do EXECUTE do cliente)', async () => {
    const id = await t.createUser('dora@example.com');
    const p = await t.db.query<{ n: number }>('select (select count(*) from public.profiles where id = $1)::int + (select count(*) from public.user_preferences where user_id = $1)::int n', [id]);
    expect(p.rows[0]!.n).toBe(2);
  });
});
