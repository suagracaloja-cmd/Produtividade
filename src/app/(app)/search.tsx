import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Badge, Card, EmptyState, ErrorState, Icon, Loading, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useCatalog } from '@/features/learning/hooks';
import { useSearch } from '@/features/search/hooks';
import { cleanSnippet, MIN_QUERY } from '@/features/search/query';
import type { SearchHit } from '@/types/db';

/** Busca em cursos e aulas. A consulta roda no servidor (acentos e caixa são ignorados; a RLS limita ao conteúdo publicado). */
export default function Search() {
  const [text, setText] = useState('');
  const s = useSearch(text);
  const catalog = useCatalog();
  const academies = useMemo(() => new Map((catalog.data?.academies ?? []).map((a) => [a.id, a.name])), [catalog.data]);
  const courses = useMemo(() => new Map((catalog.data?.courses ?? []).map((c) => [c.id, c.title])), [catalog.data]);

  const hits = s.enabled ? (s.data ?? []) : [];
  const courseHits = hits.filter((h) => h.kind === 'course');
  const lessonHits = hits.filter((h) => h.kind === 'lesson');
  const open = (h: SearchHit) => router.push(h.kind === 'course' ? `/course/${h.id}` : `/lesson/${h.id}`);

  const hit = (h: SearchHit) => (
    <Card key={`${h.kind}-${h.id}`} onPress={() => open(h)} accessibilityLabel={`${h.kind === 'course' ? 'Curso' : 'Aula'}: ${h.title}`} style={{ gap: 6 }} testID={`hit-${h.kind}-${h.id}`}>
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        <Badge label={academies.get(h.academy_id) ?? 'Academia'} tone="info" />
        {h.kind === 'lesson' ? <Badge label={courses.get(h.course_id) ?? 'Curso'} /> : null}
      </View>
      <Text variant="heading">{h.title}</Text>
      {h.snippet ? <Text variant="bodySmall" color="textMuted" numberOfLines={3}>{cleanSnippet(h.snippet)}</Text> : null}
    </Card>
  );

  return (
    <Screen testID="search">
      <TextField
        label="Buscar cursos e aulas"
        value={text}
        onChangeText={setText}
        placeholder="Ex.: comunicação, SQL, entrevista…"
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        maxLength={80}
        hint={`Digite ao menos ${MIN_QUERY} letras. Acentos e maiúsculas não importam.`}
        testID="search-input"
      />

      {!s.enabled && !s.pending ? (
        <EmptyState icon="search-outline" title="O que você quer aprender?" message="Procure por tema, ferramenta ou habilidade. A busca olha títulos, objetivos e o texto das aulas." />
      ) : s.isError ? (
        <ErrorState error={s.error} onRetry={() => void s.refetch()} />
      ) : (s.isLoading || s.pending) && hits.length === 0 ? (
        <Loading label="Buscando…" />
      ) : hits.length === 0 ? (
        <EmptyState icon="file-tray-outline" title="Nada encontrado" message={`Nenhum curso ou aula combina com “${s.term}”. Tente menos palavras ou outro termo.`} />
      ) : (
        <View style={{ gap: 12 }} testID="search-results">
          <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">{hits.length} {hits.length === 1 ? 'resultado' : 'resultados'}</Text>
          {courseHits.length > 0 ? <><SectionHeader title="Cursos" />{courseHits.map(hit)}</> : null}
          {lessonHits.length > 0 ? <><SectionHeader title="Aulas" />{lessonHits.map(hit)}</> : null}
        </View>
      )}
      {s.isFetching && hits.length > 0 ? <View style={{ alignItems: 'center' }}><Icon name="sync" size={16} color="textMuted" /></View> : null}
    </Screen>
  );
}
