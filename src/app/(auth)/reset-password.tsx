import React, { useEffect, useState } from 'react';
import { router } from 'expo-router';
import * as Linking from 'expo-linking';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Banner, Button, Loading, Screen, Text, TextField } from '@/components/ui';
import { resetSchema } from '@/features/auth/schemas';
import { toAppError } from '@/lib/errors';
import { authService } from '@/services/auth';

/** Abre pelo link do e-mail de recuperação. Os tokens chegam no fragmento da URL (deep link). */
export default function ResetPassword() {
  const url = Linking.useURL();
  const [ready, setReady] = useState<'checking' | 'ok' | 'invalid'>('checking');
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<{ password: string; confirm: string }>({ resolver: zodResolver(resetSchema), defaultValues: { password: '', confirm: '' } });

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const applied = url ? await authService.applyRecoveryUrl(url) : false;
        const session = applied ? true : !!(await authService.getSession()); // no web, o SDK já processou a URL
        if (alive) setReady(session ? 'ok' : 'invalid');
      } catch { if (alive) setReady('invalid'); }
    })();
    return () => { alive = false; };
  }, [url]);

  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    try { await authService.updatePassword(v.password); router.replace('/'); } catch (e) { setError(toAppError(e).message); }
  });

  if (ready === 'checking') return <Loading label="Validando o link…" />;
  if (ready === 'invalid') {
    return (
      <Screen>
        <Text variant="title">Link inválido ou expirado</Text>
        <Banner tone="warning" message="Solicite um novo link de recuperação para continuar." />
        <Button label="Pedir novo link" onPress={() => router.replace('/forgot-password')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <Text variant="title">Crie uma nova senha</Text>
      {error ? <Banner tone="danger" message={error} /> : null}
      <Controller control={control} name="password" render={({ field }) => <TextField label="Nova senha" value={field.value} onChangeText={field.onChange} secureTextEntry error={errors.password?.message} />} />
      <Controller control={control} name="confirm" render={({ field }) => <TextField label="Confirmar nova senha" value={field.value} onChangeText={field.onChange} secureTextEntry error={errors.confirm?.message} />} />
      <Button label="Salvar nova senha" onPress={onSubmit} loading={isSubmitting} />
    </Screen>
  );
}
