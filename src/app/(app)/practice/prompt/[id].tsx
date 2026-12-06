import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Badge, Banner, Button, Card, ErrorState, Loading, Screen, Text, TextField } from '@/components/ui';
import { averageSelfScore, weakestCriteria } from '@/features/practice/self-score';
import { usePrompts, useRequestFeedback, useSubmissions, useSubmitPractice } from '@/features/practice/hooks';
import { toAppError } from '@/lib/errors';
import { formatDateTime } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';
import type { PracticeSubmission } from '@/types/db';

export default function PracticePrompt() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const interview = usePrompts('interview');
  const lab = usePrompts('communication_lab');
  const submissions = useSubmissions();
  const prompt = useMemo(() => [...(interview.data ?? []), ...(lab.data ?? [])].find((p) => p.id === id), [interview.data, lab.data, id]);

  const [answer, setAnswer] = useState('');
  const [scores, setScores] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<PracticeSubmission | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aiMessage, setAiMessage] = useState<{ tone: 'info' | 'warning' | 'danger'; text: string } | null>(null);
  const submit = useSubmitPractice();
  const feedback = useRequestFeedback();

  if (interview.isLoading || lab.isLoading) return <Loading />;
  if (interview.isError || lab.isError) return <ErrorState error={interview.error ?? lab.error} onRetry={() => { void interview.refetch(); void lab.refetch(); }} />;
  if (!prompt) return <ErrorState error={new Error('not_found')} />;
  const criteria = prompt.criteria_json;
  const ids = criteria.map((c) => c.id);
  const previous = (submissions.data ?? []).filter((s) => s.prompt_id === prompt.id);
  const avg = saved ? averageSelfScore(saved.self_scores_json, ids) : null;
  const weak = saved ? weakestCriteria(saved.self_scores_json, criteria) : [];

  async function save() {
    const text = answer.trim();
    if (text.length < 20) { setError('Escreva um pouco mais (mín. 20 caracteres) para poder avaliar.'); return; }
    setError(null);
    try { setSaved(await submit.mutateAsync({ prompt_id: prompt!.id, answer_text: text, self_scores_json: scores })); } catch (e) { setError(toAppError(e).message); }
  }
  async function askAi() {
    if (!saved) return;
    setAiMessage(null);
    try { const f = await feedback.mutateAsync(saved.id); setSaved({ ...saved, ai_feedback: f }); }
    catch (e) { const err = toAppError(e); setAiMessage({ tone: err.code === 'ai_not_configured' ? 'info' : 'warning', text: err.message }); }
  }

  return (
    <Screen testID="practice-prompt">
      <Stack.Screen options={{ title: 'Prática' }} />
      <View style={{ gap: 6 }}>
        <Badge tone="info" label={prompt.language === 'en' ? 'Responda em inglês' : 'Responda em português'} />
        <Text variant="title">{prompt.title}</Text>
        <Text>{prompt.prompt}</Text>
      </View>
      {prompt.guidance ? <Card tone="alt" style={{ gap: 4 }}><Text variant="label">Como abordar</Text><Text variant="bodySmall">{prompt.guidance}</Text></Card> : null}
      <Card style={{ gap: 6 }}>
        <Text variant="label">Critérios</Text>
        {criteria.map((c) => <Text key={c.id} variant="bodySmall">• <Text variant="label">{c.label}:</Text> {c.description}</Text>)}
      </Card>

      {!saved ? (
        <View style={{ gap: 12 }}>
          {error ? <Banner tone="danger" message={error} /> : null}
          <TextField label="Sua resposta" value={answer} onChangeText={setAnswer} multiline maxLength={8000} testID="practice-answer" hint="Escreva como se fosse real. Você pode treinar quantas vezes quiser." />
          <Text variant="label">Autoavalie (1 a 5) depois de escrever</Text>
          {criteria.map((c) => <ScoreRow key={c.id} label={c.label} value={scores[c.id]} onChange={(v) => setScores((s) => ({ ...s, [c.id]: v }))} />)}
          <Button label="Salvar tentativa" onPress={save} loading={submit.isPending} testID="practice-save" />
        </View>
      ) : (
        <View style={{ gap: 12 }} testID="practice-result">
          <Banner tone="success" title="Tentativa salva" message={avg != null ? `Sua autoavaliação média foi ${avg.toString().replace('.', ',')} de 5. Isso é só um guia pessoal, não uma nota oficial.` : 'Você não preencheu a autoavaliação; tudo bem, ela é opcional.'} />
          {weak.length > 0 ? <Text variant="bodySmall">Para a próxima: foque em <Text variant="label">{weak.join(' e ')}</Text>.</Text> : null}
          {prompt.model_outline ? <Card tone="alt" style={{ gap: 4 }}><Text variant="label">Estrutura de uma boa resposta (não é a única)</Text><Text variant="bodySmall">{prompt.model_outline}</Text></Card> : null}
          {saved.ai_feedback ? (
            <Card style={{ gap: 4 }} testID="ai-feedback"><View style={{ flexDirection: 'row', gap: 6 }}><Text variant="label">Feedback do Professor IA</Text><Badge label="gerado por IA" /></View><Text selectable>{saved.ai_feedback}</Text></Card>
          ) : (
            <Button label="Pedir feedback ao Professor IA" variant="secondary" icon="sparkles-outline" onPress={askAi} loading={feedback.isPending} testID="ask-ai" />
          )}
          {aiMessage ? <Banner tone={aiMessage.tone} message={aiMessage.text} /> : null}
          <Button label="Tentar de novo" variant="ghost" onPress={() => { setSaved(null); setAnswer(''); setScores({}); }} />
        </View>
      )}

      {previous.length > 0 ? (
        <View style={{ gap: 8 }}>
          <Text variant="heading">Suas tentativas anteriores</Text>
          {previous.slice(0, 5).map((s) => (
            <Card key={s.id} style={{ gap: 4 }}>
              <Text variant="caption" color="textMuted">{formatDateTime(s.created_at)}</Text>
              <Text variant="bodySmall" numberOfLines={4}>{s.answer_text}</Text>
            </Card>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

function ScoreRow({ label, value, onChange }: { label: string; value?: number; onChange: (v: number) => void }) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: 4 }}>
      <Text variant="bodySmall">{label}</Text>
      <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="radiogroup">
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} onPress={() => onChange(n)} accessibilityRole="radio" accessibilityState={{ selected: value === n }} accessibilityLabel={`${label}: nota ${n}`}
            style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: value === n ? colors.primary : colors.border, backgroundColor: value === n ? colors.primary : 'transparent' }}>
            <Text color={value === n ? 'onPrimary' : 'text'}>{n}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
