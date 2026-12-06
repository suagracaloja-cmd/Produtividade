/**
 * Armazenamento chave→valor em blocos. O SecureStore (Keychain/Keystore) limita cada item a ~2 KB **em bytes**;
 * a sessão do Supabase tem JWT + metadados (com acentos: "João" ocupa 5 bytes, não 4), então dividimos por BYTES UTF-8,
 * nunca no meio de um caractere (inclusive pares substitutos de emoji), e remontamos sem perda.
 */
export const CHUNK_BYTES = 1800;

export interface KeyValueStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

const utf8Length = (cp: number) => (cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4);

/** Divide em partes de no máximo `maxBytes` bytes UTF-8, sem quebrar caracteres. */
export function splitByBytes(value: string, maxBytes = CHUNK_BYTES): string[] {
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of value) { // itera por pontos de código (pares substitutos ficam juntos)
    const n = utf8Length(ch.codePointAt(0)!);
    if (bytes + n > maxBytes) { parts.push(current); current = ''; bytes = 0; }
    current += ch; bytes += n;
  }
  if (current) parts.push(current);
  return parts;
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
      const parts = splitByBytes(value);
      for (let i = 0; i < parts.length; i++) await backend.set(partKey(key, i), parts[i]!);
      await backend.set(countKey(key), String(parts.length));
    },
    removeItem: clear,
  };
}
