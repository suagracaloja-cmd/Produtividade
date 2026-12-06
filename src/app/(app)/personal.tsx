import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Banner, Button, Card, Chip, EmptyState, Icon, QueryState, Screen, Text, TextField } from '@/components/ui';
import { useAddHabit, useAddJournal, useArchiveHabit, useCheckins, useDeleteJournal, useHabits, useJournal, useToggleCheckin } from '@/features/personal/hooks';
import { habitWeek, weekMessage } from '@/features/personal/week';
import { WEEKDAY_SHORT, formatShortDate, parseLocalDate, toLocalDate } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { useTheme } from '@/theme/ThemeProvider';
import type { Habit, JournalEntry } from '@/types/db';

type Tab = 'habits' | 'diary' | 'weekly_goals' | 'monthly_review';
const TABS: { key: Tab; label: string }[] = [
  { key: 'habits', label: 'Hábitos' }, { key: 'diary', label: 'Diário' }, { key: 'weekly_goals', label: 'Metas da semana' }, { key: 'monthly_review', label: 'Revisão do mês' },
];
const PROMPT: Record<JournalEntry['entry_type'], string> = {
  diary: 'Como foi o seu dia? O que aprendeu ou sentiu?',
  weekly_goals: 'Quais 2 ou 3 metas pequenas e realistas você quer para esta semana?',
  monthly_review: 'O que funcionou neste mês? O que você quer ajustar no próximo?',
};

export default function Personal() {
  const [tab, setTab] = useState<Tab>('habits');
  return (
    <Screen testID="personal">
      <View style={{ gap: 4 }}>
        <Text variant="title">Desenvolvimento pessoal</Text>
        <Text color="textMuted">Hábitos pequenos, registros e revisões. Aqui não existe punição: se um dia falhar, você recomeça no seguinte.</Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="tablist">
        {TABS.map((t) => <Chip key={t.key} label={t.label} selected={tab === t.key} onPress={() => setTab(t.key)} testID={`tab-${t.key}`} />)}
      </View>
      {tab === 'habits' ? <Habits /> : <Journal type={tab} key={tab} />}
    </Screen>
  );
}

function Habits() {
  const today = toLocalDate();
  const habits = useHabits();
  const checkins = useCheckins(today);
  const toggle = useToggleCheckin();
  const archive = useArchiveHabit();
  const add = useAddHabit();
  const [title, setTitle] = useState('');
  const [cadence, setCadence] = useState<Habit['cadence']>('daily');
  const [target, setTarget] = useState(5);
  const [error, setError] = useState<string | null>(null);

  async function create() {
    const t = title.trim();
    if (t.length < 2) { setError('Dê um nome curto ao hábito (mín. 2 letras).'); return; }
    setError(null);
    try { await add.mutateAsync({ title: t, cadence, target_per_period: target }); setTitle(''); } catch (e) { setError(toAppError(e).message); }
  }

  return (
    <View style={{ gap: 14 }}>
      <QueryState query={habits} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="leaf-outline" title="Comece com um hábito pequeno" message="Escolha algo que leve 2 minutos, como ler uma página ou revisar um flashcard. Constância vale mais que intensidade." />}>
        {(list) => (
          <View style={{ gap: 12 }}>
            {list.map((h) => {
              const w = habitWeek(h, checkins.data ?? [], today);
              return (
                <Card key={h.id} style={{ gap: 10 }} testID={`habit-${h.id}`}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text variant="heading" style={{ flex: 1 }}>{h.title}</Text>
                    <Button label="Arquivar" variant="ghost" size="sm" fullWidth={false} onPress={() => archive.mutate(h.id)} />
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    {w.days.map((d) => (
                      <DayDot key={d.date} date={d.date} done={d.done} isToday={d.date === today} label={`${h.title}, ${formatShortDate(`${d.date}T12:00:00`)}`}
                        onPress={() => toggle.mutate({ habitId: h.id, date: d.date, on: !d.done })} />
                    ))}
                  </View>
                  <Text variant="bodySmall" color="textMuted">{weekMessage(w)} (meta: {w.target}/semana)</Text>
                </Card>
              );
            })}
          </View>
        )}
      </QueryState>

      <Card tone="alt" style={{ gap: 10 }}>
        <Text variant="label">Novo hábito</Text>
        {error ? <Banner tone="danger" message={error} /> : null}
        <TextField label="Qual hábito?" value={title} onChangeText={setTitle} placeholder="Ex.: Ler uma página por dia" maxLength={120} testID="habit-title" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Chip label="Diário" selected={cadence === 'daily'} onPress={() => setCadence('daily')} />
          <Chip label="Semanal" selected={cadence === 'weekly'} onPress={() => setCadence('weekly')} />
        </View>
        <Text variant="caption" color="textMuted">Meta: quantos dias por semana?</Text>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          {[1, 2, 3, 4, 5, 6, 7].map((n) => <Chip key={n} label={String(n)} selected={target === n} onPress={() => setTarget(n)} />)}
        </View>
        <Button label="Adicionar hábito" onPress={create} loading={add.isPending} testID="habit-add" />
      </Card>
    </View>
  );
}

