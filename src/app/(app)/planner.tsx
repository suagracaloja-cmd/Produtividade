import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Banner, Button, Card, Chip, EmptyState, ErrorState, Loading, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { usePreferences } from '@/features/auth/hooks';
import { useLearningState } from '@/features/learning/hooks';
import { MONTH_NAMES, monthGrid, monthRange, shiftMonth, summarizeByDate, weekDates } from '@/features/planner/calendar';
import { isStudyDay } from '@/features/planner/planner';
import { PlanContext, useDashboard, useInvalidatePlanning, useRebalanceDay, useSuggestDay, useTasks, useToggleTask } from '@/features/planning/hooks';
import { CATEGORY_LABEL, TaskRow } from '@/features/planning/TaskRow';
import { WEEKDAY_SHORT, addDays, formatLongDate, formatMinutes, parseLocalDate, toLocalDate } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { planningService } from '@/services/planning';
import { useUserId } from '@/stores/session';
import { useTheme } from '@/theme/ThemeProvider';

export default function Planner() {
  const today = toLocalDate();
  const [view, setView] = useState<'week' | 'month'>('week');
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(() => { const d = new Date(); return { year: d.getFullYear(), month0: d.getMonth() }; });

  const week = weekDates(selected);
  const range = view === 'week' ? { from: week[0]!, to: week[6]! } : monthRange(month.year, month.month0);
  const tasks = useTasks(range.from, range.to);
  const todayTasks = useTasks(today, today);
  const prefs = usePreferences();
  const dash = useDashboard(today);
  const learning = useLearningState();
  const toggle = useToggleTask();
  const suggest = useSuggestDay();
  const rebalance = useRebalanceDay();
  const [notice, setNotice] = useState<{ tone: 'success' | 'info' | 'danger'; text: string } | null>(null);

  const summary = useMemo(() => summarizeByDate(tasks.data ?? []), [tasks.data]);
  const ctx: PlanContext | null = useMemo(() => {
    if (!prefs.data || !learning.catalog.data || !learning.enrollments.data || !learning.progress.data || !dash.data || !todayTasks.data) return null;
    return { today, prefs: prefs.data, catalog: learning.catalog.data, enrollments: learning.enrollments.data, progress: learning.progress.data, dashboard: dash.data, todayTasks: todayTasks.data };
  }, [today, prefs.data, learning.catalog.data, learning.enrollments.data, learning.progress.data, dash.data, todayTasks.data]);

  if (tasks.isLoading || prefs.isLoading) return <Loading label="Carregando seu planejamento…" />;
  if (tasks.isError) return <ErrorState error={tasks.error} onRetry={() => void tasks.refetch()} />;

  const dayTasks = (tasks.data ?? []).filter((t) => t.scheduled_date === selected && t.status !== 'skipped');
  const weekMinutes = week.reduce((s, d) => s + (summary[d]?.plannedMinutes ?? 0), 0);
  const weekDone = week.reduce((s, d) => s + (summary[d]?.doneMinutes ?? 0), 0);

  async function run<T>(fn: () => Promise<T>, ok: (r: T) => string) {
    try { const r = await fn(); setNotice({ tone: 'success', text: ok(r) }); } catch (e) { setNotice({ tone: 'danger', text: toAppError(e).message }); }
  }

  return (
    <Screen testID="planner" refreshing={tasks.isRefetching} onRefresh={() => void tasks.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Planejamento</Text>
        <Text color="textMuted">Organize a semana e o mês. Se o plano mudar, reagende: nada do que você já fez é apagado.</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="tablist">
        <Chip label="Semana" selected={view === 'week'} onPress={() => setView('week')} testID="view-week" />
        <Chip label="Mês" selected={view === 'month'} onPress={() => setView('month')} testID="view-month" />
      </View>
      {notice ? <Banner tone={notice.tone} message={notice.text} /> : null}

      {view === 'week' ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Button label="‹ Semana anterior" variant="ghost" size="sm" fullWidth={false} onPress={() => setSelected(addDays(selected, -7))} />
            <Button label="Hoje" variant="ghost" size="sm" fullWidth={false} onPress={() => setSelected(today)} />
            <Button label="Próxima ›" variant="ghost" size="sm" fullWidth={false} onPress={() => setSelected(addDays(selected, 7))} />
          </View>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {week.map((d) => <DayCell key={d} date={d} selected={d === selected} isToday={d === today} sum={summary[d]} onPress={() => setSelected(d)} />)}
          </View>
          <Text variant="caption" color="textMuted">Esta semana: {formatMinutes(weekMinutes)} planejados · {formatMinutes(weekDone)} concluídos</Text>
        </>
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Button label="‹" variant="ghost" size="sm" fullWidth={false} onPress={() => setMonth(shiftMonth(month.year, month.month0, -1))} accessibilityHint="Mês anterior" />
            <Text variant="heading">{MONTH_NAMES[month.month0]} de {month.year}</Text>
            <Button label="›" variant="ghost" size="sm" fullWidth={false} onPress={() => setMonth(shiftMonth(month.year, month.month0, 1))} accessibilityHint="Próximo mês" />
          </View>
          <View style={{ flexDirection: 'row' }}>{WEEKDAY_SHORT.map((w) => <View key={w} style={{ flex: 1, alignItems: 'center' }}><Text variant="caption" color="textMuted">{w}</Text></View>)}</View>
          {monthGrid(month.year, month.month0).map((wk, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 4 }}>
              {wk.map((d, j) => d ? <DayCell key={d} date={d} compact selected={d === selected} isToday={d === today} sum={summary[d]} onPress={() => setSelected(d)} /> : <View key={`e${j}`} style={{ flex: 1 }} />)}
            </View>
          ))}
        </>
      )}

      <SectionHeader title={formatLongDate(parseLocalDate(selected))} />
      <Card style={{ gap: 4 }}>
        {dayTasks.length === 0 ? <EmptyState icon="calendar-clear-outline" title="Dia livre" message="Nada planejado para este dia. Adicione uma tarefa abaixo." /> : null}
        {dayTasks.map((t) => (
          <View key={t.id}>
            <TaskRow task={t} disabled={toggle.isPending} onToggle={(done) => toggle.mutate({ id: t.id, done })} />
            {t.status === 'planned' ? <TaskActions id={t.id} date={t.scheduled_date} today={today} onDone={(m) => setNotice({ tone: 'success', text: m })} onError={(m) => setNotice({ tone: 'danger', text: m })} /> : null}
          </View>
        ))}
        {selected === today ? (
          <View style={{ gap: 8, marginTop: 8 }}>
            {prefs.data && !isStudyDay(today, prefs.data.preferred_study_days) ? (
              <Text variant="caption" color="textMuted" testID="rest-day-note">Hoje não é um dos seus dias de estudo. Você pode pedir uma sugestão mesmo assim; os dias e o tempo disponível ficam em Configurações.</Text>
            ) : null}
            <Button label="Sugerir meu dia" icon="sparkles-outline" variant="secondary" disabled={!ctx} loading={suggest.isPending} testID="planner-suggest"
              onPress={() => ctx && void run(() => suggest.mutateAsync(ctx), (n) => (n ? `Planejei ${n} ${n === 1 ? 'item' : 'itens'} para hoje.` : 'Não há nada novo para sugerir agora.'))} />
            {dayTasks.some((t) => t.status === 'planned') ? (
              <Button label="Reorganizar meu dia" icon="swap-vertical-outline" variant="secondary" disabled={!ctx} loading={rebalance.isPending} testID="planner-rebalance"
                onPress={() => ctx && void run(() => rebalance.mutateAsync(ctx), (r) => (r.moved ? `Mantive ${r.kept} para hoje e reagendei ${r.moved}. Nada foi apagado.` : 'Tudo cabe no seu tempo de hoje.'))} />
            ) : null}
          </View>
        ) : null}
      </Card>
      <AddTask date={selected} onAdded={() => setNotice({ tone: 'success', text: 'Tarefa adicionada.' })} />
    </Screen>
  );
}

