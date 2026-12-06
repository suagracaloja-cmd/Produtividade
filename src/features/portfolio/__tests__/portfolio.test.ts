import { parseTechnologies, projectSchema } from '../schemas';
import { averageSelfScore, weakestCriteria } from '@/features/practice/self-score';

describe('portfólio', () => {
  it('parseTechnologies remove vazios e repetidos (sem diferenciar caixa) e limita a 12', () => {
    expect(parseTechnologies('React, node ; SQL\n react,, ')).toEqual(['React', 'node', 'SQL']);
    expect(parseTechnologies(Array.from({ length: 20 }, (_, i) => `t${i}`).join(','))).toHaveLength(12);
  });
  it('valida projeto e rejeita repositório com esquema perigoso', () => {
    expect(projectSchema.safeParse({ title: 'API de tarefas', status: 'planned', technologies: 'Node, SQL', repository_url: 'https://github.com/x/y' }).success).toBe(true);
    expect(projectSchema.safeParse({ title: 'ab', status: 'planned' }).success).toBe(false);
    expect(projectSchema.safeParse({ title: 'API de tarefas', status: 'planned', repository_url: 'javascript:alert(1)' }).success).toBe(false);
    expect(projectSchema.safeParse({ title: 'API de tarefas', status: 'inexistente' }).success).toBe(false);
  });
});

describe('autoavaliação de prática', () => {
  const crit = [{ id: 'a', label: 'Estrutura' }, { id: 'b', label: 'Clareza' }, { id: 'c', label: 'Tom' }];
  it('média ignora critérios não avaliados', () => {
    expect(averageSelfScore({ a: 4, b: 3 }, ['a', 'b', 'c'])).toBe(3.5);
    expect(averageSelfScore({}, ['a'])).toBeNull();
  });
  it('aponta os critérios mais fracos só quando há o que melhorar', () => {
    expect(weakestCriteria({ a: 2, b: 2, c: 5 }, crit)).toEqual(['Estrutura', 'Clareza']);
    expect(weakestCriteria({ a: 5, b: 4, c: 5 }, crit)).toEqual([]);
    expect(weakestCriteria({}, crit)).toEqual([]);
  });
});
