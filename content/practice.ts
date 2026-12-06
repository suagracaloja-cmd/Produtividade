import type { PracticePrompt } from './types';

const crit = (...items: [string, string, string][]) => items.map(([id, label, description]) => ({ id, label, description }));

/**
 * Prompts para simulador de entrevista e laboratório de comunicação. O app NÃO atribui nota automática "oficial":
 * a pessoa se autoavalia pelos critérios e, opcionalmente, pede feedback da IA (marcado como gerado por IA).
 */
export const practice: PracticePrompt[] = [
  // ---- Entrevista
  {
    slug: 'int-apresentacao', kind: 'interview', track: 'behavioral', language: 'pt', title: 'Fale sobre você', difficulty: 1,
    prompt: 'Em até 2 minutos, apresente-se profissionalmente: quem você é, o que já fez, o que está aprendendo e por que essa vaga faz sentido para você.',
    guidance: 'Estruture em presente (o que faz hoje), passado (experiências relevantes) e futuro (o que busca). Foque em fatos e evite repetir o currículo linha a linha.',
    criteria: crit(['estrutura', 'Estrutura', 'Tem começo, meio e fim (presente, passado, futuro).'], ['relevancia', 'Relevância', 'Destaca o que importa para a vaga.'], ['clareza', 'Clareza e objetividade', 'Cabe em cerca de 2 minutos, sem rodeios.']),
    modelOutline: '1) Quem sou e minha área hoje. 2) Duas experiências ou aprendizados relevantes, com resultado concreto. 3) O que estou desenvolvendo agora. 4) Por que esta vaga/empresa e o que posso contribuir.',
  },
  {
    slug: 'int-star-conflito', kind: 'interview', track: 'behavioral', language: 'pt', title: 'Uma situação de conflito no trabalho ou estudo', difficulty: 2,
    prompt: 'Conte sobre uma situação em que você discordou de alguém em uma equipe. Como lidou e qual foi o resultado?',
    guidance: 'Use o método STAR: Situação, Tarefa, Ação e Resultado. Fale na primeira pessoa sobre o que VOCÊ fez, sem culpar os outros. Se não tiver experiência profissional, use um exemplo de estudo ou voluntariado.',
    criteria: crit(['star', 'Uso do STAR', 'Descreve situação, tarefa, ação e resultado.'], ['postura', 'Postura construtiva', 'Mostra escuta e busca de solução, sem culpar.'], ['aprendizado', 'Aprendizado', 'Fecha com o que aprendeu ou faria diferente.']),
    modelOutline: 'Situação (contexto em 1 frase) → Tarefa (o que se esperava de mim) → Ação (o que fiz: ouvi, propus, combinei) → Resultado (mensurável quando possível) → Aprendizado.',
  },
  {
    slug: 'int-pontos-fracos', kind: 'interview', track: 'behavioral', language: 'pt', title: 'Qual é o seu ponto a desenvolver?', difficulty: 2,
    prompt: 'Cite um ponto que você está desenvolvendo e explique o que tem feito para melhorá-lo.',
    guidance: 'Escolha algo real, que não seja essencial para a vaga, e mostre ações concretas e progresso. Evite respostas como "sou perfeccionista demais".',
    criteria: crit(['honestidade', 'Honestidade', 'Escolhe um ponto real e específico.'], ['acao', 'Plano de ação', 'Descreve o que faz para melhorar.'], ['evidencia', 'Evidência de progresso', 'Mostra algum resultado ou evolução.']),
    modelOutline: 'Ponto real → por que importa → ações em andamento (curso, prática, feedback) → exemplo de melhora recente.',
  },
  {
    slug: 'int-english-intro', kind: 'interview', track: 'english', language: 'en', title: 'Introduce yourself (English)', difficulty: 1,
    prompt: 'In English, introduce yourself in about one minute: your background, your current studies or work, and your goals.',
    guidance: 'Use simple, clear sentences. Practice present simple ("I work as..."), present perfect for experience ("I have studied...") and future goals ("I want to..."). It is fine to pause and breathe.',
    criteria: crit(['clarity', 'Clarity', 'Sentences are clear and easy to follow.'], ['structure', 'Structure', 'Includes background, present and goals.'], ['grammar', 'Basic accuracy', 'Uses verb tenses reasonably well.']),
    modelOutline: 'Hello, my name is ... I am from ... I work/study ... I have experience with ... Right now I am learning ... In the future I want to ... Thank you for the opportunity.',
  },
  {
    slug: 'int-case-priorizacao', kind: 'interview', track: 'case', language: 'pt', title: 'Caso: três demandas ao mesmo tempo', difficulty: 3,
    prompt: 'Você recebeu, na mesma manhã, três pedidos: um relatório com prazo hoje, um problema de um cliente e uma tarefa nova da chefia. Como você organiza o dia?',
    guidance: 'Mostre critério: urgência, impacto, dependência de outras pessoas e comunicação. Aponte o que você perguntaria antes de decidir e como alinharia expectativas.',
    criteria: crit(['criterio', 'Critério de prioridade', 'Explica por que ordenou assim (impacto, prazo, dependências).'], ['comunicacao', 'Comunicação', 'Alinha expectativas com chefia e cliente.'], ['realismo', 'Realismo', 'Considera tempo, folga e o que pode ser renegociado.']),
    modelOutline: 'Levantar fatos (prazo real de cada um) → priorizar por impacto e prazo → comunicar a chefia e o cliente → executar em blocos → registrar e revisar ao fim do dia.',
  },
  // ---- Laboratório de comunicação
  {
    slug: 'lab-email-pedido', kind: 'communication_lab', track: 'email', language: 'pt', title: 'E-mail: pedir um prazo adicional', difficulty: 1,
    prompt: 'Escreva um e-mail para sua chefia pedindo mais dois dias para entregar um relatório, explicando o motivo e propondo uma nova data.',
    guidance: 'Assunto claro, saudação, pedido direto no primeiro parágrafo, motivo breve, proposta de nova data e agradecimento. Tom cordial e profissional.',
    criteria: crit(['assunto', 'Assunto e abertura', 'Assunto claro e pedido nas primeiras linhas.'], ['motivo', 'Motivo e proposta', 'Explica o motivo e sugere data concreta.'], ['tom', 'Tom profissional', 'Cordial, sem exageros nem rodeios.']),
    modelOutline: 'Assunto: Solicitação de prorrogação — Relatório X. Olá, [nome]. Gostaria de pedir mais dois dias (nova entrega: dia/hora) porque [motivo curto]. Já concluí [o que está pronto]. Fico à disposição. Obrigado(a).',
  },
  {
    slug: 'lab-feedback', kind: 'communication_lab', track: 'feedback', language: 'pt', title: 'Dar um feedback construtivo', difficulty: 2,
    prompt: 'Um colega entregou duas tarefas atrasadas. Escreva (ou fale) como você daria um feedback construtivo.',
    guidance: 'Descreva o fato observável, explique o impacto, pergunte a perspectiva da pessoa e combine um próximo passo. Evite rótulos como "você é desorganizado".',
    criteria: crit(['fato', 'Fatos observáveis', 'Descreve comportamentos sem julgar a pessoa.'], ['impacto', 'Impacto', 'Explica o efeito para a equipe ou o trabalho.'], ['proximo', 'Próximo passo', 'Combina uma ação concreta e abre espaço para ouvir.']),
    modelOutline: 'Situação → Comportamento → Impacto → pergunta aberta ("Como você viu isso?") → combinado com prazo.',
  },
  {
    slug: 'lab-apresentacao-2min', kind: 'communication_lab', track: 'presentation', language: 'pt', title: 'Apresentação de 2 minutos', difficulty: 2,
    prompt: 'Prepare uma apresentação de 2 minutos sobre um tema que você domina, para uma pessoa que não conhece o assunto.',
    guidance: 'Comece com um gancho, apresente no máximo três ideias, use um exemplo concreto e termine com uma mensagem final. Treine em voz alta e cronometre.',
    criteria: crit(['abertura', 'Abertura e fechamento', 'Começa com um gancho e fecha com mensagem clara.'], ['estrutura', 'Estrutura em até 3 ideias', 'Organiza o conteúdo de forma simples.'], ['linguagem', 'Linguagem acessível', 'Explica sem jargão desnecessário.']),
    modelOutline: 'Gancho (pergunta ou dado) → ideia 1 + exemplo → ideia 2 + exemplo → ideia 3 → resumo e chamada para ação.',
  },
  {
    slug: 'lab-negociacao-prazo', kind: 'communication_lab', track: 'negotiation', language: 'pt', title: 'Negociar prazo e escopo', difficulty: 3,
    prompt: 'Um cliente quer três funcionalidades em duas semanas, mas só cabem duas. Como você negociaria?',
    guidance: 'Entenda o objetivo do cliente, apresente opções (reduzir escopo, estender prazo, entregar por etapas) e registre o acordo por escrito. Seja honesto sobre limites.',
    criteria: crit(['interesses', 'Interesses', 'Pergunta sobre o objetivo antes de propor.'], ['opcoes', 'Alternativas', 'Apresenta pelo menos duas opções viáveis.'], ['acordo', 'Acordo claro', 'Registra o combinado e os próximos passos.']),
    modelOutline: 'Ouvir e confirmar o objetivo → mostrar a restrição com dados → oferecer 2 ou 3 opções → combinar a escolha → confirmar por escrito.',
  },
  {
    slug: 'lab-english-email', kind: 'communication_lab', track: 'email', language: 'en', title: 'Email: ask for a meeting (English)', difficulty: 1,
    prompt: 'Write a short email in English asking a colleague for a 20-minute meeting next week to discuss a project.',
    guidance: 'Use a clear subject, greeting, one sentence with the purpose, two or three suggested times, and a polite closing. Keep it short.',
    criteria: crit(['subject', 'Subject and purpose', 'Clear subject and purpose in the first lines.'], ['options', 'Proposed times', 'Suggests concrete options.'], ['tone', 'Polite tone', 'Professional, friendly and brief.']),
    modelOutline: 'Subject: Meeting request — Project X. Hi [name], I would like to schedule a 20-minute meeting next week to discuss [topic]. Would Tuesday at 10am or Wednesday at 2pm work for you? Thank you, [your name].',
  },
];
