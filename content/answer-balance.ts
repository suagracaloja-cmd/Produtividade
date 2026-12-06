import type { ContentBundle } from './validate';
import type { Course } from './types';

/**
 * Equilíbrio dos gabaritos de múltipla escolha.
 *
 * Problema detectado na revisão: na autoria humana a alternativa correta tende a ficar na posição "b"
 * (antes do equilíbrio: 64 % dos exercícios de aula, 51 % das avaliações, 70 % do diagnóstico, 65 % das questões de concurso).
 * Quem sempre marca "b" acertaria muito mais do que o acaso — o que contamina a evidência de aprendizado.
 *
 * Solução: a autoria continua livre (o gabarito escrito no código pode ser qualquer um); no empacotamento, a alternativa correta
 * é movida para uma posição-alvo **determinística** (mesma entrada → mesma saída, sem aleatoriedade em tempo de execução),
 * calculada para que o total de cada posição fique uniforme (e embaralhada com semente fixa, sem padrão previsível). As demais alternativas mantêm a ordem relativa.
 *
 * Ficam FIXAS as questões cujas alternativas têm ordem natural (valores numéricos ou por extenso em ordem crescente/decrescente),
 * porque embaralhá-las confunde quem lê ("R$ 20, R$ 22, R$ 24, R$ 26").
 */

export interface McLike {
  options: { id: string; text: string }[];
  correct: string;
}

// ---------------------------------------------------------------- utilidades determinísticas
function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Permutação de 0..n-1 (Fisher–Yates) determinada só pela semente. */
export function permutationFor(seed: string, n: number): number[] {
  const rnd = mulberry32(fnv1a(seed));
  const p = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [p[i], p[j]] = [p[j]!, p[i]!];
  }
  return p;
}

// ---------------------------------------------------------------- ordem natural das alternativas
const WORDS: Record<string, number> = {
  um: 1, uma: 1, dois: 2, duas: 2, três: 3, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12,
  treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30,
  quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100,
};

/** Primeiro valor numérico do texto: "R$ 2.080,00", "30 dias", "1/3", "20%" ou número por extenso ("Quatro anos"). */
export function leadingValue(text: string): number | null {
  const frac = /(\d+)\s*\/\s*(\d+)/.exec(text);
  const num = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?|\d+\.\d+/.exec(text);
  if (frac && (!num || frac.index <= num.index)) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  if (num) {
    const raw = num[0];
    const normalized = /^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(raw) ? raw.replace(/\./g, '').replace(',', '.') : raw.replace(',', '.');
    const v = Number(normalized);
    return Number.isFinite(v) ? v : null;
  }
  for (const w of text.toLowerCase().split(/[^a-zçãõéêíóúà]+/)) if (w in WORDS) return WORDS[w]!;
  return null;
}

/** Verdadeiro se as alternativas formam uma sequência estritamente crescente ou decrescente de valores (ordem natural → não embaralhar). */
export function isNaturallyOrdered(options: { text: string }[]): boolean {
  const v = options.map((o) => leadingValue(o.text));
  if (v.some((x) => x == null)) return false;
  const n = v as number[];
  let up = true, down = true;
  for (let i = 1; i < n.length; i++) {
    if (!(n[i]! > n[i - 1]!)) up = false;
    if (!(n[i]! < n[i - 1]!)) down = false;
  }
  return up || down;
}

// ---------------------------------------------------------------- reposicionamento
/** Move a alternativa correta para `target` mantendo a ordem relativa das demais e renomeando os ids (a, b, c, …). */
export function placeCorrect<T extends McLike>(item: T, target: number): T {
  const idx = item.options.findIndex((o) => o.id === item.correct);
  if (idx < 0) throw new Error(`gabarito "${item.correct}" não existe entre as alternativas`);
  const t = Math.max(0, Math.min(target, item.options.length - 1));
  const others = item.options.filter((_, i) => i !== idx);
  const ordered = [...others.slice(0, t), item.options[idx]!, ...others.slice(t)];
  const options = ordered.map((o, i) => ({ ...o, id: String.fromCharCode(97 + i) }));
  return { ...item, options, correct: String.fromCharCode(97 + t) };
}

