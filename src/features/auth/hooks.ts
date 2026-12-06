import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { logger } from '@/lib/logger';
import { authService } from '@/services/auth';
import { profileService } from '@/services/profile';
import { useSession, useUserId } from '@/stores/session';
import { usePrefs } from '@/stores/prefs';

/** Carrega a sessão persistida e acompanha mudanças (login, logout, refresh, recuperação de senha). */
export function useAuthBootstrap() {
  const setSession = useSession((s) => s.setSession);
  const setInitializing = useSession((s) => s.setInitializing);
  useEffect(() => {
    let alive = true;
    authService.getSession()
      .then((s) => { if (alive) setSession(s); })
      .catch((e) => logger.warn('auth', e))
      .finally(() => { if (alive) setInitializing(false); });
    const off = authService.onChange((s) => setSession(s));
    return () => { alive = false; off(); };
  }, [setSession, setInitializing]);
}

export function useProfile() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.profile, uid], queryFn: () => profileService.getProfile(uid!), enabled: !!uid });
}

/** Preferências do servidor têm prioridade e espelham tema/tamanho de texto no armazenamento local. */
export function usePreferences() {
  const uid = useUserId();
  const setTheme = usePrefs((s) => s.setTheme);
  const setTextSize = usePrefs((s) => s.setTextSize);
  const q = useQuery({ queryKey: [...qk.prefs, uid], queryFn: () => profileService.getPreferences(uid!), enabled: !!uid });
  useEffect(() => {
    if (q.data) { setTheme(q.data.theme); setTextSize(q.data.text_size); }
  }, [q.data, setTheme, setTextSize]);
  return q;
}

export function useGoals() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.goals, uid], queryFn: () => profileService.listGoals(), enabled: !!uid });
}
