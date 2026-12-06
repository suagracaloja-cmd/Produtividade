import React, { useMemo, useState } from 'react';
import {View} from 'react-native';
import { router } from 'expo-router';
import { Badge, Banner, Button, Card, EmptyState, ErrorState, Icon, Loading, ProgressBar, ProgressRing, Screen, SectionHeader, Text } from '@/components/ui';
import { usePreferences, useProfile } from '@/features/auth/hooks';
import { useLearningState } from '@/features/learning/hooks';
import { useLatestNews, useNewsStatus } from '@/features/news/hooks';
import { PlanContext, useDashboard, useRebalanceDay, useSuggestDay, useTasks, useToggleTask } from '@/features/planning/hooks';
import { isStudyDay } from '@/features/planner/planner';
import { TaskRow } from '@/features/planning/TaskRow';
import { firstName, formatLongDate, formatMinutes, formatDateTime, greeting, percent, timeAgo, toLocalDate } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { openExternal } from '@/lib/external-link';

export default function Dashboard() {
  const today = toLocalDate();
  const profile = useProfile();
  const prefs = usePreferences();
  const dash = useDashboard(today);
  const tasks = useTasks(today, today);
  const learning = useLearningState();
  const news = useLatestNews(3);
  const newsStatus = useNewsStatus();
  const toggle = useToggleTask();
  const suggest = useSuggestDay();
  const rebalance = useRebalanceDay();
  const [notice, setNotice] = useState<{ tone: 'success' | 'info' | 'danger'; text: string } | null>(null);

  const ctx: PlanContext | null = useMemo(() => {
    if (!prefs.data || !learning.catalog.data || !learning.enrollments.data || !learning.progress.data || !dash.data || !tasks.data) return null;
    return { today, prefs: prefs.data, catalog: learning.catalog.data, enrollments: learning.enrollments.data, progress: learning.progress.data, dashboard: dash.data, todayTasks: tasks.data };
  }, [today, prefs.data, learning.catalog.data, learning.enrollments.data, learning.progress.data, dash.data, tasks.data]);

  const refreshing = dash.isRefetching || tasks.isRefetching;
  const onRefresh = () => { void Promise.all([dash.refetch(), tasks.refetch(), learning.refetch(), news.refetch(), newsStatus.refetch()]); };

  if (dash.isLoading || profile.isLoading || prefs.isLoading) return <Loading label="Carregando seu painel…" />;
  if (dash.isError) return <ErrorState error={dash.error} onRetry={() => dash.refetch()} />;
  const d = dash.data!;
  const list = (tasks.data ?? []).filter((t) => t.status === 'planned' || t.status === 'done');
  const pending = list.filter((t) => t.status === 'planned');
  const goal = prefs.data?.daily_available_minutes ?? 0;
  const overall = percent(d.lessons_completed, d.lessons_total);

  async function onSuggest() {
    if (!ctx) return;
    try {
      const n = await suggest.mutateAsync(ctx);
      setNotice(n ? { tone: 'success', text: `Planejei ${n} ${n === 1 ? 'item' : 'itens'} para hoje, dentro dos seus ${formatMinutes(goal)}.` } : { tone: 'info', text: 'Não há nada novo para sugerir agora. Matricule-se em um curso na aba Aprender ou adicione uma tarefa.' });
    } catch (e) { setNotice({ tone: 'danger', text: toAppError(e).message }); }
  }
  async function onRebalance() {
    if (!ctx) return;
    try {
      const r = await rebalance.mutateAsync(ctx);
      setNotice({ tone: 'success', text: r.moved ? `Mantive ${r.kept} para hoje e reagendei ${r.moved} para os próximos dias. Nada foi apagado.` : 'Tudo cabe no seu tempo de hoje. Nenhuma mudança necessária.' });
    } catch (e) { setNotice({ tone: 'danger', text: toAppError(e).message }); }
  }

  return (
    <Screen tabs refreshing={refreshing} onRefresh={onRefresh} testID="dashboard">
      <View style={{ gap: 2 }}>
        <Text variant="caption" color="textMuted">{formatLongDate()}</Text>
        <Text variant="title">{greeting()}{profile.data?.full_name ? `, ${firstName(profile.data.full_name)}` : ''}</Text>
      </View>

      <Card tone="hero" style={{ gap: 16 }} testID="hero-card">
        {d.lessons_total > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
            <ProgressRing value={overall} onDark caption={`${overall}% das aulas dos seus cursos`} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text variant="heading" color="onHero">{d.lessons_completed} de {d.lessons_total} aulas concluídas</Text>
              <Text variant="bodySmall" color="onHeroMuted">Aula concluída = exercícios feitos, não apenas aberta.</Text>
            </View>
          </View>
        ) : (
          <View style={{ gap: 10 }}>
            <Text variant="heading" color="onHero">Comece sua jornada</Text>
            <Text variant="bodySmall" color="onHeroMuted">Matricule-se em um curso para acompanhar seu progresso real aqui.</Text>
            <Button label="Escolher um curso" variant="accent" onPress={() => router.push('/learn')} fullWidth={false} />
          </View>
        )}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Stat label="Hoje" value={formatMinutes(d.minutes_studied_today)} sub={goal ? `de ${formatMinutes(goal)} disponíveis` : undefined} />
          <Stat label="Na semana" value={formatMinutes(d.minutes_studied_week)} sub={`${d.active_days_last_7} de 7 dias`} />
          <Stat label="Tarefas" value={`${d.tasks_today_done}/${d.tasks_today_total}`} sub="de hoje" />
        </View>
      </Card>

      {notice ? <Banner tone={notice.tone} message={notice.text} /> : null}

      <View style={{ gap: 8 }}>
        <SectionHeader title="Seu dia" action="Planejamento" onAction={() => router.push('/planner')} />
        <Card>
          {tasks.isLoading ? <Text color="textMuted">Carregando tarefas…</Text> : null}
          {tasks.isError ? <ErrorState error={tasks.error} onRetry={() => tasks.refetch()} /> : null}
          {tasks.data && list.length === 0 ? (
            <EmptyState icon="calendar-outline" title="Nenhuma tarefa para hoje" message={`Posso montar um plano de até ${formatMinutes(goal)} com base nas suas prioridades, revisões e cursos.`} />
          ) : null}
          {list.map((t) => <TaskRow key={t.id} task={t} disabled={toggle.isPending} onToggle={(done) => toggle.mutate({ id: t.id, done })} />)}
          <View style={{ gap: 8, marginTop: 8 }}>
            <Button label={list.length ? 'Sugerir mais para hoje' : 'Sugerir meu dia'} icon="sparkles-outline" variant={list.length ? 'secondary' : 'primary'} onPress={onSuggest} loading={suggest.isPending} disabled={!ctx} testID="suggest-day" />
            {pending.length > 0 ? <Button label="Reorganizar meu dia" icon="swap-vertical-outline" variant="secondary" onPress={onRebalance} loading={rebalance.isPending} disabled={!ctx} testID="rebalance-day" /> : null}
            {prefs.data && !isStudyDay(today, prefs.data.preferred_study_days) ? (
              <Text variant="caption" color="textMuted" testID="rest-day-note">Hoje não é um dos seus dias de estudo. Você pode pedir uma sugestão mesmo assim; os dias e o tempo disponível ficam em Configurações.</Text>
            ) : null}
          </View>
        </Card>
      </View>

      {d.reviews_due > 0 ? (
        <Card onPress={() => router.push('/review')} accessibilityLabel={`${d.reviews_due} revisões pendentes`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID="reviews-card">
          <Icon name="repeat-outline" size={26} color="primary" />
          <View style={{ flex: 1 }}>
            <Text variant="label">Revisão espaçada</Text>
            <Text variant="bodySmall" color="textMuted">{d.reviews_due} {d.reviews_due === 1 ? 'aula pede' : 'aulas pedem'} revisão agora</Text>
          </View>
          <Icon name="chevron-forward" color="textMuted" />
        </Card>
      ) : null}

      <View style={{ gap: 8 }}>
        <SectionHeader title="Continue de onde parou" action="Ver cursos" onAction={() => router.push('/learn')} />
        {learning.inProgress.length === 0 ? (
          <Card><EmptyState icon="school-outline" title="Nenhum curso em andamento" message="Escolha um curso na aba Aprender. Seu progresso aparece aqui." actionLabel="Explorar cursos" onAction={() => router.push('/learn')} /></Card>
        ) : learning.inProgress.slice(0, 3).map((p) => (
          <Card key={p.course.id} onPress={() => router.push(p.nextLesson ? `/lesson/${p.nextLesson.id}` : `/course/${p.course.id}`)} accessibilityLabel={`${p.course.title}, ${p.percent}% concluído`} style={{ gap: 8 }} testID={`continue-${p.course.slug}`}>
            <Text variant="label">{p.course.title}</Text>
            <ProgressBar value={p.percent} label={`${p.course.title}: ${p.percent}%`} />
            <Text variant="caption" color="textMuted">{p.lessonsDone}/{p.lessonsTotal} aulas · faltam {formatMinutes(p.minutesLeft)}{p.nextLesson ? ` · próxima: ${p.nextLesson.title}` : ''}</Text>
          </Card>
        ))}
      </View>

      <View style={{ gap: 8 }}>
        <SectionHeader title="Evolve News" action="Abrir jornal" onAction={() => router.push('/news')} />
        <Card style={{ gap: 4 }}>
          {news.isLoading ? <Text color="textMuted">Carregando notícias…</Text> : null}
          {news.isError ? <ErrorState error={news.error} onRetry={() => news.refetch()} /> : null}
          {news.data && news.data.length === 0 ? (
            <EmptyState icon="newspaper-outline" title="Ainda não há notícias coletadas" message={newsStatus.data?.last_attempt_at ? `Última tentativa de atualização: ${formatDateTime(newsStatus.data.last_attempt_at)}.` : 'O jornal só mostra notícias reais, coletadas de fontes jornalísticas. A primeira coleta ainda não aconteceu.'} />
          ) : null}
          {news.data?.map((a) => (
            <View key={a.id} style={{ paddingVertical: 8, gap: 2 }}>
              <Text variant="label" onPress={() => router.push(`/article/${a.id}`)} accessibilityRole="link">{a.title}</Text>
              <Text variant="caption" color="textMuted">{timeAgo(a.published_at)} · <Text variant="caption" color="info" onPress={() => void openExternal(a.original_url)}>fonte original</Text></Text>
            </View>
          ))}
          {newsStatus.data?.last_success_at ? <Text variant="caption" color="textMuted">Última atualização do jornal: {formatDateTime(newsStatus.data.last_success_at)}</Text> : null}
        </Card>
      </View>

      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Badge label={`${d.assessments_passed} ${d.assessments_passed === 1 ? 'avaliação aprovada' : 'avaliações aprovadas'}`} tone={d.assessments_passed ? 'success' : 'neutral'} />
        <Badge label={`${d.competencies} ${d.competencies === 1 ? 'competência registrada' : 'competências registradas'}`} tone={d.competencies ? 'info' : 'neutral'} />
      </View>
    </Screen>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: 10, gap: 2 }}>
      <Text variant="caption" color="onHeroMuted">{label}</Text>
      <Text variant="label" color="onHero">{value}</Text>
      {sub ? <Text variant="caption" color="onHeroMuted">{sub}</Text> : null}
    </View>
  );
}
