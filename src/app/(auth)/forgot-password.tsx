import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Banner, Button, Screen, Text, TextField } from '@/components/ui';
import { forgotSchema } from '@/features/auth/schemas';
import { toAppError } from '@/lib/errors';
import { authService } from '@/services/auth';

export default function ForgotPassword() {
  const [state, setState] = useState<'idle' | 'sent' | string>('idle');
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<{ email: string }>({ resolver: zodResolver(forgotSchema), defaultValues: { email: '' } });
  const onSubmit = handleSubmit(async (v) => {
    setState('idle');
    try { await authService.requestPasswordReset(v.email); setState('sent'); } catch (e) { setState(toAppError(e).message); }
  });
  return (
    <Screen>
      <Text variant="title">Recuperar senha</Text>
      <Text color="textMuted">Informe o e-mail da sua conta. Enviaremos um link para você criar uma nova senha.</Text>
      {state === 'sent' ? <Banner tone="success" message="Se houver uma conta com esse e-mail, o link de recuperação foi enviado. Verifique também a caixa de spam." /> : null}
      {state !== 'idle' && state !== 'sent' ? <Banner tone="danger" message={state} /> : null}
      <Controller control={control} name="email" render={({ field }) => <TextField label="E-mail" value={field.value} onChangeText={field.onChange} autoCapitalize="none" keyboardType="email-address" error={errors.email?.message} testID="forgot-email" />} />
      <Button label="Enviar link" onPress={onSubmit} loading={isSubmitting} testID="forgot-submit" />
    </Screen>
  );
}
