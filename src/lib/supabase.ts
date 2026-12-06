import 'react-native-url-polyfill/auto';
import { AppState, Platform } from 'react-native';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { env } from './env';
import { sessionStorage } from './secure-storage';

/** Cliente único. Usa APENAS a chave anon/publishable; a segurança vem da RLS. */
export const supabase: SupabaseClient = createClient(
  env.isSupabaseConfigured ? env.supabaseUrl : 'http://localhost:54321',
  env.isSupabaseConfigured ? env.supabaseAnonKey : 'not-configured-not-configured',
  {
    auth: {
      storage: sessionStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: Platform.OS === 'web',
    },
  },
);

// Em apps nativos, só renova o token enquanto o app está em primeiro plano.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
