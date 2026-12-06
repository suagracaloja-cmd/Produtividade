import { buildSession, daysUntil, seededRandom, shuffle, summarizeSession } from '../session';
import { examTargetSchema, subjectSchema } from '../schemas';
import type { ExamQuestion } from '@/types/db';

const q = (id: string, d: string): ExamQuestion => ({ id, discipline_key: d, topic: 't', statement: 'enunciado de teste', options_json: [], exam_board: null, source_type: 'authored', difficulty: 1 });

describe('sessão de questões', () => {
  const pool = [...'abcdef'].map((x) => q(`p${x}`, 'portugues')).concat([...'abc'].map((x) => q(`m${x}`, 'matematica')), [q('i1', 'informatica')]);

  it('shuffle preserva os elementos e é reproduzível com semente', () => {
    const a = shuffle([1, 2, 3, 4, 5, 6], seededRandom(7));
    expect([...a].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    expect(shuffle([1, 2, 3, 4, 5, 6], seededRandom(7))).toEqual(a);
  });
  it('buildSession respeita a contagem, não repete questões e equilibra disciplinas', () => {
    const s = buildSession(pool, 6, seededRandom(1));
    expect(s).toHaveLength(6);
    expect(new Set(s.map((x) => x.id)).size).toBe(6);
    const disciplines = s.map((x) => x.discipline_key);
    expect(new Set(disciplines).size).toBe(3);                      // as 3 disciplinas aparecem, mesmo com banco desigual
    expect(disciplines.filter((d) => d === 'portugues').length).toBeLessThanOrEqual(3);
  });
  it('pede mais do que existe → devolve todas; banco vazio → vazio', () => {
    expect(buildSession(pool, 99, seededRandom(2))).toHaveLength(pool.length);
    expect(buildSession([], 5)).toEqual([]);
  });
  it('summarizeSession calcula acertos por disciplina, da mais fraca para a mais forte', () => {
    const s = summarizeSession([
      { questionId: '1', discipline: 'portugues', selected: 'a', correct: true },
      { questionId: '2', discipline: 'portugues', selected: 'b', correct: true },
      { questionId: '3', discipline: 'matematica', selected: 'c', correct: false },
    ]);
    expect(s).toMatchObject({ total: 3, correct: 2 });
    expect(s.accuracy).toBeCloseTo(2 / 3);
    expect(s.byDiscipline[0]).toMatchObject({ discipline: 'matematica', accuracy: 0 });
    expect(summarizeSession([])).toMatchObject({ total: 0, accuracy: 0, byDiscipline: [] });
  });
  it('daysUntil conta dias inteiros sem erro de fuso/horário de verão', () => {
    expect(daysUntil('2027-03-21', '2027-03-11')).toBe(10);
    expect(daysUntil('2027-03-01', '2027-03-11')).toBe(-10);
    expect(daysUntil('2027-11-01', '2027-10-30')).toBe(2);
    expect(daysUntil(null, '2027-03-11')).toBeNull();
  });
});

describe('validação de concurso e matéria', () => {
  it('aceita o mínimo e normaliza vazios', () => {
    const r = examTargetSchema.safeParse({ title: ' Concurso X ', institution: '', exam_date: '', notice_url: '' });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data).toMatchObject({ title: 'Concurso X', institution: undefined, exam_date: undefined, notice_url: undefined });
  });
  it('rejeita título curto, data inexistente e link não-http', () => {
    expect(examTargetSchema.safeParse({ title: 'ab' }).success).toBe(false);
    expect(examTargetSchema.safeParse({ title: 'Concurso', exam_date: '2027-02-30' }).success).toBe(false);
    expect(examTargetSchema.safeParse({ title: 'Concurso', exam_date: '21/03/2027' }).success).toBe(false);
    expect(examTargetSchema.safeParse({ title: 'Concurso', notice_url: 'javascript:alert(1)' }).success).toBe(false);
    expect(examTargetSchema.safeParse({ title: 'Concurso', notice_url: 'https://banca.test/edital.pdf' }).success).toBe(true);
  });
  it('subjectSchema exige nome', () => {
    expect(subjectSchema.safeParse({ name: 'a' }).success).toBe(false);
    expect(subjectSchema.safeParse({ name: 'Português', discipline_key: 'portugues' }).success).toBe(true);
  });
});
