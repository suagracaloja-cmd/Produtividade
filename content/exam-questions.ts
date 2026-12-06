import type { ExamQuestion } from './types';
import { opts } from './types';

const eq = (key: string, discipline: string, topic: string, statement: string, options: string[], correctIndex: number, explanation: string, difficulty: 1 | 2 | 3 = 1): ExamQuestion => ({
  key, discipline, topic, statement, options: opts(...options), correct: String.fromCharCode(97 + correctIndex), explanation, difficulty, source: 'authored',
});

/**
 * Banco de questões de AUTORIA PRÓPRIA, no estilo de múltipla escolha de bancas, sem reproduzir provas oficiais.
 * Todas têm source = 'authored' e o app exibe essa origem. Questões oficiais só entram com fonte verificada.
 */
export const examQuestions: ExamQuestion[] = [
  // ---------------------------------------------------------------- Língua portuguesa
  eq('pt-concordancia-fazer', 'portugues', 'Concordância verbal', 'Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.',
    ['Fazem dois anos que me formei.', 'Faz dois anos que me formei.', 'Fazem-se dois anos que me formei.', 'Faziam dois anos que me formo.'], 1,
    'O verbo "fazer" indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular: "Faz dois anos".'),
  eq('pt-crase-farmacia', 'portugues', 'Crase', 'Em qual alternativa o acento indicativo de crase está empregado corretamente?',
    ['Fui à farmácia comprar remédio.', 'Estou disposto à colaborar.', 'Entreguei o convite à ele.', 'Não vou à nenhum lugar hoje.'], 0,
    'Há crase em "à farmácia" (preposição a + artigo a). Antes de verbos, pronomes pessoais e pronomes indefinidos não há crase.'),
  eq('pt-mal-mau', 'portugues', 'Emprego de mal/mau', 'Complete: "Ele se comportou ___ na reunião, mas não é um homem ___."',
    ['mal / mau', 'mau / mal', 'mal / mal', 'mau / mau'], 0,
    '"Mal" é advérbio (oposto de bem) e modifica o verbo; "mau" é adjetivo (oposto de bom) e qualifica o substantivo.', 2),
  eq('pt-ortografia-excecao', 'portugues', 'Ortografia', 'Assinale a palavra escrita corretamente.',
    ['excessão', 'exceção', 'esceção', 'exeção'], 1, 'A forma correta é "exceção", derivada de "excetuar".'),
  eq('pt-interpretacao-remoto', 'portugues', 'Interpretação de texto',
    'Leia: "O trabalho remoto ampliou a flexibilidade de horários, mas também diluiu a fronteira entre vida pessoal e profissional, o que exige acordos claros sobre disponibilidade." Segundo o texto, uma consequência do trabalho remoto é:',
    ['A eliminação de qualquer flexibilidade', 'A diluição da fronteira entre vida pessoal e profissional', 'O fim da necessidade de acordos', 'A redução de todas as jornadas'], 1,
    'O texto afirma que o trabalho remoto "diluiu a fronteira entre vida pessoal e profissional", além de ampliar a flexibilidade.'),
  eq('pt-virgula-aposto', 'portugues', 'Pontuação', 'Em qual frase a vírgula foi empregada corretamente para isolar um aposto?',
    ['Brasília, capital do Brasil, foi inaugurada em 1960.', 'Brasília capital, do Brasil foi inaugurada em 1960.', 'Brasília capital do Brasil, foi, inaugurada em 1960.', 'Brasília, capital do Brasil foi inaugurada, em 1960.'], 0,
    'O aposto ("capital do Brasil") é explicativo e deve vir entre vírgulas.', 2),
  // ---------------------------------------------------------------- Raciocínio lógico
  eq('rl-negacao-pontuais', 'raciocinio-logico', 'Negação de quantificadores', 'A negação de "Todos os servidores são pontuais" é:',
    ['Nenhum servidor é pontual', 'Algum servidor não é pontual', 'Todos os servidores são impontuais', 'Algum servidor é pontual'], 1, 'A negação de "todo A é B" é "algum A não é B".'),
  eq('rl-modus-tollens', 'raciocinio-logico', 'Argumentos', 'Se chove, então o chão molha. O chão não molhou. Logo:',
    ['Choveu', 'Não choveu', 'O chão é impermeável', 'Nada se pode concluir'], 1, 'Modus tollens: de p → q e ¬q conclui-se ¬p, ou seja, não choveu.'),
  eq('rl-porcentagem-350', 'raciocinio-logico', 'Porcentagem', 'Quanto é 20% de 350?', ['60', '65', '70', '75'], 2, '20% de 350 = 0,20 × 350 = 70.'),
  eq('rl-regra-de-tres', 'raciocinio-logico', 'Regra de três', 'Se 5 canetas custam R$ 15,00, quanto custam 8 canetas iguais?',
    ['R$ 20,00', 'R$ 22,00', 'R$ 24,00', 'R$ 26,00'], 2, 'Cada caneta custa 15 ÷ 5 = R$ 3,00; 8 × 3 = R$ 24,00.'),
  eq('rl-sequencia-48', 'raciocinio-logico', 'Sequências', 'Qual é o próximo termo da sequência 3, 6, 12, 24, ...?', ['30', '36', '48', '60'], 2, 'Cada termo é o dobro do anterior: 24 × 2 = 48.'),
  eq('rl-conjuncao-falsa', 'raciocinio-logico', 'Tabela-verdade', 'Se p é verdadeira e q é falsa, qual proposição é verdadeira?',
    ['p ∧ q', 'p → q', 'p ∨ q', 'p ↔ q'], 2, 'A disjunção p ∨ q é verdadeira quando pelo menos uma é verdadeira. As demais são falsas nesse caso.'),
  eq('rl-contrapositiva', 'raciocinio-logico', 'Equivalências', 'Qual proposição é equivalente a "Se estudo, então passo"?',
    ['Se passo, então estudo', 'Se não estudo, então não passo', 'Se não passo, então não estudo', 'Estudo e não passo'], 2, 'A contrapositiva (¬q → ¬p) é equivalente à condicional original.', 2),
  // ---------------------------------------------------------------- Informática básica
  eq('inf-atalho-copiar', 'informatica', 'Atalhos', 'No Windows, qual atalho de teclado copia o item selecionado?', ['Ctrl + V', 'Ctrl + X', 'Ctrl + C', 'Ctrl + Z'], 2, 'Ctrl + C copia; Ctrl + V cola; Ctrl + X recorta; Ctrl + Z desfaz.'),
  eq('inf-extensao-xlsx', 'informatica', 'Arquivos', 'Qual extensão é típica de uma planilha do Microsoft Excel atual?', ['.docx', '.xlsx', '.pptx', '.pdf'], 1, 'A extensão .xlsx é a de planilhas do Excel; .docx é do Word e .pptx do PowerPoint.'),
  eq('inf-phishing', 'informatica', 'Segurança', 'Em segurança digital, phishing é:', ['Um tipo de backup', 'Uma tentativa de enganar o usuário para obter dados, como senhas', 'Um programa de edição de imagens', 'Um protocolo de rede'], 1, 'Phishing é fraude por mensagens ou sites falsos que induzem a pessoa a revelar dados ou instalar códigos maliciosos.'),
  eq('inf-ram-volatil', 'informatica', 'Hardware', 'A memória RAM de um computador é:', ['Não volátil e usada para guardar arquivos permanentemente', 'Volátil e usada para armazenar temporariamente dados em uso', 'Um dispositivo de entrada', 'Um tipo de processador'], 1, 'A RAM é volátil: perde o conteúdo quando o computador é desligado.'),
  eq('inf-https', 'informatica', 'Internet', 'O prefixo "https" em um endereço indica que a conexão com o site:', ['É mais veloz', 'Usa criptografia (TLS) entre o navegador e o servidor', 'Garante que o site é confiável', 'Não usa a internet'], 1, 'HTTPS usa TLS para criptografar o tráfego, mas não garante por si só que o site seja confiável.', 2),
  eq('inf-formula', 'informatica', 'Planilhas', 'Para somar as células de A1 a A5 em uma planilha, a fórmula correta é:', ['=SOMA(A1:A5)', 'SOMA(A1,A5)=', '=A1:A5', '=ADICIONAR A1 A5'], 0, 'A função SOMA com um intervalo (A1:A5) soma todas as células, e a fórmula começa com "=".'),
  // ---------------------------------------------------------------- Matemática básica
  eq('mat-mmc', 'matematica-basica', 'MMC', 'O mínimo múltiplo comum de 4 e 6 é:', ['10', '12', '18', '24'], 1, 'Múltiplos de 4: 4, 8, 12; múltiplos de 6: 6, 12. O menor comum é 12.'),
  eq('mat-fracao', 'matematica-basica', 'Frações', 'Quanto é 3/4 de 200?', ['100', '120', '150', '180'], 2, '200 ÷ 4 = 50; 50 × 3 = 150.'),
  eq('mat-media', 'matematica-basica', 'Média', 'A média aritmética de 6, 8 e 10 é:', ['7', '8', '9', '24'], 1, '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.'),
  eq('mat-equacao', 'matematica-basica', 'Equações', 'Qual o valor de x na equação 2x + 5 = 17?', ['4', '5', '6', '11'], 2, '2x = 17 − 5 = 12, logo x = 6.'),
  eq('mat-area', 'matematica-basica', 'Geometria', 'A área de um retângulo de 5 m por 8 m é:', ['13 m²', '26 m²', '40 m²', '80 m²'], 2, 'Área = base × altura = 5 × 8 = 40 m².'),
  eq('mat-desconto', 'matematica-basica', 'Porcentagem', 'Um produto de R$ 200,00 recebe 15% de desconto. O novo preço é:', ['R$ 165,00', 'R$ 170,00', 'R$ 175,00', 'R$ 185,00'], 1, 'Desconto = 0,15 × 200 = R$ 30,00; novo preço = 200 − 30 = R$ 170,00.'),
  // ---------------------------------------------------------------- Direito constitucional (noções)
  eq('dc-art37-eficiencia', 'direito-constitucional', 'Administração pública', 'Qual dos princípios abaixo está expresso no caput do art. 37 da Constituição Federal de 1988?',
    ['Razoabilidade', 'Eficiência', 'Finalidade', 'Motivação'], 1,
    'O caput do art. 37 menciona legalidade, impessoalidade, moralidade, publicidade e eficiência. Razoabilidade, finalidade e motivação são tratados como princípios implícitos.', 2),
  eq('dc-art2-poderes', 'direito-constitucional', 'Separação de poderes', 'Segundo o art. 2º da Constituição Federal, são Poderes da União, independentes e harmônicos entre si:',
    ['Executivo, Legislativo e Ministério Público', 'Legislativo, Executivo e Judiciário', 'Federal, Estadual e Municipal', 'Presidência, Congresso e Tribunais de Contas'], 1,
    'O art. 2º da CF/88 prevê os Poderes Legislativo, Executivo e Judiciário.'),
  eq('dc-art1-fundamento', 'direito-constitucional', 'Fundamentos da República', 'Constitui fundamento da República Federativa do Brasil, nos termos do art. 1º da CF/88:',
    ['A dignidade da pessoa humana', 'O monopólio estatal da economia', 'A religião oficial', 'A centralização do poder'], 0,
    'Os fundamentos são soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político.'),
  eq('dc-habeas-corpus', 'direito-constitucional', 'Remédios constitucionais', 'O habeas corpus é concedido para proteger:',
    ['O direito à informação', 'A liberdade de locomoção', 'O direito líquido e certo contra ato ilegal de autoridade, em qualquer caso', 'A liberdade de associação'], 1,
    'O habeas corpus protege a liberdade de locomoção ameaçada ou violada por ilegalidade ou abuso de poder (art. 5º, LXVIII).', 2),
  eq('dc-voto-facultativo', 'direito-constitucional', 'Direitos políticos', 'O alistamento eleitoral e o voto são facultativos para:',
    ['Os maiores de dezoito anos em geral', 'Os maiores de setenta anos', 'Os servidores públicos', 'Os eleitores com ensino superior'], 1,
    'Segundo o art. 14, §1º, II, da CF/88, são facultativos para os analfabetos, os maiores de 70 anos e os maiores de 16 e menores de 18 anos.', 2),
];
