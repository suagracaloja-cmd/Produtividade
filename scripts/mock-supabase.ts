/**
 * Backend LOCAL para verificar o app sem um projeto Supabase: emula o suficiente de PostgREST + GoTrue
 * sobre um PGlite que roda as migrations e o seed REAIS (mesmas tabelas, RLS e RPCs de produção).
 *
 *   npm run dev:mock   →  http://127.0.0.1:54321
 *
 * Também atende o essencial do Storage (upload/URL assinada/remoção) com as políticas RLS reais de `storage.objects`; os bytes ficam em memória.
 *
 * O que NÃO é: um Supabase de verdade. Não valida assinatura de JWT, não envia e-mails (cadastro é
 * confirmado automaticamente) e não executa Edge Functions (o ai-gateway responde 501 `ai_not_configured`,
 * exatamente como a função real sem provedor). Use APENAS em desenvolvimento/verificação.
 */
import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import { randomUUID } from 'node:crypto';
import { types } from '@electric-sql/pglite';
import { TestDb, Role } from '../tests/db/harness';

const PORT = Number(process.env.MOCK_PORT ?? 54321);
const IDENT = /^[a-z_][a-z0-9_]*$/;
const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (claims: Record<string, unknown>) => `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(claims)}.mock-signature`;

interface Account { id: string; email: string; password: string; meta: Record<string, unknown> }
const accounts = new Map<string, Account>();
const refreshTokens = new Map<string, string>(); // refresh_token -> user id

let chain: Promise<unknown> = Promise.resolve();
const serial = <T>(fn: () => Promise<T>): Promise<T> => { const p = chain.then(fn, fn); chain = p.catch(() => undefined); return p; };

type Out = { status: number; body: unknown; headers?: Record<string, string>; bytes?: Buffer; type?: string };
class HttpError extends Error { constructor(public status: number, public body: unknown) { super(typeof body === 'string' ? body : JSON.stringify(body)); } }
const pgrst = (status: number, code: string, message: string, details: string | null = null) => new HttpError(status, { code, message, details, hint: null });

function pgError(e: any): HttpError {
  const code: string = e?.code ?? 'P0001';
  const status = code === '42501' ? 403 : code === '23505' ? 409 : code === '42883' || code === '42P01' ? 404 : 400;
  return pgrst(status, code, String(e?.message ?? e));
}

function session(user: Account) {
  const now = Math.floor(Date.now() / 1000);
  const refresh = randomUUID();
  refreshTokens.set(refresh, user.id);
  const access = jwt({ sub: user.id, role: 'authenticated', aud: 'authenticated', email: user.email, iat: now, exp: now + 3600 });
  return {
    access_token: access, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: refresh,
    user: userJson(user),
  };
}
const userJson = (u: Account) => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, email_confirmed_at: new Date().toISOString(), app_metadata: { provider: 'email' }, user_metadata: u.meta, created_at: new Date().toISOString() });

