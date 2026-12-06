import React, { useState } from 'react';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Banner, Button, Screen, Text, TextField } from '@/components/ui';
import { SignupForm, signupSchema } from '@/features/auth/schemas';
import { toAppError } from '@/lib/errors';
import { authService } from '@/services/auth';

export default function Signup() {
  const [error, setError] = useState<string | null>(null);
  const [confirmEmail, setConfirmEmail] = useState(false);
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupForm>({ resolver: zodResolver(signupSchema), defaultValues: { fullName: '', email: '', password: '', confirm: '' } });
  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    try {
      const r = await authService.signUp({ email: v.email, password: v.password, fullName: v.fullName });
      if (r.needsEmailConfirmation) setConfirmEmail(true);
      // com sessão imediata, o guard de rotas leva ao onboarding automaticamente
    } catch (e) { setError(toAppError(e).message); }
  });
  if (confirmEmail) {
    return (
      <Screen>
        <Text variant="title">Confirme seu e-mail</Text>
        <Banner tone="success" title="Quase lá" message="Enviamos um link de confirmação para o seu e-mail. Abra a mensagem, confirme e volte para entrar." />
        <Button label="Ir para o login" onPress={() => router.replace('/login')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <Text variant="title">Crie sua conta</Text>
      {error ? <Banner tone="danger" message={error} /> : null}
      <Controller control={control} name="fullName" render={({ field }) => <TextField label="Nome" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} autoComplete="name" textContentType="name" error={errors.fullName?.message} testID="signup-name" />} />
      <Controller control={control} name="email" render={({ field }) => <TextField label="E-mail" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} autoCapitalize="none" keyboardType="email-address" autoComplete="email" error={errors.email?.message} testID="signup-email" />} />
      <Controller control={control} name="password" render={({ field }) => <TextField label="Senha" hint="Mínimo de 8 caracteres, com letras e números." value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} secureTextEntry autoComplete="new-password" textContentType="newPassword" error={errors.password?.message} testID="signup-password" />} />
      <Controller control={control} name="confirm" render={({ field }) => <TextField label="Confirmar senha" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} secureTextEntry autoComplete="new-password" error={errors.confirm?.message} testID="signup-confirm" onSubmitEditing={() => { void onSubmit(); }} />} />
      <Button label="Criar conta" onPress={onSubmit} loading={isSubmitting} testID="signup-submit" />
      <Button label="Já tenho conta" variant="ghost" onPress={() => router.replace('/login')} />
    </Screen>
  );
}
