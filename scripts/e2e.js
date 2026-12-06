#!/usr/bin/env node
/**
 * `npm run e2e`: builda o app para web apontando para o backend LOCAL, sobe scripts/mock-supabase.ts
 * (migrations + seed reais sobre PGlite) e roda tests/e2e/ui.e2e.js com Playwright.
 *   --skip-build  reaproveita .e2e-dist/ da execução anterior
 *   --device="Pixel 7"  usa um perfil de dispositivo do Playwright (viewport/UA/toque Android EMULADOS no Chromium; não substitui aparelho real)
 * Capturas de tela: .e2e-out/
 */
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, '.e2e-dist');
const out = path.join(root, '.e2e-out');
const API = 'http://127.0.0.1:54321';
const deviceArg = process.argv.find((a) => a.startsWith('--device='));
const device = deviceArg ? deviceArg.slice('--device='.length) : undefined;

(async () => {
  try { require.resolve('playwright'); } catch {
    console.error('Playwright não encontrado. Instale: npm i -D playwright && npx playwright install chromium');
    process.exit(2);
  }
  if (!process.argv.includes('--skip-build') || !fs.existsSync(dist)) {
    console.log('Gerando build web contra o backend local…');
    fs.rmSync(dist, { recursive: true, force: true });
    const b = spawnSync('npx', ['expo', 'export', '--platform', 'web', '--output-dir', dist], {
      cwd: root, stdio: 'inherit',
      env: { ...process.env, EXPO_PUBLIC_SUPABASE_URL: API, EXPO_PUBLIC_SUPABASE_ANON_KEY: 'local-mock-anon-key-for-e2e-only', EXPO_PUBLIC_PRIVACY_URL: 'https://example.org/privacidade', EXPO_PUBLIC_TERMS_URL: 'https://example.org/termos' },
    });
    if (b.status !== 0) process.exit(b.status ?? 1);
  }
  console.log('Subindo backend local (migrations + seed)…');
  const api = spawn('npx', ['tsx', 'scripts/mock-supabase.ts'], { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], detached: true });
  const stopApi = () => { try { process.kill(-api.pid); } catch { /* já encerrado */ } };
  await new Promise((resolve, reject) => {
    api.stdout.on('data', (d) => { process.stdout.write(d); if (String(d).includes('Pronto')) resolve(); });
    api.on('exit', (c) => reject(new Error(`backend local saiu (${c})`)));
  });
  let ok = false;
  try { ok = await require('../tests/e2e/ui.e2e.js').run({ distDir: dist, outDir: device ? path.join(out, device.replace(/\W+/g, '-')) : out, apiUrl: API, device }); }
  finally { stopApi(); }
  process.exit(ok ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
