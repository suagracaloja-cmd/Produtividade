import { checkTarget, targetIdOf } from '../validation-guard';

const URL_OK = 'https://abcdefghijklmnopqrst.supabase.co';

describe('trava do validador de Supabase', () => {
  it('extrai o ref de *.supabase.co e usa o host em qualquer outro caso', () => {
    expect(targetIdOf(URL_OK)).toBe('abcdefghijklmnopqrst');
    expect(targetIdOf('https://abcdefghijklmnopqrst.supabase.co/')).toBe('abcdefghijklmnopqrst');
    expect(targetIdOf('https://api.minha-empresa.com.br')).toBe('api.minha-empresa.com.br');
    expect(targetIdOf('nao-e-url')).toBeNull();
  });
  it('sem confirmação: recusa e MOSTRA o alvo e o valor a digitar', () => {
    const r = checkTarget({ url: URL_OK });
    expect(r.ok).toBe(false);
    if (!r.ok) { expect(r.message).toContain('abcdefghijklmnopqrst'); expect(r.message).toContain('OLVE_VALIDATION_PROJECT_REF=abcdefghijklmnopqrst'); }
  });
  it('confirmação de OUTRO projeto é recusada (o caso que a trava existe para evitar)', () => {
    const r = checkTarget({ url: URL_OK, confirmed: 'zzzzzzzzzzzzzzzzzzzz' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toMatch(/não coincide/);
  });
  it('confirmação correta (com espaços ao redor) libera', () => {
    expect(checkTarget({ url: URL_OK, confirmed: ' abcdefghijklmnopqrst ' })).toEqual({ ok: true, target: 'abcdefghijklmnopqrst' });
  });
  it('não aceita confirmação parcial nem diferença de maiúsculas', () => {
    expect(checkTarget({ url: URL_OK, confirmed: 'abcdefghij' }).ok).toBe(false);
    expect(checkTarget({ url: URL_OK, confirmed: 'ABCDEFGHIJKLMNOPQRST' }).ok).toBe(false);
  });
  it('domínio próprio exige digitar o host completo', () => {
    expect(checkTarget({ url: 'https://api.minha-empresa.com.br', confirmed: 'api.minha-empresa.com.br' }).ok).toBe(true);
    expect(checkTarget({ url: 'https://api.minha-empresa.com.br', confirmed: 'minha-empresa' }).ok).toBe(false);
  });
  it('contra o backend local de desenvolvimento (mock) não exige confirmação', () => {
    expect(checkTarget({ url: 'http://127.0.0.1:54321', mock: true }).ok).toBe(true);
  });
  it('URL inválida é recusada mesmo com confirmação', () => {
    expect(checkTarget({ url: 'lixo', confirmed: 'lixo' }).ok).toBe(false);
  });
});
