/**
 * Trava de segurança do validador: ele cria contas, grava e apaga dados no projeto apontado. Para que não rode por engano contra
 * outro projeto (de outro app, ou de produção) por causa de uma variável de ambiente esquecida no terminal, quem executa precisa
 * DIGITAR o identificador do projeto-alvo em OLVE_VALIDATION_PROJECT_REF, e ele tem de coincidir com o SUPABASE_URL.
 */
export type GuardResult = { ok: true; target: string } | { ok: false; message: string };

/** `https://abcdefghijklmnopqrst.supabase.co` → `abcdefghijklmnopqrst`; qualquer outro host (domínio próprio, self-hosted) → o próprio host. */
export function targetIdOf(url: string): string | null {
  let u: URL;
  try { u = new URL(url); } catch { return null; }
  const m = /^([a-z]{20})\.supabase\.co$/.exec(u.hostname);
  return m ? m[1]! : u.hostname;
}

export function checkTarget(opts: { url: string; confirmed?: string; mock?: boolean }): GuardResult {
  if (opts.mock) return { ok: true, target: 'mock-local' };
  const target = targetIdOf(opts.url);
  if (!target) return { ok: false, message: 'SUPABASE_URL inválida.' };
  const confirmed = (opts.confirmed ?? '').trim();
  if (!confirmed) {
    return {
      ok: false,
      message: `Alvo da validação: ${target}\nEste script cria contas e grava/apaga dados nesse projeto. Para confirmar que é o projeto de VALIDAÇÃO do OLVE (e não outro), `
        + `reexecute com OLVE_VALIDATION_PROJECT_REF=${target}`,
    };
  }
  if (confirmed !== target) {
    return { ok: false, message: `OLVE_VALIDATION_PROJECT_REF ("${confirmed}") não coincide com o projeto da SUPABASE_URL ("${target}"). Nada foi executado.` };
  }
  return { ok: true, target };
}
