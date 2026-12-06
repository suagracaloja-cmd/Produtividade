import { create } from 'zustand';
import type { Session } from '@supabase/supabase-js';

interface SessionState {
  session: Session | null;
  initializing: boolean;
  setSession: (s: Session | null) => void;
  setInitializing: (v: boolean) => void;
}
/** Sessão de autenticação (único estado global além das preferências visuais). */
export const useSession = create<SessionState>((set) => ({
  session: null,
  initializing: true,
  setSession: (session) => set({ session }),
  setInitializing: (initializing) => set({ initializing }),
}));
export const useUserId = () => useSession((s) => s.session?.user.id ?? null);
