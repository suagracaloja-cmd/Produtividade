/* Uso:
 *   SUPABASE_URL=https://REF.supabase.co OLVE_VALIDATION_PROJECT_REF=REF SUPABASE_ANON_KEY=… [CRON_SECRET=…] [EXPECT_AI=configured|unconfigured|any] \
 *     npm run supabase:validate -- --yes
 * OLVE_VALIDATION_PROJECT_REF é a trava contra rodar no projeto errado: você digita o ref-alvo e ele tem de coincidir com a SUPABASE_URL.
 *
 * Validação de ponta a ponta contra um projeto Supabase REAL (somente HTTP, só a chave pública/anon): acesso anônimo, Auth,
 * isolamento por RLS entre dois usuários, gabaritos, seed do currículo, fluxo de aprendizagem (RPCs) e Edge Functions
 * (ai-gateway, news-refresh). Imprime PASS/FAIL/WARN/SKIP por verificação, grava .validation-out/supabase-<data>.json e sai com
 * código 1 se algo FALHAR. Nada aqui marca uma integração como pronta: só o resultado real da execução conta.
 *
 * ATENÇÃO — use um projeto de VALIDAÇÃO/homologação, não o de produção: o script cria 2 usuários descartáveis
 * (olve-validate-…@example.com; EMAIL_DOMAIN aceita uma lista separada por vírgula e usa o primeiro domínio que o Auth aceitar), grava dados de teste e, no fim, apaga as contas (delete_my_account) — o que exige
 * "Confirm email" DESLIGADO no Auth durante a validação (senão o cadastro não devolve sessão e o script para com SKIP).
 * Para usar contas já confirmadas: A_EMAIL/A_PASSWORD e B_EMAIL/B_PASSWORD (nesse caso nada é apagado, só os dados de teste).
 * Com CRON_SECRET o script também executa o news-refresh (faz requisições reais às 14 fontes e grava artigos).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { checkTarget } from './validation-guard';

type Status = 'PASS' | 'FAIL' | 'WARN' | 'SKIP';
interface Result { area: string; name: string; status: Status; detail: string }

const BASE = (process.env.SUPABASE_URL ?? process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '');
const ANON = process.env.SUPABASE_ANON_KEY ?? process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';
const CRON = process.env.CRON_SECRET ?? '';
/** VALIDATE_AGAINST_MOCK=1: apontado para `npm run dev:mock` (só para testar este script). O backend local não verifica assinatura de JWT, não roda Edge Functions nem remove contas do GoTrue; essas verificações viram SKIP. */
const MOCK = process.env.VALIDATE_AGAINST_MOCK === '1';
/** Domínios de e-mail das contas descartáveis, separados por vírgula: o primeiro que o Auth aceitar é usado (o Auth hospedado
 *  valida o domínio e pode recusar `example.com`, que o stack local aceita). Nenhum e-mail é enviado (a confirmação fica desligada na janela de validação). */
const EMAIL_DOMAINS: string[] = String(process.env.EMAIL_DOMAIN ?? 'example.com,example.org,mailinator.com').split(',').map((d: string) => d.trim()).filter(Boolean);
/** REQUIRE_ACCOUNTS=1 (implantação no projeto hospedado): não conseguir criar as 2 contas de teste é FALHA, não SKIP —
 *  senão "autenticação validada" poderia significar "nada foi testado". */
const NO_ACCOUNT: Status = process.env.REQUIRE_ACCOUNTS === '1' ? 'FAIL' : 'SKIP';
const EXPECT_AI = (process.env.EXPECT_AI ?? 'any') as 'configured' | 'unconfigured' | 'any';
const results: Result[] = [];
let area = '';
const section = (a: string) => { area = a; console.log(`\n== ${a}`); };

function record(name: string, status: Status, detail = ''): boolean {
  results.push({ area, name, status, detail });
  console.log(`${status.padEnd(4)} ${name}${detail ? ' — ' + detail.slice(0, 220) : ''}`);
  return status === 'PASS';
}
async function check(name: string, fn: () => Promise<[Status, string?] | boolean | void>): Promise<boolean> {
  try {
    const r = await fn();
    if (Array.isArray(r)) return record(name, r[0], r[1] ?? '');
    if (typeof r === 'boolean') return record(name, r ? 'PASS' : 'FAIL');
    return record(name, 'PASS');
  } catch (e) { return record(name, 'FAIL', 'EXCEÇÃO: ' + (e instanceof Error ? e.message : String(e))); }
}

/** Verificação que só faz sentido contra um Supabase real. */
async function realOnly(name: string, why: string, fn: () => Promise<[Status, string?] | boolean | void>): Promise<boolean> {
  if (MOCK) return record(name, 'SKIP', `só vale contra Supabase real (${why})`);
  return check(name, fn);
}

interface Resp { status: number; body: any; headers: Headers }
async function call(method: string, path: string, opts: { token?: string; body?: unknown; headers?: Record<string, string>; timeoutMs?: number } = {}): Promise<Resp> {
  const headers: Record<string, string> = { apikey: ANON, accept: 'application/json', ...(opts.headers ?? {}) };
  if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  if (opts.body !== undefined) headers['content-type'] = 'application/json';
  const res = await fetch(BASE + path, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body), signal: AbortSignal.timeout(opts.timeoutMs ?? 20_000) });
  const text = await res.text();
  let body: any = text;
  try { body = text ? JSON.parse(text) : null; } catch { /* mantém texto */ }
  return { status: res.status, body, headers: res.headers };
}
const rest = (method: string, table: string, query = '', o: Parameters<typeof call>[2] = {}) => call(method, `/rest/v1/${table}${query ? '?' + query : ''}`, o);
const rpc = (fn: string, args: Record<string, unknown>, token?: string) => call('POST', `/rest/v1/rpc/${fn}`, { token, body: args });
const denied = (r: Resp) => r.status === 401 || r.status === 403 || r.status === 404 || (r.status === 200 && Array.isArray(r.body) && r.body.length === 0);
const msg = (r: Resp) => (typeof r.body === 'string' ? r.body : JSON.stringify(r.body)).slice(0, 160);
const asArray = (r: Resp): any[] => (Array.isArray(r.body) ? r.body : []);
const isUuid = (v: unknown) => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const count = async (table: string, query: string, token: string): Promise<number> => {
  const r = await rest('GET', table, `select=id&limit=1${query ? '&' + query : ''}`, { token, headers: { prefer: 'count=exact' } });
  const m = /\/(\d+)$/.exec(r.headers.get('content-range') ?? '');
  if (m) return Number(m[1]);
  // servidor sem total exato (ex.: backend local de verificação): conta as linhas
  return asArray(await rest('GET', table, `select=id${query ? '&' + query : ''}`, { token })).length;
};

