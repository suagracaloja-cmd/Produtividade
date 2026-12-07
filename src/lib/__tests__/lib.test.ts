import { AppError, toAppError, unwrap } from '../errors';
import { addDays, formatMinutes, percent, startOfWeek, toLocalDate } from '../format';
import { parseInline, parseMarkdown } from '../markdown';
import { sanitizeSearch } from '../../services/news';

describe('erros', () => {
  it('traduz códigos das RPCs (olve:<codigo>) para mensagens em português', () => {
    expect(toAppError({ message: 'olve:rate_limited' }).code).toBe('rate_limited');
    expect(toAppError({ message: 'olve:course_not_found' }).code).toBe('not_found');
    expect(toAppError({ message: 'olve:invalid_answer' }).code).toBe('validation');
    expect(toAppError({ message: 'olve:algo_novo' }).code).toBe('unknown');
  });
  it('reconhece falhas de rede, credenciais e sessão expirada', () => {
    expect(toAppError(new TypeError('Failed to fetch')).code).toBe('network');
    expect(toAppError({ message: 'Invalid login credentials' }).code).toBe('invalid_credentials');
    expect(toAppError({ message: 'jwt expired' }).code).toBe('not_authenticated');
    expect(toAppError({ message: 'User already registered' }).code).toBe('user_exists');
    expect(toAppError({ status: 429, message: 'x' }).code).toBe('rate_limited');
    // Auth hospedado (plano gratuito): e-mail embutido só entrega para membros da organização e tem limite por hora
    expect(toAppError({ status: 422, code: 'email_address_not_authorized', message: 'Email address not authorized' }).code).toBe('email_not_authorized');
    expect(toAppError({ status: 429, code: 'over_email_send_rate_limit', message: 'email rate limit exceeded' }).code).toBe('email_rate_limit');
    expect(toAppError({ status: 422, code: 'email_address_invalid', message: 'Email address "x@example.com" is invalid' }).code).toBe('email_invalid');
    expect(toAppError({ status: 429, code: 'over_email_send_rate_limit', message: 'x' }).message).toMatch(/limite de envio de e-mails/);
  });
  it('nunca vaza detalhes técnicos na mensagem exibida', () => {
    const e = toAppError({ message: 'relation "public.secret" does not exist at character 15' });
    expect(e.message).not.toMatch(/relation|secret|character/);
  });
  it('unwrap devolve os dados ou lança AppError', () => {
    expect(unwrap({ data: [1], error: null })).toEqual([1]);
    expect(() => unwrap({ data: null, error: { message: 'olve:rate_limited' } })).toThrow(AppError);
  });
});

describe('datas locais', () => {
  it('addDays/startOfWeek atravessam mês e ano', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28');
    expect(startOfWeek('2026-12-09')).toBe('2026-12-06'); // domingo
    expect(toLocalDate(new Date(2026, 11, 6, 23, 59))).toBe('2026-12-06');
  });
  it('formatMinutes e percent', () => {
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(85)).toBe('1 h 25 min');
    expect(percent(1, 3)).toBe(33);
    expect(percent(5, 0)).toBe(0);
  });
});

describe('markdown do conteúdo', () => {
  it('interpreta ênfase, código e texto', () => {
    expect(parseInline('a **b** `c` *d*')).toEqual([
      { t: 'text', v: 'a ' }, { t: 'bold', v: 'b' }, { t: 'text', v: ' ' }, { t: 'code', v: 'c' }, { t: 'text', v: ' ' }, { t: 'italic', v: 'd' },
    ]);
  });
  it('interpreta títulos, listas, citação, código e tabela', () => {
    const blocks = parseMarkdown('## Título\n\nParágrafo.\n\n- um\n- dois\n\n1. a\n2. b\n\n> citação\n\n```\ncódigo\n```\n\n| A | B |\n|---|---|\n| 1 | 2 |');
    expect(blocks.map((b) => b.t)).toEqual(['h', 'p', 'ul', 'ol', 'quote', 'code', 'table']);
  });
  it('HTML bruto vira texto inerte (o renderizador usa componentes nativos, não HTML)', () => {
    const [b] = parseMarkdown('<script>alert(1)</script>');
    expect(b!.t).toBe('p');
    expect(JSON.stringify(b)).toContain('<script>');
  });
});

describe('busca de notícias', () => {
  it('remove caracteres especiais do PostgREST/LIKE e limita o tamanho', () => {
    expect(sanitizeSearch('a%b,c(d)*e\\')).not.toMatch(/[%,()*\\]/);
    expect(sanitizeSearch('x'.repeat(500))).toHaveLength(80);
  });
});
