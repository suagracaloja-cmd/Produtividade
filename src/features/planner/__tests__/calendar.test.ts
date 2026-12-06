import { monthGrid, monthRange, shiftMonth, summarizeByDate, weekDates } from '../calendar';

describe('calendário do planejador', () => {
  it('weekDates devolve domingo..sábado da semana da data', () => {
    expect(weekDates('2026-12-09')).toEqual(['2026-12-06', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12']);
    expect(weekDates('2026-12-06')[0]).toBe('2026-12-06');           // domingo é o início
    expect(weekDates('2027-01-01')).toContain('2026-12-31');          // atravessa o ano
  });
  it('monthGrid alinha o dia 1 ao dia da semana certo e completa semanas', () => {
    const g = monthGrid(2026, 11);                                    // dezembro/2026 começa numa terça
    expect(g[0]!.slice(0, 3)).toEqual([null, null, '2026-12-01']);
    expect(g.every((w) => w.length === 7)).toBe(true);
    expect(g.flat().filter(Boolean)).toHaveLength(31);
    expect(g.flat().filter(Boolean)[30]).toBe('2026-12-31');
  });
  it('fevereiro bissexto tem 29 dias', () => {
    expect(monthGrid(2028, 1).flat().filter(Boolean)).toHaveLength(29);
    expect(monthRange(2028, 1)).toEqual({ from: '2028-02-01', to: '2028-02-29' });
  });
  it('shiftMonth vira o ano para frente e para trás', () => {
    expect(shiftMonth(2026, 11, 1)).toEqual({ year: 2027, month0: 0 });
    expect(shiftMonth(2027, 0, -1)).toEqual({ year: 2026, month0: 11 });
  });
  it('summarizeByDate soma carga e feitas, ignorando tarefas ignoradas', () => {
    const s = summarizeByDate([
      { scheduled_date: '2026-12-07', status: 'planned', estimated_minutes: 30 },
      { scheduled_date: '2026-12-07', status: 'done', estimated_minutes: 20 },
      { scheduled_date: '2026-12-07', status: 'skipped', estimated_minutes: 99 },
      { scheduled_date: '2026-12-08', status: 'planned', estimated_minutes: 15 },
    ]);
    expect(s['2026-12-07']).toEqual({ total: 2, done: 1, plannedMinutes: 50, doneMinutes: 20 });
    expect(s['2026-12-08']!.total).toBe(1);
  });
});
