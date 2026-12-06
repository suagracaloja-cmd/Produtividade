import React, { useState } from 'react';
import {View} from 'react-native';
import { Stack } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Banner, Button, Card, Chip, ErrorState, Loading, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { usePreferences, useProfile } from '@/features/auth/hooks';
import { env } from '@/lib/env';
import { WEEKDAY_SHORT } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { authService } from '@/services/auth';
import { profileService } from '@/services/profile';
import { useUserId } from '@/stores/session';
import type { Preferences } from '@/types/db';
import { openExternal } from '@/lib/external-link';

const MINUTES = [20, 30, 45, 60, 90, 120];
const THEMES = [['system', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']] as const;
const SIZES = [['normal', 'Normal'], ['large', 'Grande'], ['xlarge', 'Muito grande']] as const;
const CONFIRM_WORD = 'EXCLUIR';

export default function Settings() {
  const uid = useUserId()!;
  const prefs = usePreferences();
  const profile = useProfile();
  const qc = useQueryClient();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState<string | null>(null);
  const [confirm, setConfirm] = useState('');
  const [deleting, setDeleting] = useState(false);

  const save = useMutation({
    mutationFn: (patch: Partial<Omit<Preferences, 'user_id' | 'language' | 'notifications_enabled'>>) => profileService.updatePreferences(uid, patch),
    onSuccess: (data) => { qc.setQueryData([...qk.prefs, uid], data); setSaved(true); setError(null); },
    onError: (e) => { setError(toAppError(e).message); setSaved(false); },
  });
  const saveName = useMutation({
    mutationFn: (n: string) => profileService.updateProfile(uid, { full_name: n }),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: qk.profile }); setSaved(true); setError(null); },
    onError: (e) => setError(toAppError(e).message),
  });

  if (prefs.isLoading || profile.isLoading) return <Loading />;
  if (prefs.isError) return <ErrorState error={prefs.error} onRetry={() => void prefs.refetch()} />;
  const p = prefs.data!;
  const toggleDay = (d: number) => {
    const next = p.preferred_study_days.includes(d) ? p.preferred_study_days.filter((x) => x !== d) : [...p.preferred_study_days, d].sort();
    if (next.length > 0) save.mutate({ preferred_study_days: next });
  };

  async function deleteAccount() {
    setDeleting(true); setError(null);
    try {
      await profileService.deleteAccount();
      await authService.signOut().catch(() => { /* a sessão já foi invalidada pela exclusão */ });
      qc.clear();
    } catch (e) { setError(toAppError(e).message); setDeleting(false); }
  }

  return (
    <Screen testID="settings">
      <Stack.Screen options={{ title: 'Configurações' }} />
      {error ? <Banner tone="danger" message={error} /> : null}
      {saved && !error ? <Banner tone="success" message="Alterações salvas." /> : null}

      <SectionHeader title="Perfil" />
      <Card style={{ gap: 10 }}>
        <TextField label="Nome" value={name ?? profile.data?.full_name ?? ''} onChangeText={setName} testID="settings-name" />
        <Button label="Salvar nome" variant="secondary" disabled={!name || name.trim().length < 2 || name.trim() === profile.data?.full_name} loading={saveName.isPending} onPress={() => saveName.mutate(name!.trim())} />
      </Card>

      <SectionHeader title="Estudo" />
      <Card style={{ gap: 12 }}>
        <Text variant="label">Tempo disponível por dia</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {MINUTES.map((m) => <Chip key={m} label={`${m} min`} selected={p.daily_available_minutes === m} onPress={() => save.mutate({ daily_available_minutes: m })} />)}
        </View>
        <Text variant="label">Dias de estudo</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {WEEKDAY_SHORT.map((d, i) => <Chip key={d} label={d} selected={p.preferred_study_days.includes(i)} onPress={() => toggleDay(i)} />)}
        </View>
      </Card>

      <SectionHeader title="Aparência e acessibilidade" />
      <Card style={{ gap: 12 }}>
        <Text variant="label">Tema</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {THEMES.map(([v, l]) => <Chip key={v} label={l} selected={p.theme === v} onPress={() => save.mutate({ theme: v })} testID={`theme-${v}`} />)}
        </View>
        <Text variant="label">Tamanho do texto</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {SIZES.map(([v, l]) => <Chip key={v} label={l} selected={p.text_size === v} onPress={() => save.mutate({ text_size: v })} testID={`size-${v}`} />)}
        </View>
      </Card>

      <SectionHeader title="Conta" />
      <Card style={{ gap: 10 }}>
        <Button label="Sair da conta" variant="secondary" icon="log-out-outline" onPress={() => { void authService.signOut().then(() => qc.clear()); }} testID="sign-out" />
      </Card>

      {env.privacyUrl || env.termsUrl ? (
        <>
          <SectionHeader title="Privacidade e termos" />
          <Card style={{ gap: 10 }}>
            {env.privacyUrl ? <Button label="Política de privacidade" variant="secondary" icon="shield-checkmark-outline" onPress={() => { void openExternal(env.privacyUrl); }} testID="open-privacy" /> : null}
            {env.termsUrl ? <Button label="Termos de uso" variant="secondary" icon="document-text-outline" onPress={() => { void openExternal(env.termsUrl); }} testID="open-terms" /> : null}
          </Card>
        </>
      ) : null}

      <SectionHeader title="Zona de risco" />
      <Card style={{ gap: 10, borderColor: 'transparent' }}>
        <Text variant="label" color="danger">Excluir minha conta</Text>
        <Text variant="bodySmall" color="textMuted">Remove sua conta e todos os seus dados (progresso, tarefas, anotações). Isso não pode ser desfeito.</Text>
        <TextField label={`Digite ${CONFIRM_WORD} para confirmar`} value={confirm} onChangeText={setConfirm} autoCapitalize="characters" testID="delete-confirm" />
        <Button label="Excluir conta definitivamente" variant="danger" disabled={confirm.trim() !== CONFIRM_WORD} loading={deleting} onPress={deleteAccount} testID="delete-account" />
      </Card>
    </Screen>
  );
}
