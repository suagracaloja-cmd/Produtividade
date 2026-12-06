import { bundle } from '../index';

/**
 * Qualidade das avaliações finais: a avaliação deve medir o mesmo objetivo de outra forma, e não repetir a pergunta que a pessoa
 * já viu (com gabarito e explicação) nas aulas. Variações paramétricas (mesmo tipo de conta com outros números) são aceitas.
 */
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const words = (s: string) => new Set(norm(s).split(' ').filter((w) => w.length > 3));
const jaccard = (a: Set<string>, b: Set<string>) => {
  let i = 0;
  for (const x of a) if (b.has(x)) i++;
  return i / (a.size + b.size - i || 1);
};

type Item = { where: string; question: string; answer: string; type: string };
const answerOf = (e: any): string => (e.type === 'multiple_choice' ? e.options.find((o: any) => o.id === e.correct).text : String(e.correct));

function itemsOf(course: (typeof bundle.courses)[number]) {
  const lesson: Item[] = [];
  for (const u of course.units) for (const m of u.modules) for (const l of m.lessons) {
    l.exercises.forEach((e: any, i) => { if (e.type === 'multiple_choice' || e.type === 'true_false') lesson.push({ where: `${l.slug}#${i}`, question: e.question, answer: answerOf(e), type: e.type }); });
  }
  const assess: Item[] = [];
  course.assessment.questions.forEach((e: any, i) => { if (e.type === 'multiple_choice' || e.type === 'true_false') assess.push({ where: `assessment#${i}`, question: e.question, answer: answerOf(e), type: e.type }); });
  return { lesson, assess };
}

describe('avaliações finais não repetem as perguntas das aulas', () => {
  it('nenhuma pergunta objetiva da avaliação é idêntica a uma das aulas do mesmo curso, nem repete a mesma pergunta com a mesma resposta', () => {
    const problems: string[] = [];
    for (const c of bundle.courses) {
      const { lesson, assess } = itemsOf(c);
      for (const a of assess) {
        for (const l of lesson) {
          const sim = jaccard(words(a.question), words(l.question));
          const sameQuestion = norm(a.question) === norm(l.question);
          const sameConcept = sim >= 0.6 && norm(a.answer) === norm(l.answer) && a.type === l.type;
          if (sameQuestion || sameConcept) problems.push(`${c.slug}: ${a.where} repete ${l.where} — «${a.question.slice(0, 70)}»`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('dentro de uma avaliação não há duas perguntas idênticas', () => {
    for (const c of bundle.courses) {
      const qs = c.assessment.questions.map((q: any) => norm(q.question));
      expect({ curso: c.slug, repetidas: qs.length - new Set(qs).size }).toEqual({ curso: c.slug, repetidas: 0 });
    }
  });

  it('nas aulas de Ciência Política não há duas perguntas objetivas idênticas entre cursos (cada nível traz conteúdo novo)', () => {
    const seen = new Map<string, string>();
    const problems: string[] = [];
    for (const c of bundle.courses.filter((x) => x.academy === 'politics')) {
      const { lesson, assess } = itemsOf(c);
      for (const it of [...lesson, ...assess]) {
        const k = norm(it.question);
        const prev = seen.get(k);
        if (prev && !prev.startsWith(c.slug)) problems.push(`${c.slug}/${it.where} repete ${prev}`);
        seen.set(k, `${c.slug}/${it.where}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