/**
 * Plano de posições-alvo para um conjunto de itens (mesma "pool"): `null` = item fixo (ordem natural ou poucas alternativas).
 * Os itens fixos já ocupam posições (em geral "b"/"c", pois quem escreve alternativas numéricas costuma pôr a certa no meio);
 * as posições dos demais são escolhidas para COMPENSAR isso e deixar o total o mais uniforme possível. A ordem em que as
 * posições aparecem é um embaralhamento determinístico (semente fixa), para não formar padrão previsível (a, b, c, d, a, b…).
 */
export function planTargets(items: McLike[], seed: string): (number | null)[] {
  const plan: (number | null)[] = items.map(() => null);
  const sizes = [...new Set(items.map((i) => i.options.length))].filter((n) => n >= 3);
  for (const n of sizes) {
    const counts = Array<number>(n).fill(0);
    const free: number[] = [];
    items.forEach((it, i) => {
      if (it.options.length !== n) return;
      if (isNaturallyOrdered(it.options)) counts[it.options.findIndex((o) => o.id === it.correct)]!++;
      else free.push(i);
    });
    // desempate entre posições com a mesma contagem: ordem sorteada pela semente (senão as sobras iriam sempre para "a")
    const rank = permutationFor(`${seed}:${n}:tie`, n);
    const slots: number[] = [];
    for (let k = 0; k < free.length; k++) {
      let best = 0;
      for (let l = 1; l < n; l++) {
        if (counts[l]! < counts[best]! || (counts[l] === counts[best] && rank[l]! < rank[best]!)) best = l;
      }
      slots.push(best);
      counts[best]!++;
    }
    const order = permutationFor(`${seed}:${n}:order`, slots.length);
    free.forEach((itemIndex, k) => { plan[itemIndex] = slots[order[k]!]!; });
  }
  return plan;
}

type Mc = Course['units'][number]['modules'][number]['lessons'][number]['exercises'][number];
type McExercise = Extract<Mc, { type: 'multiple_choice' }>;
const isMc = (e: Mc): e is McExercise => e.type === 'multiple_choice';

/**
 * Equilibra os gabaritos de múltipla escolha curso a curso (exercícios de aula e avaliação final, cada um num conjunto próprio):
 * assim cada curso/avaliação tem as posições bem distribuídas, e o total fica uniforme porque o desempate é sorteado por semente.
 */
export function balanceCourses(courses: Course[]): Course[] {
  return courses.map((c) => {
    const lessonMc: McLike[] = [];
    for (const u of c.units) for (const m of u.modules) for (const l of m.lessons) for (const e of l.exercises) if (isMc(e)) lessonMc.push(e);
    const assessMc = c.assessment.questions.filter(isMc) as McLike[];
    const lessonPlan = planTargets(lessonMc, `exercise:${c.slug}`);
    const assessPlan = planTargets(assessMc, `assessment:${c.slug}`);
    let li = 0, ai = 0;
    const place = <T extends McLike>(item: T, plan: (number | null)[], i: number): T => (plan[i] == null ? item : placeCorrect(item, plan[i]!));
    return {
      ...c,
      units: c.units.map((u) => ({
        ...u,
        modules: u.modules.map((m) => ({
          ...m,
          lessons: m.lessons.map((l) => ({
            ...l,
            exercises: l.exercises.map((e) => (isMc(e) ? place(e, lessonPlan, li++) : e)),
          })),
        })),
      })),
      assessment: {
        ...c.assessment,
        questions: c.assessment.questions.map((e) => (isMc(e) ? place(e, assessPlan, ai++) : e)),
      },
    };
  });
}

export function balanceBundle(raw: ContentBundle): ContentBundle {
  const apply = <T extends McLike>(items: T[], seed: string): T[] => {
    const plan = planTargets(items, seed);
    return items.map((it, i) => (plan[i] == null ? it : placeCorrect(it, plan[i]!)));
  };
  return {
    ...raw,
    courses: balanceCourses(raw.courses),
    diagnostic: apply(raw.diagnostic, 'diagnostic'),
    examQuestions: apply(raw.examQuestions, 'exam'),
  };
}
