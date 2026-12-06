import React from 'react';
import { Stack } from 'expo-router';
import { ErrorState, Loading } from '@/components/ui';
import { useStackOptions } from '@/components/nav/stackOptions';
import { usePreferences, useProfile } from '@/features/auth/hooks';

/** Área autenticada. Enquanto o onboarding não for concluído, só ele é acessível. */
export default function AppLayout() {
  const profile = useProfile();
  usePreferences(); // aplica tema e tamanho de texto salvos
  const options = useStackOptions();

  if (profile.isLoading) return <Loading label="Preparando sua conta…" />;
  if (profile.isError) return <ErrorState error={profile.error} onRetry={() => profile.refetch()} />;
  const needsOnboarding = !profile.data?.onboarding_completed_at;

  return (
    <Stack screenOptions={options}>
      <Stack.Protected guard={needsOnboarding}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!needsOnboarding}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ title: 'Curso' }} />
        <Stack.Screen name="lesson/[id]" options={{ title: 'Aula' }} />
        <Stack.Screen name="article/[id]" options={{ title: 'Notícia' }} />
        <Stack.Screen name="settings" options={{ title: 'Configurações' }} />
        <Stack.Screen name="review" options={{ title: 'Revisão' }} />
        <Stack.Screen name="assessment/[courseId]" options={{ title: 'Avaliação' }} />
        <Stack.Screen name="assessment/result/[id]" options={{ title: 'Resultado' }} />
      </Stack.Protected>
    </Stack>
  );
}