function who(req: IncomingMessage): { role: Role; userId: string | null } {
  const token = (req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  const parts = token.split('.');
  if (parts.length === 3) {
    try {
      const claims = JSON.parse(Buffer.from(parts[1]!, 'base64url').toString('utf8'));
      if (claims.sub && claims.role === 'authenticated') return { role: 'authenticated', userId: claims.sub };
    } catch { /* cai para anon */ }
  }
  return { role: 'anon', userId: null };
}

async function readRaw(req: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  return Buffer.concat(chunks);
}
function parseBody(raw: Buffer): any {
  const text = raw.toString('utf8');
  if (!text) return undefined;
  try { return JSON.parse(text); } catch { return text; }
}

// ---------------------------------------------------------------------------------------------
// PostgREST
// ---------------------------------------------------------------------------------------------
const columnTypes = new Map<string, Record<string, string>>();
async function typesOf(table: string, db: TestDb): Promise<Record<string, string>> {
  let t = columnTypes.get(table);
  if (!t) {
    const r = await db.db.query<{ column_name: string; udt_name: string }>(
      `select column_name, udt_name from information_schema.columns where table_schema = 'public' and table_name = $1`, [table]);
    t = Object.fromEntries(r.rows.map((x) => [x.column_name, x.udt_name]));
    columnTypes.set(table, t);
  }
  return t;
}
const quoteElem = (x: unknown) => (x === null ? 'NULL' : typeof x === 'string' ? JSON.stringify(x) : String(x));
const pgArray = (a: unknown[]) => `{${a.map(quoteElem).join(',')}}`;
/** Colunas array (udt começa com "_") recebem literal de array do Postgres; objetos/arrays JSON viram texto JSON. */
function encode(types: Record<string, string>, column: string, v: unknown): unknown {
  if (v === null || v === undefined) return null;
  if (Array.isArray(v) && types[column]?.startsWith('_')) return pgArray(v);
  return typeof v === 'object' ? JSON.stringify(v) : v;
}

const col = (c: string) => { if (!IDENT.test(c)) throw pgrst(400, 'PGRST100', `coluna inválida: ${c}`); return `"${c}"`; };

function buildWhere(url: URL, params: unknown[]): string {
  const conds: string[] = [];
  for (const [key, value] of url.searchParams) {
    if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(key)) continue;
    const m = /^(not\.)?(eq|neq|gt|gte|lt|lte|like|ilike|in|is)\.(.*)$/s.exec(value);
    if (!m) throw pgrst(400, 'PGRST100', `filtro não suportado: ${key}=${value}`);
    const [, neg, op, arg] = m;
    let cond: string;
    if (op === 'in') {
      const items = arg!.replace(/^\(|\)$/g, '').split(',').map((s) => s.replace(/^"|"$/g, ''));
      const start = params.length;
      params.push(...items);
      cond = `${col(key)}::text in (${items.map((_, i) => `$${start + i + 1}`).join(',') || 'null'})`;
    } else if (op === 'is') {
      cond = `${col(key)} is ${arg === 'null' ? 'null' : arg === 'true' ? 'true' : 'false'}`;
    } else {
      params.push(op === 'like' || op === 'ilike' ? arg!.replace(/\*/g, '%') : arg);
      const sql = { eq: '=', neq: '<>', gt: '>', gte: '>=', lt: '<', lte: '<=', like: 'like', ilike: 'ilike' }[op!]!;
      cond = `${col(key)}::text ${sql} $${params.length}`;
      if (['gt', 'gte', 'lt', 'lte'].includes(op!)) cond = `${col(key)} ${sql} $${params.length}`; // comparação tipada (datas/números)
    }
    conds.push(neg ? `not (${cond})` : cond);
  }
  return conds.length ? ` where ${conds.join(' and ')}` : '';
}

function buildOrder(url: URL): string {
  const o = url.searchParams.get('order');
  if (!o) return '';
  return ' order by ' + o.split(',').map((p) => { const [c, dir = 'asc', nulls] = p.split('.'); return `${col(c!)} ${dir === 'desc' ? 'desc' : 'asc'}${nulls === 'nullslast' ? ' nulls last' : nulls === 'nullsfirst' ? ' nulls first' : ''}`; }).join(', ');
}

function selectList(url: URL): string {
  const s = url.searchParams.get('select');
  if (!s || s === '*') return '*';
  return s.split(',').map((c) => { const t = c.trim(); if (t === '*') return '*'; if (!IDENT.test(t)) throw pgrst(400, 'PGRST100', `select não suportado: ${t}`); return `"${t}"`; }).join(', ');
}

