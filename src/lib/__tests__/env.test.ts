describe('env (URLs de política/termos)', () => {
  const load = (vars: Record<string, string | undefined>) => {
    jest.resetModules();
    for (const k of ['EXPO_PUBLIC_PRIVACY_URL', 'EXPO_PUBLIC_TERMS_URL', 'EXPO_PUBLIC_SUPABASE_URL', 'EXPO_PUBLIC_SUPABASE_ANON_KEY']) delete process.env[k];
    for (const [k, v] of Object.entries(vars)) if (v !== undefined) process.env[k] = v;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require('../env') as typeof import('../env')).env;
  };

  it('aceita somente https; qualquer outro esquema ou texto livre vira vazio', () => {
    expect(load({ EXPO_PUBLIC_PRIVACY_URL: 'https://olve.example/privacidade', EXPO_PUBLIC_TERMS_URL: 'https://olve.example/termos' }))
      .toMatchObject({ privacyUrl: 'https://olve.example/privacidade', termsUrl: 'https://olve.example/termos' });
    expect(load({ EXPO_PUBLIC_PRIVACY_URL: 'http://inseguro.example', EXPO_PUBLIC_TERMS_URL: 'javascript:alert(1)' })).toMatchObject({ privacyUrl: '', termsUrl: '' });
    expect(load({ EXPO_PUBLIC_PRIVACY_URL: 'olve.example/privacidade' }).privacyUrl).toBe('');
    expect(load({}).privacyUrl).toBe('');
  });

  it('isSupabaseConfigured exige URL http(s) e chave com mais de 20 caracteres', () => {
    expect(load({ EXPO_PUBLIC_SUPABASE_URL: 'https://x.supabase.co', EXPO_PUBLIC_SUPABASE_ANON_KEY: 'k'.repeat(30) }).isSupabaseConfigured).toBe(true);
    expect(load({ EXPO_PUBLIC_SUPABASE_URL: 'https://x.supabase.co', EXPO_PUBLIC_SUPABASE_ANON_KEY: 'curta' }).isSupabaseConfigured).toBe(false);
  });
});