function DayCell({ date, selected, isToday, sum, onPress, compact }: { date: string; selected: boolean; isToday: boolean; sum?: { total: number; done: number }; onPress: () => void; compact?: boolean }) {
  const { colors, radius } = useTheme();
  const d = parseLocalDate(date);
  const all = sum && sum.total > 0 && sum.done === sum.total;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} accessibilityLabel={`${d.getDate()} de ${MONTH_NAMES[d.getMonth()]}${sum ? `, ${sum.done} de ${sum.total} tarefas feitas` : ', sem tarefas'}`} testID={`day-${date}`}
      style={{ flex: 1, minHeight: compact ? 48 : 68, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: radius.md, borderWidth: isToday || selected ? 2 : 1, borderColor: selected ? colors.primary : isToday ? colors.accent : colors.border, backgroundColor: selected ? colors.surfaceAlt : colors.surface }}>
      {!compact ? <Text variant="caption" color="textMuted">{WEEKDAY_SHORT[d.getDay()]}</Text> : null}
      <Text variant="label">{d.getDate()}</Text>
      {sum && sum.total > 0 ? <Text variant="caption" color={all ? 'success' : 'textMuted'}>{sum.done}/{sum.total}</Text> : <Text variant="caption" color="textMuted"> </Text>}
    </Pressable>
  );
}

