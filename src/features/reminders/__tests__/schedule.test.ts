import { DEFAULT_REMINDER_MINUTES, REMINDER_TIMES, clockLabel, planReminders, reminderContent } from '../schedule';

describe('planReminders', () => {
  it('um lembrete semanal por dia de estudo (0=domingo vira weekday 1)', () => {
    expect(planReminders({ enabled: true, studyDays: [1, 3, 0], reminderMinutes: 20 * 60 })).toEqual([
      { weekday: 1, hour: 20, minute: 0 },
      { weekday: 2, hour: 20, minute: 0 },
      { weekday: 4, hour: 20, minute: 0 },
    ]);
  });
  it('desativado ou sem dias: nenhum lembrete', () => {
    expect(planReminders({ enabled: false, studyDays: [1, 2], reminderMinutes: 600 })).toEqual([]);
    expect(planReminders({ enabled: true, studyDays: [], reminderMinutes: 600 })).toEqual([]);
  });
  it('horário com minutos (21:30) e limites 00:00 / 23:59', () => {
    expect(planReminders({ enabled: true, studyDays: [6], reminderMinutes: 21 * 60 + 30 })).toEqual([{ weekday: 7, hour: 21, minute: 30 }]);
    expect(planReminders({ enabled: true, studyDays: [2], reminderMinutes: 0 })[0]).toMatchObject({ hour: 0, minute: 0 });
    expect(planReminders({ enabled: true, studyDays: [2], reminderMinutes: 1439 })[0]).toMatchObject({ hour: 23, minute: 59 });
  });
  it('ignora dias inválidos e repetidos; força o horário para dentro do dia', () => {
    expect(planReminders({ enabled: true, studyDays: [1, 1, 9, -1, 2.5, 3], reminderMinutes: 5000 }).map((s) => s.weekday)).toEqual([2, 4]);
    expect(planReminders({ enabled: true, studyDays: [1], reminderMinutes: 5000 })[0]).toMatchObject({ hour: 23, minute: 59 });
    expect(planReminders({ enabled: true, studyDays: [1], reminderMinutes: Number.NaN })[0]).toMatchObject({ hour: 20, minute: 0 });
  });
});

describe('textos e horários', () => {
  it('clockLabel', () => {
    expect(clockLabel(0)).toBe('00:00');
    expect(clockLabel(7 * 60)).toBe('07:00');
    expect(clockLabel(21 * 60 + 30)).toBe('21:30');
  });
  it('o padrão (20:00) está entre os horários oferecidos', () => {
    expect(REMINDER_TIMES).toContain(DEFAULT_REMINDER_MINUTES);
  });
  it('conteúdo genérico, sem dados pessoais', () => {
    expect(reminderContent(45)).toEqual({ title: 'Hora de estudar', body: 'Separe 45 min para o seu plano de hoje no OLVE.' });
    expect(reminderContent(0).body).toMatch(/plano de hoje/);
  });
});
