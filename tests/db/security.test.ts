import { TestDb } from './harness';

/** Auditoria estrutural: garante que nenhuma tabela nova nasça sem RLS ou aberta para anon. */
describe('auditoria de segurança do schema public', () => {
  let t: TestDb;
  beforeAll(async () => { t = await TestDb.create(); });
  afterAll(() => t.close());

  it('todas as tabelas de public têm RLS habilitado', async () => {
    const r = await t.db.query<any>(`select relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity`);
    expect(r.rows.map((x: any) => x.relname)).toEqual([]);
  });

  it('anon não tem nenhum privilégio em tabelas ou funções de public', async () => {
    const tbl = await t.db.query<any>(`select table_name, privilege_type from information_schema.role_table_grants
      where table_schema = 'public' and grantee = 'anon'`);
    expect(tbl.rows).toEqual([]);
    const fn = await t.db.query<any>(`select routine_name from information_schema.routine_privileges
      where routine_schema = 'public' and grantee = 'anon'`);
    expect(fn.rows).toEqual([]);
  });

  it('funções SECURITY DEFINER fixam search_path vazio', async () => {
    const r = await t.db.query<any>(`select p.proname, p.proconfig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
      where n.nspname = 'public' and p.prosecdef`);
    expect(r.rows.length).toBeGreaterThan(5);
    for (const row of r.rows) {
      expect({ fn: row.proname, cfg: row.proconfig }).toEqual({ fn: row.proname, cfg: expect.arrayContaining(['search_path=""']) });
    }
  });

  it('tabelas com gabarito/segredos não são acessíveis por authenticated', async () => {
    const secret = ['exercise_keys', 'assessment_keys', 'exam_question_keys', 'diagnostic_keys', 'rate_limits'];
    const r = await t.db.query<any>(`select table_name from information_schema.role_table_grants
      where table_schema = 'public' and grantee = 'authenticated' and table_name = any($1)`, [secret]);
    expect(r.rows).toEqual([]);
  });

  it('funções internas (_refresh_competency, grade_answer, check_rate_limit) não são executáveis por clientes', async () => {
    const r = await t.db.query<any>(`select routine_name from information_schema.routine_privileges
      where routine_schema = 'public' and grantee in ('authenticated','PUBLIC')
        and routine_name in ('_refresh_competency','_award','grade_answer','check_rate_limit','reserve_ai_request','release_ai_request','record_ai_tokens')`);
    expect(r.rows).toEqual([]);
  });

  it('nenhuma policy de UPDATE sem WITH CHECK em tabelas com user_id (evita transferência de propriedade)', async () => {
    const r = await t.db.query<any>(`select tablename, policyname from pg_policies
      where schemaname = 'public' and cmd = 'UPDATE' and with_check is null`);
    expect(r.rows).toEqual([]);
  });
});
