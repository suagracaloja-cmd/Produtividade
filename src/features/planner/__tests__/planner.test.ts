import { DEFAULT_PRIORITIES, LessonCandidate, isStudyDay, minutesLeftToday, nextStudyDays, planDay, rebalanceDay, suggestForToday } from '../planner';

const cand = (category: string, i: number, minutes = 12): LessonCandidate => ({ lessonId: `${category}-l${i}`, courseId: `${category}-c`, title: `${category} aula ${i}`, courseTitle: category, category, minutes });
const all = [...['backend', 'english', 'communication', 'corporate', 'intellectual'].flatMap((c) => [1, 2, 3, 4].map((i) => cand(c, i)))];
const total = (t: { estimated_minutes: number }[]) => t.reduce((s, x) => s + x.estimated_minutes, 0);

describe('planDay', () => {
  it('nunca ultrapassa a disponibilidade informada', () => {
    for (const available of [15, 30, 45, 60, 90, 180]) {
      const tasks = planDay({ date: '2026-12-07', availableMinutes: available, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 3, alreadyPlannedMinutes: 0 });
      expect(total(tasks)).toBeLessThanOrEqual(available);
    }
  });
  it('desconta o que já está planejado e não sugere nada com menos de 10 min livres', () => {
    expect(planDay({ date: '2026-12-07', availableMinutes: 60, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 0, alreadyPlannedMinutes: 55 })).toEqual([]);
    const tasks = planDay({ date: '2026-12-07', availableMinutes: 60, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 0, alreadyPlannedMinutes: 30 });
    expect(total(tasks)).toBeLessThanOrEqual(30);
  });
  it('carreira primeiro: categoria de maior peso recebe mais minutos que a de menor peso', () => {
    const tasks = planDay({ date: '2026-12-07', availableMinutes: 120, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 0, alreadyPlannedMinutes: 0 });
    const by = (c: string) => total(tasks.filter((t) => t.category === c));
    expect(by('backend')).toBeGreaterThanOrEqual(by('english'));
    expect(by('backend')).toBeGreaterThan(by('intellectual'));
  });
  it('revisões vêm primeiro e ocupam no máximo 25% do tempo', () => {
    const tasks = planDay({ date: '2026-12-07', availableMinutes: 60, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 40, alreadyPlannedMinutes: 0 });
    expect(tasks[0]!.category).toBe('review');
    expect(tasks[0]!.estimated_minutes).toBeLessThanOrEqual(15);
  });
  it('respeita prioridades zeradas (categoria desativada pelo usuário não aparece)', () => {
    const tasks = planDay({ date: '2026-12-07', availableMinutes: 120, priorities: { ...DEFAULT_PRIORITIES, backend: 0 }, candidates: all, reviewsDue: 0, alreadyPlannedMinutes: 0 });
    expect(tasks.some((t) => t.category === 'backend')).toBe(false);
  });
  it('sem candidatos nem revisões, não inventa tarefas', () => {
    expect(planDay({ date: '2026-12-07', availableMinutes: 60, priorities: DEFAULT_PRIORITIES, candidates: [], reviewsDue: 0, alreadyPlannedMinutes: 0 })).toEqual([]);
  });
  it('com pouco tempo e aulas longas, cria um bloco de foco limitado ao tempo disponível', () => {
    const long = [cand('backend', 1, 40)];
    const tasks = planDay({ date: '2026-12-07', availableMinutes: 25, priorities: DEFAULT_PRIORITIES, candidates: long, reviewsDue: 0, alreadyPlannedMinutes: 0 });
    expect(tasks).toHaveLength(1);
    expect(tasks[0]!.estimated_minutes).toBeLessThanOrEqual(25);
  });
});

describe('nextStudyDays', () => {
  it('retorna apenas dias preferidos (seg-sex), pulando o fim de semana', () => {
    // 2026-12-04 é sexta-feira
    expect(nextStudyDays('2026-12-04', [1, 2, 3, 4, 5], 3)).toEqual(['2026-12-07', '2026-12-08', '2026-12-09']);
  });
});

