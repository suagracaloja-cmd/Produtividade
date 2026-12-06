import React, { useMemo, useState } from 'react';
import {Pressable, ScrollView, View} from 'react-native';
import { router } from 'expo-router';
import { Badge, Banner, Button, Card, Chip, EmptyState, ErrorState, Icon, Loading, Screen, Text, TextField } from '@/components/ui';
import { NEWS_CATEGORIES, useBookmarks, useNewsFeed, useNewsStatus, useSources, useToggleBookmark } from '@/features/news/hooks';
import { formatDateTime, formatShortDate, timeAgo } from '@/lib/format';
import type { NewsArticle } from '@/types/db';
import { openExternal } from '@/lib/external-link';

export default function News() {
  const [category, setCategory] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState('');
  const [term, setTerm] = useState('');
  const status = useNewsStatus();
  const sources = useSources();
  const bookmarks = useBookmarks();
  const feed = useNewsFeed({ category: saved ? null : category, search: term, ids: saved ? bookmarks.data ?? [] : undefined });
  const toggle = useToggleBookmark();
  const sourceName = useMemo(() => new Map((sources.data ?? []).map((s) => [s.id, s.name])), [sources.data]);
  const articles = feed.data?.pages.flat() ?? [];
  const st = status.data;

  return (
    <Screen tabs testID="news" refreshing={feed.isRefetching} onRefresh={() => { void feed.refetch(); void status.refetch(); }}>
      <View style={{ gap: 4 }}>
        <Text variant="title">Evolve News</Text>
        <Text color="textMuted">Notícias reais, de fontes jornalísticas, sempre com data e link para o original.</Text>
      </View>

      {st ? (
        st.last_success_at ? (
          <Banner tone={st.sources_failing > 0 ? 'warning' : 'info'} title={`Última atualização: ${formatDateTime(st.last_success_at)}`}
            message={st.sources_failing > 0 ? `${st.sources_failing} de ${st.sources_total} fontes estão com falha. As notícias abaixo são as últimas coletadas com sucesso — não são novas.` : `${st.sources_ok} de ${st.sources_total} fontes respondendo.`} />
        ) : (
          <Banner tone="warning" title="Nenhuma coleta concluída ainda" message={st.last_attempt_at ? `Última tentativa: ${formatDateTime(st.last_attempt_at)}. Nenhuma fonte respondeu com sucesso até agora.` : 'A coleta automática ainda não rodou neste ambiente. Quando rodar, as notícias aparecem aqui.'} />
        )
      ) : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8 }}>
        {NEWS_CATEGORIES.map((c) => <Chip key={c.label} label={c.label} selected={!saved && category === c.id} onPress={() => { setSaved(false); setCategory(c.id); }} testID={`news-cat-${c.id ?? 'all'}`} />)}
        <Chip label="Salvas" icon="bookmark" selected={saved} onPress={() => setSaved(true)} testID="news-saved" />
      </ScrollView>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end' }}>
        <View style={{ flex: 1 }}><TextField label="Buscar nos títulos" value={search} onChangeText={setSearch} onSubmitEditing={() => setTerm(search)} returnKeyType="search" autoCapitalize="none" testID="news-search" /></View>
        <Button label="Buscar" size="sm" variant="secondary" fullWidth={false} onPress={() => setTerm(search)} />
      </View>

      {feed.isLoading ? <Loading label="Carregando notícias…" /> : null}
      {feed.isError ? <ErrorState error={feed.error} onRetry={() => void feed.refetch()} /> : null}
      {!feed.isLoading && !feed.isError && articles.length === 0 ? (
        <EmptyState icon={saved ? 'bookmark-outline' : 'newspaper-outline'}
          title={saved ? 'Nenhuma notícia salva' : term ? 'Nada encontrado' : 'Ainda não há notícias coletadas'}
          message={saved ? 'Toque no marcador de uma notícia para guardá-la aqui.' : term ? `Nenhum título contém “${term}”.` : 'O jornal só exibe notícias reais coletadas das fontes. Nada é inventado ou preenchido com exemplos.'} />
      ) : null}
      {articles.map((a) => (
        <ArticleCard key={a.id} a={a} source={sourceName.get(a.source_id)} saved={!!bookmarks.data?.includes(a.id)} onToggle={() => toggle.mutate({ id: a.id, on: !bookmarks.data?.includes(a.id) })} />
      ))}
      {feed.hasNextPage ? <Button label="Carregar mais" variant="secondary" onPress={() => void feed.fetchNextPage()} loading={feed.isFetchingNextPage} /> : null}
    </Screen>
  );
}

function ArticleCard({ a, source, saved, onToggle }: { a: NewsArticle; source?: string; saved: boolean; onToggle: () => void }) {
  const [now] = useState(() => Date.now()); // referência fixa por renderização do cartão
  const ageDays = (now - new Date(a.published_at).getTime()) / 86_400_000;
  return (
    <Card style={{ gap: 8 }} testID={`article-${a.id}`}>
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        {source ? <Badge label={source} tone="info" /> : null}
        <Badge label={a.category} />
        {ageDays > 7 ? <Badge label={`Publicada em ${formatShortDate(a.published_at)}`} tone="warning" /> : null}
      </View>
      <Pressable onPress={() => router.push(`/article/${a.id}`)} accessibilityRole="link" accessibilityLabel={a.title}>
        <Text variant="heading">{a.title}</Text>
      </Pressable>
      {a.excerpt ? <Text variant="bodySmall" color="textMuted" numberOfLines={3}>{a.excerpt}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="caption" color="textMuted">{timeAgo(a.published_at)}</Text>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <Button label="Fonte original" variant="ghost" size="sm" fullWidth={false} icon="open-outline" onPress={() => void openExternal(a.original_url)} />
          <Pressable onPress={onToggle} accessibilityRole="button" accessibilityLabel={saved ? 'Remover dos salvos' : 'Salvar notícia'} hitSlop={8} style={{ minWidth: 44, minHeight: 38, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={saved ? 'bookmark' : 'bookmark-outline'} color={saved ? 'primary' : 'textMuted'} />
          </Pressable>
        </View>
      </View>
    </Card>
  );
}
