/**
 * Variáveis públicas (embutidas no bundle). NUNCA coloque segredos aqui.
 * - EXPO_PUBLIC_SUPABASE_URL: URL do projeto Supabase
 * - EXPO_PUBLIC_SUPABASE_ANON_KEY: chave publishable/anon (protegida por RLS)
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const anon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';

export const env = {
  supabaseUrl: url,
  supabaseAnonKey: anon,
  isSupabaseConfigured: /^https?:\/\//.test(url) && anon.length > 20,
};