describe('rebalanceDay ("Reorganizar meu dia")', () => {
  const pending = [
    { id: 'a', category: 'backend', estimated_minutes: 30, scheduled_date: '2026-12-07' },
    { id: 'b', category: 'english', estimated_minutes: 20, scheduled_date: '2026-12-07' },
    { id: 'c', category: 'politics', estimated_minutes: 25, scheduled_date: '2026-12-07' },
    { id: 'r', category: 'review', estimated_minutes: 10, scheduled_date: '2026-12-06' },
  ];
  const base = { today: '2026-12-07', pending, dailyMinutes: 60, studyDays: [1, 2, 3, 4, 5], priorities: DEFAULT_PRIORITIES, futureLoad: {} };

  it('mantém hoje o que cabe, priorizando revisão e carreira, e reagenda o resto sem perder nada', () => {
    const r = rebalanceDay({ ...base, minutesRemainingToday: 45 });
    expect(r.keep).toEqual(['r', 'a']);                       // 10 + 30 = 40 ≤ 45
    expect(r.moves.map((m) => m.id).sort()).toEqual(['b', 'c']);
    expect([...r.keep, ...r.moves.map((m) => m.id)].sort()).toEqual(['a', 'b', 'c', 'r']);
    for (const m of r.moves) expect(m.toDate > '2026-12-07').toBe(true);
  });
  it('não sobrecarrega o próximo dia: distribui em dias seguintes conforme a capacidade', () => {
    const r = rebalanceDay({ ...base, minutesRemainingToday: 0 });
    const perDay: Record<string, number> = {};
    for (const m of r.moves) perDay[m.toDate] = (perDay[m.toDate] ?? 0) + pending.find((p) => p.id === m.id)!.estimated_minutes;
    for (const v of Object.values(perDay)) expect(v).toBeLessThanOrEqual(60);
    expect(Object.keys(perDay).length).toBeGreaterThan(1);
  });
  it('considera a carga já existente nos próximos dias', () => {
    const r = rebalanceDay({ ...base, minutesRemainingToday: 0, futureLoad: { '2026-12-08': 60 } });
    expect(r.moves.every((m) => m.toDate !== '2026-12-08')).toBe(true);
  });
  it('com tempo sobrando mantém tudo', () => {
    const r = rebalanceDay({ ...base, minutesRemainingToday: 200 });
    expect(r.moves).toEqual([]);
    expect(r.keep).toHaveLength(4);
  });
});

describe('minutesLeftToday', () => {
  it('usa o maior entre tempo estudado e minutos de tarefas feitas, sem ficar negativo', () => {
    expect(minutesLeftToday(60, 20, 30)).toBe(30);
    expect(minutesLeftToday(60, 90, 10)).toBe(0);
  });
});

describe('rebalanceDay: agenda cheia', () => {
  it('quando nada cabe, distribui pelo dia MENOS carregado em vez de empilhar tudo no primeiro dia', () => {
    const many = Array.from({ length: 6 }, (_, i) => ({ id: `t${i}`, category: 'backend', estimated_minutes: 50, scheduled_date: '2026-12-07' }));
    // todos os próximos dias de estudo já estão com 40 min de 60 → nenhuma tarefa de 50 cabe sem estourar
    const days = nextStudyDays('2026-12-07', [1, 2, 3, 4, 5], 14);
    const futureLoad = Object.fromEntries(days.map((d) => [d, 40]));
    const r = rebalanceDay({ today: '2026-12-07', pending: many, minutesRemainingToday: 0, dailyMinutes: 60, studyDays: [1, 2, 3, 4, 5], priorities: DEFAULT_PRIORITIES, futureLoad });
    expect(r.keep).toEqual([]);
    expect(r.moves).toHaveLength(6);
    const perDay: Record<string, number> = {};
    for (const m of r.moves) perDay[m.toDate] = (perDay[m.toDate] ?? 0) + 1;
    expect(Math.max(...Object.values(perDay))).toBe(1);   // um por dia, nenhum dia recebe duas
    expect(Object.keys(perDay)).toHaveLength(6);
  });
  it('tarefa maior que o dia inteiro vai para o dia mais livre (não pode ser dividida)', () => {
    const r = rebalanceDay({
      today: '2026-12-07', pending: [{ id: 'big', category: 'backend', estimated_minutes: 120, scheduled_date: '2026-12-07' }],
      minutesRemainingToday: 30, dailyMinutes: 60, studyDays: [1, 2, 3, 4, 5], priorities: DEFAULT_PRIORITIES, futureLoad: { '2026-12-08': 50 },
    });
    expect(r.moves).toEqual([{ id: 'big', toDate: '2026-12-09' }]);
  });
});

