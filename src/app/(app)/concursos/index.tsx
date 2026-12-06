import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Badge, Banner, Button, Card, EmptyState, QueryState, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useCreateTarget, useDisciplineCounts, useTargets } from '@/features/exams/hooks';
import { examTargetSchema, type ExamTargetInput, type ExamTargetValues } from '@/features/exams/schemas';
import { daysUntil } from '@/features/exams/session';
import { formatShortDate, toLocalDate } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { DISCIPLINES } from '@/services/exams';

export default function Concursos() {
  const targets = useTargets();
  const counts = useDisciplineCounts();
  const [adding, setAdding] = useState(false);
  const today = toLocalDate();

  return (
    <Screen testID="concursos" refreshing={targets.isRefetching} onRefresh={() => void targets.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Concursos</Text>
        <Text color="textMuted">Cadastre o concurso, monte as matérias do edital e treine com questões, simulados e caderno de erros.</Text>
      </View>
      <Banner tone="info" message="As questões deste banco são de autoria própria da OLVE, no estilo de bancas. Questões oficiais só entram com fonte verificada; por isso nada aqui é apresentado como prova oficial." />

      <SectionHeader title="Meus concursos" action={adding ? undefined : 'Adicionar'} onAction={() => setAdding(true)} />
      {adding ? <TargetForm onDone={(id) => { setAdding(false); if (id) router.push(`/concursos/${id}`); }} /> : null}

      <QueryState
        query={targets}
        isEmpty={(d) => d.length === 0}
        empty={!adding ? <EmptyState icon="ribbon-outline" title="Nenhum concurso cadastrado" message="Cadastre o concurso que você quer prestar para organizar as matérias e acompanhar o seu desempenho." actionLabel="Cadastrar concurso" onAction={() => setAdding(true)} /> : null}
      >
        {(list) => (
          <View style={{ gap: 12 }}>
            {list.map((t) => {
              const days = daysUntil(t.exam_date, today);
              return (
                <Card key={t.id} onPress={() => router.push(`/concursos/${t.id}`)} accessibilityLabel={`Concurso ${t.title}`} style={{ gap: 6 }} testID={`target-${t.id}`}>
                  <Text variant="heading">{t.title}</Text>
                  <Text variant="bodySmall" color="textMuted">{[t.institution, t.exam_board].filter(Boolean).join(' · ') || 'Sem instituição informada'}</Text>
                  {t.exam_date ? (
                    <Badge tone={days != null && days >= 0 ? 'info' : 'neutral'} label={days == null ? '' : days > 0 ? `Prova em ${days} ${days === 1 ? 'dia' : 'dias'} (${formatShortDate(`${t.exam_date}T12:00:00`)})` : days === 0 ? 'Prova hoje' : `Prova realizada em ${formatShortDate(`${t.exam_date}T12:00:00`)}`} />
                  ) : null}
                </Card>
              );
            })}
          </View>
        )}
      </QueryState>

      <SectionHeader title="Treinar sem edital" />
      <QueryState query={counts} isEmpty={(d) => Object.keys(d).length === 0} empty={<EmptyState icon="help-circle-outline" title="Banco de questões vazio" message="O banco de questões ainda não está disponível neste ambiente. Quem administra o app precisa carregar o conteúdo; você não perdeu nada." />}>
        {(c) => (
          <View style={{ gap: 8 }}>
            {Object.entries(c).sort(([a], [b]) => a.localeCompare(b)).map(([key, n]) => (
              <Card key={key} onPress={() => router.push({ pathname: '/concursos/practice', params: { discipline: key, mode: 'practice', count: '10' } })} accessibilityLabel={`Praticar ${DISCIPLINES[key] ?? key}`} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }} testID={`discipline-${key}`}>
                <View style={{ flex: 1 }}>
                  <Text variant="body">{DISCIPLINES[key] ?? key}</Text>
                  <Text variant="caption" color="textMuted">{n} {n === 1 ? 'questão' : 'questões'}</Text>
                </View>
                <Badge label="Praticar" tone="success" />
              </Card>
            ))}
          </View>
        )}
      </QueryState>
      <Button label="Caderno de erros" variant="secondary" icon="journal-outline" onPress={() => router.push('/concursos/errors')} testID="open-errors" />
    </Screen>
  );
}

function TargetForm({ onDone }: { onDone: (id?: string) => void }) {
  const create = useCreateTarget();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { errors } } = useForm<ExamTargetInput, unknown, ExamTargetValues>({ resolver: zodResolver(examTargetSchema), defaultValues: { title: '', institution: '', exam_board: '', exam_date: '', notice_url: '' } });
  const submit = handleSubmit(async (v) => {
    setError(null);
    try { const t = await create.mutateAsync(v); onDone(t.id); } catch (e) { setError(toAppError(e).message); }
  });
  const field = (name: keyof ExamTargetInput, label: string, extra: Partial<React.ComponentProps<typeof TextField>> = {}) => (
    <Controller control={control} name={name} render={({ field: f }) => (
      <TextField label={label} value={f.value ?? ''} onChangeText={f.onChange} onBlur={f.onBlur} error={errors[name]?.message as string | undefined} testID={`target-${name}`} {...extra} />
    )} />
  );
  return (
    <Card style={{ gap: 12 }} testID="target-form">
      {error ? <Banner tone="danger" message={error} /> : null}
      {field('title', 'Nome do concurso', { placeholder: 'Ex.: Analista Administrativo' })}
      {field('institution', 'Órgão / instituição (opcional)')}
      {field('exam_board', 'Banca (opcional)')}
      {field('exam_date', 'Data da prova (opcional)', { placeholder: 'AAAA-MM-DD', keyboardType: 'numbers-and-punctuation', hint: 'Só informe se a data estiver confirmada no edital.' })}
      {field('notice_url', 'Link do edital (opcional)', { autoCapitalize: 'none', keyboardType: 'url' })}
      <Button label="Salvar concurso" onPress={submit} loading={create.isPending} testID="target-save" />
      <Button label="Cancelar" variant="ghost" onPress={() => onDone()} />
    </Card>
  );
}
