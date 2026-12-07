import type { IconName } from '@/components/ui';

export interface Tool { key: string; title: string; description: string; icon: IconName; route: string }

/** Ferramentas de estudo além dos cursos. Todas existem e funcionam — nada aqui é "em breve". */
export const TOOLS: Tool[] = [
  { key: 'planner', title: 'Planejamento', description: 'Semana e mês, com reagendamento sem perder histórico.', icon: 'calendar-outline', route: '/planner' },
  { key: 'diagnostic', title: 'Diagnóstico', description: 'Perguntas rápidas para sugerir por onde começar.', icon: 'compass-outline', route: '/diagnostic' },
  { key: 'concursos', title: 'Concursos', description: 'Editais, matérias, simulados e caderno de erros.', icon: 'ribbon-outline', route: '/concursos' },
  { key: 'practice', title: 'Laboratório de prática', description: 'Comunicação, entrevistas e escrita com autoavaliação.', icon: 'chatbubbles-outline', route: '/practice' },
  { key: 'politics', title: 'Ciência Política', description: 'Conceitos, leituras e casos com perspectivas plurais.', icon: 'business-outline', route: '/politics' },
  { key: 'personal', title: 'Desenvolvimento pessoal', description: 'Hábitos e metas no seu ritmo, sem culpa.', icon: 'leaf-outline', route: '/personal' },
  { key: 'goals', title: 'Metas', description: 'Crie metas com prazo, acompanhe e marque o que concluiu.', icon: 'flag-outline', route: '/goals' },
  { key: 'history', title: 'Histórico', description: 'Aulas, exercícios e sessões de estudo, em ordem.', icon: 'time-outline', route: '/history' },
  { key: 'portfolio', title: 'Portfólio', description: 'Registre projetos e evidências do que você construiu.', icon: 'briefcase-outline', route: '/portfolio' },
];
