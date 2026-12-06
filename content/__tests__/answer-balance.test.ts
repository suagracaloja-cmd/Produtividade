import { bundle, rawBundle } from '../index';
import { balanceBundle, isNaturallyOrdered, leadingValue, permutationFor, placeCorrect, planTargets } from '../answer-balance';
import type { Course } from '../types';

const mc = (texts: string[], correct: number) => ({ options: texts.map((text, i) => ({ id: String.fromCharCode(97 + i), text })), correct: String.fromCharCode(97 + correct) });
const correctText = (q: { options: { id: string; text: string }[]; correct: string }) => q.options.find((o) => o.id === q.correct)!.text;

describe('answer-balance: unidades', () => {
  it('leadingValue entende números pt-BR, frações, porcentagens e números por extenso', () => {
    expect(leadingValue('R$ 2.080,00')).toBe(2080);
    expect(leadingValue('30 dias, sem prorrogação')).toBe(30);
    expect(leadingValue('1/3')).toBeCloseTo(0.3333, 3);
    expect(leadingValue('20%')).toBe(20);
    expect(leadingValue('Quatro anos')).toBe(4);
    expect(leadingValue('Três anos de efetivo exercício')).toBe(3);
    expect(leadingValue('Razoabilidade')).toBeNull();
  });

  it('isNaturallyOrdered: crescente ou decrescente = fixa; embaralhada, empatada ou com texto = livre', () => {
    const o = (...t: string[]) => t.map((text) => ({ text }));
    expect(isNaturallyOrdered(o('R$ 20,00', 'R$ 22,00', 'R$ 24,00', 'R$ 26,00'))).toBe(true);
    expect(isNaturallyOrdered(o('Quatro anos', 'Cinco anos', 'Seis anos', 'Oito anos'))).toBe(true);
    expect(isNaturallyOrdered(o('1/6', '1/3', '1/2', '2/3'))).toBe(true);
    expect(isNaturallyOrdered(o('120', '90', '60', '30'))).toBe(true);
    expect(isNaturallyOrdered(o('10', '30', '20', '40'))).toBe(false);
    expect(isNaturallyOrdered(o('10', '10', '20', '30'))).toBe(false);
    expect(isNaturallyOrdered(o('Legalidade', 'Eficiência', 'Moralidade', 'Publicidade'))).toBe(false);
  });

  it('placeCorrect move só a correta, mantém a ordem relativa das outras e renomeia os ids', () => {
    const q = mc(['A', 'B', 'C', 'D'], 1);
    for (let t = 0; t < 4; t++) {
      const r = placeCorrect(q, t);
      expect(r.correct).toBe(String.fromCharCode(97 + t));
      expect(r.options.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
      expect(correctText(r)).toBe('B');
      expect(r.options.map((x) => x.text).filter((x) => x !== 'B')).toEqual(['A', 'C', 'D']);
    }
    expect(() => placeCorrect({ options: q.options, correct: 'z' }, 0)).toThrow(/gabarito/);
  });

  it('permutationFor é determinística e é permutação', () => {
    expect(permutationFor('x', 4)).toEqual(permutationFor('x', 4));
    expect([...permutationFor('y', 6)].sort()).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it('planTargets: fixa as ordenadas e compensa as letras que elas já ocupam', () => {
    const fixed = Array.from({ length: 8 }, () => mc(['10', '20', '30', '40'], 1)); // fixas, todas "b"
    const free = Array.from({ length: 8 }, (_, i) => mc([`p${i}`, `q${i}`, `r${i}`, `s${i}`], 0));
    const plan = planTargets([...fixed, ...free], 'teste');
    expect(plan.slice(0, 8)).toEqual(Array(8).fill(null));
    const counts = [0, 0, 0, 0];
    for (const t of plan.slice(8)) counts[t!]!++;
    counts[1]! += 8; // fixas em "b"
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(8); // b já tem 8; as livres vão para a, c, d
    expect(counts[1]).toBe(8);
    expect(plan.slice(8).filter((t) => t === 1)).toHaveLength(0);
  });
});

describe('answer-balance: pacote de conteúdo', () => {
  const letters = (xs: { correct: string }[]) => {
    const c: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    for (const x of xs) c[x.correct] = (c[x.correct] ?? 0) + 1;
    return c;
  };
  const lessonMc = (courses: Course[]) => courses.flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.lessons.flatMap((l) => l.exercises)))).filter((e) => e.type === 'multiple_choice') as any[];
  const assessMc = (courses: Course[]) => courses.flatMap((c) => c.assessment.questions).filter((e) => e.type === 'multiple_choice') as any[];

  it('cada posição (a–d) fica entre 20 % e 30 % em exercícios, avaliações, diagnóstico e questões de concurso', () => {
    const sets: Record<string, { correct: string }[]> = {
      exercicios: lessonMc(bundle.courses), avaliacoes: assessMc(bundle.courses), diagnostico: bundle.diagnostic, concurso: bundle.examQuestions,
    };
    for (const [name, xs] of Object.entries(sets)) {
      const c = letters(xs);
      for (const [letter, n] of Object.entries(c)) {
        const share = n / xs.length;
        expect({ name, letter, ok: share >= 0.2 && share <= 0.3, share: Number(share.toFixed(2)) }).toEqual({ name, letter, ok: true, share: Number(share.toFixed(2)) });
      }
    }
  });

  it('nenhuma avaliação com 5+ questões objetivas concentra a mesma letra em mais de 60 %', () => {
    for (const c of bundle.courses) {
      const qs = c.assessment.questions.filter((e) => e.type === 'multiple_choice') as any[];
      if (qs.length < 5) continue;
      const max = Math.max(...Object.values(letters(qs)));
      expect({ curso: c.slug, ok: max / qs.length <= 0.6 }).toEqual({ curso: c.slug, ok: true });
    }
  });

  it('o equilíbrio NÃO altera o conteúdo: mesmas alternativas, mesma alternativa correta (por texto), mesmas perguntas e explicações', () => {
    const pairs: [any, any][] = [
      ...lessonMc(rawBundle.courses).map((r, i) => [r, lessonMc(bundle.courses)[i]] as [any, any]),
      ...assessMc(rawBundle.courses).map((r, i) => [r, assessMc(bundle.courses)[i]] as [any, any]),
      ...rawBundle.diagnostic.map((r, i) => [r, bundle.diagnostic[i]] as [any, any]),
      ...rawBundle.examQuestions.map((r, i) => [r, bundle.examQuestions[i]] as [any, any]),
    ];
    expect(pairs.length).toBeGreaterThan(300);
    for (const [r, b] of pairs) {
      expect(b.explanation).toBe(r.explanation);
      expect([...b.options.map((o: any) => o.text)].sort()).toEqual([...r.options.map((o: any) => o.text)].sort());
      expect(correctText(b)).toBe(correctText(r));
      expect(b.options.map((o: any) => o.id)).toEqual(['a', 'b', 'c', 'd'].slice(0, b.options.length));
    }
  });

  it('é determinístico e idempotente (o seed gerado não muda entre execuções)', () => {
    const again = balanceBundle(rawBundle);
    expect(JSON.stringify(again)).toBe(JSON.stringify(bundle));
    expect(JSON.stringify(balanceBundle(bundle))).toBe(JSON.stringify(bundle));
  });

  it('alternativas em ordem natural (números) continuam na ordem original', () => {
    const raw = rawBundle.examQuestions.filter((q) => isNaturallyOrdered(q.options));
    expect(raw.length).toBeGreaterThan(10);
    for (const q of raw) {
      const b = bundle.examQuestions.find((x) => x.key === q.key)!;
      expect(b.options).toEqual(q.options);
      expect(b.correct).toBe(q.correct);
    }
  });
});
