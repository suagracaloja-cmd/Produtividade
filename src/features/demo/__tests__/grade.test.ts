import { bundle } from '@content/index';
import type { Exercise } from '@content/types';
import { gradeLocal, isAutoExercise, normalizeAnswer, requiredCorrect, scoreAnswer } from '../grade';
import { lessonsOf, toCardExercise } from '../catalog';

const all: Exercise[] = bundle.courses.flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.lessons.flatMap((l) => l.exercises))));

/** Resposta certa e uma errada, derivadas do próprio gabarito do conteúdo. */
function rightAndWrong(ex: Exercise): { right: Record<string, unknown>; wrong: Record<string, unknown> } {
  switch (ex.type) {
    case 'multiple_choice': return { right: { choice: ex.correct }, wrong: { choice: ex.options.find((o) => o.id !== ex.correct)!.id } };
    case 'true_false': return { right: { value: ex.correct }, wrong: { value: !ex.correct } };
    case 'matching': {
      const wrongPairs = Object.fromEntries(Object.keys(ex.pairs).map((k) => [k, '__nada__']));
      return { right: { pairs: ex.pairs }, wrong: { pairs: wrongPairs } };
    }
    case 'problem_solving': return { right: { text: ex.accepted[0] }, wrong: { text: 'resposta-que-ninguem-aceita-xyz' } };
    default: throw new Error('não auto-corrigível');
  }
}

describe('correção local do modo demonstração × conteúdo real', () => {
  const auto = all.filter(isAutoExercise);

  it('há exercícios auto-corrigíveis para testar', () => {
    expect(auto.length).toBeGreaterThan(300);
  });
  it('a resposta do gabarito vale 1 e uma resposta errada vale 0, em TODOS os exercícios do conteúdo', () => {
    const problems: string[] = [];
    for (const ex of auto) {
      const { right, wrong } = rightAndWrong(ex);
      if (scoreAnswer(ex, right) !== 1) problems.push(`certa≠1: ${ex.type} ${ex.question.slice(0, 50)}`);
      if (scoreAnswer(ex, wrong) !== 0) problems.push(`errada≠0: ${ex.type} ${ex.question.slice(0, 50)}`);
    }
    expect(problems).toEqual([]);
  });
  it('feedback no formato do app: acerto, erro e gabarito legível', () => {
    const ex = auto.find((e) => e.type === 'multiple_choice')!;
    const { right, wrong } = rightAndWrong(ex);
    expect(gradeLocal(ex, right)).toMatchObject({ grading_method: 'auto', is_correct: true, score: 1 });
    const f = gradeLocal(ex, wrong);
    expect(f).toMatchObject({ is_correct: false, score: 0 });
    expect(f.answer_key).toEqual({ correct: (ex as Extract<Exercise, { type: 'multiple_choice' }>).correct });
    expect(f.explanation.length).toBeGreaterThan(10);
  });
  it('exercícios abertos são autoavaliados e devolvem a resposta-modelo', () => {
    const open = all.find((e) => e.type === 'open_response' || e.type === 'case_study' || e.type === 'project');
    if (!open) return;
    const f = gradeLocal(open, { text: 'minha resposta', self_score: 0.5 });
    expect(f).toMatchObject({ grading_method: 'self_assessed', is_correct: null, score: 0.5 });
    expect(typeof f.answer_key).toBe('string');
  });
  it('nenhum dado do gabarito vaza para o exercício que o cartão recebe', () => {
    const json = JSON.stringify(bundle.courses.flatMap((c) => lessonsOf(c).flatMap((l) => l.lesson.exercises.map((e, i) => toCardExercise(l.key, e, i)))));
    expect(json).not.toMatch(/"correct"|"accepted"|"pairs"|modelAnswer|"explanation"/);
  });
});

describe('regras espelhadas do servidor', () => {
  const num = { type: 'problem_solving', question: 'quanto é?', accepted: ['3.5'], numeric: true, tolerance: 0.01, explanation: 'x'.repeat(30), difficulty: 1 } as Exercise;
  const txt = { type: 'problem_solving', question: 'qual o termo?', accepted: ['Clean Code'], explanation: 'x'.repeat(30), difficulty: 1 } as Exercise;
  it('texto: ignora caixa e espaços repetidos', () => {
    expect(normalizeAnswer('  Clean   CODE ')).toBe('clean code');
    expect(scoreAnswer(txt, { text: '  clean   code ' })).toBe(1);
    expect(scoreAnswer(txt, { text: 'clean' })).toBe(0);
    expect(scoreAnswer(txt, { text: '' })).toBe(0);
  });
  it('numérico: aceita vírgula decimal, respeita tolerância e rejeita lixo', () => {
    expect(scoreAnswer(num, { text: '3,5' })).toBe(1);
    expect(scoreAnswer(num, { text: '3.505' })).toBe(1);
    expect(scoreAnswer(num, { text: '3.6' })).toBe(0);
    expect(scoreAnswer(num, { text: 'três' })).toBe(0);
  });
  it('associação tem nota parcial', () => {
    const m = { type: 'matching', question: 'associe os itens', left: [{ id: '1', text: 'a' }, { id: '2', text: 'b' }], right: [{ id: 'x', text: 'X' }, { id: 'y', text: 'Y' }], pairs: { '1': 'x', '2': 'y' }, explanation: 'x'.repeat(30), difficulty: 1 } as Exercise;
    expect(scoreAnswer(m, { pairs: { '1': 'x', '2': 'x' } })).toBe(0.5);
  });
  it('conclusão da aula: 60% dos auto-corrigíveis, arredondando para cima (mesma regra de complete_lesson)', () => {
    expect([requiredCorrect(1), requiredCorrect(3), requiredCorrect(4), requiredCorrect(5)]).toEqual([1, 2, 3, 3]);
  });
  it('resposta ausente ou malformada vale 0', () => {
    expect(scoreAnswer(txt, null)).toBe(0);
    expect(scoreAnswer(txt, undefined)).toBe(0);
  });
});