function DayDot({ date, done, isToday, label, onPress }: { date: string; done: boolean; isToday: boolean; label: string; onPress: () => void }) {
  const { colors } = useTheme();
  const wd = WEEKDAY_SHORT[parseLocalDate(date).getDay()]!;
  return (
    <Pressable onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: done }} accessibilityLabel={label} testID={`dot-${date}`} style={{ alignItems: 'center', gap: 4, minWidth: 40, minHeight: 56 }}>
      <Text variant="caption" color={isToday ? 'primary' : 'textMuted'}>{wd}</Text>
      <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? colors.primary : 'transparent', borderWidth: 2, borderColor: done ? colors.primary : isToday ? colors.primary : colors.border }}>
        {done ? <Icon name="checkmark" size={18} color="onPrimary" /> : null}
      </View>
    </Pressable>
  );
}

function Journal({ type }: { type: JournalEntry['entry_type'] }) {
  const entries = useJournal(type);
  const add = useAddJournal();
  const remove = useDeleteJournal();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function save() {
    const b = body.trim();
    if (!b) { setError('Escreva algo antes de salvar.'); return; }
    if (b.length > 8000) { setError('Texto muito longo (máx. 8000 caracteres).'); return; }
    setError(null);
    try { await add.mutateAsync({ entry_type: type, entry_date: toLocalDate(), title: title.trim() || undefined, body: b }); setBody(''); setTitle(''); } catch (e) { setError(toAppError(e).message); }
  }
  return (
    <View style={{ gap: 14 }}>
      <Card style={{ gap: 10 }}>
        <Text variant="label">{PROMPT[type]}</Text>
        {error ? <Banner tone="danger" message={error} /> : null}
        <TextField label="Título (opcional)" value={title} onChangeText={setTitle} maxLength={160} />
        <TextField label="Seu registro" value={body} onChangeText={setBody} multiline testID="journal-body" />
        <Button label="Salvar registro" onPress={save} loading={add.isPending} testID="journal-save" />
        <Text variant="caption" color="textMuted">Seus registros são privados: só você os vê.</Text>
      </Card>
      <QueryState query={entries} isEmpty={(d) => d.length === 0} empty={<Text color="textMuted">Nenhum registro ainda. O primeiro é sempre o mais difícil, e pode ter uma linha só.</Text>}>
        {(list) => (
          <View style={{ gap: 10 }}>
            {list.map((e) => (
              <Card key={e.id} style={{ gap: 6 }} testID={`entry-${e.id}`}>
                <Text variant="caption" color="textMuted">{formatShortDate(`${e.entry_date}T12:00:00`)}</Text>
                {e.title ? <Text variant="heading">{e.title}</Text> : null}
                <Text selectable>{e.body}</Text>
                <Button label="Excluir" variant="ghost" size="sm" fullWidth={false} onPress={() => remove.mutate(e.id)} />
              </Card>
            ))}
          </View>
        )}
      </QueryState>
    </View>
  );
}
