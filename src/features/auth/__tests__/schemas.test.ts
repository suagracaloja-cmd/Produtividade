import { forgotSchema, loginSchema, resetSchema, signupSchema } from '../schemas';

const issues = (r: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) =>
  r.success ? [] : r.error!.issues.map((i) => `${String(i.path[0])}:${i.message}`);

describe('validação de formulários de autenticação', () => {
  it('login exige e-mail válido e senha preenchida', () => {
    expect(loginSchema.safeParse({ email: 'a@b.co', password: 'x' }).success).toBe(true);
    expect(issues(loginSchema.safeParse({ email: 'invalido', password: '' }))).toEqual(['email:E-mail inválido.', 'password:Informe sua senha.']);
  });
  it('cadastro: senha precisa de 8+ caracteres, letra e número; confirmação deve coincidir', () => {
    const ok = { fullName: 'Maria Souza', email: 'maria@exemplo.com', password: 'senha1234', confirm: 'senha1234' };
    expect(signupSchema.safeParse(ok).success).toBe(true);
    expect(issues(signupSchema.safeParse({ ...ok, password: 'curta1', confirm: 'curta1' }))).toContain('password:Use ao menos 8 caracteres.');
    expect(issues(signupSchema.safeParse({ ...ok, password: '12345678', confirm: '12345678' }))).toContain('password:Inclua ao menos uma letra.');
    expect(issues(signupSchema.safeParse({ ...ok, password: 'abcdefgh', confirm: 'abcdefgh' }))).toContain('password:Inclua ao menos um número.');
    expect(issues(signupSchema.safeParse({ ...ok, confirm: 'outra1234' }))).toContain('confirm:As senhas não coincidem.');
    expect(issues(signupSchema.safeParse({ ...ok, fullName: ' ' }))).toContain('fullName:Informe seu nome.');
  });
  it('recuperação e redefinição', () => {
    expect(forgotSchema.safeParse({ email: ' pessoa@exemplo.com ' }).success).toBe(true);
    expect(resetSchema.safeParse({ password: 'nova12345', confirm: 'nova12345' }).success).toBe(true);
    expect(resetSchema.safeParse({ password: 'nova12345', confirm: 'x' }).success).toBe(false);
  });
});
