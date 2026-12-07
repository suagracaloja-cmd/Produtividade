import type { Goal } from '@/types/db';
import { GOAL_OPTIONS } from '@/features/onboarding/goals';
import { DEADLINES, GOAL_CATEGORIES, categoryLabel, daysLeft, deadlineDate, deadlineLabel, deadlineState, groupGoals, summarizeGoals, validateGoalTitle } from '../goals';

const g = (over: Partial<Goal>): Goal => ({ id: Math.random().toString(36).slice(2), title: 'x', description: null, category: 'career', target_date: null, status: 'active', created_at: '2026-01-01T00:00:00Z', ...over });
const TODAY = '2026-12-06';

describe('prazos', () => {
  it('deadlineDate soma dias ao calendário local; sem prazo = null', () => {
    expect(deadlineDate(null, TODAY)).toBeNull();
    expect(deadlineDate(30, TODAY)).toBe('2027-01-05');
    expect(deadlineDate(365, TODAY)).toBe('2027-12-06');
  });
  it('as opções da tela cobrem sem prazo, 30 d, 3 m, 6 m e 1 ano', () => {
    expect(DEADLINES.map((d) => d.days)).toEqual([null, 30, 90, 180, 365]);
  });
  it('daysLeft conta dias de calendário (inclusive virada de mês/ano)', () => {
    expect(daysLeft('2026-12-06', TODAY)).toBe(0);
    expect(daysLeft('2026-12-13', TODAY)).toBe(7);
    expect(daysLeft('2027-01-01', TODAY)).toBe(26);
    expect(daysLeft('2026-12-01', TODAY)).toBe(-5);
  });
  it('deadlineState: só ativas com prazo; ≤ 7 dias = em breve; passado = vencido', () => {
    expect(deadlineState(g({}), TODAY)).toBe('none');
    expect(deadlineState(g({ target_date: '2026-12-20' }), TODAY)).toBe('ok');
    expect(deadlineState(g({ target_date: '2026-12-13' }), TODAY)).toBe('soon');
    expect(deadlineState(g({ target_date: '2026-12-06' }), TODAY)).toBe('soon');
    expect(deadlineState(g({ target_date: '2026-12-05' }), TODAY)).toBe('overdue');
    expect(deadlineState(g({ target_date: '2026-12-05', status: 'achieved' }), TODAY)).toBe('none');
    expect(deadlineState(g({ target_date: '2026-12-05', status: 'paused' }), TODAY)).toBe('none');
  });
  it('deadlineLabel descreve o prazo em português', () => {
    expect(deadlineLabel(g({}), TODAY)).toBeNull();
    expect(deadlineLabel(g({ target_date: '2026-12-07' }), TODAY)).toBe('Faltam 1 dia');
    expect(deadlineLabel(g({ target_date: '2026-12-16' }), TODAY)).toBe('Faltam 10 dias');
    expect(deadlineLabel(g({ target_date: '2026-12-06' }), TODAY)).toBe('Prazo termina hoje');
    expect(deadlineLabel(g({ target_date: '2026-12-04' }), TODAY)).toBe('Prazo vencido há 2 dias');
    expect(deadlineLabel(g({ target_date: '2026-12-05' }), TODAY)).toBe('Prazo vencido há 1 dia');
    expect(deadlineLabel(g({ target_date: '2027-03-09', status: 'achieved' }), TODAY)).toBe('Prazo: 09/03/2027');
  });
});

describe('título e categoria', () => {
  it('validateGoalTitle', () => {
    expect(validateGoalTitle('  ab ')).toMatch(/ao menos 3/);
    expect(validateGoalTitle('Passar no concurso')).toBeNull();
    expect(validateGoalTitle('x'.repeat(161))).toMatch(/160/);
    expect(validateGoalTitle('x'.repeat(160))).toBeNull();
  });
  it('categoryLabel conhece as categorias do onboarding e tem reserva', () => {
    for (const c of ['career', 'language', 'intellectual', 'exam', 'personal']) expect(categoryLabel(c)).not.toBe('Outra');
    expect(categoryLabel('qualquer')).toBe('Outra');
  });
});

describe('agrupamento e resumo', () => {
  const goals = [
    g({ id: 'a', status: 'active', target_date: '2027-03-01', created_at: '2026-02-01T00:00:00Z' }),
    g({ id: 'b', status: 'active', target_date: '2026-12-10', created_at: '2026-01-01T00:00:00Z' }),
    g({ id: 'c', status: 'active', target_date: null, created_at: '2026-06-01T00:00:00Z' }),
    g({ id: 'd', status: 'active', target_date: null, created_at: '2026-08-01T00:00:00Z' }),
    g({ id: 'e', status: 'paused', created_at: '2026-03-01T00:00:00Z' }),
    g({ id: 'f', status: 'achieved', created_at: '2026-04-01T00:00:00Z' }),
    g({ id: 'h', status: 'achieved', target_date: '2026-12-01', created_at: '2026-05-01T00:00:00Z' }),
    g({ id: 'x', status: 'dropped' }),
  ];
  it('ativas: prazo mais próximo primeiro, sem prazo por último (mais recentes antes); desistidas somem', () => {
    const r = groupGoals(goals);
    expect(r.active.map((x) => x.id)).toEqual(['b', 'a', 'd', 'c']);
    expect(r.paused.map((x) => x.id)).toEqual(['e']);
    expect(r.achieved.map((x) => x.id)).toEqual(['h', 'f']);
  });
  it('resumo: contagens, vencidas e percentual de concluídas', () => {
    const s = summarizeGoals([...goals, g({ id: 'v', status: 'active', target_date: '2026-11-30' })], TODAY);
    expect(s).toEqual({ active: 5, paused: 1, achieved: 2, overdue: 1, tracked: 8, achievedPct: 25 });
    expect(summarizeGoals([], TODAY)).toEqual({ active: 0, paused: 0, achieved: 0, overdue: 0, tracked: 0, achievedPct: 0 });
  });
});

describe('categorias', () => {
  it('toda categoria criada no onboarding tem rótulo próprio (nunca cai em "Outra")', () => {
    const known = new Set(GOAL_CATEGORIES.map(([k]) => k));
    for (const o of GOAL_OPTIONS) expect(known.has(o.category)).toBe(true);
  });
  it('categoria desconhecida cai em "Outra"', () => {
    expect(categoryLabel('xyz')).toBe('Outra');
  });
});
