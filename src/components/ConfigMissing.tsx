import React, { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { Card, Screen, Text } from '@/components/ui';

/** Mostrado quando o app roda sem as variáveis do Supabase. Nada é simulado. */
export function ConfigMissing() {
  // o layout raiz segura o splash (preventAutoHideAsync); sem isto o app ficaria preso nele quando não há Supabase
  useEffect(() => { void SplashScreen.hideAsync().catch(() => undefined); }, []);
  return (
    <Screen>
      <Text variant="display">OLVE</Text>
      <Text variant="title">Configuração necessária</Text>
      <Text color="textMuted">Este ambiente ainda não está conectado a um projeto Supabase, então não há login, cursos nem dados para mostrar.</Text>
      <Card>
        <Text variant="label">Como configurar</Text>
        <Text variant="bodySmall">1. Crie um projeto no Supabase e aplique as migrations de supabase/migrations e o seed de supabase/seed.</Text>
        <Text variant="bodySmall">2. Copie .env.example para .env e preencha EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY (chave publishable/anon).</Text>
        <Text variant="bodySmall">3. Reinicie o servidor (npx expo start -c). Detalhes em docs/SETUP.md.</Text>
      </Card>
    </Screen>
  );
}
