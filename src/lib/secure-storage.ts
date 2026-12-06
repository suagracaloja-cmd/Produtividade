import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { createChunkedStore, type KeyValueStore } from './chunked-store';

export { createChunkedStore, type KeyValueStore };

/**
 * Armazenamento da sessão do Supabase.
 * - Nativo: Keychain/Keystore via expo-secure-store, em blocos de até 1.800 BYTES UTF-8 (limite de ~2 KB por item; ver chunked-store.ts).
 * - Web: AsyncStorage (localStorage).
 */
const secureBackend = {
  get: (k: string) => SecureStore.getItemAsync(k),
  set: (k: string, v: string) => SecureStore.setItemAsync(k, v),
  del: (k: string) => SecureStore.deleteItemAsync(k),
};

export const sessionStorage: KeyValueStore =
  Platform.OS === 'web'
    ? { getItem: (k) => AsyncStorage.getItem(k), setItem: (k, v) => AsyncStorage.setItem(k, v), removeItem: (k) => AsyncStorage.removeItem(k) }
    : createChunkedStore(secureBackend);
