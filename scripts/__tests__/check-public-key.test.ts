import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { checkPublicKey } = require('../check-public-key.js') as { checkPublicKey: (k: unknown) => { level: string; message: string } };

const jwt = (payload: object) => `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.assinatura-de-teste`;
const PUBLISHABLE = 'sb_publishable_' + 'A'.repeat(30);

describe('trava da chave pública do app', () => {
  it('aceita a chave publishable', () => expect(checkPublicKey(PUBLISHABLE).level).toBe('ok'));
  it('aceita a anon legada, mas avisa que expira no fim de 2026', () => {
    const r = checkPublicKey(jwt({ role: 'anon', iss: 'supabase' }));
    expect(r.level).toBe('warning');
    expect(r.message).toMatch(/fim de 2026/);
  });
  it('recusa service_role (JWT) e sb_secret_ — nunca podem ir no APK', () => {
    expect(checkPublicKey(jwt({ role: 'service_role' })).level).toBe('error');
    expect(checkPublicKey('sb_secret_' + 'B'.repeat(30)).level).toBe('error');
  });
  it('recusa vazio, espaços, formato desconhecido, publishable truncada e papel inesperado', () => {
    for (const bad of ['', '   ', undefined, 'abc', 'sb_publishable_curta', `${PUBLISHABLE}\n${PUBLISHABLE}`, jwt({ role: 'authenticated' }), 'a.b.c']) {
      expect(checkPublicKey(bad).level).toBe('error');
    }
  });
  it('a mensagem nunca repete a chave', () => {
    for (const k of [PUBLISHABLE, 'sb_secret_' + 'C'.repeat(30), jwt({ role: 'service_role' })]) expect(checkPublicKey(k).message).not.toContain(k.slice(0, 20));
  });
  it('CLI: código de saída 1 para chave de servidor e 0 para publishable; saída no formato do GitHub Actions', () => {
    const script = join(__dirname, '..', 'check-public-key.js');
    const ok = execFileSync('node', [script], { env: { ...process.env, PUBLIC_KEY: PUBLISHABLE }, encoding: 'utf8' });
    expect(ok).toMatch(/^::notice::/);
    expect(() => execFileSync('node', [script], { env: { ...process.env, PUBLIC_KEY: 'sb_secret_' + 'D'.repeat(30) }, stdio: 'pipe' })).toThrow();
  });
});
