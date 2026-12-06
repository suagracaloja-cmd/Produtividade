import React, { useState } from 'react';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Banner, Button, Screen, Text, TextField } from '@/components/ui';
import { LoginForm, loginSchema } from '@/features/auth/schemas';
import { toAppError } from '@/lib/errors';
import { authService } from '@/services/auth';

export default function Login() {
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });
  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    try { await authService.signIn(v.email, v.password); } catch (e) { setError(toAppError(e).message); }
  });
  return (
    <Screen>
      <Text variant="title">Bem-vindo de volta</Text>
      {error ? <Banner tone="danger" message={error} /> : null}
      <Controller control={control} name="email" render={({ field }) => (
        <TextField label="E-mail" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} autoCapitalize="none" autoComplete="email" keyboardType="email-address" textContentType="emailAddress" error={errors.email?.message} testID="login-email" />
      )} />
      <Controller control={control} name="password" render={({ field }) => (
        <TextField label="Senha" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} secureTextEntry autoComplete="password" textContentType="password" error={errors.password?.message} testID="login-password" onSubmitEditing={() => { void onSubmit(); }} />
      )} />
      <Button label="Entrar" onPress={onSubmit} loading={isSubmitting} testID="login-submit" />
      <Button label="Esqueci minha senha" variant="ghost" onPress={() => router.push('/forgot-password')} />
      <Button label="Criar uma conta" variant="ghost" onPress={() => router.replace('/signup')} />
    </Screen>
  );
}
