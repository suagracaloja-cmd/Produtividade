import React, { useState } from 'react';
import {Alert, Platform, View} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Badge, Banner, Button, Card, Chip, EmptyState, ErrorState, Loading, ProgressBar, QueryState, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useAddSubject, useDeleteSubject, useDeleteTarget, useExamStats, useSubjects, useTarget } from '@/features/exams/hooks';
import { daysUntil } from '@/features/exams/session';
import { toAppError } from '@/lib/errors';
import { toLocalDate } from '@/lib/format';
import { DISCIPLINES } from '@/services/exams';
import { openExternal } from '@/lib/external-link';

export default function ConcursoDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const target = useTarget(id);
  const subjects = useSubjects(id);
  const stats = useExamStats(id);
  const del = useDeleteTarget();
  const delSubject = useDeleteSubject(id);
  const [name, setName] = useState('');
  const [discipline, setDiscipline] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const add = useAddSubject(id);

  if (target.isLoading) return <Loading />;
  if (target.isError || !target.data) return <ErrorState error={target.error} onRetry={() => void target.refetch()} />;
  const t = target.data;
  const days = daysUntil(t.exam_date, toLocalDate());
  const keys = (subjects.data ?? []).map((s) => s.discipline_key).filter((k): k is string => !!k);

  async function addSubject() {
    setError(null);
    const n = name.trim();
    if (n.length < 2) { setError('Informe o nome da matéria.'); return; }
    try { await add.mutateAsync({ name: n, discipline_key: discipline }); setName(''); setDiscipline(null); } catch (e) { setError(toAppError(e).message); }
  }
  function confirmDelete() {
    const run = () => { del.mutate(t.id, { onSuccess: () => router.replace('/concursos') }); };
    if (Platform.OS === 'web') { if (typeof window !== 'undefined' && window.confirm('Excluir este concurso e suas matérias? As respostas já dadas no banco de questões continuam no seu histórico.')) run(); return; }
    Alert.alert('Excluir concurso?', 'As matérias deste concurso serão removidas. Seu histórico de respostas continua salvo.', [{ text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: run }]);
  }

  return (
    <Screen testID="concurso-detail">
      <Stack.Screen options={{ title: 'Concurso' }} />
      <View style={{ gap: 6 }}>
        <Text variant="title">{t.title}</Text>
        <Text color="textMuted">{[t.institution, t.exam_board].filter(Boolean).join(' · ') || 'Sem instituição informada'}</Text>
        {days != null ? <Badge tone={days >= 0 ? 'info' : 'neutral'} label={days > 0 ? `Faltam ${days} ${days === 1 ? 'dia' : 'dias'}` : days === 0 ? 'Prova hoje' : 'Prova já realizada'} /> : null}
        {t.notice_url ? <Button label="Abrir edital" variant="ghost" size="sm" fullWidth={false} icon="open-outline" onPress={() => void openExternal(t.notice_url)} /> : null}
      </View>

      <SectionHeader title="Matérias do edital" />
      <QueryState query={subjects} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="list-outline" title="Nenhuma matéria ainda" message="Adicione as matérias do edital. Se houver questões da disciplina no banco, você poderá treinar por aqui." />}>
        {(list) => (
          <View style={{ gap: 10 }}>
            {list.map((s) => (
              <Card key={s.id} style={{ gap: 8 }} testID={`subject-${s.id}`}>
                <Text variant="heading">{s.name}</Text>
                {s.discipline_key ? (
                  <Button label={`Praticar ${DISCIPLINES[s.discipline_key] ?? s.discipline_key}`} size="sm" icon="play" onPress={() => router.push({ pathname: '/concursos/practice', params: { discipline: s.discipline_key!, subjectId: s.id, targetId: t.id, mode: 'practice', count: '10' } })} />
                ) : <Text variant="caption" color="textMuted">Sem banco de questões vinculado: estude pelos cursos e materiais indicados no edital.</Text>}
                <Button label="Remover matéria" variant="ghost" size="sm" fullWidth={false} onPress={() => delSubject.mutate(s.id)} />
              </Card>
            ))}
          </View>
        )}
      </QueryState>

      <Card tone="alt" style={{ gap: 10 }}>
        <Text variant="label">Adicionar matéria</Text>
        {error ? <Banner tone="danger" message={error} /> : null}
        <TextField label="Nome da matéria" value={name} onChangeText={setName} placeholder="Ex.: Língua Portuguesa" testID="subject-name" />
        <Text variant="caption" color="textMuted">Vincular a um banco de questões (opcional)</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {Object.entries(DISCIPLINES).map(([k, label]) => <Chip key={k} label={label} selected={discipline === k} onPress={() => setDiscipline(discipline === k ? null : k)} />)}
        </View>
        <Button label="Adicionar" onPress={addSubject} loading={add.isPending} testID="subject-add" />
      </Card>

      {keys.length > 0 ? (
        <Button label={`Simulado com ${Math.min(20, 10 * keys.length)} questões`} icon="timer-outline" onPress={() => router.push({ pathname: '/concursos/practice', params: { discipline: [...new Set(keys)].join(','), targetId: t.id, mode: 'mock', count: String(Math.min(20, 10 * keys.length)) } })} testID="start-mock" />
      ) : null}

      <SectionHeader title="Seu desempenho" />
      <QueryState query={stats} isEmpty={(d) => d.length === 0} empty={<Text color="textMuted">Ainda não há respostas para este concurso. Resolva algumas questões e o desempenho por matéria aparece aqui.</Text>}>
        {(rows) => (
          <View style={{ gap: 10 }}>
            {rows.map((r) => (
              <View key={r.discipline_key} style={{ gap: 4 }}>
                <Text variant="bodySmall">{DISCIPLINES[r.discipline_key] ?? r.discipline_key} — {r.correct}/{r.answered} ({Math.round(r.accuracy * 100)}%)</Text>
                <ProgressBar value={r.accuracy * 100} label={`${DISCIPLINES[r.discipline_key] ?? r.discipline_key}: ${Math.round(r.accuracy * 100)}% de acertos`} />
              </View>
            ))}
          </View>
        )}
      </QueryState>
      <Button label="Caderno de erros deste concurso" variant="secondary" icon="journal-outline" onPress={() => router.push({ pathname: '/concursos/errors', params: { targetId: t.id } })} />
      <Button label="Excluir concurso" variant="danger" onPress={confirmDelete} loading={del.isPending} />
    </Screen>
  );
}
