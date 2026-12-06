import type { Academy } from './types';

export const academies: Academy[] = [
  {
    slug: 'corporate', name: 'Corporate Academy', icon: 'briefcase', category: 'career', order: 1,
    description: 'Como empresas funcionam, ferramentas de escritório, comunicação e preparação para processos seletivos em empresas e multinacionais.',
  },
  {
    slug: 'backend', name: 'Backend Academy', icon: 'server', category: 'career', order: 2,
    description: 'Da lógica de programação ao desenvolvimento backend profissional: JavaScript, Node.js, bancos de dados, APIs, segurança e projetos reais.',
  },
  {
    slug: 'english', name: 'English Academy', icon: 'language', category: 'career', order: 3,
    description: 'Inglês do iniciante ao avançado (níveis CEFR), com gramática, vocabulário, leitura, escrita, escuta e inglês para o trabalho.',
  },
  {
    slug: 'communication', name: 'Communication Academy', icon: 'chatbubbles', category: 'career', order: 4,
    description: 'Escrita profissional, oratória, escuta ativa, negociação e etiqueta: comunicação clara que abre portas no trabalho.',
  },
  {
    slug: 'intellectual', name: 'Intellectual Academy', icon: 'library', category: 'knowledge', order: 5,
    description: 'Repertório e pensamento crítico: economia, filosofia, história, sociologia e a habilidade de separar fatos, hipóteses, opiniões e argumentos.',
  },
  {
    slug: 'politics', name: 'Political Science School', icon: 'business', category: 'knowledge', order: 6,
    description: 'Ciência política do zero ao avançado, de forma apartidária e plural: instituições, ideologias, história e análise de evidências.',
  },
  {
    slug: 'concurso', name: 'Concurso Academy', icon: 'ribbon', category: 'exam', order: 7,
    description: 'Preparação para concursos públicos: raciocínio lógico, português, direito, simulados, caderno de erros e revisão espaçada.',
  },
  {
    slug: 'personal-development', name: 'Desenvolvimento Pessoal', icon: 'leaf', category: 'personal', order: 8,
    description: 'Imagem pessoal, organização, foco e gestão do tempo, com sugestões econômicas e sem culpa nem punição.',
  },
];
