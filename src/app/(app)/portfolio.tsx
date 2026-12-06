import React, { useState } from 'react';
import {View} from 'react-native';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Badge, Banner, Button, Card, Chip, EmptyState, QueryState, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useAddProject, useProjects, useRemoveProject, useSetProjectStatus } from '@/features/portfolio/hooks';
import { projectSchema, type ProjectInput } from '@/features/portfolio/schemas';
import { toAppError } from '@/lib/errors';
import type { PortfolioProject } from '@/types/db';
import { openExternal } from '@/lib/external-link';

const STATUS: Record<PortfolioProject['status'], { label: string; tone: 'neutral' | 'info' | 'success' }> = {
  planned: { label: 'Planejado', tone: 'neutral' }, in_progress: { label: 'Em andamento', tone: 'info' }, completed: { label: 'Concluído', tone: 'success' },
};
const NEXT: Record<PortfolioProject['status'], PortfolioProject['status'] | null> = { planned: 'in_progress', in_progress: 'completed', completed: null };

export default function Portfolio() {
  const projects = useProjects();
  const setStatus = useSetProjectStatus();
  const remove = useRemoveProject();
  const [adding, setAdding] = useState(false);
  return (
    <Screen testID="portfolio" refreshing={projects.isRefetching} onRefresh={() => void projects.refetch()}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Portfólio</Text>
        <Text color="textMuted">Registre projetos reais que você construiu ou está construindo. É o seu histórico de evidências para currículo e entrevistas.</Text>
      </View>
      <SectionHeader title="Meus projetos" action={adding ? undefined : 'Adicionar'} onAction={() => setAdding(true)} />
      {adding ? <ProjectForm onDone={() => setAdding(false)} /> : null}
      <QueryState query={projects} isEmpty={(d) => d.length === 0} empty={!adding ? <EmptyState icon="folder-open-outline" title="Nenhum projeto ainda" message="Quando fizer um exercício prático ou projeto dos cursos de programação, registre aqui com o link do repositório." actionLabel="Adicionar projeto" onAction={() => setAdding(true)} /> : null}>
        {(list) => (
          <View style={{ gap: 12 }}>
            {list.map((p) => (
              <Card key={p.id} style={{ gap: 8 }} testID={`project-${p.id}`}>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}><Badge tone={STATUS[p.status].tone} label={STATUS[p.status].label} />{p.technologies_json.map((t) => <Badge key={t} label={t} />)}</View>
                <Text variant="heading">{p.title}</Text>
                {p.description ? <Text variant="bodySmall" color="textMuted">{p.description}</Text> : null}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {p.repository_url ? <Button label="Abrir repositório" variant="secondary" size="sm" fullWidth={false} icon="open-outline" onPress={() => void openExternal(p.repository_url)} /> : null}
                  {NEXT[p.status] ? <Button label={NEXT[p.status] === 'completed' ? 'Marcar como concluído' : 'Começar'} size="sm" fullWidth={false} onPress={() => setStatus.mutate({ id: p.id, status: NEXT[p.status]! })} /> : null}
                  <Button label="Remover" variant="ghost" size="sm" fullWidth={false} onPress={() => remove.mutate(p.id)} />
                </View>
              </Card>
            ))}
          </View>
        )}
      </QueryState>
    </Screen>
  );
}

function ProjectForm({ onDone }: { onDone: () => void }) {
  const add = useAddProject();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, setValue, formState: { errors } } = useForm<ProjectInput, unknown, { title: string; description?: string; repository_url?: string; technologies: string[]; status: PortfolioProject['status'] }>({
    resolver: zodResolver(projectSchema), defaultValues: { title: '', description: '', repository_url: '', technologies: '', status: 'planned' },
  });
  const status = useWatch({ control, name: 'status' });
  const submit = handleSubmit(async (v) => {
    setError(null);
    try { await add.mutateAsync({ title: v.title, description: v.description, repository_url: v.repository_url, technologies_json: v.technologies, status: v.status }); onDone(); } catch (e) { setError(toAppError(e).message); }
  });
  const field = (name: 'title' | 'description' | 'repository_url' | 'technologies', label: string, extra: Partial<React.ComponentProps<typeof TextField>> = {}) => (
    <Controller control={control} name={name} render={({ field: f }) => (
      <TextField label={label} value={(f.value as string) ?? ''} onChangeText={f.onChange} onBlur={f.onBlur} error={errors[name]?.message as string | undefined} testID={`project-${name}`} {...extra} />
    )} />
  );
  return (
    <Card style={{ gap: 12 }} testID="project-form">
      {error ? <Banner tone="danger" message={error} /> : null}
      {field('title', 'Nome do projeto')}
      {field('description', 'Descrição (opcional)', { multiline: true })}
      {field('repository_url', 'Link do repositório (opcional)', { autoCapitalize: 'none', keyboardType: 'url', placeholder: 'https://github.com/…' })}
      {field('technologies', 'Tecnologias (separe por vírgula)', { placeholder: 'Node.js, PostgreSQL' })}
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        {(Object.keys(STATUS) as PortfolioProject['status'][]).map((s) => <Chip key={s} label={STATUS[s].label} selected={status === s} onPress={() => setValue('status', s)} />)}
      </View>
      <Button label="Salvar projeto" onPress={submit} loading={add.isPending} testID="project-save" />
      <Button label="Cancelar" variant="ghost" onPress={onDone} />
    </Card>
  );
}