async function handleTable(req: IncomingMessage, url: URL, table: string, body: any, db: TestDb): Promise<{ status: number; body: unknown; headers?: Record<string, string> }> {
  if (!IDENT.test(table)) throw pgrst(404, '42P01', `relação inválida: ${table}`);
  const { role, userId } = who(req);
  const prefer = String(req.headers.prefer ?? '');
  const wantRows = /return=representation/.test(prefer);
  const wantSingle = String(req.headers.accept ?? '').includes('vnd.pgrst.object');
  const t = `public."${table}"`;
  const params: unknown[] = [];
  const types = await typesOf(table, db);

  return db.as(role, userId, async (q) => {
    let rows: any[] = [];
    let status = 200;
    switch (req.method) {
      case 'GET':
      case 'HEAD': {
        const where = buildWhere(url, params);
        const limit = url.searchParams.get('limit'); const offset = url.searchParams.get('offset');
        rows = (await q(`select ${selectList(url)} from ${t}${where}${buildOrder(url)}${limit ? ` limit ${Number(limit)}` : ''}${offset ? ` offset ${Number(offset)}` : ''}`, params)).rows;
        break;
      }
      case 'POST': {
        const items: Record<string, unknown>[] = Array.isArray(body) ? body : [body];
        if (!items.length) { status = 201; break; }
        const cols = [...new Set(items.flatMap((i) => Object.keys(i)))];
        const values: string[] = [];
        for (const it of items) {
          values.push('(' + cols.map((c) => { params.push(encode(types, c, it[c])); return `$${params.length}`; }).join(',') + ')');
        }
        let conflict = '';
        const onConflict = url.searchParams.get('on_conflict');
        if (/resolution=ignore-duplicates/.test(prefer)) conflict = ` on conflict ${onConflict ? `(${onConflict.split(',').map(col).join(',')})` : ''} do nothing`;
        else if (/resolution=merge-duplicates/.test(prefer) && onConflict) {
          const keys = onConflict.split(',');
          const upd = cols.filter((c) => !keys.includes(c)).map((c) => `${col(c)} = excluded.${col(c)}`);
          conflict = ` on conflict (${keys.map(col).join(',')}) ${upd.length ? `do update set ${upd.join(', ')}` : 'do nothing'}`;
        }
        // objetos/arrays JS viram texto JSON; o Postgres converte para jsonb pelo tipo da coluna
        rows = (await q(`insert into ${t} (${cols.map(col).join(',')}) values ${values.join(',')}${conflict} returning *`, params)).rows;
        status = 201;
        break;
      }
      case 'PATCH': {
        const sets = Object.entries(body as Record<string, unknown>).map(([c, v]) => { params.push(encode(types, c, v)); return `${col(c)} = $${params.length}`; });
        const where = buildWhere(url, params);
        rows = (await q(`update ${t} set ${sets.join(', ')}${where} returning *`, params)).rows;
        break;
      }
      case 'DELETE': {
        const where = buildWhere(url, params);
        rows = (await q(`delete from ${t}${where} returning *`, params)).rows;
        break;
      }
      default: throw pgrst(405, 'PGRST000', 'método não suportado');
    }
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (wantSingle) {
        if (rows.length !== 1) throw pgrst(406, 'PGRST116', 'JSON object requested, multiple (or no) rows returned', `The result contains ${rows.length} rows`);
        return { status, body: rows[0] };
      }
      return { status, body: rows, headers: { 'content-range': `0-${Math.max(rows.length - 1, 0)}/*` } };
    }
    if (!wantRows) return { status: req.method === 'POST' ? 201 : 204, body: undefined };
    if (wantSingle) {
      if (rows.length !== 1) throw pgrst(406, 'PGRST116', 'JSON object requested, multiple (or no) rows returned');
      return { status, body: rows[0] };
    }
    return { status, body: rows };
  }).catch((e) => { throw e instanceof HttpError ? e : pgError(e); });
}

