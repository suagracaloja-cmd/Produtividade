import { decodeFeedBytes, fetchFeedText } from '../fetch';

const UA = 'teste';
const res = (status: number, body: string | Uint8Array, headers: Record<string, string> = {}) =>
  new Response(body as BodyInit, { status, headers });
/** fetch simulado: responde por URL e registra as chamadas. */
function fakeFetch(routes: Record<string, () => Response>) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const impl = (async (url: string | URL, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    const r = routes[String(url)];
    if (!r) throw new Error(`rota inesperada: ${String(url)}`);
    return r();
  }) as typeof fetch;
  return { impl, calls };
}

describe('fetchFeedText', () => {
  it('baixa, decodifica e devolve status e URL final', async () => {
    const f = fakeFetch({ 'https://feed.test/rss': () => res(200, '<rss/>') });
    const r = await fetchFeedText('https://feed.test/rss', { userAgent: UA, fetchImpl: f.impl });
    expect(r).toMatchObject({ status: 200, text: '<rss/>', finalUrl: 'https://feed.test/rss', redirects: 0 });
    expect(f.calls[0]!.init).toMatchObject({ redirect: 'manual' });
    expect((f.calls[0]!.init!.headers as Record<string, string>)['user-agent']).toBe(UA);
  });

  it('segue redirecionamentos públicos (relativos e absolutos) até o limite', async () => {
    const f = fakeFetch({
      'https://a.test/x': () => res(301, '', { location: '/y' }),
      'https://a.test/y': () => res(302, '', { location: 'https://b.test/z' }),
      'https://b.test/z': () => res(200, 'ok'),
    });
    const r = await fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl });
    expect(r).toMatchObject({ status: 200, text: 'ok', finalUrl: 'https://b.test/z', redirects: 2 });
  });

  it('SSRF: redirecionamento para rede interna, IP de metadados ou http é recusado ANTES da requisição', async () => {
    for (const location of ['https://169.254.169.254/latest/meta-data', 'https://localhost/admin', 'https://10.0.0.5/', 'http://feed.test/inseguro', 'https://user:pw@feed.test/']) {
      const f = fakeFetch({ 'https://a.test/x': () => res(302, '', { location }) });
      await expect(fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl })).rejects.toThrow();
      expect(f.calls).toHaveLength(1);                       // só a primeira URL foi requisitada
    }
  });

  it('URL inicial insegura nem chega a ser requisitada', async () => {
    const f = fakeFetch({});
    await expect(fetchFeedText('http://feed.test/rss', { userAgent: UA, fetchImpl: f.impl })).rejects.toThrow('https');
    expect(f.calls).toHaveLength(0);
  });

  it('laço de redirecionamentos é interrompido', async () => {
    const f = fakeFetch({ 'https://a.test/x': () => res(302, '', { location: 'https://a.test/x' }) });
    await expect(fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl, maxRedirects: 3 })).rejects.toThrow('Redirecionamentos demais');
    expect(f.calls).toHaveLength(4);
  });

  it('3xx sem Location devolve o status (o chamador trata como falha)', async () => {
    const f = fakeFetch({ 'https://a.test/x': () => res(302, '') });
    expect(await fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl })).toMatchObject({ status: 302, text: '' });
  });

  it('corpo acima do limite é abortado (feed gigante/malicioso)', async () => {
    const f = fakeFetch({ 'https://a.test/x': () => res(200, 'x'.repeat(5000)) });
    await expect(fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl, maxBytes: 1000 })).rejects.toThrow('limite');
  });

  it('respostas de erro são devolvidas com o status, sem lançar', async () => {
    const f = fakeFetch({ 'https://a.test/x': () => res(503, 'indisponível') });
    expect(await fetchFeedText('https://a.test/x', { userAgent: UA, fetchImpl: f.impl })).toMatchObject({ status: 503 });
  });
});

describe('decodeFeedBytes', () => {
  // "Ação rápida – câmara" em ISO-8859-1 (0xE7 = ç, 0xE3 = ã, 0xE2 = â, 0xE1 = á, 0xED = í; o travessão não existe em latin1)
  const latin1 = Uint8Array.from([...'Ação rápida - câmara'].map((c) => c.charCodeAt(0)));

  it('usa o charset do cabeçalho', () => {
    expect(decodeFeedBytes(latin1, 'application/rss+xml; charset=ISO-8859-1')).toBe('Ação rápida - câmara');
  });
  it('usa o encoding do prólogo XML quando o cabeçalho não diz', () => {
    const xml = Uint8Array.from([...'<?xml version="1.0" encoding="ISO-8859-1"?><t>Ação</t>'].map((c) => c.charCodeAt(0)));
    expect(decodeFeedBytes(xml, 'text/xml')).toContain('<t>Ação</t>');
  });
  it('UTF-8 por padrão e com rótulo desconhecido', () => {
    const utf8 = new TextEncoder().encode('Ação – câmara');
    expect(decodeFeedBytes(utf8, null)).toBe('Ação – câmara');
    expect(decodeFeedBytes(utf8, 'text/xml; charset=rotulo-inexistente')).toBe('Ação – câmara');
  });
});
