import { GOAL_OPTIONS, prioritiesFromGoals } from '../goals';
import { DEFAULT_PRIORITIES } from '@/features/planner/planner';

describe('prioritiesFromGoals', () => {
  it('sem objetivos mantém o padrão com carreira em primeiro', () => {
    const p = prioritiesFromGoals([]);
    expect(p).toEqual(DEFAULT_PRIORITIES);
    expect(p.backend).toBeGreaterThan(p.politics!);
  });
  it('reforça academias dos objetivos escolhidos', () => {
    const p = prioritiesFromGoals(['english']);
    expect(p.english).toBe(DEFAULT_PRIORITIES.english! + 30);
    expect(p.backend).toBe(DEFAULT_PRIORITIES.backend);
  });
  it('ignora ids desconhecidos e não altera o padrão', () => {
    prioritiesFromGoals(['nada']);
    expect(DEFAULT_PRIORITIES.english).toBe(20);
  });
  it('todo objetivo referencia somente academias existentes', () => {
    const valid = Object.keys(DEFAULT_PRIORITIES);
    for (const g of GOAL_OPTIONS) for (const k of Object.keys(g.boosts)) expect(valid).toContain(k);
  });
});