describe('isStudyDay', () => {
  it('segue os dias escolhidos; lista vazia = segunda a sexta', () => {
    expect(isStudyDay('2026-12-07', [1, 3, 5])).toBe(true);   // segunda
    expect(isStudyDay('2026-12-08', [1, 3, 5])).toBe(false);  // terça
    expect(isStudyDay('2026-12-06', [])).toBe(false);          // domingo
    expect(isStudyDay('2026-12-09', [])).toBe(true);           // quarta
  });
});

describe('suggestForToday (Sugerir meu dia)', () => {
  const base = { today: '2026-12-07', availableMinutes: 60, priorities: DEFAULT_PRIORITIES, candidates: all, reviewsDue: 0, todayTasks: [] as any[], minutesStudiedToday: 0 };
  const sum = (t: { estimated_minutes: number }[]) => t.reduce((s, x) => s + x.estimated_minutes, 0);

  it('sem nada feito, cabe no tempo disponível', () => {
    expect(sum(suggestForToday(base))).toBeLessThanOrEqual(60);
  });
  it('desconta o que a pessoa JÁ ESTUDOU hoje, mesmo sem tarefa (não passa do tempo total do dia)', () => {
    const t = suggestForToday({ ...base, minutesStudiedToday: 40 });
    expect(sum(t)).toBeLessThanOrEqual(20);
    expect(suggestForToday({ ...base, minutesStudiedToday: 55 })).toEqual([]);
  });
  it('tarefa feita e minutos estudados não são contados em dobro', () => {
    const done: any[] = [{ status: 'done', category: 'backend', estimated_minutes: 30, lesson_id: 'x' }];
    // estudou 30 min = a tarefa feita: sobram 30 min
    const t = suggestForToday({ ...base, todayTasks: done, minutesStudiedToday: 30 });
    expect(sum(t)).toBeLessThanOrEqual(30);
    expect(sum(t)).toBeGreaterThan(0);
  });
  it('tarefas ainda planejadas ocupam tempo; as dispensadas (skipped) não', () => {
    const planned: any[] = [{ status: 'planned', category: 'english', estimated_minutes: 40, lesson_id: null }];
    expect(sum(suggestForToday({ ...base, todayTasks: planned }))).toBeLessThanOrEqual(20);
    const skipped: any[] = [{ status: 'skipped', category: 'english', estimated_minutes: 40, lesson_id: null }];
    expect(sum(suggestForToday({ ...base, todayTasks: skipped }))).toBeGreaterThan(20);
  });
  it('não repete aula já planejada/feita hoje nem cria segunda tarefa de revisão', () => {
    const live: any[] = [{ status: 'planned', category: 'review', estimated_minutes: 10, lesson_id: null }, { status: 'planned', category: 'backend', estimated_minutes: 12, lesson_id: 'backend-l1' }];
    const t = suggestForToday({ ...base, reviewsDue: 5, todayTasks: live });
    expect(t.some((x) => x.category === 'review')).toBe(false);
    expect(t.some((x) => x.lesson_id === 'backend-l1')).toBe(false);
  });
});
