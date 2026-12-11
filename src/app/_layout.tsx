import 'react-native-url-polyfill/auto';
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ConfigMissing } from '@/components/ConfigMissing';
import { Loading } from '@/components/ui';
import { env } from '@/lib/env';
import { createQueryClient } from '@/lib/query-client';
import { useAuthBootstrap } from '@/features/auth/hooks';
import { cancelReminders } from '@/features/reminders/notifications';
import { useSession } from '@/stores/session';
import { usePrefs } from '@/stores/prefs';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * Modo demonstração (APK de preview, sem Supabase). O Metro troca `process.env.EXPO_PUBLIC_DEMO_MODE` por um literal no build e
 * remove o ramo morto: sem a variável, NADA do demo (nem o conteúdo/gabaritos embutidos) entra no bundle. Mantenha a comparação aqui,
 * inline, para a eliminação funcionar (não passe por `env`).
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const DemoApp: React.ComponentType | null = process.env.EXPO_PUBLIC_DEMO_MODE === '1' ? require('@/features/demo/DemoApp').DemoApp : null;

function Gate() {
  const { colors, scheme } = useTheme();
  useAuthBootstrap();
  const initializing = useSession((s) => s.initializing);
  const signedIn = useSession((s) => !!s.session);
  useEffect(() => {
    if (!initializing) void SplashScreen.hideAsync().catch(() => undefined);
  }, [initializing]);
  // Sem sessão (saiu, excluiu a conta ou a sessão expirou): nenhum lembrete pode continuar chegando.
  useEffect(() => {
    if (!initializing && !signedIn) void cancelReminders().catch(() => undefined);
  }, [initializing, signedIn]);
  if (initializing) return <Loading label="Abrindo o OLVE…" />;
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'}/>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [client] = useState(createQueryClient);
  const hydrate = usePrefs((s) => s.hydrate);
  const hydrated = usePrefs((s) => s.hydrated);
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Fraunces_600SemiBold });
  useEffect(() => { void hydrate(); }, [hydrate]);
  if ((!fontsLoaded && !fontError) || !hydrated) return null;
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        {env.isSupabaseConfigured ? (
          <QueryClientProvider client={client}>
            <Gate />
          </QueryClientProvider>
        ) : DemoApp ? (
          <DemoApp />
        ) : (
          <ConfigMissing />
        )}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
