/**
 * Variáveis públicas (embutidas no bundle). NUNCA coloque segredos aqui.
 * - EXPO_PUBLIC_SUPABASE_URL: URL do projeto Supabase
 * - EXPO_PUBLIC_SUPABASE_ANON_KEY: chave publishable/anon (protegida por RLS)
 * - EXPO_PUBLIC_PRIVACY_URL / EXPO_PUBLIC_TERMS_URL (opcionais): páginas públicas (https) da política de privacidade e dos
 *   termos; quando definidas, aparecem em Configurações (as lojas exigem a política acessível dentro do app).
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const anon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';
/** Só aceita https: o valor vem do ambiente de build, mas nunca deve abrir outro esquema. */
const httpsOnly = (v: string | undefined): string => { const t = v?.trim() ?? ''; return /^https:\/\/[^\s]+$/.test(t) ? t : ''; };

export const env = {
  supabaseUrl: url,
  supabaseAnonKey: anon,
  privacyUrl: httpsOnly(process.env.EXPO_PUBLIC_PRIVACY_URL),
  termsUrl: httpsOnly(process.env.EXPO_PUBLIC_TERMS_URL),
  isSupabaseConfigured: /^https?:\/\//.test(url) && anon.length > 20,
  /** Só o APK de preview liga isto (workflow android-preview). Sem Supabase, abre o modo demonstração offline em vez da tela de configuração. */
  demoMode: process.env.EXPO_PUBLIC_DEMO_MODE === '1',
};
