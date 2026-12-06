import { Stack } from 'expo-router';
import { useStackOptions } from '@/components/nav/stackOptions';

export default function AuthLayout() {
  const options = useStackOptions();
  return (
    <Stack screenOptions={{ ...options, headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" options={{ headerShown: true, title: 'Entrar' }} />
      <Stack.Screen name="signup" options={{ headerShown: true, title: 'Criar conta' }} />
      <Stack.Screen name="forgot-password" options={{ headerShown: true, title: 'Recuperar senha' }} />
      <Stack.Screen name="reset-password" options={{ headerShown: true, title: 'Nova senha' }} />
    </Stack>
  );
}
