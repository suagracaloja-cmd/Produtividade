import { buildAnswer, describeKey, feedbackTone, selfScoreOf } from '../answers';
import type { Exercise, ExerciseFeedback } from '@/types/db';

const base = { id: 'e', lesson_id: 'l', difficulty: 1, display_order: 1, rubric_json: null } as const;
const mc: Exercise = { ...base, exercise_type: 'multiple_choice', question: 'q', options_json: [{ id: 'a', text: 'Um' }, { id: 'b', text: 'Dois' }] };
const tf: Exercise = { ...base, exercise_type: 'true_false', question: 'q', options_json: null };
const match: Exercise = { ...base, exercise_type: 'matching', question: 'q', options_json: { left: [{ id: '1', text: 'A' }, { id: '2', text: 'B' }], right: [{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }] } };
const ps: Exercise = { ...base, exercise_type: 'problem_solving', question: 'q', options_json: null };
const open: Exercise = { ...base, exercise_type: 'open_response', question: 'q', options_json: null, rubric_json: ['c1', 'c2', 'c3', 'c4'] };
const openNoRubric: Exercise = { ...open, rubric_json: null };

describe('buildAnswer', () => {
  it('múltipla escolha exige seleção', () => {
    expect(buildAnswer(mc, {})).toBeNull();
    expect(buildAnswer(mc, { choice: 'b' })).toEqual({ choice: 'b' });
  });
  it('verdadeiro/falso aceita false', () => {
    expect(buildAnswer(tf, {})).toBeNull();
    expect(buildAnswer(tf, { value: false })).toEqual({ value: false });
  });
  it('associação só envia quando todos os itens têm par', () => {
    expect(buildAnswer(match, { pairs: { '1': 'a' } })).toBeNull();
    expect(buildAnswer(match, { pairs: { '1': 'a', '2': 'b' } })).toEqual({ pairs: { '1': 'a', '2': 'b' } });
  });
  it('resolução de problema ignora espaços e vazio', () => {
    expect(buildAnswer(ps, { text: '   ' })).toBeNull();
    expect(buildAnswer(ps, { text: ' 42 ' })).toEqual({ text: '42' });
  });
  it('aberta: texto mínimo e autoavaliação pela rubrica', () => {
    expect(buildAnswer(open, { text: 'curto', rubric: [0] })).toBeNull();
    expect(buildAnswer(open, { text: 'uma resposta completa', rubric: [0, 1, 2] })).toEqual({ text: 'uma resposta completa', self_score: 0.75 });
    expect(buildAnswer(open, { text: 'uma resposta completa' })).toEqual({ text: 'uma resposta completa', self_score: 0 });
  });
  it('aberta sem rubrica exige escolher autoavaliação', () => {
    expect(buildAnswer(openNoRubric, { text: 'uma resposta completa' })).toBeNull();
    expect(buildAnswer(openNoRubric, { text: 'uma resposta completa', selfScore: 0.5 })).toMatchObject({ self_score: 0.5 });
    expect(selfScoreOf(openNoRubric, {})).toBeNull();
  });
});

describe('describeKey', () => {
  it('traduz o gabarito para texto', () => {
    expect(describeKey(mc, { correct: 'b' })).toBe('Dois');
    expect(describeKey(tf, { correct: false })).toBe('Falso');
    expect(describeKey(match, { pairs: { '1': 'b', '2': 'a' } })).toBe('A → y\nB → x');
    expect(describeKey(ps, { accepted: ['42'] })).toBe('42');
    expect(describeKey(open, 'Resposta-modelo')).toBe('Resposta-modelo');
    expect(describeKey(mc, null)).toBeNull();
  });
});

describe('feedbackTone', () => {
  const f = (p: Partial<ExerciseFeedback>): ExerciseFeedback => ({ attempt_id: 'a', grading_method: 'auto', is_correct: false, score: 0, explanation: '', answer_key: null, ...p });
  it('classifica o resultado', () => {
    expect(feedbackTone(f({ is_correct: true, score: 1 }))).toBe('correct');
    expect(feedbackTone(f({ score: 0.5 }))).toBe('partial');
    expect(feedbackTone(f({ score: 0 }))).toBe('incorrect');
    expect(feedbackTone(f({ grading_method: 'self_assessed', is_correct: null, score: 0.5 }))).toBe('self');
  });
});
