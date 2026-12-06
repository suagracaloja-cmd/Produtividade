import { cleanSnippet, isSearchable, MAX_QUERY, normalizeQuery } from '../query';

describe('normalizeQuery', () => {
  it('colapsa espaços, apara e limita o tamanho', () => {
    expect(normalizeQuery('  lógica   de  programação \n')).toBe('lógica de programação');
    expect(normalizeQuery('x'.repeat(200))).toHaveLength(MAX_QUERY);
    expect(normalizeQuery('   ')).toBe('');
  });
  it('só busca com 2+ caracteres', () => {
    expect(isSearchable('a')).toBe(false);
    expect(isSearchable('ab')).toBe(true);
  });
});

describe('cleanSnippet', () => {
  it('remove marcações de Markdown e quebras de linha', () => {
    expect(cleanSnippet('## Título\n\n- item **forte** e _leve_\n> citação com [link](https://x.y)')).toBe('Título item forte e leve citação com link');
  });
  it('corta no limite sem partir palavra e marca com reticências', () => {
    const out = cleanSnippet('Palavra '.repeat(40), 50);
    expect(out.endsWith('…')).toBe(true);
    expect(out.length).toBeLessThanOrEqual(51);
    expect(out).not.toMatch(/Palav…$/);
  });
  it('trecho que começa no meio da frase ganha reticências à esquerda; vazio vira vazio', () => {
    expect(cleanSnippet('clareza reduz ruído.')).toBe('… clareza reduz ruído.');
    expect(cleanSnippet('Clareza reduz ruído.')).toBe('Clareza reduz ruído.');
    expect(cleanSnippet('  **  ')).toBe('');
  });
});
