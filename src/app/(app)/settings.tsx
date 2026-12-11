import React, { useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Avatar } from '@/components/Avatar';
import { Banner, Button, Card, Chip, ErrorState, Loading, Screen, SectionHeader, Text, TextField } from '@/components/ui';
import { useAvatarUrl, useRemoveAvatar, useUploadAvatar } from '@/features/avatar/hooks';
import { usePreferences, useProfile } from '@/features/auth/hooks';
import { useNotificationPermission } from '@/features/reminders/hooks';
import { openSystemSettings, remindersSupported, requestPermission, sendTestReminder } from '@/features/reminders/notifications';
import { DEFAULT_REMINDER_MINUTES, REMINDER_TIMES, clockLabel } from '@/features/reminders/schedule';
import { env } from '@/lib/env';
import { WEEKDAY_SHORT } from '@/lib/format';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { authService } from '@/services/auth';
import { avatarService } from '@/services/avatar';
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
    mutationFn: (patch: Partial<Omit<Preferences, 'user_id' | 'language'>>) => profileService.updatePreferences(uid, patch),
    onSuccess: (data) => { qc.setQueryData([...qk.prefs, uid], data); setSaved(true); setError(null); },
    onError: (e) => { setError(toAppError(e).message); setSaved(false); },
  });
  const saveName = useMutation({
    mutationFn: (n: string) => profileService.updateProfile(uid, { full_name: n }),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: qk.profile }); setSaved(true); setError(null); },
    onError: (e) => setError(toAppError(e).message),
  });

  const avatarUrl = useAvatarUrl(profile.data);
  const uploadAvatar = useUploadAvatar();
  const removeAvatar = useRemoveAvatar();
  const permission = useNotificationPermission();
  const [reminderBusy, setReminderBusy] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  if (prefs.isLoading || profile.isLoading) return <Loading />;
  if (prefs.isError) return <ErrorState error={prefs.error} onRetry={() => void prefs.refetch()} />;
  const p = prefs.data!;
  const toggleDay = (d: number) => {
    const next = p.preferred_study_days.includes(d) ? p.preferred_study_days.filter((x) => x !== d) : [...p.preferred_study_days, d].sort();
    if (next.length > 0) save.mutate({ preferred_study_days: next });
  };

  /** Liga/desliga os lembretes. Ligar pede a permissão do sistema; sem ela, nada é ligado e o usuário vê como liberar. */
  async function toggleReminders(on: boolean) {
    setError(null); setInfo(null);
    if (!on) { save.mutate({ notifications_enabled: false }); return; }
    setReminderBusy(true);
    try {
      const granted = await requestPermission();
      await permission.refresh();
      if (!granted) { setError('Para receber lembretes, permita as notificações do OLVE nos ajustes do Android.'); return; }
      save.mutate({ notifications_enabled: true });
    } catch (e) { setError(toAppError(e).message); } finally { setReminderBusy(false); }
  }
  async function testReminder() {
    setError(null); setInfo(null);
    try { await sendTestReminder(p.daily_available_minutes); setInfo('Lembrete de teste enviado: ele chega em alguns segundos.'); } catch (e) { setError(toAppError(e).message); }
  }

  /** Seletor de fotos do sistema (no Android, o Photo Picker: não pede permissão de acesso à galeria). */
  async function pickPhoto() {
    setError(null);
    try {
      const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 1 });
      if (r.canceled || !r.assets[0]) return;
      uploadAvatar.mutate(r.assets[0].uri, { onSuccess: () => { setSaved(true); setError(null); }, onError: (e) => { setError(toAppError(e).message); setSaved(false); } });
    } catch (e) { setError(toAppError(e).message); }
  }

  async function deleteAccount() {
    setDeleting(true); setError(null);
    try {
      // Apagar a conta não remove arquivos do Storage: a foto sai antes (e a exclusão só segue se ela saiu).
      if (profile.data?.avatar_path) await avatarService.remove(uid);
      await profileService.deleteAccount();
      await authService.signOut().catch(() => { /* a sessão já foi invalidada pela exclusão */ });
      qc.clear();
    } catch (e) { setError(toAppError(e).message); setDeleting(false); }
  }

  return (
    <Screen testID="settings">
      <Stack.Screen options={{ title: 'Configurações' }} />
      {error ? <Banner tone="danger" message={error} /> : null}
      {info && !error ? <Banner tone="info" message={info} /> : null}
      {saved && !error ? <Banner tone="success" message="Alterações salvas." /> : null}

      <SectionHeader title="Perfil" />
      <Card style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Avatar name={profile.data?.full_name} uri={avatarUrl.data} size={72} testID="settings-avatar" />
          <View style={{ flex: 1, gap: 8 }}>
            <Button label={profile.data?.avatar_path ? 'Trocar foto' : 'Escolher foto'} icon="image-outline" variant="secondary" size="sm" fullWidth={false} loading={uploadAvatar.isPending} onPress={() => void pickPhoto()} testID="avatar-pick" />
            {profile.data?.avatar_path ? <Button label="Remover foto" variant="ghost" size="sm" fullWidth={false} loading={removeAvatar.isPending} onPress={() => removeAvatar.mutate(undefined, { onSuccess: () => { setSaved(true); setError(null); }, onError: (e) => setError(toAppError(e).message) })} testID="avatar-remove" /> : null}
          </View>
        </View>
        <Text variant="caption" color="textMuted">A foto fica guardada de forma privada na sua conta e só você a vê. Aceitamos imagens de qualquer tamanho; reduzimos para 512 px.</Text>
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

      <SectionHeader title="Lembretes de estudo" />
      <Card style={{ gap: 12 }} testID="reminders-card">
        {!remindersSupported() ? (
          <Text variant="bodySmall" color="textMuted" testID="reminders-unsupported">Os lembretes funcionam no aplicativo instalado no celular. Nesta versão (navegador) eles não estão disponíveis.</Text>
        ) : (
          <>
            <Text variant="bodySmall" color="textMuted">Um aviso nos seus dias de estudo, no horário que você escolher. Os avisos são criados no próprio aparelho: nada sai dele.</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Chip label="Ativados" selected={p.notifications_enabled} onPress={() => { if (!p.notifications_enabled && !reminderBusy) void toggleReminders(true); }} testID="reminders-on" />
              <Chip label="Desativados" selected={!p.notifications_enabled} onPress={() => { if (p.notifications_enabled) void toggleReminders(false); }} testID="reminders-off" />
            </View>
            {p.notifications_enabled && permission.state && permission.state !== 'granted' ? (
              <Banner tone="warning" title="Notificações bloqueadas" message="Os lembretes estão ativados, mas o Android está bloqueando as notificações do OLVE.">
                <Button label="Abrir ajustes do aplicativo" variant="secondary" size="sm" fullWidth={false} onPress={() => { void openSystemSettings(); }} testID="reminders-open-settings" />
              </Banner>
            ) : null}
            {p.notifications_enabled ? (
              <>
                <Text variant="label">Horário</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {REMINDER_TIMES.map((m) => <Chip key={m} label={clockLabel(m)} selected={(p.reminder_minutes ?? DEFAULT_REMINDER_MINUTES) === m} onPress={() => save.mutate({ reminder_minutes: m })} testID={`reminder-time-${m}`} />)}
                </View>
                <Text variant="caption" color="textMuted">Nos dias marcados em “Dias de estudo”, no fuso do seu aparelho.</Text>
                <Button label="Enviar lembrete de teste" variant="ghost" size="sm" fullWidth={false} icon="notifications-outline" onPress={() => void testReminder()} testID="reminders-test" />
              </>
            ) : null}
          </>
        )}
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
