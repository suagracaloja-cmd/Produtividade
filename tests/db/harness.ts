import { PGlite, type PGliteOptions } from '@electric-sql/pglite';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MIGRATIONS_DIR = join(__dirname, '..', '..', 'supabase', 'migrations');
const SEED_DIR = join(__dirname, '..', '..', 'supabase', 'seed');

/** Simula o que o Supabase fornece antes das migrations do projeto: roles, schema auth e auth.uid(). */
const SUPABASE_BOOTSTRAP = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    raw_user_meta_data jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
  );
  create function auth.uid() returns uuid language sql stable as $$
    select coalesce(
      nullif(current_setting('request.jwt.claim.sub', true), ''),
      (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')
    )::uuid
  $$;
  grant usage on schema auth to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  grant usage on schema public to anon, authenticated, service_role;

  -- Stub MÍNIMO do Storage do Supabase (buckets/objects com RLS ligado e storage.foldername), só para exercitar as POLÍTICAS
  -- das migrations. O comportamento real do Storage (upload, MIME, tamanho, URL assinada) é validado no job
  -- "Supabase local" do CI (tests/integration), que sobe a stack de verdade.
  create schema storage;
  create table storage.buckets (
    id text primary key, name text not null, public boolean not null default false,
    file_size_limit bigint, allowed_mime_types text[]
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(),
    bucket_id text references storage.buckets (id),
    name text,
    owner uuid default auth.uid(),
    metadata jsonb,
    unique (bucket_id, name)
  );
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as $$
    select _parts[1:array_length(_parts, 1) - 1] from (select string_to_array(name, '/') as _parts) s
  $$;
  grant usage on schema storage to anon, authenticated, service_role;
  grant select, insert, update, delete on storage.objects to authenticated;
  grant select on storage.buckets to authenticated;
`;

export type Role = 'anon' | 'authenticated' | 'service_role' | 'postgres';

export class TestDb {
  constructor(public readonly db: PGlite) {}

  static async create(opts: { seed?: boolean; parsers?: PGliteOptions['parsers'] } = {}): Promise<TestDb> {
    const db = new PGlite(opts.parsers ? { parsers: opts.parsers } : undefined);
    await db.exec(SUPABASE_BOOTSTRAP);
    const files = readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith('.sql')).sort();
    for (const f of files) {
      try {
        await db.exec(readFileSync(join(MIGRATIONS_DIR, f), 'utf8'));
      } catch (e) {
        throw new Error(`Falha ao aplicar migration ${f}: ${(e as Error).message}`);
      }
    }
    if (opts.seed) {
      const seeds = readdirSync(SEED_DIR).filter((f) => f.endsWith('.sql')).sort();
      for (const f of seeds) {
        try {
          await db.exec(readFileSync(join(SEED_DIR, f), 'utf8'));
        } catch (e) {
          throw new Error(`Falha ao aplicar seed ${f}: ${(e as Error).message}`);
        }
      }
    }
    return new TestDb(db);
  }

  /** Cria um usuário em auth.users (dispara o trigger de perfil) e devolve o id. */
  async createUser(email: string, fullName?: string): Promise<string> {
    const r = await this.db.query<{ id: string }>(
      `insert into auth.users (email, raw_user_meta_data) values ($1, $2::jsonb) returning id`,
      [email, JSON.stringify(fullName ? { full_name: fullName } : {})],
    );
    return r.rows[0]!.id;
  }

  /** Executa `fn` numa transação com o papel e o JWT indicados (RLS aplicada como no PostgREST). */
  async as<T>(role: Role, userId: string | null, fn: (q: Q) => Promise<T>): Promise<T> {
    await this.db.exec('begin');
    try {
      if (role !== 'postgres') await this.db.exec(`set local role ${role}`);
      const claims = userId ? JSON.stringify({ sub: userId, role }) : '';
      await this.db.query(`select set_config('request.jwt.claims', $1, true)`, [claims]);
      const out = await fn((sql, params) => this.db.query(sql, params as unknown[]) as Promise<any>);
      await this.db.exec('commit');
      return out;
    } catch (e) {
      await this.db.exec('rollback');
      throw e;
    }
  }

  /** Como `as`, mas faz rollback sempre (para testar sem efeitos colaterais). */
  async asNoCommit<T>(role: Role, userId: string | null, fn: (q: Q) => Promise<T>): Promise<T> {
    const marker = new Error('__rollback__');
    let out!: T;
    try {
      await this.as(role, userId, async (q) => {
        out = await fn(q);
        throw marker;
      });
    } catch (e) {
      if (e !== marker) throw e;
    }
    return out;
  }

  async rejects(role: Role, userId: string | null, sql: string, params: unknown[] = []): Promise<string> {
    try {
      await this.as(role, userId, (q) => q(sql, params));
    } catch (e) {
      return (e as Error).message;
    }
    throw new Error(`Esperava erro, mas a consulta passou: ${sql}`);
  }

  async close() {
    await this.db.close();
  }
}

export type Q = <R = any>(sql: string, params?: unknown[]) => Promise<{ rows: R[]; affectedRows?: number }>;
