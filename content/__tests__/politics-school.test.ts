import { bundle } from '../index';
import type { Course } from '../types';

const politics = bundle.courses.filter((c) => c.academy === 'politics');
const byLevel = new Map<string, Course>(politics.filter((c) => c.levelCode).map((c) => [c.levelCode!, c]));

const allText = (c: Course): string[] => {
  const out: string[] = [c.title, c.description, c.syllabus ?? ''];
  for (const u of c.units) for (const m of u.modules) for (const l of m.lessons) {
    out.push(l.title, l.content, l.practice ?? '', l.summary ?? '');
    for (const e of l.exercises) out.push(JSON.stringify(e));
  }
  for (const q of c.assessment.questions) out.push(JSON.stringify(q));
  return out;
};

describe('Escola de Ciência Política — oito níveis', () => {
  it('existem os níveis N1 a N8, em ordem crescente e sem lacunas', () => {
    expect([...byLevel.keys()].sort()).toEqual(['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8']);
    const ordered = [...byLevel.values()].sort((a, b) => a.order - b.order).map((c) => c.levelCode);
    expect(ordered).toEqual(['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8']);
  });

  it('cada nível tem ao menos 5 aulas, avaliação com 6+ questões e referências em todas as aulas', () => {
    for (const [level, c] of byLevel) {
      const lessons = c.units.flatMap((u) => u.modules.flatMap((m) => m.lessons));
      expect({ level, aulas: lessons.length >= 5 }).toEqual({ level, aulas: true });
      expect({ level, questoes: c.assessment.questions.length >= 6 }).toEqual({ level, questoes: true });
      for (const l of lessons) expect({ level, aula: l.slug, refs: l.references.length >= 1 }).toEqual({ level, aula: l.slug, refs: true });
    }
  });

  it('o nível 8 contém projeto final e os níveis 4–7 têm ao menos um estudo de caso ou projeto', () => {
    const kinds = (c: Course) => c.units.flatMap((u) => u.modules.flatMap((m) => m.lessons.flatMap((l) => l.exercises.map((e) => e.type))));
    expect(kinds(byLevel.get('N8')!)).toContain('project');
    for (const lvl of ['N4', 'N5', 'N6', 'N7']) {
      const k = kinds(byLevel.get(lvl)!);
      expect({ lvl, ok: k.includes('case_study') || k.includes('project') }).toEqual({ lvl, ok: true });
    }
  });

  it('as referências externas usam apenas https', () => {
    for (const c of politics) for (const u of c.units) for (const m of u.modules) for (const l of m.lessons) {
      for (const r of l.references) if (r.url) expect({ c: c.slug, url: r.url, https: r.url.startsWith('https://') }).toEqual({ c: c.slug, url: r.url, https: true });
    }
  });

  it('conteúdo apartidário: sem pedido de voto, sem nomes de partidos ou de candidatos em exercícios e aulas', () => {
    const pedidoDeVoto = /\b(vote|votem|não vote|nao vote)\s+(em|no|na|nos|nas|contra)\b/i;
    for (const c of politics) {
      for (const t of allText(c)) {
        expect({ c: c.slug, trecho: (t.match(pedidoDeVoto) ?? [])[0] }).toEqual({ c: c.slug, trecho: undefined });
        // só siglas em maiúsculas (palavras comuns como «Novo» ou «Rede» dariam falsos positivos)
        const m = t.match(/\b(PT|PL|PSDB|PSOL|MDB|PSD|PDT|PSB|PCdoB|PV)\b/);
        expect({ c: c.slug, partido: m?.[0] }).toEqual({ c: c.slug, partido: undefined });
      }
    }
  });

  it('o curso de nível 1 informa explicitamente que não recomenda partidos, candidatos ou ideologias', () => {
    expect(byLevel.get('N1')!.syllabus).toMatch(/não recomenda partidos, candidatos ou ideologias/i);
  });
});
