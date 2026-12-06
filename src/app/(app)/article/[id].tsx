import React, { useEffect, useState } from 'react';
import {View} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Badge, Banner, Button, Card, ErrorState, Loading, Screen, Text } from '@/components/ui';
import { useArticle, useSources, useSummary } from '@/features/news/hooks';
import { formatDateTime } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { newsService } from '@/services/news';
import { useUserId } from '@/stores/session';
import { openExternal } from '@/lib/external-link';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const uid = useUserId();
  const qc = useQueryClient();
  const article = useArticle(id);
  const sources = useSources();
  const summary = useSummary(id);
  const [aiError, setAiError] = useState<string | null>(null);
  const generate = useMutation({
    mutationFn: () => newsService.requestSummary(id),
    onSuccess: (s) => { qc.setQueryData(qk.summary(id), s); setAiError(null); },
    onError: (e) => setAiError(toAppError(e).message),
  });

  useEffect(() => { if (uid && id) newsService.markRead(uid, id).catch(() => { /* histórico é opcional */ }); }, [uid, id]);

  if (article.isLoading) return <Loading />;
  if (article.isError) return <ErrorState error={article.error} onRetry={() => void article.refetch()} />;
  const a = article.data!;
  const source = sources.data?.find((s) => s.id === a.source_id);
  const sm = summary.data;

  return (
    <Screen testID="article">
      <Stack.Screen options={{ title: 'Notícia' }} />
      <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
        {source ? <Badge label={source.name} tone="info" /> : null}
        <Badge label={a.category} />
      </View>
      <Text variant="title">{a.title}</Text>
      <Text variant="caption" color="textMuted">Publicada em {formatDateTime(a.published_at)}{a.author ? ` · ${a.author}` : ''}</Text>
      {a.excerpt ? <Text>{a.excerpt}</Text> : <Text color="textMuted">A fonte não forneceu um trecho. Leia a matéria completa no site original.</Text>}
      <Button label="Ler matéria completa na fonte" icon="open-outline" onPress={() => void openExternal(a.original_url)} testID="open-original" />
      <Text variant="caption" color="textMuted">O OLVE exibe apenas o título e o trecho divulgados pela fonte e leva você ao texto original.</Text>

      <Card tone="alt" style={{ gap: 10 }}>
        <Text variant="heading">Entenda esta notícia (IA)</Text>
        {sm ? (
          <View style={{ gap: 10 }}>
            <Banner tone="info" message="Gerado por IA somente a partir do trecho acima. Confira sempre na fonte." />
            <Labeled tag="Fato (conforme a fonte)" text={sm.summary} />
            {sm.context ? <Labeled tag="Contexto" text={sm.context} /> : null}
            {sm.concepts_json.map((c) => <Labeled key={c.term} tag={`Conceito: ${c.term}`} text={c.explanation} />)}
            {sm.impact_analysis ? <Labeled tag="Análise (interpretação da IA, não é fato)" text={sm.impact_analysis} /> : null}
            {sm.comprehension_questions_json.length > 0 ? (
              <View style={{ gap: 4 }}>
                <Text variant="label">Para pensar</Text>
                {sm.comprehension_questions_json.map((q, i) => <Text key={i} variant="bodySmall">• {q}</Text>)}
              </View>
            ) : null}
          </View>
        ) : (
          <>
            <Text variant="bodySmall" color="textMuted">Resumo, contexto e perguntas para pensar, gerados a partir do trecho recuperado da fonte. É opcional: o jornal funciona sem IA.</Text>
            {aiError ? <Banner tone="warning" message={aiError} /> : null}
            <Button label="Gerar resumo e contexto" variant="secondary" icon="sparkles-outline" onPress={() => generate.mutate()} loading={generate.isPending} disabled={!a.excerpt} testID="generate-summary" />
            {!a.excerpt ? <Text variant="caption" color="textMuted">Sem trecho recuperado, não há texto para a IA resumir.</Text> : null}
          </>
        )}
      </Card>
    </Screen>
  );
}

function Labeled({ tag, text }: { tag: string; text: string }) {
  return (
    <View style={{ gap: 2 }}>
      <Text variant="caption" color="textMuted">{tag.toUpperCase()}</Text>
      <Text variant="bodySmall">{text}</Text>
    </View>
  );
}