/** PNG 8×8 válido (imagem de teste do avatar). */
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGPgs9bDihiGlgQAmG0dwWwAlagAAAAASUVORK5CYII=', 'base64');
interface SResp { status: number; body: any; bytes: number }
/** Storage do Supabase (corpo binário). `body` JSON é enviado como JSON. */
async function storage(method: string, path: string, opts: { token?: string; raw?: Buffer; json?: unknown; contentType?: string; upsert?: boolean; timeoutMs?: number } = {}): Promise<SResp> {
  const headers: Record<string, string> = { apikey: ANON };
  if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  let body: BodyInit | undefined;
  if (opts.raw) { body = opts.raw as unknown as BodyInit; headers['content-type'] = opts.contentType ?? 'application/octet-stream'; if (opts.upsert) headers['x-upsert'] = 'true'; }
  else if (opts.json !== undefined) { body = JSON.stringify(opts.json); headers['content-type'] = 'application/json'; }
  const res = await fetch(`${BASE}/storage/v1${path}`, { method, headers, body, signal: AbortSignal.timeout(opts.timeoutMs ?? 30_000) });
  const buf = Buffer.from(await res.arrayBuffer());
  let parsed: any = null;
  try { parsed = JSON.parse(buf.toString('utf8')); } catch { /* binário ou vazio */ }
  return { status: res.status, body: parsed, bytes: buf.length };
}
const smsg = (r: SResp) => JSON.stringify(r.body ?? '').slice(0, 160);

interface Account { label: string; email: string; password: string; token: string; refresh: string; id: string; created: boolean }

async function acquire(label: 'A' | 'B'): Promise<Account | null> {
  const given = { email: process.env[`${label}_EMAIL`], password: process.env[`${label}_PASSWORD`] };
  if (given.email && given.password) {
    const r = await call('POST', '/auth/v1/token?grant_type=password', { body: given });
    if (r.status !== 200 || !r.body?.access_token) { record(`entrar com a conta ${label} informada`, 'FAIL', `HTTP ${r.status} ${msg(r)}`); return null; }
    record(`entrar com a conta ${label} informada`, 'PASS');
    return { label, email: given.email, password: given.password, token: r.body.access_token, refresh: r.body.refresh_token, id: r.body.user.id, created: false };
  }
  const password = `Val-${randomUUID()}`;
  let email = '';
  let r: Resp | null = null;
  const rejected: string[] = [];
  for (const domain of EMAIL_DOMAINS) {
    email = `olve-validate-${label.toLowerCase()}-${randomUUID().slice(0, 8)}@${domain}`;
    r = await call('POST', '/auth/v1/signup', { body: { email, password, data: { full_name: `Validação ${label}` } } });
    if (r.status === 422 && /invalid/i.test(msg(r))) { rejected.push(`${domain}: ${msg(r)}`); r = null; continue; } // domínio recusado: tenta o próximo
    break;
  }
  if (!r) { record(`cadastrar usuário ${label}`, NO_ACCOUNT, `o Auth rejeitou os e-mails de teste (${rejected.join(' | ')}): defina EMAIL_DOMAIN com um domínio aceito ou informe A_EMAIL/A_PASSWORD e B_EMAIL/B_PASSWORD`); return null; }
  if (r.status === 429) { record(`cadastrar usuário ${label}`, NO_ACCOUNT, 'limite de cadastros/e-mails do Auth atingido (429): aguarde ou forneça A_EMAIL/A_PASSWORD'); return null; }
  if (r.status !== 200) { record(`cadastrar usuário ${label}`, 'FAIL', `HTTP ${r.status} ${msg(r)}`); return null; }
  if (!r.body?.access_token) {
    record(`cadastrar usuário ${label}`, NO_ACCOUNT, 'o cadastro não devolveu sessão: "Confirm email" está ligado. Desligue-o neste projeto de validação ou informe contas confirmadas (A_EMAIL/A_PASSWORD, B_EMAIL/B_PASSWORD)');
    return null;
  }
  record(`cadastrar usuário ${label}`, 'PASS');
  return { label, email, password, token: r.body.access_token, refresh: r.body.refresh_token, id: r.body.user.id, created: true };
}

