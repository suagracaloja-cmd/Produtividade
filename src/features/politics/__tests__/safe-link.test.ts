import { POLITICS_NOTICE, safeHttpUrl } from '../safe-link';

describe('safeHttpUrl', () => {
  it('aceita http e https', () => {
    expect(safeHttpUrl('https://www.planalto.gov.br/ccivil_03/constituicao')).toContain('planalto.gov.br');
    expect(safeHttpUrl('http://example.org/a')).toBe('http://example.org/a');
  });
  it('rejeita esquemas perigosos, vazios e texto solto', () => {
    expect(safeHttpUrl('javascript:alert(1)')).toBeNull();
    expect(safeHttpUrl('file:///etc/passwd')).toBeNull();
    expect(safeHttpUrl('intent://x#Intent;end')).toBeNull();
    expect(safeHttpUrl('não é url')).toBeNull();
    expect(safeHttpUrl(null)).toBeNull();
    expect(safeHttpUrl('')).toBeNull();
  });
  it('o aviso de pluralidade nunca recomenda candidato ou partido', () => {
    expect(POLITICS_NOTICE).toMatch(/apartid/i);
    expect(POLITICS_NOTICE).toMatch(/Não recomenda candidatos, partidos/);
  });
});
