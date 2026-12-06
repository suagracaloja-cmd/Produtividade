import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TextSize, ThemePref } from '@/theme/tokens';

const KEY = 'olve.prefs.v1';
interface PrefsState {
  theme: ThemePref;
  textSize: TextSize;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setTheme: (t: ThemePref) => void;
  setTextSize: (t: TextSize) => void;
}

/** Preferências visuais locais (valem antes do login e são sincronizadas com user_preferences depois). */
export const usePrefs = create<PrefsState>((set, get) => ({
  theme: 'system',
  textSize: 'normal',
  hydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<PrefsState>;
        set({ theme: p.theme ?? 'system', textSize: p.textSize ?? 'normal' });
      }
    } catch {
      /* ignora preferência corrompida */
    }
    set({ hydrated: true });
  },
  setTheme: (theme) => { set({ theme }); void AsyncStorage.setItem(KEY, JSON.stringify({ theme, textSize: get().textSize })); },
  setTextSize: (textSize) => { set({ textSize }); void AsyncStorage.setItem(KEY, JSON.stringify({ theme: get().theme, textSize })); },
}));
