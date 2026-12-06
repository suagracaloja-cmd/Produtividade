import React, { useMemo, useState } from 'react';
import {View} from 'react-native';
import { router } from 'expo-router';
import { Badge, Banner, Button, Card, Chip, EmptyState, QueryState, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useLearningState } from '@/features/learning/hooks';
import { usePoliticalCases, usePoliticalConcepts, usePoliticalReadings } from '@/features/politics/hooks';
import { POLITICS_NOTICE, safeHttpUrl } from '@/features/politics/safe-link';
import type { PoliticalCase, PoliticalConcept, PoliticalReading } from '@/types/db';
import { openExternal } from '@/lib/external-link';

type Tab = 'courses' | 'concepts' | 'readings' | 'cases';
const TABS: { key: Tab; label: string }[] = [
  { key: 'courses', label: 'Cursos' }, { key: 'concepts', label: 'Conceitos' }, { key: 'readings', label: 'Leituras' }, { key: 'cases', label: 'Casos' },
];

export default function Politics() {
  const [tab, setTab] = useState<Tab>('courses');
  return (
    <Screen testID="politics">
      <View style={{ gap: 4 }}>
        <Text variant="title">Ciência Política</Text>
        <Text color="textMuted">Entender como o poder, as instituições e as ideias funcionam.</Text>
      </View>
      <Banner tone="info" message={POLITICS_NOTICE} />
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }} accessibilityRole="tablist">
        {TABS.map((t) => <Chip key={t.key} label={t.label} selected={tab === t.key} onPress={() => setTab(t.key)} testID={`politics-tab-${t.key}`} />)}
      </View>
      {tab === 'courses' ? <Courses /> : tab === 'concepts' ? <Concepts /> : tab === 'readings' ? <Readings /> : <Cases />}
    </Screen>
  );
}

function Courses() {
  const learning = useLearningState();
  return (
    <QueryState query={learning.catalog}>
      {(catalog) => {
        const academy = catalog.academies.find((a) => a.slug === 'politics');
        const courses = catalog.courses.filter((c) => c.academy_id === academy?.id);
        if (!courses.length) return <EmptyState icon="business-outline" title="Nenhum curso publicado" message="Os cursos desta escola aparecem aqui assim que forem publicados." />;
        return (
          <View style={{ gap: 12 }}>
            {academy?.description ? <Text variant="bodySmall" color="textMuted">{academy.description}</Text> : null}
            {courses.map((c) => (
              <Card key={c.id} onPress={() => router.push(`/course/${c.id}`)} style={{ gap: 6 }} testID={`politics-course-${c.slug}`}>
                {c.level_code ? <Text variant="caption" color="textMuted">{`NÍVEL ${c.level_code.replace(/^N/, '')} DE 8`}</Text> : null}
                <Text variant="heading">{c.title}</Text>
                <Text variant="bodySmall" color="textMuted" numberOfLines={3}>{c.description}</Text>
              </Card>
            ))}
          </View>
        );
      }}
    </QueryState>
  );
}

function Concepts() {
  const q = usePoliticalConcepts();
  const [term, setTerm] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const filtered = useMemo(() => {
    const t = term.trim().toLowerCase();
    return (q.data ?? []).filter((c) => !t || c.term.toLowerCase().includes(t) || c.definition.toLowerCase().includes(t));
  }, [q.data, term]);
  return (
    <QueryState query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="book-outline" title="Sem conceitos" message="Nenhum conceito publicado ainda." />}>
      {() => (
        <View style={{ gap: 10 }}>
          <TextField label="Buscar conceito" value={term} onChangeText={setTerm} hint="Ex.: federalismo" testID="politics-search" />
          {filtered.length === 0
            ? <EmptyState icon="search-outline" title="Nada encontrado" message="Tente outro termo." />
            : filtered.map((c) => <ConceptCard key={c.id} c={c} open={open === c.id} onToggle={() => setOpen(open === c.id ? null : c.id)} />)}
        </View>
      )}
    </QueryState>
  );
}

