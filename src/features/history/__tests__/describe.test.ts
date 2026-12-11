import { describeEvent, groupByDay } from '../describe';
import type { HistoryEvent } from '@/types/db';

const ev = (kind: HistoryEvent['kind'], occurred_at: string, detail: Record<string, unknown> = {}, title = 'Aula X'): HistoryEvent =>
  ({ kind, occurred_at, ref_id: 'r', course_id: 'c', title, detail });

describe('describeEvent', () => {
  it('aula concluída mostra o tempo de estudo', () => {
    expect(describeEvent(ev('lesson_completed', '2026-12-01T10:00:00Z', { minutes: 75 }))).toMatchObject({ label: 'Aula concluída', tone: 'success', subtitle: '1 h 15 min de estudo' });
  });
  it('exercício: acerto, erro e autoavaliação têm rótulos próprios e nunca punem', () => {
    expect(describeEvent(ev('exercise', '2026-12-01T10:00:00Z', { is_correct: true, score: 1 }))).toMatchObject({ label: 'Exercício acertado', subtitle: '100%' });
    const wrong = describeEvent(ev('exercise', '2026-12-01T10:00:00Z', { is_correct: false, score: 0 }));
    expect(wrong).toMatchObject({ label: 'Exercício para revisar', tone: 'warning' });
    expect(JSON.stringify(wrong)).not.toMatch(/errou|falha|erro/i);
    expect(describeEvent(ev('exercise', '2026-12-01T10:00:00Z', { is_correct: null, score: 0.75 }))).toMatchObject({ label: 'Exercício autoavaliado', subtitle: 'Autoavaliação 75%' });
  });
  it('revisão espaçada usa o título "Revisão espaçada"', () => {
    expect(describeEvent(ev('exercise', '2026-12-01T10:00:00Z', { is_correct: true, score: 1, context: 'review' })).title).toBe('Revisão espaçada');
  });
  it('avaliação aprovada ou para rever; sessão de estudo em minutos (mínimo 1)', () => {
    expect(describeEvent(ev('assessment', '2026-12-01T10:00:00Z', { passed: true, score: 0.85 }))).toMatchObject({ label: 'Avaliação aprovada', subtitle: '85%' });
    expect(describeEvent(ev('assessment', '2026-12-01T10:00:00Z', { passed: false, score: 0.4 })).tone).toBe('warning');
    expect(describeEvent(ev('study_session', '2026-12-01T10:00:00Z', { seconds: 1800 }, 'Leitura')).subtitle).toBe('30 min');
    expect(describeEvent(ev('study_session', '2026-12-01T10:00:00Z', { seconds: 20 }, 'Leitura')).subtitle).toBe('1 min');
  });
});

describe('groupByDay', () => {
  const now = new Date(2026, 11, 6, 15, 0, 0); // 06/12/2026 local
  const at = (d: number, h: number) => new Date(2026, 11, d, h, 0, 0).toISOString();
  it('agrupa por dia local, preservando a ordem, com Hoje/Ontem', () => {
    const groups = groupByDay([ev('exercise', at(6, 14)), ev('exercise', at(6, 9)), ev('lesson_completed', at(5, 20)), ev('assessment', at(1, 8))], now);
    expect(groups.map((g) => [g.label, g.items.length])).toEqual([['Hoje', 2], ['Ontem', 1], ['terça-feira, 1 de dezembro', 1]]);
  });
  it('lista vazia → nenhum grupo', () => {
    expect(groupByDay([], now)).toEqual([]);
  });
});
