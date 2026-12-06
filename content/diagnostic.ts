import type { DiagnosticQuestion } from './types';
import { opts } from './types';

type Area = DiagnosticQuestion['area'];
const dq = (slug: string, area: Area, levelHint: string, question: string, options: string[], correctIndex: number, explanation: string): DiagnosticQuestion => ({
  slug, area, levelHint, question, options: opts(...options), correct: String.fromCharCode(97 + correctIndex), explanation,
});

/** Diagnóstico inicial: perguntas de autoria própria, de níveis variados, para recomendar o ponto de partida (nunca para rotular a pessoa). */
export const diagnostic: DiagnosticQuestion[] = [
  // ---- Inglês
  dq('en-1-to-be', 'english', 'A1', 'Complete: "She ___ a teacher."', ['am', 'is', 'are', 'be'], 1, 'Com she (ela) usamos is: "She is a teacher".'),
  dq('en-2-plural', 'english', 'A1', 'Qual é o plural correto de "child"?', ['childs', 'childes', 'children', 'childrens'], 2, 'Child é um plural irregular: children.'),
  dq('en-3-past', 'english', 'A2', 'Complete: "I ___ to the gym yesterday."', ['go', 'went', 'gone', 'going'], 1, 'No passado simples, o verbo go vira went.'),
  dq('en-4-comparative', 'english', 'A2', 'Complete: "This book is ___ than that one."', ['more interesting', 'most interesting', 'interestinger', 'interesting'], 0, 'Adjetivos longos formam o comparativo com more: more interesting than.'),
  dq('en-5-conditional', 'english', 'B1', 'Complete: "If I ___ more time, I would learn Spanish."', ['have', 'had', 'will have', 'would have'], 1, 'Na segunda condicional, usamos o passado simples no "if" e would na oração principal.'),
  dq('en-6-passive', 'english', 'B1', 'Complete: "The report ___ by the team last week."', ['was finished', 'finished', 'has finishing', 'is finishing'], 0, 'A voz passiva no passado usa was/were + particípio: was finished.'),
  // ---- Programação
  dq('prog-1-variavel', 'programming', 'iniciante', 'Depois de x = 5; x = x + 2; qual é o valor de x?', ['5', '2', '7', '52'], 2, 'A segunda instrução soma 2 ao valor atual (5), resultando em 7.'),
  dq('prog-2-condicao', 'programming', 'iniciante', 'No pseudocódigo: se 3 > 5 então escreva A, senão escreva B. O que é exibido?', ['A', 'B', 'A e B', 'Nada'], 1, 'A condição 3 > 5 é falsa, então executa o bloco "senão": B.'),
  dq('prog-3-repeticao', 'programming', 'iniciante', 'Qual estrutura repete um bloco de instruções enquanto uma condição for verdadeira?', ['Condicional (if)', 'Laço (while)', 'Comentário', 'Declaração de variável'], 1, 'O laço while repete o bloco enquanto a condição for verdadeira.'),
  dq('prog-4-funcao', 'programming', 'intermediário', 'Para que serve uma função em um programa?', ['Apenas para deixar o código mais bonito', 'Agrupar um trecho reutilizável de código com nome e parâmetros', 'Armazenar um valor que nunca muda', 'Exibir mensagens na tela'], 1, 'Funções agrupam lógica reutilizável, recebem parâmetros e podem retornar resultados.'),
  dq('prog-5-array', 'programming', 'intermediário', 'Em uma lista com índices começando em 0 e valores [10, 20, 30], qual elemento está no índice 1?', ['10', '20', '30', 'Nenhum'], 1, 'Os índices começam em 0: índice 0 = 10, índice 1 = 20.'),
  // ---- Corporativo
  dq('corp-1-swot', 'corporate', 'iniciante', 'A análise SWOT (ou FOFA) avalia:', ['Forças, fraquezas, oportunidades e ameaças', 'Salários, orçamentos, objetivos e tarefas', 'Vendas, ordens, trocas e tributos', 'Planos, organização, direção e controle'], 0, 'SWOT = Strengths, Weaknesses, Opportunities, Threats (forças, fraquezas, oportunidades e ameaças).'),
  dq('corp-2-ata', 'corporate', 'iniciante', 'Qual documento registra formalmente o que foi discutido e decidido em uma reunião?', ['Ata', 'Contrato', 'Orçamento', 'Currículo'], 0, 'A ata é o registro formal de uma reunião, com decisões e responsáveis.'),
  dq('corp-3-kpi', 'corporate', 'iniciante', 'O que é um KPI?', ['Um tipo de contrato', 'Um indicador-chave de desempenho', 'Um cargo de diretoria', 'Uma ferramenta de e-mail'], 1, 'KPI (Key Performance Indicator) é um indicador usado para acompanhar o desempenho em relação a metas.'),
  dq('corp-4-excel', 'corporate', 'intermediário', 'Em uma planilha, uma fórmula normalmente começa com qual sinal?', ['#', '=', '@', '&'], 1, 'Fórmulas em planilhas como o Excel começam com o sinal de igual (=).'),
  // ---- Lógica
  dq('log-1-sequencia', 'logic', 'iniciante', 'Qual é o próximo número da sequência 2, 4, 8, 16, ...?', ['24', '30', '32', '64'], 2, 'Cada termo é o dobro do anterior: 16 × 2 = 32.'),
  dq('log-2-porcentagem', 'logic', 'iniciante', 'Quanto é 25% de 80?', ['15', '20', '25', '40'], 1, '25% = 1/4; 80 ÷ 4 = 20.'),
  dq('log-3-silogismo', 'logic', 'intermediário', 'Todos os gatos são animais. Todos os animais respiram. Logo:', ['Alguns gatos não respiram', 'Todos os gatos respiram', 'Todos os animais são gatos', 'Nenhum gato é animal'], 1, 'Por transitividade: gatos ⊂ animais ⊂ seres que respiram, logo todos os gatos respiram.'),
  dq('log-4-negacao', 'logic', 'intermediário', 'Qual é a negação de "Todos os alunos foram aprovados"?', ['Nenhum aluno foi aprovado', 'Pelo menos um aluno não foi aprovado', 'Todos foram reprovados', 'Alguns alunos foram aprovados'], 1, 'A negação de "todo" é "algum não": pelo menos um aluno não foi aprovado.'),
  // ---- Comunicação
  dq('com-1-escuta', 'communication', 'iniciante', 'Qual atitude caracteriza a escuta ativa?', ['Pensar na resposta enquanto o outro fala', 'Dar atenção, confirmar o entendimento e fazer perguntas', 'Interromper para corrigir', 'Olhar o celular durante a conversa'], 1, 'Escuta ativa é prestar atenção plena, parafrasear e perguntar para confirmar o entendimento.'),
  dq('com-2-email', 'communication', 'iniciante', 'Em um e-mail profissional, o campo "Assunto" deve:', ['Ficar em branco', 'Resumir claramente o tema da mensagem', 'Conter a mensagem inteira', 'Ser sempre "Urgente"'], 1, 'Um assunto claro ajuda o destinatário a entender e priorizar a mensagem.'),
  dq('com-3-feedback', 'communication', 'intermediário', 'Qual é a melhor forma de dar um feedback construtivo?', ['Criticar a pessoa em público', 'Descrever comportamentos específicos, o impacto e sugerir caminhos', 'Generalizar: "você sempre erra"', 'Evitar falar sobre o problema'], 1, 'Feedback construtivo é específico, focado em comportamentos e no impacto, e aponta caminhos.'),
  dq('com-4-clareza', 'communication', 'intermediário', 'Qual versão da frase é mais clara em um comunicado profissional?', ['Precisamos conversar sobre aquilo que combinamos, quando der.', 'Vamos revisar o contrato na quarta, às 14h, na sala 2.', 'Qualquer dia desses a gente vê.', 'Talvez seja bom marcar algo.'], 1, 'A mensagem clara informa o quê, quando e onde, reduzindo mal-entendidos.'),
];
