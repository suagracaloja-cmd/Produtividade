/**
 * Guarda contra "deriva de esquema": toda consulta supabase-js escrita à mão (Edge Functions e services do app) usa tabelas e
 * colunas que existem nas migrations. Os testes unitários das funções mockam a camada de dados e NÃO pegam isto — foi assim
 * que `profiles.display_name` (a coluna real é `full_name`) passou despercebido no ai-gateway.
 *
 * Análise estática por cadeia `.from('tabela').select(...).eq('col', …)…`: valida colunas literais (ou constantes de texto do
 * mesmo arquivo) em select/filtros/order/insert/update/upsert/onConflict. Relações embutidas (`cursos(titulo)`) e colunas
 * com ponto (`a.b`) são ignoradas — o PostgREST resolve essas pelo esquema e elas são cobertas pelo e2e.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { TestDb } from './harness';

const ROOT = join(__dirname, '..', '..');
const DIRS = ['supabase/functions', 'src/services'];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (n === '__tests__' || n === 'node_modules') return [];
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(n) ? [p] : [];
  });
}

/** Índice do `)` que fecha o `(` em `open`, respeitando strings. */
function closeParen(src: string, open: number): number {
  let depth = 0; let q: string | null = null;
  for (let i = open; i < src.length; i++) {
    const c = src[i]!;
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') q = c;
    else if (c === '(' || c === '{' || c === '[') depth++;
    else if (c === ')' || c === '}' || c === ']') { depth--; if (depth === 0) return i; }
  }
  return -1;
}

function splitTop(s: string): string[] {
  const out: string[] = []; let depth = 0; let q: string | null = null; let cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (q) { cur += c; if (c === '\\') { cur += s[++i] ?? ''; } else if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; cur += c; continue; }
    if (c === '(' || c === '{' || c === '[') depth++;
    if (c === ')' || c === '}' || c === ']') depth--;
    if (c === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

interface Use { file: string; table: string; column: string; how: string }

function literal(arg: string, consts: Map<string, string>): string | null {
  const t = arg.trim();
  const m = /^(['"`])([\s\S]*)\1$/.exec(t);
  if (m && !(m[1] === '`' && m[2]!.includes('${'))) return m[2]!;
  return /^[A-Za-z_]\w*$/.test(t) ? consts.get(t) ?? null : null;
}

function selectColumns(sel: string): string[] {
  return splitTop(sel).map((x) => x.trim()).filter((x) => x && x !== '*' && !/[(:!.]/.test(x));
}

function objectKeys(obj: string): string[] {
  const body = obj.trim().replace(/^\{|\}$/g, '');
  return splitTop(body).map((p) => p.trim()).filter((p) => p && !p.startsWith('...')).map((p) => /^['"]?(\w+)['"]?\s*(:|$)/.exec(p)?.[1]).filter((k): k is string => !!k);
}

function collect(): Use[] {
  const uses: Use[] = [];
  for (const dir of DIRS) for (const f of files(join(ROOT, dir))) {
    const src = readFileSync(f, 'utf8');
    const consts = new Map<string, string>();
    for (const m of src.matchAll(/(?:const|let)\s+([A-Za-z_]\w*)\s*=\s*\n?\s*(['"`])((?:(?!\2)[^\\]|\\.)*)\2\s*;/g)) if (!(m[2] === '`' && m[3]!.includes('${'))) consts.set(m[1]!, m[3]!);
    const rel = relative(ROOT, f);
    for (const m of src.matchAll(/\.from\(\s*(['"])(\w+)\1\s*\)/g)) {
      const table = m[2]!;
      let pos = m.index! + m[0].length;
      for (;;) {
        const call = /^\s*\.(\w+)\s*\(/.exec(src.slice(pos));
        if (!call) break;
        const open = pos + call[0].length - 1;
        const end = closeParen(src, open);
        if (end < 0) break;
        const name = call[1]!;
        const args = splitTop(src.slice(open + 1, end));
        const first = args[0] ?? '';
        const add = (column: string, how: string) => { if (!column.includes('.')) uses.push({ file: rel, table, column, how }); };
        if (name === 'select') { const s = literal(first, consts); if (s) for (const c of selectColumns(s)) add(c, 'select'); }
        else if (['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like', 'ilike', 'is', 'in', 'order', 'contains'].includes(name)) { const c = literal(first, consts); if (c) add(c, name); }
        else if (['insert', 'update', 'upsert'].includes(name) && first.trim().startsWith('{')) {
          for (const k of objectKeys(first)) add(k, name);
          const oc = /onConflict\s*:\s*(['"])([\w,\s]+)\1/.exec(args[1] ?? '');
          if (oc) for (const c of oc[2]!.split(',')) add(c.trim(), 'onConflict');
        } else if (name === 'upsert') {
          const oc = /onConflict\s*:\s*(['"])([\w,\s]+)\1/.exec(args[1] ?? '');
          if (oc) for (const c of oc[2]!.split(',')) add(c.trim(), 'onConflict');
        }
        pos = end + 1;
      }
    }
  }
  return uses;
}

describe('consultas supabase-js × esquema real (migrations)', () => {
  let t: TestDb;
  let schema: Map<string, Set<string>>;
  const uses = collect();

  beforeAll(async () => {
    t = await TestDb.create();
    const r = await t.db.query<{ t: string; c: string }>(`select table_name t, column_name c from information_schema.columns where table_schema = 'public'`);
    schema = new Map();
    for (const { t: tb, c } of r.rows) (schema.get(tb) ?? schema.set(tb, new Set()).get(tb)!).add(c);
  });
  afterAll(() => t.close());

  it('o analisador encontrou consultas suficientes (evita passar vazio)', () => {
    expect(uses.length).toBeGreaterThan(80);
    expect(new Set(uses.map((u) => u.file)).size).toBeGreaterThan(8);
  });

  it('toda tabela citada existe', () => {
    const missing = [...new Set(uses.filter((u) => !schema.has(u.table)).map((u) => `${u.file}: ${u.table}`))];
    expect(missing).toEqual([]);
  });

  it('toda coluna citada existe na tabela', () => {
    const bad = uses.filter((u) => schema.has(u.table) && !schema.get(u.table)!.has(u.column)).map((u) => `${u.file}: ${u.table}.${u.column} (${u.how})`);
    expect([...new Set(bad)]).toEqual([]);
  });
});
