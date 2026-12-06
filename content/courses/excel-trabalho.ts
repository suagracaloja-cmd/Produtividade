import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  ms: ref('Suporte da Microsoft — Treinamento do Excel', 'https://support.microsoft.com/pt-br/excel'),
  walkenbach: ref('Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)'),
};

export const excelTrabalho: Course = {
  slug: 'excel-para-o-trabalho',
  academy: 'corporate',
  title: 'Excel para o trabalho',
  description: 'Planilhas do jeito que o mercado usa: referências, funções essenciais, lógica com SE, busca de dados, somas condicionais, tabelas dinâmicas e gráficos para relatórios claros.',
  syllabus: 'Células, intervalos e referências relativas e absolutas; funções SOMA, MÉDIA, MÍNIMO, MÁXIMO, CONT.NÚM; função SE com E e OU; PROCV e PROCX; CONT.SE, SOMASE e SOMASES; tabelas dinâmicas; gráficos e boas práticas de apresentação. As fórmulas usam a sintaxe do Excel em português, com ponto e vírgula como separador.',
  objectives: [
    'Escrever fórmulas e entender referências relativas, absolutas e mistas',
    'Usar as funções essenciais de resumo e contagem',
    'Tomar decisões em planilhas com SE, E e OU',
    'Buscar informações em tabelas com PROCV/PROCX',
    'Resumir dados com tabelas dinâmicas e comunicá-los em gráficos',
  ],
  difficulty: 'beginner',
  order: 2,
  units: [
    {
      title: 'Fundamentos de planilhas',
      description: 'Fórmulas, referências e funções básicas.',
      modules: [
        {
          slug: 'formulas-e-funcoes',
          title: 'Fórmulas e funções',
          lessons: [
            lesson({
              slug: 'excel-formulas-referencias',
              title: 'Fórmulas e referências de célula',
              minutes: 14,
              objectives: ['Escrever fórmulas começando com o sinal de igual', 'Distinguir referência relativa, absoluta e mista', 'Copiar fórmulas sem quebrar os cálculos'],
              content: `
## A planilha é uma grade de células

Uma planilha é formada por **colunas** (A, B, C…) e **linhas** (1, 2, 3…). O cruzamento é uma **célula**, com endereço como **B3**. Um grupo de células é um **intervalo**: «B2:B10» vai da B2 até a B10.

### Fórmulas

Toda fórmula começa com o sinal de **igual**. Operadores: «+» soma, «-» subtração, «*» multiplicação, «/» divisão e «^» potência. O Excel respeita a precedência: primeiro potência, depois multiplicação e divisão, por fim soma e subtração; parênteses mudam a ordem.

~~~
=B2*C2          // multiplica quantidade por preço
=(B2+B3)/2      // média simples de duas células
~~~

O grande poder é que a fórmula **referencia células**: quando o valor de B2 muda, o resultado muda sozinho.

### Referências relativas, absolutas e mistas

- **Relativa** (B2): ao copiar a fórmula para baixo ou para o lado, a referência se ajusta.
- **Absoluta** (**$B$2**): o cifrão trava coluna e linha; não muda ao copiar.
- **Mista** (**B$2** ou **$B2**): trava só a linha ou só a coluna.

Exemplo clássico: calcular o preço com imposto em uma coluna, com a alíquota guardada em uma única célula, digamos **F1**. A fórmula de B2 deve ser «=B2*(1+$F$1)»: ao copiar para baixo, B2 vira B3, B4…, mas **$F$1** permanece. O atalho **F4** alterna entre os tipos de referência.`,
              practice: 'Crie uma planilha com 5 produtos, quantidade e preço. Em uma célula separada guarde um desconto de 10%. Calcule o total de cada linha com desconto usando referência absoluta e confira, copiando a fórmula para baixo, se todos os resultados estão corretos.',
              summary: 'Fórmulas começam com «=» e usam endereços de célula. Referências relativas se ajustam ao copiar; absolutas ($B$2) ficam fixas; mistas travam só linha ou coluna.',
              references: [refs.ms, refs.walkenbach],
              exercises: [
                mc('Para que a referência à alíquota na célula F1 NÃO mude ao copiar a fórmula para baixo, você deve escrevê-la como:', ['F1', '$F$1', 'F$1:F1', '=F1'], 1, 'O cifrão antes da coluna e da linha ($F$1) trava a referência por completo.'),
                num('Qual o resultado da fórmula «=2+3*4»? (só o número)', '14', 'Multiplicação antes da soma: 3*4 = 12; 12 + 2 = 14.', 0),
                num('Qual o resultado de «=(2+3)*4»? (só o número)', '20', 'Os parênteses forçam a soma primeiro: 5*4 = 20.', 0),
                tf('Toda fórmula no Excel começa com o sinal de igual.', true, 'Verdadeiro. Sem o «=», o Excel trata o conteúdo como texto.'),
              ],
            }),
            lesson({
              slug: 'excel-funcoes-essenciais',
              title: 'Funções essenciais: SOMA, MÉDIA, MÍNIMO, MÁXIMO e contagens',
              minutes: 12,
              prerequisites: ['Fórmulas e referências de célula'],
              objectives: ['Usar SOMA, MÉDIA, MÍNIMO e MÁXIMO em intervalos', 'Contar células com CONT.NÚM, CONT.VALORES e CONT.SE', 'Evitar erros comuns com texto e células vazias'],
              content: `
## Funções: fórmulas prontas

Uma **função** executa um cálculo padronizado. Ela tem um nome e argumentos entre parênteses, separados por **ponto e vírgula** no Excel em português.

~~~
=SOMA(B2:B10)
=MÉDIA(B2:B10)
=MÍNIMO(B2:B10)
=MÁXIMO(B2:B10)
=CONT.NÚM(B2:B10)
=CONT.VALORES(A2:A10)
=CONT.SE(C2:C10;"Pago")
~~~

- **SOMA** adiciona os números do intervalo.
- **MÉDIA** calcula a média aritmética. **Ignora** células vazias e texto; um zero digitado, porém, entra no cálculo.
- **MÍNIMO** e **MÁXIMO** retornam o menor e o maior valor.
- **CONT.NÚM** conta quantas células têm **números**; **CONT.VALORES** conta quantas **não estão vazias**.
- **CONT.SE** conta células que atendem a um critério.

### Boas práticas

- Selecione o intervalo inteiro, sem deixar linhas de fora quando novos dados chegarem; uma **Tabela** do Excel (Ctrl+T) expande automaticamente.
- Números "armazenados como texto" (com apóstrofo ou alinhados à esquerda) não somam: converta-os.
- Use o **AutoSoma** (Alt+=) para ganhar tempo.

### Erros frequentes

«#DIV/0!» aparece ao dividir por zero ou por célula vazia; «#NOME?» indica função ou nome escrito errado; «#REF!» indica referência que deixou de existir.`,
              examples: `
Notas na coluna B: 6, 8, 10. «=SOMA(B2:B4)» = 24; «=MÉDIA(B2:B4)» = 8; «=MÁXIMO(B2:B4)» = 10; «=MÍNIMO(B2:B4)» = 6.`,
              practice: 'Monte uma lista com 10 vendas (valor e status "Pago" ou "Pendente"). Calcule total, média, maior e menor venda e quantas estão pagas. Depois digite um número como texto em uma célula e observe o que acontece com a soma.',
              summary: 'SOMA, MÉDIA, MÍNIMO e MÁXIMO resumem números; CONT.NÚM, CONT.VALORES e CONT.SE contam. Cuidado com números armazenados como texto e com erros como #DIV/0!.',
              references: [refs.ms, refs.walkenbach],
              exercises: [
                num('As células B2:B4 contêm 6, 8 e 10. Qual o resultado de «=MÉDIA(B2:B4)»? (só o número)', '8', '(6 + 8 + 10) ÷ 3 = 8.', 0),
                mc('Qual função conta quantas células de um intervalo têm exatamente o texto "Pago"?', ['SOMA', 'CONT.NÚM', 'CONT.SE', 'MÁXIMO'], 2, 'CONT.SE conta células que atendem a um critério, como «=CONT.SE(C2:C10;"Pago")».'),
                match('Associe o erro ao seu significado mais comum:', [['#DIV/0!', 'Divisão por zero ou célula vazia'], ['#NOME?', 'Função ou nome escrito incorretamente'], ['#REF!', 'Referência que deixou de existir']], 'Reconhecer o erro ajuda a encontrar a causa rapidamente.'),
                tf('Um número armazenado como texto é somado normalmente por SOMA.', false, 'Falso. A função SOMA ignora texto; é preciso converter o valor para número.'),
              ],
            }),
            lesson({
              slug: 'excel-funcao-se',
              title: 'Decisões com SE, E e OU',
              minutes: 14,
              prerequisites: ['Funções essenciais: SOMA, MÉDIA, MÍNIMO, MÁXIMO e contagens'],
              objectives: ['Escrever um teste lógico com operadores de comparação', 'Montar SE simples e aninhado', 'Combinar condições com E e OU'],
              content: `
## Fazendo a planilha decidir

A função **SE** devolve um valor se um teste for verdadeiro e outro se for falso:

~~~
=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)
=SE(B2>=7;"Aprovado";"Reprovado")
~~~

Operadores de comparação: «=» igual, «<>» diferente, «>» maior, «<» menor, «>=» maior ou igual, «<=» menor ou igual. Textos vão entre aspas.

### Combinando condições

- **E** exige que **todas** as condições sejam verdadeiras.
- **OU** exige que **pelo menos uma** seja verdadeira.

~~~
=SE(E(B2>=7;C2>=75);"Aprovado";"Reprovado")     // nota E frequência
=SE(OU(D2="Gerente";D2="Diretor");"Sim";"Não")   // um cargo OU outro
~~~

### SE aninhado

Para mais de duas saídas, coloque um SE dentro de outro:

~~~
=SE(B2>=9;"Ótimo";SE(B2>=7;"Bom";"Precisa melhorar"))
~~~

O Excel testa em ordem: a **primeira condição verdadeira vence**, por isso ordene do mais restritivo para o menos. Mais de três níveis ficam difíceis de ler: considere **SES** (Excel 2019 ou posterior), ou uma tabela de consulta com PROCV.

### Dica

Escreva regras de negócio em uma célula de parâmetro (por exemplo, a média 7 em **$H$1**) em vez de repetir o número dentro de todas as fórmulas.`,
              practice: 'Crie uma planilha de alunos com nota e frequência. Use SE com E para indicar "Aprovado" (nota ≥ 7 e frequência ≥ 75%) e "Reprovado" nos demais casos. Depois acrescente uma faixa "Recuperação" para notas entre 5 e 6,9 usando SE aninhado.',
              summary: 'SE retorna um valor para teste verdadeiro e outro para falso. E exige todas as condições, OU exige ao menos uma. SE aninhado trata várias faixas, testando do mais restritivo para o menos.',
              references: [refs.ms, refs.walkenbach],
              exercises: [
                txt('Qual será o resultado de «=SE(8>=7;"Aprovado";"Reprovado")»?', ['Aprovado'], 'Como 8 é maior ou igual a 7, o teste é verdadeiro e a função retorna "Aprovado".'),
                mc('Para aprovar apenas quem tem nota ≥ 7 E frequência ≥ 75, a fórmula correta do teste é:', ['OU(B2>=7;C2>=75)', 'E(B2>=7;C2>=75)', 'SOMA(B2>=7;C2>=75)', 'SE(B2>=7;C2>=75)'], 1, 'E exige que as duas condições sejam verdadeiras ao mesmo tempo.'),
                tf('Em um SE aninhado, o Excel testa as condições em ordem e usa a primeira que for verdadeira.', true, 'Verdadeiro. Por isso a ordem dos testes importa: coloque a faixa mais restritiva primeiro.'),
                open('Explique, com um exemplo, a diferença entre as funções E e OU em uma regra de aprovação de crédito.', ['Define corretamente E (todas as condições)', 'Define corretamente OU (ao menos uma)', 'Dá um exemplo concreto aplicável', 'Escreve ou descreve a fórmula SE usada'], 'E: aprovar se renda ≥ 3.000 E sem restrição no CPF — as duas condições precisam valer. OU: oferecer desconto se for cliente há mais de 2 anos OU tiver indicado alguém — basta uma. Ex.: =SE(E(B2>=3000;C2="Não");"Aprovado";"Negado").'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Análise de dados e relatórios',
      description: 'Busca, somas condicionais, tabelas dinâmicas e gráficos.',
      modules: [
        {
          slug: 'busca-e-resumo',
          title: 'Busca, resumo e apresentação',
          lessons: [
            lesson({
              slug: 'excel-procv-procx',
              title: 'Buscando dados com PROCV e PROCX',
              minutes: 14,
              prerequisites: ['Decisões com SE, E e OU'],
              objectives: ['Explicar para que serve a busca em tabelas', 'Escrever PROCV com correspondência exata', 'Usar PROCX e entender suas vantagens'],
              content: `
## Trazendo informação de outra tabela

É comum ter uma lista de pedidos com apenas o **código** do produto e uma tabela de produtos com código, nome e preço. Para trazer o preço para a lista de pedidos, usamos uma função de **busca**.

### PROCV

~~~
=PROCV(valor_procurado; tabela; coluna; correspondência)
=PROCV(A2; Produtos!$A$2:$C$100; 3; FALSO)
~~~

- **valor_procurado:** o código que está na lista de pedidos.
- **tabela:** onde procurar. O valor procurado **precisa estar na primeira coluna** do intervalo. Trave o intervalo com **$** para copiar a fórmula.
- **coluna:** número da coluna do intervalo a retornar (aqui, a 3ª).
- **FALSO** (ou 0) exige **correspondência exata**. Use sempre que procurar códigos; VERDADEIRO (aproximada) serve para faixas ordenadas, como tabelas de imposto.

Se o código não existir, retorna **#N/D**. Trate com **SEERRO**: «=SEERRO(PROCV(...);"Não encontrado")».

### PROCX (Excel 365 e Excel 2021 em diante)

~~~
=PROCX(A2; Produtos!$A$2:$A$100; Produtos!$C$2:$C$100; "Não encontrado")
~~~

Vantagens: procura em **qualquer** coluna (inclusive para a esquerda), usa correspondência exata por padrão, aceita mensagem para "não encontrado" e **não quebra** se você inserir colunas na tabela.

### Cuidados

Códigos com espaços extras ou números armazenados como texto são a causa mais comum de #N/D. Use **ARRUMAR** para remover espaços.`,
              practice: 'Crie duas abas: "Produtos" (código, nome, preço) e "Pedidos" (código, quantidade). Traga nome e preço para a aba Pedidos com PROCV exato e calcule o total. Teste um código inexistente e trate o erro com SEERRO.',
              summary: 'PROCV busca um valor na primeira coluna de uma tabela e retorna outra coluna; use FALSO para correspondência exata. PROCX é mais flexível e robusto. Trate #N/D com SEERRO.',
              references: [refs.ms, refs.walkenbach],
              exercises: [
                mc('No PROCV, o que significa informar FALSO no último argumento?', ['Correspondência aproximada', 'Correspondência exata', 'Ordenar a tabela', 'Ignorar erros'], 1, 'FALSO (ou 0) exige que o valor procurado seja exatamente igual ao encontrado na primeira coluna.'),
                tf('No PROCV, o valor procurado deve estar na primeira coluna do intervalo da tabela.', true, 'Verdadeiro. O PROCV procura apenas na primeira coluna do intervalo e retorna dados das colunas à direita.'),
                mc('Qual função trata o erro #N/D mostrando uma mensagem amigável?', ['SOMA', 'SEERRO', 'ARRUMAR', 'CONT.SE'], 1, 'SEERRO retorna um valor alternativo quando a fórmula resulta em erro.'),
                match('Associe cada argumento do PROCV ao seu papel:', [['valor_procurado', 'O código que se quer encontrar'], ['tabela', 'O intervalo em que se procura'], ['coluna', 'O número da coluna que será retornada']], 'Entender os argumentos evita a maioria dos erros do PROCV.'),
              ],
            }),
            lesson({
              slug: 'excel-somase-tabelas-dinamicas',
              title: 'CONT.SE, SOMASE(S) e tabelas dinâmicas',
              minutes: 15,
              prerequisites: ['Buscando dados com PROCV e PROCX'],
              objectives: ['Somar e contar com critérios', 'Criar uma tabela dinâmica para resumir dados', 'Escolher linhas, colunas, valores e filtros'],
              content: `
## Resumos por critério

- **CONT.SE(intervalo; critério):** conta quantas células atendem ao critério.
- **SOMASE(intervalo_critério; critério; intervalo_soma):** soma valores onde o critério é verdadeiro.
- **SOMASES(intervalo_soma; intervalo1; critério1; intervalo2; critério2…):** vários critérios ao mesmo tempo.

~~~
=SOMASE(B2:B100;"Sul";D2:D100)
=SOMASES(D2:D100;B2:B100;"Sul";C2:C100;"Janeiro")
~~~

Critérios podem usar operadores entre aspas: «">1000"», «"<>Cancelado"».

## Tabelas dinâmicas

Uma **tabela dinâmica** resume milhares de linhas **sem fórmulas**, arrastando campos. Prepare os dados em formato de lista: **uma linha por registro, cabeçalho único em cada coluna e sem linhas ou colunas vazias**.

Passos: clique em qualquer célula dos dados → **Inserir → Tabela Dinâmica**. Monte com quatro áreas:

- **Linhas:** categorias que descem (produto, vendedor).
- **Colunas:** categorias que vão para o lado (mês).
- **Valores:** o que é calculado (soma de vendas, contagem de pedidos).
- **Filtros:** recortes gerais (ano, região).

Quando os dados mudam, clique em **Atualizar** — a tabela dinâmica **não se atualiza sozinha**. Para analisar por data, agrupe por mês ou ano.`,
              practice: 'Use uma lista de 30 vendas com data, região, vendedor e valor. Calcule com SOMASES o total da região Sul em janeiro. Depois crie uma tabela dinâmica com região nas linhas, mês nas colunas e soma de valor nos valores, e confira se o número de SOMASES bate com o da tabela dinâmica.',
              summary: 'CONT.SE, SOMASE e SOMASES calculam por critério. Tabelas dinâmicas resumem listas arrastando campos para linhas, colunas, valores e filtros; é preciso atualizar quando os dados mudam.',
              references: [refs.ms, refs.walkenbach],
              exercises: [
                mc('Qual função soma valores de uma coluna apenas onde outra coluna atende a um critério?', ['SOMA', 'SOMASE', 'MÉDIA', 'CONT.VALORES'], 1, 'SOMASE soma o intervalo de soma onde o critério informado é verdadeiro.'),
                tf('Uma tabela dinâmica se atualiza automaticamente sempre que os dados originais mudam.', false, 'Falso. É necessário clicar em Atualizar (ou configurar a atualização ao abrir o arquivo).'),
                match('Associe a área da tabela dinâmica ao seu uso:', [['Linhas', 'Categorias exibidas para baixo'], ['Valores', 'O cálculo feito, como soma ou contagem'], ['Filtros', 'Recortes gerais, como ano ou região']], 'Linhas e colunas definem o layout; valores definem o cálculo; filtros restringem o conjunto.'),
                mc('Qual preparação dos dados é recomendada antes de criar uma tabela dinâmica?', ['Mesclar células nos cabeçalhos', 'Uma linha por registro, cabeçalhos únicos e sem linhas em branco', 'Deixar linhas vazias entre os grupos', 'Colocar totais no meio dos dados'], 1, 'Dados em formato de lista (uma linha por registro, cabeçalho único e sem vazios) são a base para o bom funcionamento da tabela dinâmica.'),
              ],
            }),
            lesson({
              slug: 'excel-graficos-relatorios',
              title: 'Gráficos e relatórios claros',
              minutes: 10,
              prerequisites: ['CONT.SE, SOMASE(S) e tabelas dinâmicas'],
              objectives: ['Escolher o tipo de gráfico adequado à pergunta', 'Aplicar boas práticas de clareza', 'Evitar distorções visuais'],
              content: `
## Um gráfico responde a uma pergunta

Antes de clicar em "Inserir gráfico", pergunte: **o que eu quero que a pessoa perceba?** Escolha o tipo pela pergunta:

- **Evolução no tempo:** gráfico de **linhas** (ou colunas, se poucos períodos).
- **Comparação entre categorias:** **colunas** ou **barras** (barras horizontais para nomes longos).
- **Participação em um todo:** **pizza** só com poucas fatias (até cerca de cinco) que somam 100%; caso contrário, prefira barras ordenadas.
- **Relação entre duas variáveis numéricas:** **dispersão**.

### Boas práticas

1. **Título que diga a conclusão**: «Vendas cresceram 12% no 2º trimestre» comunica mais que «Vendas».
2. **Ordene** as categorias (do maior para o menor, salvo quando há ordem natural, como meses).
3. **Remova excessos**: grade pesada, efeitos 3D e cores sem função.
4. **Rotule eixos e unidades**; coloque rótulos de dados quando poucos.
5. **Eixo das colunas começa em zero**; cortar o eixo exagera diferenças e engana quem lê.
6. **Cores com propósito**: destaque o que importa em uma cor e deixe o resto em cinza.

### Do número ao relatório

Um bom relatório tem: **resumo no topo** (as 2–3 conclusões), gráficos de apoio e a tabela detalhada abaixo ou em outra aba. Quem lê tem pouco tempo; ajude-o a decidir.`,
              practice: 'Pegue os dados da tabela dinâmica da lição anterior e crie um gráfico de colunas com título que expresse a conclusão. Em seguida, refaça o gráfico com o eixo cortado em um valor alto e compare a impressão que cada versão passa.',
              summary: 'Escolha o gráfico pela pergunta: linhas para evolução, colunas/barras para comparação, pizza só para poucas partes de um todo. Títulos que dizem a conclusão, eixo a partir de zero e poucos elementos visuais evitam distorções.',
              references: [refs.ms],
              exercises: [
                mc('Qual gráfico é mais adequado para mostrar a evolução das vendas ao longo de 12 meses?', ['Pizza', 'Linhas', 'Dispersão', 'Radar'], 1, 'Gráficos de linhas mostram tendência ao longo do tempo com clareza.'),
                tf('Cortar o eixo vertical de um gráfico de colunas para não começar em zero pode exagerar as diferenças e enganar o leitor.', true, 'Verdadeiro. Colunas representam magnitude pelo comprimento; cortar o eixo distorce a comparação.'),
                mc('Qual título de gráfico comunica melhor?', ['Vendas', 'Gráfico 1', 'Vendas cresceram 12% no 2º trimestre', 'Dados de vendas por período'], 2, 'Títulos que dizem a conclusão ajudam o leitor a entender rapidamente a mensagem do gráfico.'),
                open('Você precisa mostrar a diretoria o percentual de vendas por 9 regiões. Que gráfico escolheria e por quê?', ['Rejeita pizza para muitas fatias', 'Sugere barras ordenadas', 'Justifica pela facilidade de comparar', 'Menciona rótulos claros'], 'Barras horizontais ordenadas do maior para o menor, com rótulos de percentual: comparar 9 fatias de pizza é difícil, enquanto barras alinhadas permitem comparar tamanhos com precisão.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-excel-trabalho',
    title: 'Avaliação final — Excel para o trabalho',
    passingScore: 0.7,
    questions: [
      mc('Qual é a referência absoluta da célula B2?', ['B2', '$B$2', 'B$2:B2', '=B2'], 1, '$B$2 trava coluna e linha; ela não muda ao copiar a fórmula.'),
      num('Qual o resultado de «=10-2*3»? (só o número)', '4', 'Multiplicação antes da subtração: 2*3 = 6; 10 − 6 = 4.', 0),
      mc('Qual função conta quantas células contêm números em um intervalo?', ['CONT.NÚM', 'SOMA', 'MÉDIA', 'PROCV'], 0, 'CONT.NÚM conta células com valores numéricos.'),
      txt('Qual função você usa para mostrar uma mensagem quando uma fórmula resulta em erro? (digite o nome da função)', ['SEERRO'], 'SEERRO retorna um valor alternativo caso a fórmula resulte em erro.'),
      mc('Qual fórmula indica "Aprovado" para nota maior ou igual a 7 e "Reprovado" no contrário (nota em B2)?', ['=SE(B2>=7;"Aprovado";"Reprovado")', '=SOMA(B2;7)', '=PROCV(B2;7;"Aprovado")', '=CONT.SE(B2;7)'], 0, 'SE avalia o teste lógico e devolve o valor correspondente.'),
      tf('No PROCV com correspondência exata, o último argumento é FALSO (ou 0).', true, 'Verdadeiro. FALSO exige correspondência exata do valor procurado.'),
      mc('Qual a melhor escolha para mostrar a participação de 3 categorias em um todo?', ['Gráfico de pizza', 'Gráfico de dispersão', 'Tabela com 50 colunas', 'Gráfico 3D com sombras'], 0, 'Para poucas categorias que somam 100%, a pizza é adequada; evite excesso de fatias e efeitos 3D.'),
    ],
  },
};
