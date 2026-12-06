import { habitWeek, lastSevenDays, weekMessage } from '../week';

describe('semana dos hábitos (sem culpa)', () => {
  const habit = { id: 'h1', cadence: 'daily' as const, target_per_period: 5 };
  it('lastSevenDays termina hoje e atravessa mês/ano', () => {
    expect(lastSevenDays('2027-01-03')).toEqual(['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']);
  });
  it('conta apenas check-ins do hábito dentro dos 7 dias', () => {
    const w = habitWeek(habit, [
      { habit_id: 'h1', checkin_date: '2027-01-03' }, { habit_id: 'h1', checkin_date: '2027-01-01' },
      { habit_id: 'h1', checkin_date: '2026-12-20' },                // fora da janela
      { habit_id: 'outro', checkin_date: '2027-01-02' },             // outro hábito
    ], '2027-01-03');
    expect(w.doneCount).toBe(2);
    expect(w.metTarget).toBe(false);
    expect(w.days.filter((d) => d.done).map((d) => d.date)).toEqual(['2027-01-01', '2027-01-03']);
  });
  it('meta atingida e mensagens acolhedoras, sem cobrança', () => {
    const all = lastSevenDays('2027-01-03').slice(0, 5).map((d) => ({ habit_id: 'h1', checkin_date: d }));
    expect(habitWeek(habit, all, '2027-01-03').metTarget).toBe(true);
    expect(weekMessage(habitWeek(habit, [], '2027-01-03'))).toMatch(/recomeço leve/);
    expect(weekMessage(habitWeek(habit, all.slice(0, 2), '2027-01-03'))).toMatch(/Cada dia conta/);
    for (const m of [weekMessage(habitWeek(habit, [], '2027-01-03')), weekMessage(habitWeek(habit, all, '2027-01-03'))]) expect(m).not.toMatch(/falhou|perdeu|quebr|culpa|punição/i);
  });
});
