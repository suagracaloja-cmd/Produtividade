import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'olve.demo.v1';

/** Progresso do modo demonstração: fica SÓ neste aparelho (AsyncStorage). Sem conta, sem servidor. */
interface DemoState {
  hydrated: boolean;
  completed: string[];
  hydrate: () => Promise<void>;
  complete: (lessonKey: string) => void;
  reset: () => void;
}

const persist = (completed: string[]) => { void AsyncStorage.setItem(KEY, JSON.stringify({ completed })).catch(() => undefined); };

export const useDemo = create<DemoState>((set, get) => ({
  hydrated: false,
  completed: [],
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      const parsed = raw ? (JSON.parse(raw) as { completed?: unknown }) : null;
      const completed = Array.isArray(parsed?.completed) ? parsed!.completed.filter((x): x is string => typeof x === 'string') : [];
      set({ completed, hydrated: true });
    } catch { set({ hydrated: true }); }
  },
  complete: (k) => { if (get().completed.includes(k)) return; const completed = [...get().completed, k]; set({ completed }); persist(completed); },
  reset: () => { set({ completed: [] }); persist([]); },
}));
