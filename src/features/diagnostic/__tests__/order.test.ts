import { interleaveByArea, nextUnanswered } from '../order';

const q = (id: string, area: 'english' | 'logic' | 'corporate') => ({ id, area });

describe('ordem do diagnóstico', () => {
  const list = [q('e1', 'english'), q('e2', 'english'), q('e3', 'english'), q('l1', 'logic'), q('l2', 'logic'), q('c1', 'corporate')];

  it('intercala as áreas e preserva a ordem interna de cada uma', () => {
    expect(interleaveByArea(list).map((x) => x.id)).toEqual(['e1', 'l1', 'c1', 'e2', 'l2', 'e3']);
  });
  it('não perde nem duplica perguntas', () => {
    const out = interleaveByArea(list);
    expect(out).toHaveLength(list.length);
    expect(new Set(out.map((x) => x.id)).size).toBe(list.length);
  });
  it('lista vazia devolve vazio', () => {
    expect(interleaveByArea([])).toEqual([]);
  });
  it('nextUnanswered pula as respondidas e termina em null', () => {
    expect(nextUnanswered(list, new Set())!.id).toBe('e1');
    expect(nextUnanswered(list, new Set(['e1']))!.id).toBe('l1');
    expect(nextUnanswered(list, new Set(list.map((x) => x.id)))).toBeNull();
  });
});
