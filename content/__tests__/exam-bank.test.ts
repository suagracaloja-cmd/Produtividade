import { bundle } from '../index';

const qs = bundle.examQuestions;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

describe('banco de questões de concurso (autoria própria)', () => {
  it('tem 91 questões em 6 disciplinas, cada uma com pelo menos 10', () => {
    expect(qs).toHaveLength(91);
    const by = new Map<string, number>();
    for (const q of qs) by.set(q.discipline, (by.get(q.discipline) ?? 0) + 1);
    expect([...by.keys()].sort()).toEqual(['direito_administrativo', 'direito_constitucional', 'informatica', 'matematica', 'portugues', 'raciocinio_logico']);
    for (const [d, n] of by) expect({ d, ok: n >= 10 }).toEqual({ d, ok: true });
  });

  it('todas são de autoria própria; nenhuma se apresenta como prova oficial', () => {
    for (const q of qs) {
      expect(q.source).toBe('authored');
      expect(`${q.statement} ${q.explanation}`).not.toMatch(/\b(CESPE|Cebraspe|FGV|FCC|VUNESP|IBFC|ENEM|prova de \d{4})\b/i);
    }
  });

  it('sem duplicatas: chaves, enunciados e alternativas', () => {
    expect(new Set(qs.map((q) => q.key)).size).toBe(qs.length);
    expect(new Set(qs.map((q) => norm(q.statement))).size).toBe(qs.length);
    // aqui a pontuação importa (há questões de vírgula/crase em que as alternativas só diferem por ela)
    for (const q of qs) expect({ k: q.key, ok: new Set(q.options.map((o) => o.text.trim().toLowerCase())).size === q.options.length }).toEqual({ k: q.key, ok: true });
  });

  it('gabarito existe, há 4 alternativas e a explicação justifica a resposta (≥ 20 caracteres e diferente do enunciado)', () => {
    for (const q of qs) {
      expect(q.options).toHaveLength(4);
      expect(q.options.some((o) => o.id === q.correct)).toBe(true);
      expect({ k: q.key, ok: q.explanation.length >= 20 && norm(q.explanation) !== norm(q.statement) }).toEqual({ k: q.key, ok: true });
    }
  });

  it('sem alternativas que dependem de posição ("todas as anteriores", "nenhuma das acima") e sem letras citadas na explicação', () => {
    for (const q of qs) {
      for (const o of q.options) expect(o.text).not.toMatch(/\b(todas|nenhuma)\s+(as\s+)?(anteriores|acima|alternativas)\b/i);
      expect({ k: q.key, ref: /\b(alternativa|letra|item)\s+\(?[a-d]\)?(?=[\s.,;])/i.test(q.explanation) }).toEqual({ k: q.key, ref: false });
    }
  });

  it('quando o comando da questão é negativo ("Qual … NÃO …", "EXCETO"), a negação vem em maiúsculas — evita pegadinha por leitura apressada', () => {
    for (const q of qs) {
      expect({ k: q.key, exceto: /\bexceto\b/.test(q.statement) }).toEqual({ k: q.key, exceto: false });
      expect({ k: q.key, naoMinusculo: /^(qual|quais|assinale)\b[^?:]*\bnão\b/i.test(q.statement) && !/\bNÃO\b/.test(q.statement) }).toEqual({ k: q.key, naoMinusculo: false });
    }
  });

  it('a alternativa correta não é sistematicamente a mais longa (≤ 40 % das questões)', () => {
    let longest = 0;
    for (const q of qs) {
      const lens = q.options.map((o) => o.text.length);
      const max = Math.max(...lens);
      const correct = q.options.find((o) => o.id === q.correct)!;
      if (correct.text.length === max && lens.filter((l) => l === max).length === 1) longest++;
    }
    expect(longest / qs.length).toBeLessThanOrEqual(0.4);
  });
});
