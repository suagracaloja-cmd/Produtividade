import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

/**
 * Armazenamento da sessão do Supabase.
 * - Nativo: Keychain/Keystore via expo-secure-store, em blocos (limite de ~2 KB por item).
 * - Web: AsyncStorage (localStorage).
 */
const CHUNK = 1800;

export interface KeyValueStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

export function createChunkedStore(backend: {
  get(k: string): Promise<string | null>;
  set(k: string, v: string): Promise<void>;
  del(k: string): Promise<void>;
}): KeyValueStore {
  const countKey = (k: string) => `${k}.n`;
  const partKey = (k: string, i: number) => `${k}.${i}`;
  const clear = async (key: string) => {
    const n = Number((await backend.get(countKey(key))) ?? 0);
    for (let i = 0; i < n; i++) await backend.del(partKey(key, i));
    await backend.del(countKey(key));
  };
  return {
    async getItem(key) {
      const n = Number((await backend.get(countKey(key))) ?? 0);
      if (!n) return null;
      const parts: string[] = [];
      for (let i = 0; i < n; i++) {
        const p = await backend.get(partKey(key, i));
        if (p == null) return null; // estado corrompido → trata como sem sessão
        parts.push(p);
      }
      return parts.join('');
    },
    async setItem(key, value) {
      await clear(key);
      const n = Math.ceil(value.length / CHUNK);
      for (let i = 0; i < n; i++) await backend.set(partKey(key, i), value.slice(i * CHUNK, (i + 1) * CHUNK));
      await backend.set(countKey(key), String(n));
    },
    removeItem: clear,
  };
}

const secureBackend = {
  get: (k: string) => SecureStore.getItemAsync(k),
  set: (k: string, v: string) => SecureStore.setItemAsync(k, v),
  del: (k: string) => SecureStore.deleteItemAsync(k),
};

export const sessionStorage: KeyValueStore =
  Platform.OS === 'web'
    ? { getItem: (k) => AsyncStorage.getItem(k), setItem: (k, v) => AsyncStorage.setItem(k, v), removeItem: (k) => AsyncStorage.removeItem(k) }
    : createChunkedStore(secureBackend);
