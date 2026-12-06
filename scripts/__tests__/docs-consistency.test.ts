/**
 * A documentação não pode divergir do estado real. Este teste compara os números e os links escritos no README e em docs/ com
 * o que o repositório contém, e garante que o repositório (PÚBLICO) não carregue dados privados nos documentos.
 * Quando ele falhar, corrija o DOCUMENTO (ou, se o número mudou de verdade, atualize-o em todos os lugares).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { bundle } from '../../content';
import { validateBundle } from '../../content/validate';
import { newsSources } from '../../content/reference/news-sources';

const ROOT = resolve(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
const docsDir = join(ROOT, 'docs');
const markdown = (): string[] => {
  const out = ['README.md'];
  const walk = (dir: string) => {
    for (const e of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(dir, e.name));
      else if (e.name.endsWith('.md')) out.push(join(dir, e.name));
    }
  };
  walk('docs');
  return out;
};
const stats = validateBundle(bundle).stats as Record<string, number>;
const readme = read('README.md');

describe('README × conteúdo real', () => {
  it('contagens de academias, cursos, aulas e exercícios', () => {
    expect(readme).toContain(`${stats.academies} academias · **${stats.courses} cursos · ${stats.lessons} aulas · ${stats.exercises} exercícios**`);
  });
  it('diagnóstico e banco de questões de concurso', () => {
    expect(readme).toContain(`Diagnóstico inicial (${stats.diagnostic} perguntas)`);
    expect(readme).toContain(`${stats.examQuestions} questões **autorais**`);
  });
  it('Escola de Ciência Política: níveis, aulas e exercícios+avaliações', () => {
    const pol = bundle.courses.filter((c) => c.academy === 'politics');
    let lessons = 0;
    let items = 0;
    for (const c of pol) {
      items += c.assessment.questions.length;
      for (const u of c.units) for (const m of u.modules) for (const l of m.lessons) { lessons++; items += l.exercises.length; }
    }
    expect(pol.filter((c) => c.levelCode).length).toBe(8);
    expect(readme).toContain(`**8 níveis (N1–N8) · ${lessons} aulas · ${items} exercícios/questões de avaliação**`);
  });
});

describe('números citados nos documentos × repositório', () => {
  const files = markdown();

  it('quantidade de migrations', () => {
    const real = readdirSync(join(ROOT, 'supabase', 'migrations')).filter((f) => f.endsWith('.sql')).length;
    const re = /\b(\d+) (?:migrations|arquivos em `supabase\/migrations`)/g;
    let seen = 0;
    for (const f of files) {
      for (const m of read(f).matchAll(re)) { seen++; expect({ f, n: Number(m[1]) }).toEqual({ f, n: real }); }
    }
    expect(seen).toBeGreaterThan(0);
  });

  it('quantidade de fontes de notícia (“14 fontes”)', () => {
    let seen = 0;
    for (const f of files) {
      for (const m of read(f).matchAll(/\b(\d{2}) fontes\b/g)) { seen++; expect({ f, n: Number(m[1]) }).toEqual({ f, n: newsSources.length }); }
    }
    expect(seen).toBeGreaterThan(0);
  });

  it('todo documento de docs/ aparece no índice do README', () => {
    const missing = readdirSync(docsDir).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')).filter((n) => !readme.includes(`docs/${n}.md`));
    expect(missing).toEqual([]);
  });
});

describe('links relativos dos documentos', () => {
  it('apontam para arquivos que existem', () => {
    const broken: string[] = [];
    for (const f of markdown()) {
      const text = read(f).replace(/```[\s\S]*?```/g, '');
      for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
        const target = m[1]!.split('#')[0]!;
        if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // http(s), mailto…
        if (!existsSync(resolve(ROOT, dirname(f), target))) broken.push(`${f} → ${m[1]}`);
      }
    }
    expect(broken).toEqual([]);
  });
});

describe('repositório público: nada de dados privados na documentação', () => {
  const files = [...markdown(), '.env.example', 'eas.json', 'app.json'];
  it('sem e-mails reais, referências de projeto Supabase ou chaves', () => {
    const problems: string[] = [];
    for (const f of files) {
      const text = read(f);
      // e-mails: só placeholders de exemplo; `pacote@versão` do npx (ex.: supabase@3.5.0) não é e-mail
      for (const m of text.matchAll(/[A-Za-z0-9._+-]+@[A-Za-z][A-Za-z0-9-]*\.[A-Za-z0-9.-]*[A-Za-z]/g)) {
        if (!/@(example\.(com|org)|exemplo\.com)$/.test(m[0]) && !m[0].endsWith('@anthropic.com')) problems.push(`${f}: e-mail ${m[0]}`);
      }
      if (/\b[a-z]{20}\.supabase\.co\b/.test(text)) problems.push(`${f}: referência de projeto Supabase`);
      if (/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/.test(text)) problems.push(`${f}: token JWT`);
      if (/sb_(?:secret|publishable)_[A-Za-z0-9_-]{16,}/.test(text)) problems.push(`${f}: chave Supabase`);
    }
    expect(problems).toEqual([]);
  });
});