function ConceptCard({ c, open, onToggle }: { c: PoliticalConcept; open: boolean; onToggle: () => void }) {
  return (
    <Card onPress={onToggle} accessibilityLabel={`${c.term}. ${open ? 'Recolher' : 'Expandir'}`} style={{ gap: 6 }}>
      <Text variant="heading">{c.term}</Text>
      <Text variant="bodySmall" numberOfLines={open ? undefined : 2}>{c.definition}</Text>
      {open ? (
        <View style={{ gap: 8 }}>
          {c.historical_context ? <><Text variant="label">Contexto histórico</Text><Text variant="bodySmall">{c.historical_context}</Text></> : null}
          {c.related_concepts_json.length ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>{c.related_concepts_json.map((r) => <Badge key={r} label={r} />)}</View> : null}
          <Links refs={c.references_json} />
        </View>
      ) : null}
    </Card>
  );
}

function Links({ refs }: { refs: { title: string; url?: string }[] }) {
  if (!refs.length) return null;
  return (
    <View style={{ gap: 4 }}>
      <Text variant="label">Fontes</Text>
      {refs.map((r) => {
        const url = safeHttpUrl(r.url);
        return url
          ? <Button key={r.title} label={r.title} variant="ghost" size="sm" icon="open-outline" fullWidth={false} onPress={() => void openExternal(url)} />
          : <Text key={r.title} variant="caption" color="textMuted">• {r.title}</Text>;
      })}
    </View>
  );
}

function Readings() {
  const q = usePoliticalReadings();
  return (
    <QueryState query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="reader-outline" title="Sem leituras" message="Nenhuma leitura publicada ainda." />}>
      {(items) => (
        <View style={{ gap: 10 }}>
          <Text variant="bodySmall" color="textMuted">Leituras de diferentes tradições. Incluir um texto aqui não significa endossá-lo.</Text>
          {items.map((r) => <ReadingCard key={r.id} r={r} />)}
        </View>
      )}
    </QueryState>
  );
}

function ReadingCard({ r }: { r: PoliticalReading }) {
  const url = safeHttpUrl(r.source_url);
  return (
    <Card style={{ gap: 6 }}>
      <Badge label={r.reading_type} />
      <Text variant="heading">{r.title}</Text>
      <Text variant="caption" color="textMuted">{r.author}{r.publication_date ? ` · ${r.publication_date.slice(0, 4)}` : ''}</Text>
      <Text variant="bodySmall">{r.description}</Text>
      {url ? <Button label="Abrir fonte" variant="secondary" size="sm" icon="open-outline" fullWidth={false} onPress={() => void openExternal(url)} /> : null}
    </Card>
  );
}

function Cases() {
  const q = usePoliticalCases();
  return (
    <QueryState query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="git-compare-outline" title="Sem casos" message="Nenhum estudo de caso publicado ainda." />}>
      {(items) => <View style={{ gap: 10 }}>{items.map((c) => <CaseCard key={c.id} c={c} />)}</View>}
    </QueryState>
  );
}

function CaseCard({ c }: { c: PoliticalCase }) {
  const [open, setOpen] = useState(false);
  return (
    <Card onPress={() => setOpen(!open)} accessibilityLabel={`${c.title}. ${open ? 'Recolher' : 'Ver perspectivas'}`} style={{ gap: 8 }}>
      {c.historical_period ? <Badge label={c.historical_period} tone="info" /> : null}
      <Text variant="heading">{c.title}</Text>
      <Text variant="bodySmall" numberOfLines={open ? undefined : 3}>{c.description}</Text>
      {open ? (
        <View style={{ gap: 8 }}>
          <SectionHeader title="Perspectivas em debate" />
          {c.perspectives_json.map((p) => (
            <View key={p.label} style={{ gap: 2 }}><Text variant="label">{p.label}</Text><Text variant="bodySmall">{p.view}</Text></View>
          ))}
          <Text variant="caption" color="textMuted">Compare as perspectivas e as fontes antes de concluir. Nenhuma delas é apresentada como a correta.</Text>
          <Links refs={c.references_json} />
        </View>
      ) : <Text variant="caption" color="primary">Toque para ver as perspectivas</Text>}
    </Card>
  );
}