async function main() {
  if (!/^https?:\/\//.test(BASE) || ANON.length < 20) {
    console.error('Defina SUPABASE_URL e SUPABASE_ANON_KEY (a chave pública anon/publishable; NUNCA a service_role).');
    process.exit(2);
  }
  if (!process.argv.includes('--yes') && process.env.OLVE_VALIDATE_YES !== '1') {
    console.error(`Este script vai, em ${new URL(BASE).host}: criar 2 usuários descartáveis, gravar dados de teste e apagar as contas ao final.\nUse um projeto de VALIDAÇÃO. Reexecute com --yes para confirmar.`);
    process.exit(2);
  }
  const guard = checkTarget({ url: BASE, confirmed: process.env.OLVE_VALIDATION_PROJECT_REF, mock: MOCK });
  if (!guard.ok) { console.error(guard.message); process.exit(2); }
  console.log(`Validando ${new URL(BASE).host} em ${new Date().toISOString()} (EXPECT_AI=${EXPECT_AI}; CRON_SECRET ${CRON ? 'informado' : 'não informado'})`);

  // ------------------------------------------------------------------------------------------------
  section('1. Acesso anônimo (grants + RLS)');
  for (const table of ['courses', 'profiles', 'exercise_keys', 'exam_question_keys', 'study_tasks', 'news_articles']) {
    await check(`anon não lê ${table}`, async () => { const r = await rest('GET', table, 'select=*&limit=1'); return denied(r) ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
  }
  for (const [fn, args] of [['get_dashboard_summary', {}], ['check_rate_limit', { p_key: 'x', p_max: 1, p_window_seconds: 60 }], ['reserve_ai_request', { p_user: randomUUID(), p_daily_limit: 1 }], ['delete_my_account', {}]] as const) {
    await check(`anon não executa rpc ${fn}`, async () => { const r = await rpc(fn, args as Record<string, unknown>); return r.status >= 400 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
  }

  // ------------------------------------------------------------------------------------------------
  section('2. Autenticação');
  const A = await acquire('A');
  const B = A ? await acquire('B') : null;
  if (!A || !B) {
    record('demais verificações autenticadas', NO_ACCOUNT, 'sem duas contas utilizáveis (veja o motivo acima)');
  } else {
    await check('login com senha errada é recusado', async () => { const r = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: A.email, password: 'senha-errada-' + randomUUID() } }); return r.status === 400 || r.status === 401 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
    await check('login com a senha certa devolve sessão', async () => { const r = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: A.email, password: A.password } }); if (r.status === 200 && r.body?.access_token) { A.token = r.body.access_token; A.refresh = r.body.refresh_token; return true; } return ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await check('renovação de sessão (refresh token)', async () => { const r = await call('POST', '/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: A.refresh } }); if (r.status === 200 && r.body?.access_token) { A.token = r.body.access_token; A.refresh = r.body.refresh_token; return true; } return ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await check('GET /auth/v1/user devolve a própria conta', async () => { const r = await call('GET', '/auth/v1/user', { token: A.token }); return r.status === 200 && r.body?.id === A.id; });
    await realOnly('JWT adulterado é recusado', 'o backend local não verifica assinatura', async () => { const parts = A.token.split('.'); const bad = `${parts[0]}.${parts[1]}.${'x'.repeat(Math.max(parts[2]?.length ?? 8, 8))}`; const r = await rest('GET', 'profiles', 'select=id', { token: bad }); return r.status === 401 || r.status === 403 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await check('gatilho criou perfil e preferências no cadastro', async () => {
      const p = await rest('GET', 'profiles', `select=id,full_name&id=eq.${A.id}`, { token: A.token });
      const u = await rest('GET', 'user_preferences', `select=user_id&user_id=eq.${A.id}`, { token: A.token });
      return asArray(p).length === 1 && asArray(u).length === 1 ? ['PASS', `full_name=${asArray(p)[0]?.full_name}`] : ['FAIL', `perfil ${asArray(p).length}, preferências ${asArray(u).length}`];
    });

    // ----------------------------------------------------------------------------------------------
    section('3. Isolamento por RLS (A × B)');
    const today = new Date().toISOString().slice(0, 10);
    let taskId = '';
    await check('A cria a própria tarefa', async () => {
      const r = await rest('POST', 'study_tasks', '', { token: A.token, body: { user_id: A.id, title: 'tarefa de validação', category: 'other', scheduled_date: today, estimated_minutes: 15 }, headers: { prefer: 'return=representation' } });
      taskId = asArray(r)[0]?.id ?? '';
      return isUuid(taskId) ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`];
    });
    if (taskId) {
      await check('A lê a própria tarefa', async () => asArray(await rest('GET', 'study_tasks', `select=id&id=eq.${taskId}`, { token: A.token })).length === 1);
      await check('B NÃO lê a tarefa de A', async () => { const r = await rest('GET', 'study_tasks', `select=id&id=eq.${taskId}`, { token: B.token }); return asArray(r).length === 0 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', 'vazou: ' + msg(r)]; });
      await check('B NÃO altera a tarefa de A', async () => {
        await rest('PATCH', 'study_tasks', `id=eq.${taskId}`, { token: B.token, body: { title: 'invadida' } });
        const r = await rest('GET', 'study_tasks', `select=title&id=eq.${taskId}`, { token: A.token });
        return asArray(r)[0]?.title === 'tarefa de validação' ? true : ['FAIL', 'título mudou: ' + msg(r)];
      });
      await check('B NÃO apaga a tarefa de A', async () => {
        await rest('DELETE', 'study_tasks', `id=eq.${taskId}`, { token: B.token });
        return asArray(await rest('GET', 'study_tasks', `select=id&id=eq.${taskId}`, { token: A.token })).length === 1;
      });
      await check('B NÃO cria tarefa em nome de A', async () => {
        const r = await rest('POST', 'study_tasks', '', { token: B.token, body: { user_id: A.id, title: 'forjada', category: 'other', scheduled_date: today, estimated_minutes: 5 }, headers: { prefer: 'return=representation' } });
        const mine = asArray(await rest('GET', 'study_tasks', `select=id&user_id=eq.${A.id}`, { token: A.token })).length;
        return r.status >= 400 && mine === 1 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}; A tem ${mine} tarefas`];
      });
      await check('A NÃO transfere a tarefa para B (troca de user_id)', async () => {
        await rest('PATCH', 'study_tasks', `id=eq.${taskId}`, { token: A.token, body: { user_id: B.id } });
        const stillA = asArray(await rest('GET', 'study_tasks', `select=id&id=eq.${taskId}`, { token: A.token })).length === 1;
        const bSees = asArray(await rest('GET', 'study_tasks', `select=id&id=eq.${taskId}`, { token: B.token })).length === 1;
        return stillA && !bSees;
      });
    }
    await check('B NÃO lê nem altera o perfil de A', async () => {
      const r = await rest('GET', 'profiles', `select=id&id=eq.${A.id}`, { token: B.token });
      await rest('PATCH', 'profiles', `id=eq.${A.id}`, { token: B.token, body: { full_name: 'invadido' } });
      const name = asArray(await rest('GET', 'profiles', `select=full_name&id=eq.${A.id}`, { token: A.token }))[0]?.full_name;
      return asArray(r).length === 0 && name === 'Validação A' ? true : ['FAIL', `leu ${asArray(r).length}; nome agora ${name}`];
    });
    let goalId = '';
    await check('A cria, conclui e lê a própria meta (user_goals)', async () => {
      const r = await rest('POST', 'user_goals', '', { token: A.token, body: { user_id: A.id, title: 'meta de validação', category: 'study', target_date: today }, headers: { prefer: 'return=representation' } });
      goalId = asArray(r)[0]?.id ?? '';
      if (!isUuid(goalId)) return ['FAIL', `HTTP ${r.status} ${msg(r)}`];
      await rest('PATCH', 'user_goals', `id=eq.${goalId}`, { token: A.token, body: { status: 'achieved' } });
      const st = asArray(await rest('GET', 'user_goals', `select=status&id=eq.${goalId}`, { token: A.token }))[0]?.status;
      return st === 'achieved' ? true : ['FAIL', `status ${st}`];
    });
    if (goalId) {
      await check('B NÃO lê, altera nem apaga a meta de A', async () => {
        const seen = asArray(await rest('GET', 'user_goals', `select=id&id=eq.${goalId}`, { token: B.token })).length;
        await rest('PATCH', 'user_goals', `id=eq.${goalId}`, { token: B.token, body: { status: 'dropped' } });
        await rest('DELETE', 'user_goals', `id=eq.${goalId}`, { token: B.token });
        const st = asArray(await rest('GET', 'user_goals', `select=status&id=eq.${goalId}`, { token: A.token }))[0]?.status;
        return seen === 0 && st === 'achieved' ? true : ['FAIL', `B leu ${seen}; status de A agora ${st}`];
      });
      await check('A apaga a própria meta', async () => {
        await rest('DELETE', 'user_goals', `id=eq.${goalId}`, { token: A.token });
        return asArray(await rest('GET', 'user_goals', `select=id&id=eq.${goalId}`, { token: A.token })).length === 0;
      });
    }
    await check('A não consegue conceder conquistas/competências a si mesma', async () => {
      const r = await rest('POST', 'achievements', '', { token: A.token, body: { user_id: A.id, achievement_type: 'x', title: 'forjada' } });
      const c = await rest('POST', 'user_competencies', '', { token: A.token, body: { user_id: A.id, competency: 'x', current_level: 'proficient' } });
      return r.status >= 400 && c.status >= 400 ? ['PASS', `HTTP ${r.status}/${c.status}`] : ['FAIL', `achievements ${r.status}, competencies ${c.status}`];
    });

    // ----------------------------------------------------------------------------------------------
    section('4. Gabaritos');
    for (const t of ['exercise_keys', 'assessment_keys', 'exam_question_keys', 'diagnostic_keys']) {
      await check(`usuário autenticado não lê ${t}`, async () => { const r = await rest('GET', t, 'select=*&limit=1', { token: A.token }); return denied(r) ? ['PASS', `HTTP ${r.status}`] : ['FAIL', 'vazou: ' + msg(r)]; });
    }
    await check('exercises não expõe colunas de resposta', async () => {
      const r = await rest('GET', 'exercises', 'select=*&limit=5', { token: A.token });
      const keys = new Set(asArray(r).flatMap((x) => Object.keys(x)));
      const leaks = ['correct', 'correct_answer', 'answer', 'accepted', 'solution', 'answer_key'].filter((k) => keys.has(k));
      return asArray(r).length > 0 && leaks.length === 0 ? ['PASS', `colunas: ${[...keys].join(',')}`] : ['FAIL', asArray(r).length ? `expõe: ${leaks.join(',')}` : 'sem exercícios (seed não aplicado?)'];
    });

    // ----------------------------------------------------------------------------------------------
    section('5. Seed do currículo e das fontes');
    const atLeast = async (name: string, table: string, query: string, min: number) => check(name, async () => { const n = await count(table, query, A.token); return n >= min ? ['PASS', `${n} (esperado ≥ ${min})`] : ['FAIL', `${n} (esperado ≥ ${min}) — seed incompleto?`]; });
    await atLeast('8 academias ativas', 'academies', 'is_active=eq.true', 8);
    await atLeast('≥ 18 cursos publicados', 'courses', 'status=eq.published', 18);
    await atLeast('≥ 107 aulas', 'lessons', '', 107);
    await atLeast('≥ 431 exercícios', 'exercises', '', 431);
    await atLeast('Escola de Política: 8 níveis (N1–N8)', 'courses', 'level_code=in.(N1,N2,N3,N4,N5,N6,N7,N8)', 8);
    await atLeast('≥ 91 questões de concurso', 'exam_questions', '', 91);
    await atLeast('14 fontes de notícias cadastradas', 'news_sources', '', 14);

    // ----------------------------------------------------------------------------------------------
    section('6. Fluxo de aprendizagem (RPCs)');
    let courseId = ''; let lessonId = '';
    await check('curso "logica-programacao" existe', async () => { const r = await rest('GET', 'courses', 'select=id&slug=eq.logica-programacao', { token: A.token }); courseId = asArray(r)[0]?.id ?? ''; return isUuid(courseId); });
    if (courseId) {
      await check('enroll_in_course matricula e é idempotente', async () => {
        const r1 = await rpc('enroll_in_course', { p_course_id: courseId }, A.token);
        const r2 = await rpc('enroll_in_course', { p_course_id: courseId }, A.token);
        const n = await count('user_enrollments', `course_id=eq.${courseId}`, A.token);
        return r1.status === 200 && r2.status === 200 && n === 1 ? true : ['FAIL', `HTTP ${r1.status}/${r2.status}, matrículas=${n} ${msg(r1)}`];
      });
      await check('B não vê a matrícula de A', async () => (await count('user_enrollments', '', B.token)) === 0);
      const m = asArray(await rest('GET', 'course_modules', `select=id&course_id=eq.${courseId}&order=display_order&limit=1`, { token: A.token }))[0]?.id;
      lessonId = m ? asArray(await rest('GET', 'lessons', `select=id&module_id=eq.${m}&order=display_order&limit=1`, { token: A.token }))[0]?.id ?? '' : '';
      await check('start_lesson inicia a primeira aula', async () => { const r = await rpc('start_lesson', { p_lesson_id: lessonId }, A.token); return r.status === 200 ? ['PASS'] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
      const ex = lessonId ? asArray(await rest('GET', 'exercises', `select=id,exercise_type&lesson_id=eq.${lessonId}&exercise_type=eq.multiple_choice&order=display_order&limit=1`, { token: A.token }))[0] : null;
      if (ex) {
        await check('submit_exercise_attempt corrige no servidor e devolve gabarito só depois', async () => {
          const r = await rpc('submit_exercise_attempt', { p_exercise_id: ex.id, p_answer: { choice: 0 }, p_context: 'lesson' }, A.token);
          return r.status === 200 && typeof r.body?.is_correct === 'boolean' && typeof r.body?.explanation === 'string' ? ['PASS', `is_correct=${r.body.is_correct}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`];
        });
        await check('B não vê as tentativas de A', async () => (await count('exercise_attempts', '', B.token)) === 0);
      } else record('submit_exercise_attempt', 'SKIP', 'a primeira aula não tem exercício de múltipla escolha');
      await check('complete_lesson responde com regra de prática', async () => { const r = await rpc('complete_lesson', { p_lesson_id: lessonId }, A.token); return r.status === 200 && typeof r.body?.completed === 'boolean' ? ['PASS', `completed=${r.body.completed}${r.body.reason ? ' (' + r.body.reason + ')' : ''}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    }
    await check('get_dashboard_summary responde', async () => { const r = await rpc('get_dashboard_summary', {}, A.token); return r.status === 200 && r.body && typeof r.body === 'object'; });
    await check('concursos: submit_exam_answer corrige e devolve explicação', async () => {
      const q = asArray(await rest('GET', 'exam_questions', 'select=id&limit=1', { token: A.token }))[0]?.id;
      if (!q) return ['FAIL', 'sem questões'];
      const r = await rpc('submit_exam_answer', { p_question_id: q, p_selected: 'a' }, A.token);
      return r.status === 200 && typeof r.body?.is_correct === 'boolean' ? ['PASS'] : ['FAIL', `HTTP ${r.status} ${msg(r)}`];
    });
    await check('get_news_status responde para usuário autenticado', async () => { const r = await rpc('get_news_status', {}, A.token); return r.status === 200 && typeof r.body?.sources_total === 'number' ? ['PASS', JSON.stringify(r.body).slice(0, 120)] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });

    // ----------------------------------------------------------------------------------------------
    section('7. Edge Functions');
    const gw = (token: string | undefined, body: unknown) => call('POST', '/functions/v1/ai-gateway', { token, body, timeoutMs: 60_000 });
    await realOnly('ai-gateway sem sessão → 401', 'o backend local não executa Edge Functions', async () => { const r = await gw(undefined, { task: 'tutor_chat', message: 'oi' }); return r.status === 401 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await realOnly('ai-gateway com a chave anon (sem usuário) → 401', 'o backend local não executa Edge Functions', async () => { const r = await gw(ANON.split('.').length === 3 ? ANON : 'sb-anon-nao-e-jwt', { task: 'tutor_chat', message: 'oi' }); return r.status === 401 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await realOnly('ai-gateway rejeita tarefa desconhecida → 400', 'o backend local não executa Edge Functions', async () => { const r = await gw(A.token, { task: 'nope' }); return r.status === 400 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    let conversationId = '';
    await realOnly(`ai-gateway tutor_chat (EXPECT_AI=${EXPECT_AI})`, 'o backend local não executa Edge Functions', async () => {
      const r = await gw(A.token, { task: 'tutor_chat', message: 'Explique em duas frases o que é uma variável em programação.' });
      if (r.status === 501) return EXPECT_AI === 'configured' ? ['FAIL', 'esperava provedor configurado, mas respondeu ai_not_configured (501)'] : ['PASS', '501 ai_not_configured — IA não configurada, como esperado'];
      if (r.status === 200) {
        conversationId = r.body?.conversation_id ?? '';
        const ok = isUuid(conversationId) && typeof r.body?.message?.content === 'string' && r.body.message.content.length > 10;
        if (EXPECT_AI === 'unconfigured') return ['FAIL', 'esperava 501, mas a IA respondeu (provedor configurado)'];
        return ok ? ['PASS', `resposta de ${r.body.message.content.length} caracteres; uso ${JSON.stringify(r.body.usage)}`] : ['FAIL', 'formato inesperado: ' + msg(r)];
      }
      return ['FAIL', `HTTP ${r.status} ${msg(r)} — com provedor configurado, 500 aqui costuma ser erro de consulta/permissão: veja os logs da função`];
    });
    if (conversationId) {
      await check('B não lê as mensagens da conversa de A', async () => asArray(await rest('GET', 'ai_messages', `select=id&conversation_id=eq.${conversationId}`, { token: B.token })).length === 0);
      await check('A lê as próprias mensagens (usuário + assistente)', async () => asArray(await rest('GET', 'ai_messages', `select=id&conversation_id=eq.${conversationId}`, { token: A.token })).length === 2);
      await check('B não consegue continuar a conversa de A pelo gateway', async () => { const r = await gw(B.token, { task: 'tutor_chat', message: 'continuação', conversation_id: conversationId }); return r.status !== 200 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', 'o gateway aceitou conversa de outro usuário']; });
    }
    const jwtLike = ANON.split('.').length === 3;
    const nr = (secret: string | undefined, body: unknown = {}, timeoutMs = 30_000) =>
      call('POST', '/functions/v1/news-refresh', { token: jwtLike ? ANON : undefined, headers: secret === undefined ? {} : { 'x-cron-secret': secret }, body, timeoutMs });
    await realOnly('news-refresh sem segredo → 401', 'o backend local não executa Edge Functions', async () => { const r = await nr(undefined); return r.status === 401 ? ['PASS'] : r.status === 503 ? ['FAIL', 'CRON_SECRET não está configurado na função (503)'] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await realOnly('news-refresh com segredo errado → 401', 'o backend local não executa Edge Functions', async () => { const r = await nr('segredo-errado-' + randomUUID()); return r.status === 401 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await realOnly('news-refresh só aceita POST', 'o backend local não executa Edge Functions', async () => { const r = await call('GET', '/functions/v1/news-refresh', { token: jwtLike ? ANON : undefined }); return r.status === 405 || r.status === 401 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
    if (MOCK) record('news-refresh autorizado (coleta real das 14 fontes)', 'SKIP', 'só vale contra Supabase real');
    else if (!CRON) record('news-refresh autorizado (coleta real das 14 fontes)', 'SKIP', 'informe CRON_SECRET para executar a coleta real');
    else {
      let report: any = null;
      await check('news-refresh com segredo correto executa a coleta', async () => {
        const r = await nr(CRON, { force: true }, 150_000);
        report = r.body;
        return r.status === 200 && Array.isArray(r.body?.sources) ? ['PASS', `fontes=${r.body.sources.length} inseridos=${r.body.inserted} falhas=${r.body.failed}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`];
      });
      if (report?.sources) {
        const failed = report.sources.filter((s: any) => s.outcome === 'failed');
        record('todas as 14 fontes coletaram', failed.length === 0 ? 'PASS' : 'WARN', failed.length ? failed.map((s: any) => `${s.slug}: ${s.reason}`).join(' | ') : `${report.sources.length} fontes ok`);
        await check('artigos foram gravados e são legíveis por usuários', async () => { const n = await count('news_articles', '', A.token); return n > 0 ? ['PASS', `${n} artigos`] : ['FAIL', 'nenhum artigo']; });
        await check('segunda coleta sem force respeita o intervalo mínimo (não duplica)', async () => { const r = await nr(CRON, {}, 150_000); return r.status === 200 && r.body?.inserted === 0 ? ['PASS', `skipped=${r.body.skipped}`] : ['FAIL', `HTTP ${r.status} inserted=${r.body?.inserted}`]; });
        await check('status das fontes reflete a coleta', async () => { const r = await rpc('get_news_status', {}, A.token); return r.status === 200 && r.body?.sources_ok > 0 ? ['PASS', JSON.stringify(r.body).slice(0, 140)] : ['FAIL', msg(r)]; });
      }
    }

    // ----------------------------------------------------------------------------------------------
    section('7b. Busca, histórico, lembretes e foto de perfil (migration 0011)');
    await check('anon não executa search_content nem learning_history', async () => {
      const a = await rpc('search_content', { p_query: 'programação' }); const b = await rpc('learning_history', {});
      return a.status >= 400 && b.status >= 400 ? ['PASS', `HTTP ${a.status}/${b.status}`] : ['FAIL', `HTTP ${a.status}/${b.status}`];
    });
    await check('search_content acha cursos e aulas', async () => {
      const r = await rpc('search_content', { p_query: 'programação' }, A.token);
      const kinds = new Set(asArray(r).map((h) => h.kind));
      return r.status === 200 && asArray(r).length > 0 && kinds.has('course') ? ['PASS', `${asArray(r).length} resultados (${[...kinds].join(',')})`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`];
    });
    await check('a busca ignora acentos e maiúsculas ("PROGRAMACAO" = "programação")', async () => {
      const a = asArray(await rpc('search_content', { p_query: 'programação', p_limit: 50 }, A.token)).length;
      const b = asArray(await rpc('search_content', { p_query: 'PROGRAMACAO', p_limit: 50 }, A.token)).length;
      return a > 0 && a === b ? ['PASS', `${a} = ${b}`] : ['FAIL', `${a} × ${b}`];
    });
    await check('curingas digitados são texto literal ("%%" não casa tudo)', async () => { const r = await rpc('search_content', { p_query: '%%' }, A.token); return r.status === 200 && asArray(r).length === 0 ? true : ['FAIL', `HTTP ${r.status}, ${asArray(r).length} resultados`]; });
    await check('consulta curta demais é recusada com olve:invalid_input', async () => { const r = await rpc('search_content', { p_query: 'a' }, A.token); return r.status >= 400 && /olve:invalid_input/.test(msg(r)) ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
    await check('learning_history lista as ações do próprio usuário e só dele', async () => {
      const a = await rpc('learning_history', { p_limit: 50 }, A.token); const b = await rpc('learning_history', { p_limit: 50 }, B.token);
      const kinds = new Set(asArray(a).map((e) => e.kind));
      return a.status === 200 && asArray(a).length > 0 && b.status === 200 && asArray(b).length === 0 ? ['PASS', `A: ${asArray(a).length} eventos (${[...kinds].join(',')}); B: 0`] : ['FAIL', `A HTTP ${a.status} ${asArray(a).length}; B HTTP ${b.status} ${asArray(b).length}`];
    });
    await check('lembrete: A grava o horário; valor fora de 0–1439 e a linha de B são recusados', async () => {
      const ok = await rest('PATCH', 'user_preferences', `user_id=eq.${A.id}`, { token: A.token, body: { reminder_minutes: 540, notifications_enabled: true }, headers: { prefer: 'return=representation' } });
      const bad = await rest('PATCH', 'user_preferences', `user_id=eq.${A.id}`, { token: A.token, body: { reminder_minutes: 1500 } });
      await rest('PATCH', 'user_preferences', `user_id=eq.${A.id}`, { token: B.token, body: { reminder_minutes: 5 } });
      const now = asArray(await rest('GET', 'user_preferences', `select=reminder_minutes,notifications_enabled&user_id=eq.${A.id}`, { token: A.token }))[0];
      return asArray(ok).length === 1 && bad.status >= 400 && now?.reminder_minutes === 540 && now?.notifications_enabled === true ? ['PASS', `HTTP ${bad.status} para 1500`] : ['FAIL', `ok=${asArray(ok).length} bad=${bad.status} agora=${JSON.stringify(now)}`];
    });

    const myPath = `${A.id}/avatar`;
    await check('Storage: anon não envia foto', async () => { const r = await storage('POST', `/object/avatars/${myPath}`, { raw: PNG, contentType: 'image/png' }); return r.status >= 400 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
    await check('Storage: A envia a própria foto (png) em <uid>/avatar', async () => { const r = await storage('POST', `/object/avatars/${myPath}`, { token: A.token, raw: PNG, contentType: 'image/png', upsert: true }); return r.status === 200 ? ['PASS', smsg(r)] : ['FAIL', `HTTP ${r.status} ${smsg(r)}`]; });
    await check('Storage: reenviar (upsert) substitui sem erro', async () => { const r = await storage('POST', `/object/avatars/${myPath}`, { token: A.token, raw: PNG, contentType: 'image/png', upsert: true }); return r.status === 200 ? true : ['FAIL', `HTTP ${r.status} ${smsg(r)}`]; });
    await check('Storage: URL assinada de A entrega a imagem enviada', async () => {
      const r = await storage('POST', `/object/sign/avatars/${myPath}`, { token: A.token, json: { expiresIn: 60 } });
      const signed = r.body?.signedURL as string | undefined;
      if (r.status !== 200 || !signed) return ['FAIL', `HTTP ${r.status} ${smsg(r)}`];
      const img = await fetch(signed.startsWith('http') ? signed : `${BASE}/storage/v1${signed}`);
      const bytes = Buffer.from(await img.arrayBuffer());
      return img.status === 200 && bytes.equals(PNG) ? ['PASS', `${bytes.length} bytes idênticos`] : ['FAIL', `HTTP ${img.status}, ${bytes.length} bytes`];
    });
    await check('Storage: o bucket é privado (sem token não há leitura direta)', async () => { const r = await storage('GET', `/object/avatars/${myPath}`); const pub = await storage('GET', `/object/public/avatars/${myPath}`); return r.status >= 400 && pub.status >= 400 ? ['PASS', `HTTP ${r.status}/${pub.status}`] : ['FAIL', `HTTP ${r.status}/${pub.status}`]; });
    await check('Storage: B não consegue assinar nem baixar a foto de A', async () => {
      const sign = await storage('POST', `/object/sign/avatars/${myPath}`, { token: B.token, json: { expiresIn: 60 } });
      const get = await storage('GET', `/object/authenticated/avatars/${myPath}`, { token: B.token });
      return sign.status >= 400 && get.status >= 400 ? ['PASS', `HTTP ${sign.status}/${get.status}`] : ['FAIL', `sign ${sign.status}, get ${get.status}`];
    });
    await check('Storage: B não grava na pasta de A e A não grava fora de <uid>/avatar', async () => {
      const intoA = await storage('POST', `/object/avatars/${myPath}`, { token: B.token, raw: PNG, contentType: 'image/png', upsert: true });
      const elsewhere = await storage('POST', `/object/avatars/${A.id}/outra-coisa`, { token: A.token, raw: PNG, contentType: 'image/png' });
      const intoB = await storage('POST', `/object/avatars/${B.id}/avatar`, { token: A.token, raw: PNG, contentType: 'image/png', upsert: true });
      return intoA.status >= 400 && elsewhere.status >= 400 && intoB.status >= 400 ? ['PASS', `HTTP ${intoA.status}/${elsewhere.status}/${intoB.status}`] : ['FAIL', `B→A ${intoA.status}, fora ${elsewhere.status}, A→B ${intoB.status}`];
    });
    await check('Storage: tipo não permitido (text/plain) é recusado', async () => { const r = await storage('POST', `/object/avatars/${myPath}`, { token: A.token, raw: Buffer.from('não sou imagem'), contentType: 'text/plain', upsert: true }); return r.status >= 400 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
    await check('Storage: arquivo acima de 2 MB é recusado', async () => { const r = await storage('POST', `/object/avatars/${myPath}`, { token: A.token, raw: Buffer.alloc(2 * 1024 * 1024 + 1, 1), contentType: 'image/png', upsert: true, timeoutMs: 60_000 }); return r.status >= 400 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
    await check('perfil: avatar_path só aceita a própria pasta (CHECK) e B não altera o de A', async () => {
      const own = await rest('PATCH', 'profiles', `id=eq.${A.id}`, { token: A.token, body: { avatar_path: myPath, avatar_updated_at: new Date().toISOString() }, headers: { prefer: 'return=representation' } });
      const alheio = await rest('PATCH', 'profiles', `id=eq.${A.id}`, { token: A.token, body: { avatar_path: `${B.id}/avatar` } });
      await rest('PATCH', 'profiles', `id=eq.${A.id}`, { token: B.token, body: { avatar_path: null } });
      const now = asArray(await rest('GET', 'profiles', `select=avatar_path&id=eq.${A.id}`, { token: A.token }))[0]?.avatar_path;
      return asArray(own).length === 1 && alheio.status >= 400 && now === myPath ? ['PASS', `HTTP ${alheio.status} para o caminho alheio`] : ['FAIL', `own=${asArray(own).length} alheio=${alheio.status} agora=${now}`];
    });
    await check('Storage: A remove a própria foto e a URL assinada deixa de existir', async () => {
      const del = await storage('DELETE', '/object/avatars', { token: A.token, json: { prefixes: [myPath] } });
      const sign = await storage('POST', `/object/sign/avatars/${myPath}`, { token: A.token, json: { expiresIn: 60 } });
      await rest('PATCH', 'profiles', `id=eq.${A.id}`, { token: A.token, body: { avatar_path: null, avatar_updated_at: null } });
      return del.status === 200 && sign.status >= 400 ? ['PASS', `remoção HTTP ${del.status}; assinatura HTTP ${sign.status}`] : ['FAIL', `remoção ${del.status} ${smsg(del)}; assinatura ${sign.status}`];
    });

    // ----------------------------------------------------------------------------------------------
    section('7c. Recuperação de senha (e-mail real do stack local)');
    const MAILPIT = (process.env.MAILPIT_URL ?? '').replace(/\/+$/, '');
    if (!MAILPIT) record('recuperar senha ponta a ponta', 'SKIP', 'informe MAILPIT_URL (stack local: http://127.0.0.1:54324) para ler o e-mail de recuperação');
    else {
      const newPassword = `Nova-${randomUUID()}`;
      let link = '';
      await check('POST /auth/v1/recover envia o e-mail de recuperação', async () => {
        const r = await call('POST', `/auth/v1/recover?redirect_to=${encodeURIComponent('olve://reset-password')}`, { body: { email: A.email, gotrue_meta_security: {} } }); // o app envia exatamente este redirectTo (services/auth.ts)
        if (r.status !== 200) return ['FAIL', `HTTP ${r.status} ${msg(r)}`];
        for (let i = 0; i < 20 && !link; i++) {
          await new Promise((res) => setTimeout(res, 500));
          const list = await (await fetch(`${MAILPIT}/api/v1/messages`)).json().catch(() => null) as any;
          const m = (list?.messages ?? []).find((x: any) => (x.To ?? []).some((t: any) => String(t.Address).toLowerCase() === A.email.toLowerCase()));
          if (!m) continue;
          const body = await (await fetch(`${MAILPIT}/api/v1/message/${m.ID}`)).json() as any;
          link = /https?:\/\/[^\s"'<>]+\/auth\/v1\/verify\?[^\s"'<>]+/.exec(String(body.HTML ?? '') + ' ' + String(body.Text ?? ''))?.[0]?.replace(/&amp;/g, '&') ?? '';
        }
        return link ? ['PASS', 'e-mail recebido com o link de recuperação'] : ['FAIL', 'nenhum e-mail para a conta chegou ao Mailpit'];
      });
      if (link) {
        let recoveryToken = '';
        await check('o link de recuperação devolve uma sessão de recuperação (redirect com access_token)', async () => {
          const res = await fetch(link, { redirect: 'manual', headers: { apikey: ANON } });
          const loc = res.headers.get('location') ?? '';
          const frag = new URLSearchParams(loc.split('#')[1] ?? '');
          recoveryToken = frag.get('access_token') ?? '';
          return recoveryToken && frag.get('type') === 'recovery' && loc.startsWith('olve://reset-password') ? ['PASS', `redireciona para ${loc.split('#')[0]}`] : ['FAIL', `HTTP ${res.status} Location=${loc.slice(0, 120)}`];
        });
        if (recoveryToken) {
          await check('PUT /auth/v1/user define a nova senha', async () => { const r = await call('PUT', '/auth/v1/user', { token: recoveryToken, body: { password: newPassword } }); return r.status === 200 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
          await check('a senha antiga deixa de valer e a nova entra', async () => {
            const old = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: A.email, password: A.password } });
            const now = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: A.email, password: newPassword } });
            if (now.status === 200 && now.body?.access_token) { A.token = now.body.access_token; A.password = newPassword; }
            return old.status >= 400 && now.status === 200 ? ['PASS', `antiga HTTP ${old.status}; nova HTTP ${now.status}`] : ['FAIL', `antiga ${old.status}; nova ${now.status} ${msg(now)}`];
          });
        }
      }
    }

    // ----------------------------------------------------------------------------------------------
    section('8. Limpeza e exclusão de conta');
    for (const acc of [A, B]) {
      if (acc.created) {
        await check(`delete_my_account apaga a conta ${acc.label}`, async () => { const r = await rpc('delete_my_account', {}, acc.token); return r.status === 204 || r.status === 200 ? true : ['FAIL', `HTTP ${r.status} ${msg(r)}`]; });
        await realOnly(`conta ${acc.label} não consegue mais entrar`, 'o backend local não remove contas do GoTrue', async () => { const r = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: acc.email, password: acc.password } }); return r.status === 400 || r.status === 401 ? ['PASS', `HTTP ${r.status}`] : ['FAIL', `HTTP ${r.status}`]; });
        await check(`dados da conta ${acc.label} foram removidos`, async () => { const r = await rest('GET', 'study_tasks', `select=id&user_id=eq.${acc.id}`, { token: acc.token }); return denied(r) ? ['PASS', `HTTP ${r.status}`] : ['FAIL', msg(r)]; });
      } else {
        if (acc.label === 'A' && taskId) await rest('DELETE', 'study_tasks', `id=eq.${taskId}`, { token: acc.token });
        record(`conta ${acc.label} informada por você: mantida`, 'SKIP', 'apenas a tarefa de teste foi removida; mensagens de IA e matrícula de teste permanecem');
      }
    }
  }

  // --------------------------------------------------------------------------------------------------
  const by = (s: Status) => results.filter((r) => r.status === s).length;
  console.log(`\nResumo: ${by('PASS')} PASS · ${by('FAIL')} FAIL · ${by('WARN')} WARN · ${by('SKIP')} SKIP`);
  if (by('SKIP')) console.log('Atenção: itens SKIP NÃO foram validados.');
  mkdirSync('.validation-out', { recursive: true });
  const file = `.validation-out/supabase-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
  writeFileSync(file, JSON.stringify({ host: new URL(BASE).host, at: new Date().toISOString(), expectAi: EXPECT_AI, results }, null, 2));
  console.log('Relatório:', file);
  process.exit(by('FAIL') ? 1 : 0);
}
void main();
