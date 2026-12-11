import React from 'react';
import { Stack } from 'expo-router';
import { ErrorState, Loading } from '@/components/ui';
import { useStackOptions } from '@/components/nav/stackOptions';
import { usePreferences, useProfile } from '@/features/auth/hooks';
import { useReminderSync } from '@/features/reminders/hooks';

/** Área autenticada. Enquanto o onboarding não for concluído, só ele é acessível. */
export default function AppLayout() {
  const profile = useProfile();
  usePreferences(); // aplica tema e tamanho de texto salvos
  useReminderSync(); // mantém os lembretes de estudo agendados conforme as preferências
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
        <Stack.Screen name="search" options={{ title: 'Buscar' }} />
        <Stack.Screen name="history" options={{ title: 'Histórico' }} />
        <Stack.Screen name="goals" options={{ title: 'Metas' }} />
        <Stack.Screen name="review" options={{ title: 'Revisão' }} />
        <Stack.Screen name="assessment/[courseId]" options={{ title: 'Avaliação' }} />
        <Stack.Screen name="assessment/result/[id]" options={{ title: 'Resultado' }} />
        <Stack.Screen name="planner" options={{ title: 'Planejamento' }} />
        <Stack.Screen name="diagnostic" options={{ title: 'Diagnóstico' }} />
        <Stack.Screen name="politics" options={{ title: 'Ciência Política' }} />
        <Stack.Screen name="personal" options={{ title: 'Desenvolvimento pessoal' }} />
        <Stack.Screen name="portfolio" options={{ title: 'Portfólio' }} />
        <Stack.Screen name="concursos/index" options={{ title: 'Concursos' }} />
        <Stack.Screen name="concursos/[id]" options={{ title: 'Concurso' }} />
        <Stack.Screen name="concursos/practice" options={{ title: 'Simulado' }} />
        <Stack.Screen name="concursos/errors" options={{ title: 'Caderno de erros' }} />
        <Stack.Screen name="practice/index" options={{ title: 'Laboratório de prática' }} />
        <Stack.Screen name="practice/[kind]" options={{ title: 'Prática' }} />
        <Stack.Screen name="practice/prompt/[id]" options={{ title: 'Exercício de prática' }} />
      </Stack.Protected>
    </Stack>
  );
}