async function handleRpc(req: IncomingMessage, fn: string, body: any, db: TestDb) {
  if (!IDENT.test(fn)) throw pgrst(404, '42883', `função inválida: ${fn}`);
  const { role, userId } = who(req);
  const args = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  return db.as(role, userId, async (q) => {
    const meta = await q<{ proargnames: string[] | null; argtypes: string[]; proretset: boolean; rettype: string }>(
      `select proargnames, array(select format_type(t, null) from unnest(proargtypes) t) as argtypes, proretset, format_type(prorettype, null) as rettype
         from pg_proc where proname = $1 and pronamespace = 'public'::regnamespace order by pronargs desc limit 1`, [fn]);
    const f = meta.rows[0];
    if (!f) throw pgrst(404, '42883', `Could not find the function public.${fn} in the schema cache`);
    const names = f.proargnames ?? [];
    const params: unknown[] = [];
    const call = Object.keys(args).map((k) => {
      const i = names.indexOf(k);
      if (i < 0) throw pgrst(404, '42883', `Could not find the function public.${fn}(${k}) in the schema cache`);
      const v = args[k];
      params.push(Array.isArray(v) && f.argtypes[i]!.endsWith('[]') ? pgArray(v) : v !== null && typeof v === 'object' ? JSON.stringify(v) : v ?? null);
      return `${col(k)} => $${params.length}::${f.argtypes[i]}`;
    }).join(', ');
    if (f.rettype === 'void') { await q(`select public.${fn}(${call})`, params); return { status: 204, body: undefined }; }
    if (f.proretset) {
      const r = await q(`select to_jsonb(t) as r from public.${fn}(${call}) t`, params);
      return { status: 200, body: r.rows.map((x: any) => x.r) };
    }
    const r = await q(`select to_jsonb(public.${fn}(${call})) as r`, params);
    return { status: 200, body: (r.rows[0] as any).r };
  }).catch((e) => { throw e instanceof HttpError ? e : pgError(e); });
}

