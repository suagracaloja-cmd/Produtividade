'use strict';
/**
 * Trava da chave pública do Supabase que vai DENTRO do APK (e é publicada junto com ele).
 * Aceita só a chave publishable (`sb_publishable_…`) ou a anon legada (JWT com role "anon"). Recusa `sb_secret_…` e JWT de
 * `service_role`: uma chave de servidor no aplicativo daria acesso total ao banco a qualquer pessoa que baixe o APK.
 * Nunca imprime a chave. Uso (workflows): PUBLIC_KEY="$EXPO_PUBLIC_SUPABASE_ANON_KEY" node scripts/check-public-key.js
 */

function decodeJwtPayload(key) {
  const parts = key.split('.');
  if (parts.length !== 3) return null;
  try {
    const json = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
    const payload = JSON.parse(json);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** @returns {{ level: 'ok' | 'warning' | 'error', message: string }} */
function checkPublicKey(raw) {
  const key = String(raw ?? '').trim();
  if (!key) return { level: 'error', message: 'A chave pública do Supabase está vazia.' };
  if (/\s/.test(key)) return { level: 'error', message: 'A chave contém espaços ou quebras de linha: copie só o valor, sem sobras.' };
  if (key.startsWith('sb_secret_')) return { level: 'error', message: 'Essa é uma chave SECRETA (sb_secret_…). Ela daria acesso total ao banco a quem baixar o APK. Use a chave publishable (sb_publishable_…).' };
  if (key.startsWith('sb_publishable_')) {
    return key.length >= 30 ? { level: 'ok', message: 'Chave publishable.' } : { level: 'error', message: 'A chave publishable parece incompleta (curta demais).' };
  }
  const payload = decodeJwtPayload(key);
  if (payload) {
    if (payload.role === 'service_role') return { level: 'error', message: 'Essa é a chave service_role (de servidor). Ela daria acesso total ao banco a quem baixar o APK. Use a chave publishable (sb_publishable_…).' };
    if (payload.role === 'anon') return { level: 'warning', message: 'Chave anon LEGADA (JWT): o Supabase informa que as chaves legadas deixam de funcionar no fim de 2026. Prefira a chave publishable (sb_publishable_…).' };
    return { level: 'error', message: `JWT com papel inesperado (${String(payload.role)}): esperado "anon".` };
  }
  return { level: 'error', message: 'Formato não reconhecido: esperado sb_publishable_… (ou a anon legada, um JWT que começa com "eyJ").' };
}

module.exports = { checkPublicKey };

if (require.main === module) {
  const r = checkPublicKey(process.env.PUBLIC_KEY ?? process.argv[2]);
  const label = { ok: 'notice', warning: 'warning', error: 'error' }[r.level];
  console.log(`::${label}::${r.message}`);
  process.exit(r.level === 'error' ? 1 : 0);
}
