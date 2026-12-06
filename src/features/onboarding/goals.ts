import { DEFAULT_PRIORITIES } from '@/features/planner/planner';

export interface GoalOption { id: string; label: string; description: string; category: string; boosts: Record<string, number> }

/** Objetivos que o usuário pode escolher no onboarding e como eles reforçam as prioridades do planejador. */
export const GOAL_OPTIONS: GoalOption[] = [
  { id: 'tech', label: 'Carreira em tecnologia', description: 'Lógica, programação e backend', category: 'career', boosts: { backend: 30, english: 8 } },
  { id: 'corporate', label: 'Crescer nas empresas', description: 'Administração, Excel e rotina corporativa', category: 'career', boosts: { corporate: 30, communication: 8 } },
  { id: 'english', label: 'Aprender inglês', description: 'Do básico ao uso profissional', category: 'language', boosts: { english: 30 } },
  { id: 'communication', label: 'Comunicar melhor', description: 'Escrita, fala e entrevistas', category: 'career', boosts: { communication: 25 } },
  { id: 'thinking', label: 'Pensar e entender o mundo', description: 'Raciocínio, economia e ciência política', category: 'intellectual', boosts: { intellectual: 18, politics: 14 } },
  { id: 'concurso', label: 'Passar em concurso público', description: 'Editais, simulados e revisão', category: 'exam', boosts: { concurso: 30 } },
  { id: 'personal', label: 'Evoluir como pessoa', description: 'Hábitos, imagem profissional e disciplina', category: 'personal', boosts: { 'personal-development': 15 } },
];

/** Pesos relativos por academia. Sem objetivos escolhidos → padrão (carreira primeiro). */
export function prioritiesFromGoals(selected: string[]): Record<string, number> {
  const out = { ...DEFAULT_PRIORITIES };
  for (const id of selected) {
    const g = GOAL_OPTIONS.find((o) => o.id === id);
    if (!g) continue;
    for (const [k, v] of Object.entries(g.boosts)) out[k] = (out[k] ?? 0) + v;
  }
  return out;
}
