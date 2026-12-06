import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Banner, Button, Card, Chip, ErrorState, Loading, Text } from '@/components/ui';
import { useConversationMessages, useConversations, useDeleteConversation, useSendTutor } from '@/features/ai/hooks';
import { toAppError } from '@/lib/errors';
import { useTheme } from '@/theme/ThemeProvider';
import type { AiMessage } from '@/types/db';

const STARTERS = [
  'Explique juros compostos com um exemplo simples',
  'Como organizo minha semana de estudos?',
  'Me ajude a praticar uma apresentação pessoal em inglês',
  'Monte um plano de revisão para o que estudei esta semana',
];

export default function Tutor() {
  const { colors, radius, fonts, scale } = useTheme();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<ReturnType<typeof toAppError> | null>(null);
  const [usage, setUsage] = useState<{ requests_today: number; limit: number } | null>(null);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const conversations = useConversations();
  const messages = useConversationMessages(conversationId);
  const send = useSendTutor();
  const remove = useDeleteConversation();

  const list: AiMessage[] = messages.data ?? [];
  useEffect(() => { const t = setTimeout(() => scroller.current?.scrollToEnd({ animated: true }), 60); return () => clearTimeout(t); }, [list.length, pending]);

  async function submit(raw?: string) {
    const body = (raw ?? text).trim();
    if (!body || send.isPending) return;
    setError(null); setPending(body); setText('');
    try {
      const reply = await send.mutateAsync({ text: body, conversationId });
      setConversationId(reply.conversation_id);
      setUsage(reply.usage);
    } catch (e) {
      setText(body);                       // devolve o texto para a pessoa não perdê-lo
      setError(toAppError(e));
    } finally { setPending(null); }
  }

  const notConfigured = error?.code === 'ai_not_configured';
  const empty = list.length === 0 && !pending;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} testID="tutor">
      <ScrollView ref={scroller} contentContainerStyle={{ flexGrow: 1, paddingTop: 12, paddingBottom: 16 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.inner}>
          <View style={{ gap: 4 }}>
            <Text variant="title">Professor IA</Text>
            <Text color="textMuted">Tire dúvidas, peça exemplos e pratique. Ele conhece seus cursos em andamento e suas revisões pendentes.</Text>
          </View>

          {conversations.data && conversations.data.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8 }}>
              <Chip label="Nova conversa" icon="add" selected={!conversationId} onPress={() => { setConversationId(null); setError(null); }} testID="tutor-new" />
              {conversations.data.slice(0, 8).map((c) => <Chip key={c.id} label={c.title.length > 28 ? `${c.title.slice(0, 28)}…` : c.title} selected={conversationId === c.id} onPress={() => { setConversationId(c.id); setError(null); }} />)}
            </ScrollView>
          ) : null}

          <Card tone="alt" style={{ gap: 4 }}>
            <Text variant="caption" color="textMuted">A IA pode errar. Confira informações importantes em fontes oficiais. Ela não marca competências como dominadas: isso só acontece com as avaliações dos cursos.</Text>
          </Card>

          {conversationId && messages.isLoading ? <Loading label="Carregando conversa…" /> : null}
          {conversationId && messages.isError ? <ErrorState error={messages.error} onRetry={() => void messages.refetch()} /> : null}

          {empty && !messages.isLoading ? (
            <View style={{ gap: 8 }} testID="tutor-empty">
              <Text variant="label">Comece por aqui</Text>
              {STARTERS.map((s) => <Chip key={s} label={s} onPress={() => void submit(s)} />)}
            </View>
          ) : null}

          {list.map((m) => <Bubble key={m.id} role={m.role} content={m.content} />)}
          {pending ? <Bubble role="user" content={pending} /> : null}
          {send.isPending ? <Bubble role="assistant" content="Pensando…" muted /> : null}

          {notConfigured ? (
            <Banner tone="info" title="Professor IA ainda não configurado" message="Este ambiente não tem um provedor de IA ativo. Todo o restante do app (cursos, exercícios, revisões, notícias) funciona normalmente. Quem administra o projeto encontra o passo a passo em docs/SETUP.md." />
          ) : error ? <Banner tone={error.code === 'ai_quota' ? 'warning' : 'danger'} message={error.message} /> : null}
          {usage ? <Text variant="caption" color="textMuted" align="center">{usage.requests_today} de {usage.limit} usos hoje</Text> : null}
          {conversationId ? <Button label="Apagar esta conversa" variant="ghost" size="sm" fullWidth={false} onPress={() => { remove.mutate(conversationId); setConversationId(null); }} /> : null}
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.bg, borderTopColor: colors.border }]}>
        <View style={styles.footerInner}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Escreva sua dúvida…"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="Mensagem para o Professor IA"
            multiline
            maxLength={4000}
            testID="tutor-input"
            style={{ flex: 1, minHeight: 48, maxHeight: 120, color: colors.text, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md, paddingHorizontal: 14, paddingTop: 12, paddingBottom: 12, fontFamily: fonts.regular, fontSize: 16 * scale }}
          />
          <Button label="Enviar" icon="send" fullWidth={false} onPress={() => void submit()} disabled={!text.trim() || send.isPending} loading={send.isPending} testID="tutor-send" />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function Bubble({ role, content, muted }: { role: 'user' | 'assistant'; content: string; muted?: boolean }) {
  const { colors, radius } = useTheme();
  const mine = role === 'user';
  return (
    <View style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '90%' }} accessibilityLabel={`${mine ? 'Você' : 'Professor IA'}: ${content}`}>
      <View style={{ backgroundColor: mine ? colors.primary : colors.surface, borderColor: mine ? colors.primary : colors.border, borderWidth: StyleSheet.hairlineWidth, borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: 10 }}>
        <Text color={mine ? 'onPrimary' : muted ? 'textMuted' : 'text'} selectable>{content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inner: { width: '100%', maxWidth: 720, alignSelf: 'center', gap: 14, paddingHorizontal: 16 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingVertical: 10, paddingHorizontal: 16 },
  footerInner: { width: '100%', maxWidth: 720, alignSelf: 'center', flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
});
