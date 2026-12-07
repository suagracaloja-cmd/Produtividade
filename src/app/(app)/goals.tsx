import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Badge, Banner, Button, Card, Chip, EmptyState, ErrorState, Icon, Loading, ProgressBar, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useGoals } from '@/features/auth/hooks';
import {
  DEADLINES, GOAL_CATEGORIES, GOAL_TITLE_MAX, categoryLabel, deadlineDate, deadlineLabel, deadlineState, groupGoals, summarizeGoals, validateGoalTitle,
} from '@/features/goals/goals';
import { useAddGoal, useDeleteGoal, useSetGoalStatus } from '@/features/goals/hooks';
import { toAppError } from '@/lib/errors';
import type { Goal } from '@/types/db';

const TONE = { none: 'neutral', ok: 'info', soon: 'warning', overdue: 'danger' } as const;

/** Metas: criar, acompanhar, pausar, concluir e excluir. Tudo gravado em `user_goals` (RLS: só o dono vê e altera). */
export default function Goals() {
  const goals = useGoals();
  const add = useAddGoal();
  const setStatus = useSetGoalStatus();
  const remove = useDeleteGoal();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(GOAL_CATEGORIES[0]![0]);
  const [deadline, setDeadline] = useState('none');
  const [titleError, setTitleError] = useState<string | undefined>();
  const [message, setMessage] = useState<{ tone: 'success' | 'danger'; text: string } | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const list = useMemo(() => goals.data ?? [], [goals.data]);
  const grouped = useMemo(() => groupGoals(list), [list]);
  const summary = useMemo(() => summarizeGoals(list), [list]);

  if (goals.isLoading) return <Loading label="Carregando suas metas…" />;
  if (goals.isError) return <ErrorState error={goals.error} onRetry={() => void goals.refetch()} />;

  const busy = add.isPending || setStatus.isPending || remove.isPending;

  const submit = () => {
    const err = validateGoalTitle(title);
    setTitleError(err ?? undefined);
    if (err) return;
    const days = DEADLINES.find((d) => d.key === deadline)?.days ?? null;
    add.mutate({ title, category, target_date: deadlineDate(days) }, {
      onSuccess: () => { setTitle(''); setDeadline('none'); setMessage({ tone: 'success', text: 'Meta adicionada.' }); },
      onError: (e) => setMessage({ tone: 'danger', text: toAppError(e).message }),
    });
  };
  const change = (g: Goal, status: Goal['status'], okText: string) => {
    setMessage(null);
    setStatus.mutate({ id: g.id, status }, {
      onSuccess: () => setMessage({ tone: 'success', text: okText }),
      onError: (e) => setMessage({ tone: 'danger', text: toAppError(e).message }),
    });
  };
  const doRemove = (g: Goal) => {
    setMessage(null);
    remove.mutate(g.id, {
      onSuccess: () => { setConfirmId(null); setMessage({ tone: 'success', text: 'Meta excluída.' }); },
      onError: (e) => setMessage({ tone: 'danger', text: toAppError(e).message }),
    });
  };

  const renderGoal = (g: Goal) => {
    const label = deadlineLabel(g);
    const state = deadlineState(g);
    const confirming = confirmId === g.id;
    return (
      <Card key={g.id} style={{ gap: 10 }} testID={`goal-${g.status}`}>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
          <Icon name={g.status === 'achieved' ? 'checkmark-circle-outline' : g.status === 'paused' ? 'pause-circle-outline' : 'flag-outline'} color={g.status === 'achieved' ? 'success' : g.status === 'paused' ? 'textMuted' : 'primary'} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text variant="label" testID="goal-title-text">{g.title}</Text>
            {g.description ? <Text variant="caption" color="textMuted">{g.description}</Text> : null}
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              <Badge label={categoryLabel(g.category)} />
              {label ? <Badge label={label} tone={TONE[state]} /> : null}
            </View>
          </View>
        </View>
        {confirming ? (
          <View style={{ gap: 8 }}>
            <Text variant="bodySmall">Excluir esta meta de vez? Isso não pode ser desfeito.</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Button label="Sim, excluir" variant="danger" size="sm" fullWidth={false} loading={remove.isPending} onPress={() => doRemove(g)} testID="goal-delete-confirm" />
              <Button label="Cancelar" variant="secondary" size="sm" fullWidth={false} onPress={() => setConfirmId(null)} testID="goal-delete-cancel" />
            </View>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {g.status === 'active' ? (
              <>
                <Button label="Concluir" icon="checkmark" size="sm" fullWidth={false} disabled={busy} onPress={() => change(g, 'achieved', 'Meta concluída. Parabéns!')} testID="goal-complete" />
                <Button label="Pausar" variant="secondary" size="sm" fullWidth={false} disabled={busy} onPress={() => change(g, 'paused', 'Meta pausada. Retome quando quiser.')} testID="goal-pause" />
              </>
            ) : null}
            {g.status === 'paused' ? <Button label="Retomar" size="sm" fullWidth={false} disabled={busy} onPress={() => change(g, 'active', 'Meta retomada.')} testID="goal-resume" /> : null}
            {g.status === 'achieved' ? <Button label="Reabrir" variant="secondary" size="sm" fullWidth={false} disabled={busy} onPress={() => change(g, 'active', 'Meta reaberta.')} testID="goal-reopen" /> : null}
            <Button label="Excluir" variant="ghost" size="sm" fullWidth={false} disabled={busy} onPress={() => setConfirmId(g.id)} testID="goal-delete" accessibilityHint="Pede confirmação antes de excluir" />
          </View>
        )}
      </Card>
    );
  };

  return (
    <Screen testID="goals" refreshing={goals.isRefetching} onRefresh={() => void goals.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Suas metas</Text>
        <Text color="textMuted">Defina o que você quer alcançar, acompanhe os prazos e marque o que já conquistou. Só você vê estas metas.</Text>
      </View>

      {message ? <Banner tone={message.tone} message={message.text} /> : null}

      <Card style={{ gap: 10 }} testID="goals-summary">
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
          <Stat value={summary.active} label="Ativas" />
          <Stat value={summary.achieved} label="Concluídas" />
          <Stat value={summary.paused} label="Pausadas" />
          {summary.overdue > 0 ? <Stat value={summary.overdue} label="Vencidas" danger /> : null}
        </View>
        {summary.tracked > 0 ? (
          <View style={{ gap: 4 }}>
            <ProgressBar value={summary.achievedPct} label="Metas concluídas" />
            <Text variant="caption" color="textMuted">{summary.achievedPct}% das suas metas já foram concluídas</Text>
          </View>
        ) : null}
      </Card>

      <View style={{ gap: 10 }}>
        <SectionHeader title="Nova meta" />
        <Card style={{ gap: 12 }}>
          <TextField
            label="O que você quer alcançar?"
            placeholder="Ex.: Concluir o curso de inglês intermediário"
            value={title}
            onChangeText={(v) => { setTitle(v); if (titleError) setTitleError(undefined); }}
            maxLength={GOAL_TITLE_MAX}
            error={titleError}
            returnKeyType="done"
            onSubmitEditing={submit}
            testID="goal-title"
          />
          <View style={{ gap: 6 }}>
            <Text variant="label">Área</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {GOAL_CATEGORIES.map(([key, label]) => <Chip key={key} label={label} selected={category === key} onPress={() => setCategory(key)} testID={`goal-cat-${key}`} />)}
            </View>
          </View>
          <View style={{ gap: 6 }}>
            <Text variant="label">Prazo</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {DEADLINES.map((d) => <Chip key={d.key} label={d.label} selected={deadline === d.key} onPress={() => setDeadline(d.key)} testID={`goal-deadline-${d.key}`} />)}
            </View>
          </View>
          <Button label="Adicionar meta" icon="add" loading={add.isPending} onPress={submit} testID="goal-add" />
        </Card>
      </View>

      {list.length === 0 ? (
        <EmptyState icon="flag-outline" title="Nenhuma meta ainda" message="Escreva sua primeira meta acima. Metas pequenas e com prazo são mais fáceis de acompanhar." />
      ) : null}

      {grouped.active.length > 0 ? <View style={{ gap: 8 }}><SectionHeader title={`Ativas (${grouped.active.length})`} />{grouped.active.map(renderGoal)}</View> : null}
      {grouped.paused.length > 0 ? <View style={{ gap: 8 }}><SectionHeader title={`Pausadas (${grouped.paused.length})`} />{grouped.paused.map(renderGoal)}</View> : null}
      {grouped.achieved.length > 0 ? <View style={{ gap: 8 }}><SectionHeader title={`Concluídas (${grouped.achieved.length})`} />{grouped.achieved.map(renderGoal)}</View> : null}
    </Screen>
  );
}

function Stat({ value, label, danger }: { value: number; label: string; danger?: boolean }) {
  return (
    <View style={{ minWidth: 64 }} accessible accessibilityLabel={`${value} ${label}`}>
      <Text variant="title" color={danger ? 'danger' : 'text'}>{value}</Text>
      <Text variant="caption" color="textMuted">{label}</Text>
    </View>
  );
}
