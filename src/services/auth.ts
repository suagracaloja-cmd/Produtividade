import * as Linking from 'expo-linking';
import type { Session } from '@supabase/supabase-js';
import { toAppError } from '@/lib/errors';
import { supabase } from '@/lib/supabase';

export const authService = {
  async getSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw toAppError(error);
    return data.session;
  },
  onChange(cb: (s: Session | null, event: string) => void) {
    const { data } = supabase.auth.onAuthStateChange((event, session) => cb(session, event));
    return () => data.subscription.unsubscribe();
  },
  async signUp(input: { email: string; password: string; fullName: string }) {
    const { data, error } = await supabase.auth.signUp({
      email: input.email.trim().toLowerCase(),
      password: input.password,
      options: { data: { full_name: input.fullName.trim() }, emailRedirectTo: Linking.createURL('login') },
    });
    if (error) throw toAppError(error);
    // Com confirmação de e-mail ativa, não há sessão imediata.
    return { session: data.session, needsEmailConfirmation: !data.session };
  },
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) throw toAppError(error);
    return data.session;
  },
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw toAppError(error);
  },
  async requestPasswordReset(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: Linking.createURL('reset-password') });
    if (error) throw toAppError(error);
  },
  /** Aplica tokens vindos do link de recuperação (deep link nativo: olve://reset-password#access_token=...). */
  async applyRecoveryUrl(url: string): Promise<boolean> {
    const frag = url.includes('#') ? url.split('#')[1]! : url.includes('?') ? url.split('?')[1]! : '';
    const params = new URLSearchParams(frag);
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (!access_token || !refresh_token) return false;
    const { error } = await supabase.auth.setSession({ access_token, refresh_token });
    if (error) throw toAppError(error);
    return true;
  },
  async updatePassword(password: string) {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw toAppError(error);
  },
};
