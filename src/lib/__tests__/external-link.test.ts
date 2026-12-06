import { Linking } from 'react-native';
import { openExternal, safeHttpUrl } from '../external-link';

describe('openExternal', () => {
  const spy = jest.spyOn(Linking, 'openURL');
  beforeEach(() => spy.mockReset().mockResolvedValue(true as never));

  it('abre http e https', async () => {
    expect(await openExternal('https://www.planalto.gov.br/ccivil_03/constituicao')).toBe(true);
    expect(await openExternal('  http://example.org/a  ')).toBe(true);
    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenNthCalledWith(1, 'https://www.planalto.gov.br/ccivil_03/constituicao');
  });

  it('NÃO abre javascript:, intent:, file:, tel:, esquemas do próprio app, texto solto, nulo ou vazio', async () => {
    for (const bad of ['javascript:alert(1)', 'intent://x#Intent;scheme=http;end', 'file:///etc/passwd', 'tel:190', 'olve://reset-password', 'sem esquema.com', '', null, undefined]) {
      expect(await openExternal(bad)).toBe(false);
    }
    expect(spy).not.toHaveBeenCalled();
  });

  it('não lança quando o sistema recusa abrir o link', async () => {
    spy.mockRejectedValueOnce(new Error('sem app para abrir'));
    await expect(openExternal('https://example.org')).resolves.toBe(false);
  });

  it('safeHttpUrl normaliza e recusa', () => {
    expect(safeHttpUrl('https://example.org')).toBe('https://example.org/');
    expect(safeHttpUrl('data:text/html,<script>1</script>')).toBeNull();
  });
});