// ---------------------------------------------------------------------------------------------
// GoTrue
// ---------------------------------------------------------------------------------------------
async function handleAuth(req: IncomingMessage, url: URL, path: string, body: any, db: TestDb) {
  if (path === '/auth/v1/signup' && req.method === 'POST') {
    const email = String(body?.email ?? '').toLowerCase();
    if (!email || !body?.password) throw new HttpError(422, { code: 422, error_code: 'validation_failed', msg: 'E-mail e senha são obrigatórios' });
    // O Auth hospedado valida o domínio do e-mail (pode recusar `example.com`); MOCK_REJECT_EMAIL_DOMAINS=a.test,b.test reproduz isso nos testes do validador.
    const domain = email.split('@')[1] ?? '';
    if (String(process.env.MOCK_REJECT_EMAIL_DOMAINS ?? '').split(',').map((d) => d.trim()).filter(Boolean).includes(domain)) {
      throw new HttpError(422, { code: 422, error_code: 'email_address_invalid', msg: `Email address "${email}" is invalid` });
    }
    if (accounts.has(email)) throw new HttpError(422, { code: 422, error_code: 'user_already_exists', msg: 'User already registered' });
    const meta = (body.data ?? {}) as Record<string, unknown>;
    const id = await db.createUser(email, typeof meta.full_name === 'string' ? meta.full_name : undefined);
    const acc: Account = { id, email, password: String(body.password), meta };
    accounts.set(email, acc);
    return { status: 200, body: session(acc) };
  }
  if (path === '/auth/v1/token' && req.method === 'POST') {
    const grant = url.searchParams.get('grant_type');
    if (grant === 'password') {
      const acc = accounts.get(String(body?.email ?? '').toLowerCase());
      if (!acc || acc.password !== body?.password) throw new HttpError(400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
      return { status: 200, body: session(acc) };
    }
    if (grant === 'refresh_token') {
      const id = refreshTokens.get(String(body?.refresh_token));
      const acc = [...accounts.values()].find((a) => a.id === id);
      if (!acc) throw new HttpError(400, { code: 400, error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token' });
      refreshTokens.delete(String(body.refresh_token));
      return { status: 200, body: session(acc) };
    }
  }
  if (path === '/auth/v1/user') {
    const { userId } = who(req);
    const acc = [...accounts.values()].find((a) => a.id === userId);
    if (!acc) throw new HttpError(401, { code: 401, error_code: 'bad_jwt', msg: 'invalid JWT' });
    if (req.method === 'PUT') { if (body?.password) acc.password = String(body.password); if (body?.data) acc.meta = { ...acc.meta, ...body.data }; }
    return { status: 200, body: userJson(acc) };
  }
  if (path === '/auth/v1/logout') return { status: 204, body: undefined };
  if (path === '/auth/v1/recover') return { status: 200, body: {} };
  throw new HttpError(404, { code: 404, msg: `rota de auth não suportada: ${req.method} ${path}` });
}

// ---------------------------------------------------------------------------------------------
// Storage (API do Supabase Storage sobre as tabelas storage.* do PGlite: as POLÍTICAS RLS são as reais das migrations;
// o conteúdo dos arquivos fica em memória). Cobre o que o app usa: upload (upsert), URL assinada, leitura e remoção.
// ---------------------------------------------------------------------------------------------
const blobs = new Map<string, { bytes: Buffer; type: string }>();
const storageErr = (status: number, error: string, message: string) => new HttpError(status, { statusCode: String(status), error, message });

async function handleStorage(req: IncomingMessage, url: URL, raw: Buffer, db: TestDb): Promise<Out> {
  const { role, userId } = who(req);
  const rest = url.pathname.slice('/storage/v1/'.length);
  const wrap = (e: unknown): never => {
    const m = String((e as any)?.message ?? e);
    if (/row-level security|permission denied/i.test(m)) throw storageErr(403, 'Unauthorized', 'new row violates row-level security policy');
    throw e;
  };

  // GET /object/sign/<bucket>/<nome>?token=… → bytes (a assinatura é a "capacidade"; aqui só confere que o arquivo existe)
  let m = /^object\/sign\/([^/]+)\/(.+)$/.exec(rest);
  if (m && req.method === 'GET') {
    const blob = blobs.get(`${m[1]}/${decodeURIComponent(m[2]!)}`);
    if (!blob) throw storageErr(404, 'not_found', 'Object not found');
    return { status: 200, body: undefined, bytes: blob.bytes, type: blob.type };
  }
  // POST /object/sign/<bucket>/<nome> → { signedURL }
  if (m && req.method === 'POST') {
    const name = decodeURIComponent(m[2]!);
    const seen = await db.as(role, userId, (q) => q(`select 1 from storage.objects where bucket_id = $1 and name = $2`, [m![1], name])).catch(wrap);
    if (seen.rows.length === 0) throw storageErr(400, 'not_found', 'Object not found');
    return { status: 200, body: { signedURL: `/object/sign/${m[1]}/${m[2]}?token=mock-token` } };
  }
  // POST|PUT /object/<bucket>/<nome> → upload
  m = /^object\/([^/]+)\/(.+)$/.exec(rest);
  if (m && (req.method === 'POST' || req.method === 'PUT')) {
    const bucket = m[1]!; const name = decodeURIComponent(m[2]!);
    const type = String(req.headers['content-type'] ?? 'application/octet-stream').split(';')[0]!;
    const upsert = String(req.headers['x-upsert'] ?? '') === 'true';
    const b = (await db.db.query<any>(`select file_size_limit, allowed_mime_types from storage.buckets where id = $1`, [bucket])).rows[0];
    if (!b) throw storageErr(404, 'Bucket not found', 'Bucket not found');
    if (b.file_size_limit && raw.length > Number(b.file_size_limit)) throw storageErr(413, 'Payload too large', 'The object exceeded the maximum allowed size');
    if (b.allowed_mime_types && !b.allowed_mime_types.includes(type)) throw storageErr(415, 'invalid_mime_type', `mime type ${type} is not supported`);
    await db.as(role, userId, (q) => upsert
      ? q(`insert into storage.objects (bucket_id, name, metadata) values ($1, $2, $3::jsonb)
           on conflict (bucket_id, name) do update set metadata = excluded.metadata`, [bucket, name, JSON.stringify({ size: raw.length, mimetype: type })])
      : q(`insert into storage.objects (bucket_id, name, metadata) values ($1, $2, $3::jsonb)`, [bucket, name, JSON.stringify({ size: raw.length, mimetype: type })])).catch(wrap);
    blobs.set(`${bucket}/${name}`, { bytes: raw, type });
    return { status: 200, body: { Id: randomUUID(), Key: `${bucket}/${name}` } };
  }
  // DELETE /object/<bucket> { prefixes: [...] } → lista removida
  m = /^object\/([^/]+)$/.exec(rest);
  if (m && req.method === 'DELETE') {
    const prefixes: string[] = (parseBody(raw)?.prefixes ?? []).map(String);
    const gone = await db.as(role, userId, (q) => q(`delete from storage.objects where bucket_id = $1 and name = any($2::text[]) returning name`, [m![1], pgArray(prefixes)])).catch(wrap);
    for (const r of gone.rows as any[]) blobs.delete(`${m[1]}/${r.name}`);
    return { status: 200, body: (gone.rows as any[]).map((r) => ({ name: r.name, bucket_id: m![1] })) };
  }
  throw storageErr(404, 'not_found', 'rota de storage não implementada no backend local');
}

// ---------------------------------------------------------------------------------------------
async function main() {
  console.log('Aplicando migrations e seed no PGlite…');
  // PostgREST devolve `date` como 'YYYY-MM-DD' (o PGlite converteria para Date/ISO): mantém o texto original.
  const db = await TestDb.create({ seed: true, parsers: { [types.DATE]: (v: string) => v } });
  console.log('Pronto. Ouvindo em', `http://127.0.0.1:${PORT}`);

  createServer(async (req: IncomingMessage, res: ServerResponse) => {
    const cors = {
      'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,PATCH,PUT,DELETE,OPTIONS,HEAD',
      'access-control-expose-headers': 'content-range', 'access-control-max-age': '600',
    };
    if (req.method === 'OPTIONS') { res.writeHead(204, cors).end(); return; }
    const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
    try {
      const raw = await readRaw(req);
      const body = parseBody(raw);
      const out = await serial<Out>(async () => {
        if (url.pathname.startsWith('/storage/v1/')) return handleStorage(req, url, raw, db);
        if (url.pathname.startsWith('/rest/v1/rpc/')) return handleRpc(req, url.pathname.slice('/rest/v1/rpc/'.length), body, db);
        if (url.pathname.startsWith('/rest/v1/')) return handleTable(req, url, url.pathname.slice('/rest/v1/'.length), body, db);
        if (url.pathname.startsWith('/auth/v1/')) return handleAuth(req, url, url.pathname, body, db);
        if (url.pathname.startsWith('/functions/v1/')) throw new HttpError(501, { code: 'ai_not_configured', message: 'Nenhum provedor de IA configurado.' });
        throw new HttpError(404, { message: 'não encontrado' });
      });
      if (out.bytes) { res.writeHead(out.status, { ...cors, 'content-type': out.type ?? 'application/octet-stream' }); res.end(out.bytes); return; }
      const json = out.body === undefined ? undefined : JSON.stringify(out.body);
      res.writeHead(out.status, { ...cors, ...(out.headers ?? {}), ...(json ? { 'content-type': 'application/json' } : {}) });
      res.end(req.method === 'HEAD' ? undefined : json);
    } catch (e) {
      const err = e instanceof HttpError ? e : pgrst(500, 'PGRST000', String((e as Error)?.message ?? e));
      res.writeHead(err.status, { ...cors, 'content-type': 'application/json' });
      res.end(JSON.stringify(err.body));
    }
  }).listen(PORT, '127.0.0.1');
}
main().catch((e) => { console.error(e); process.exit(1); });
