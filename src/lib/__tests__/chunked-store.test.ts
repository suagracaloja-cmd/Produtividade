import { CHUNK_BYTES, createChunkedStore, splitByBytes } from '../chunked-store';

const bytes = (s: string) => new TextEncoder().encode(s).length;
function memoryBackend() {
  const m = new Map<string, string>();
  return { m, backend: { get: async (k: string) => m.get(k) ?? null, set: async (k: string, v: string) => { m.set(k, v); }, del: async (k: string) => { m.delete(k); } } };
}

describe('splitByBytes', () => {
  it('nenhum bloco passa do limite em bytes, nem com acentos, CJK e emoji', () => {
    const text = ('João ação 日本語 😀 résumé ').repeat(400);
    const parts = splitByBytes(text);
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(bytes(p)).toBeLessThanOrEqual(CHUNK_BYTES);
    expect(parts.join('')).toBe(text);
  });
  it('não quebra par substituto (emoji) entre blocos', () => {
    const parts = splitByBytes('😀'.repeat(1000), 7); // 4 bytes por emoji → 1 por bloco
    for (const p of parts) expect([...p].length).toBe(1);
    expect(parts.join('')).toBe('😀'.repeat(1000));
  });
  it('vazio → nenhum bloco; texto curto → um bloco', () => {
    expect(splitByBytes('')).toEqual([]);
    expect(splitByBytes('abc')).toEqual(['abc']);
  });
});

describe('createChunkedStore', () => {
  it('guarda e recupera um valor grande (sessão com JWT e acentos) sem perda', async () => {
    const { backend, m } = memoryBackend();
    const store = createChunkedStore(backend);
    const session = JSON.stringify({ access_token: 'x'.repeat(3000), user: { user_metadata: { full_name: 'José da Conceição' } } });
    await store.setItem('sb-auth', session);
    expect(await store.getItem('sb-auth')).toBe(session);
    for (const v of m.values()) expect(bytes(v)).toBeLessThanOrEqual(CHUNK_BYTES);
  });
  it('sobrescrever com valor menor não deixa blocos órfãos', async () => {
    const { backend, m } = memoryBackend();
    const store = createChunkedStore(backend);
    await store.setItem('k', 'a'.repeat(5000));
    const before = m.size;
    await store.setItem('k', 'curto');
    expect(m.size).toBeLessThan(before);
    expect(m.size).toBe(2); // 1 bloco + contador
    expect(await store.getItem('k')).toBe('curto');
  });
  it('removeItem apaga tudo; chave inexistente → null', async () => {
    const { backend, m } = memoryBackend();
    const store = createChunkedStore(backend);
    expect(await store.getItem('nada')).toBeNull();
    await store.setItem('k', 'b'.repeat(4000));
    await store.removeItem('k');
    expect(m.size).toBe(0);
    expect(await store.getItem('k')).toBeNull();
  });
  it('bloco faltando (estado corrompido) → trata como sem sessão em vez de devolver lixo', async () => {
    const { backend, m } = memoryBackend();
    const store = createChunkedStore(backend);
    await store.setItem('k', 'c'.repeat(4000));
    m.delete('k.1');
    expect(await store.getItem('k')).toBeNull();
  });
  it('chaves independentes não se misturam', async () => {
    const { backend } = memoryBackend();
    const store = createChunkedStore(backend);
    await store.setItem('a', '1'.repeat(2500));
    await store.setItem('b', '2'.repeat(2500));
    await store.removeItem('a');
    expect(await store.getItem('b')).toBe('2'.repeat(2500));
  });
});