/** Reagendar nunca apaga: usa a RPC que preserva o histórico (rescheduled_from). */
function TaskActions({ id, date, today, onDone, onError }: { id: string; date: string; today: string; onDone: (m: string) => void; onError: (m: string) => void }) {
  const invalidate = useInvalidatePlanning();
  async function move(to: string, label: string) {
    try { await planningService.rescheduleTask(id, to); await invalidate(); onDone(`Reagendada para ${label}.`); } catch (e) { onError(toAppError(e).message); }
  }
  async function skip() {
    try { await planningService.skipTask(id); await invalidate(); onDone('Tarefa dispensada. Tudo bem: ela continua no seu histórico.'); } catch (e) { onError(toAppError(e).message); }
  }
  const tomorrow = addDays(date > today ? date : today, 1);
  return (
    <View style={{ flexDirection: 'row', gap: 4, paddingLeft: 38, flexWrap: 'wrap' }}>
      <Button label="Amanhã" variant="ghost" size="sm" fullWidth={false} onPress={() => move(tomorrow, 'o dia seguinte')} />
      <Button label="Próxima semana" variant="ghost" size="sm" fullWidth={false} onPress={() => move(addDays(date > today ? date : today, 7), 'a próxima semana')} />
      <Button label="Dispensar" variant="ghost" size="sm" fullWidth={false} onPress={skip} />
    </View>
  );
}

function AddTask({ date, onAdded }: { date: string; onAdded: () => void }) {
  const uid = useUserId();
  const invalidate = useInvalidatePlanning();
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState(30);
  const [category, setCategory] = useState('personal-development');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function add() {
    const t = title.trim();
    if (t.length < 2) { setError('Dê um nome à tarefa.'); return; }
    setBusy(true); setError(null);
    try { await planningService.createTasks(uid!, [{ title: t, category, scheduled_date: date, estimated_minutes: minutes, source: 'manual' }]); setTitle(''); await invalidate(); onAdded(); }
    catch (e) { setError(toAppError(e).message); } finally { setBusy(false); }
  }
  return (
    <Card tone="alt" style={{ gap: 10 }}>
      <Text variant="label">Nova tarefa neste dia</Text>
      {error ? <Banner tone="danger" message={error} /> : null}
      <TextField label="O que você quer fazer?" value={title} onChangeText={setTitle} maxLength={120} testID="task-title" />
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>{[15, 30, 45, 60, 90].map((m) => <Chip key={m} label={`${m} min`} selected={minutes === m} onPress={() => setMinutes(m)} />)}</View>
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
        {Object.entries(CATEGORY_LABEL).filter(([k]) => k !== 'review').map(([k, l]) => <Chip key={k} label={l} selected={category === k} onPress={() => setCategory(k)} />)}
      </View>
      <Button label="Adicionar" onPress={add} loading={busy} testID="task-add" />
    </Card>
  );
}
