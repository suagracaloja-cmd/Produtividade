import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  forbellone: ref('Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)'),
  cormen: ref('Cormen, T. H. et al. — Algoritmos: Teoria e Prática (Elsevier)'),
  mdn: ref('MDN Web Docs — Guia de JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide'),
};

export const logicaProgramacao: Course = {
  slug: 'logica-programacao',
  academy: 'backend',
  title: 'Lógica de programação',
  description: 'Comece do absoluto zero: aprenda a pensar em algoritmos, usar variáveis, tomar decisões, repetir tarefas, criar funções e trabalhar com listas — a base de qualquer linguagem.',
  syllabus: 'Algoritmos e teste de mesa; variáveis, tipos e operadores; estruturas condicionais; estruturas de repetição; funções e decomposição de problemas; listas, busca e noções de eficiência. Todas as ideias são ensinadas em pseudocódigo em português e preparam para a trilha de JavaScript.',
  objectives: [
    'Descrever soluções como algoritmos claros, finitos e sem ambiguidade',
    'Usar variáveis, tipos de dados e operadores corretamente',
    'Controlar o fluxo de um programa com condições e repetições',
    'Dividir problemas em funções reutilizáveis',
    'Manipular listas e executar testes de mesa para validar o raciocínio',
  ],
  difficulty: 'beginner',
  order: 1,
  units: [
    {
      title: 'Pensar como programador',
      description: 'Algoritmos, dados e fluxo de controle.',
      modules: [
        {
          slug: 'algoritmos-e-dados',
          title: 'Algoritmos e dados',
          lessons: [
            lesson({
              slug: 'o-que-e-algoritmo',
              title: 'O que é um algoritmo',
              minutes: 12,
              objectives: ['Definir algoritmo e citar suas propriedades', 'Identificar entrada, processamento e saída', 'Executar um teste de mesa simples'],
              content: `
## Receita, instrução, solução

Um **algoritmo** é uma sequência finita e ordenada de passos que resolve um problema. Uma receita de bolo, o roteiro para trocar um pneu e o procedimento do caixa eletrônico são algoritmos. Programar é, antes de tudo, **descrever soluções com precisão suficiente para que uma máquina as execute** — e a máquina não adivinha nada.

### Propriedades essenciais

- **Finito:** termina depois de um número limitado de passos.
- **Não ambíguo:** cada passo tem um único significado. «Adicione um pouco de sal» não serve; «adicione 5 gramas de sal» serve.
- **Ordenado:** a sequência importa. Ligar o forno depois de assar o bolo não funciona.
- **Tem entrada e saída:** recebe dados, produz um resultado verificável.

### Entrada → processamento → saída

Quase todo programa segue esse esquema. Em uma calculadora de média: a **entrada** são as duas notas digitadas; o **processamento** é somar e dividir por dois; a **saída** é a média exibida na tela.

### Pseudocódigo

Antes de escrever em uma linguagem real, usamos **pseudocódigo**: uma notação em português, sem regras rígidas de sintaxe, para focar na lógica.

~~~
algoritmo "troco"
  leia preco, pago
  troco <- pago - preco
  escreva troco
~~~

### Teste de mesa

O **teste de mesa** é executar o algoritmo "no papel", passo a passo, anotando o valor de cada variável. Para «preco = 37,50» e «pago = 50,00»:

| Passo | preco | pago | troco |
|---|---|---|---|
| leia preco, pago | 37,50 | 50,00 | — |
| troco <- pago - preco | 37,50 | 50,00 | 12,50 |
| escreva troco | | | exibe 12,50 |

Quem domina o teste de mesa encontra erros de lógica **antes** de rodar o código — hábito que separa iniciantes de profissionais.`,
              examples: `
**Algoritmo ambíguo vs. preciso.** «Misture os ingredientes até ficar bom» é ambíguo (o que é "bom"?). «Misture por 2 minutos» é preciso.

**Outros algoritmos do dia a dia:** sacar dinheiro (inserir cartão, digitar senha, escolher valor, retirar), fazer login (informar usuário e senha, validar, permitir ou negar).`,
              practice: `Escolha uma tarefa que você faz todo dia (preparar café, ir ao trabalho). Escreva-a em passos numerados, de modo que uma pessoa que nunca fez essa tarefa consiga executá-la sem perguntar nada. Depois releia procurando palavras vagas ("um pouco", "logo", "depois") e troque por critérios mensuráveis.`,
              summary: 'Algoritmo é uma sequência finita, ordenada e não ambígua de passos com entrada e saída. O pseudocódigo ajuda a pensar na lógica e o teste de mesa valida o raciocínio antes de programar.',
              references: [refs.forbellone, refs.cormen],
              exercises: [
                mc('Qual das alternativas descreve uma propriedade essencial de um algoritmo?', ['Executar indefinidamente até ser interrompido', 'Ser finito, terminando após um número limitado de passos', 'Depender de uma linguagem de programação específica', 'Ter passos ambíguos para dar flexibilidade'], 1, 'Todo algoritmo precisa terminar (ser finito). Ele é independente de linguagem e deve ser não ambíguo; passos vagos impedem a execução correta.'),
                tf('A instrução «adicione um pouco de sal» é adequada em um algoritmo.', false, 'Falso. "Um pouco" não tem significado único; o algoritmo precisa de critérios objetivos, como uma quantidade medida.'),
                num('Um algoritmo calcula troco = pago − preço. Com preço 37,50 e valor pago 50,00, qual é o troco? (digite só o número)', '12.5', 'Teste de mesa: 50,00 − 37,50 = 12,50.', 0.001),
                match('Associe cada elemento da calculadora de média ao papel que ele cumpre:', [['As duas notas digitadas pelo usuário', 'Entrada'], ['Somar as notas e dividir por dois', 'Processamento'], ['A mensagem "Média: 7,5" na tela', 'Saída']], 'Entrada é o que o programa recebe, processamento é a transformação e saída é o resultado entregue.'),
                open('Escreva, em passos numerados e sem ambiguidade, um algoritmo para trocar uma lâmpada queimada de um soquete comum.', ['Os passos estão em ordem lógica', 'Inclui uma precaução de segurança (ex.: desligar o interruptor)', 'Não usa termos vagos como "um pouco" ou "depois"', 'Tem um ponto final claro (o algoritmo termina)'], '1. Desligue o interruptor. 2. Aguarde a lâmpada esfriar por 2 minutos. 3. Gire a lâmpada queimada no sentido anti-horário até soltar. 4. Gire a lâmpada nova no sentido horário até firmar. 5. Ligue o interruptor. 6. Se não acender, verifique o disjuntor; fim.'),
              ],
            }),
            lesson({
              slug: 'variaveis-e-tipos',
              title: 'Variáveis, tipos de dados e operadores',
              minutes: 14,
              prerequisites: ['O que é um algoritmo'],
              objectives: ['Explicar o que é uma variável e como a atribuição funciona', 'Distinguir inteiro, real, texto e lógico', 'Usar operadores aritméticos, incluindo resto da divisão (mod)'],
              content: `
## Guardando informação com nome

Uma **variável** é um espaço na memória com um **nome** que guarda um valor que pode mudar durante a execução. Pense em uma caixa etiquetada: a etiqueta é o nome, o conteúdo é o valor.

A **atribuição** coloca um valor na caixa. Usaremos a seta «<-»:

~~~
idade <- 30
idade <- idade + 1   // agora idade vale 31
~~~

Leia sempre da direita para a esquerda: primeiro calcula-se o lado direito; depois o resultado é guardado na variável da esquerda.

### Tipos de dados

| Tipo | O que guarda | Exemplos |
|---|---|---|
| inteiro | números sem parte decimal | 0, 42, -7 |
| real | números com parte decimal | 3,14 ; 19,90 |
| texto | sequência de caracteres | "Olá", "10" |
| lógico | verdadeiro ou falso | verdadeiro |

O tipo importa: o texto "10" **não é** o número 10. Em muitas linguagens, somar os textos "10" e "20" resulta em "1020" (concatenação), e não em 30.

### Operadores aritméticos

«+», «-», «*», «/» (divisão), «div» (quociente inteiro) e «mod» (resto da divisão). O «mod» é muito útil: «n mod 2 = 0» indica que n é par; «n mod 10» dá o último dígito.

### Nomes bons importam

Prefira nomes descritivos e consistentes: «salarioLiquido» comunica mais do que «x1». Evite espaços e acentos em nomes de variáveis, pois a maioria das linguagens não os aceita.

### Troca de valores

Um clássico para treinar o teste de mesa:

~~~
a <- 5
b <- 3
a <- a + b   // a = 8
b <- a - b   // b = 5
a <- a - b   // a = 3
~~~

Ao final, os valores de «a» e «b» foram trocados sem usar uma terceira variável.`,
              practice: `Pegue uma compra simples: três itens de R$ 12,50, R$ 8,90 e R$ 20,00. Declare uma variável para cada preço, uma para o total e outra para o total com 10% de desconto. Escreva as atribuições em pseudocódigo e faça o teste de mesa à mão.`,
              summary: 'Variáveis guardam valores nomeados; a atribuição calcula a direita e guarda na esquerda. Os tipos (inteiro, real, texto, lógico) determinam o que se pode fazer. mod devolve o resto da divisão e é muito útil.',
              references: [refs.forbellone, refs.mdn],
              exercises: [
                mc('Qual tipo de dado é mais adequado para guardar o nome "Maria"?', ['Inteiro', 'Real', 'Lógico', 'Texto'], 3, 'Sequências de caracteres são do tipo texto. Inteiro e real guardam números; lógico guarda verdadeiro/falso.'),
                num('Dados x <- 10 e y <- 4, qual é o valor de x após executar x <- x mod y?', 2, '10 dividido por 4 dá quociente 2 e resto 2; «mod» devolve o resto, então x passa a valer 2.'),
                tf('Em muitas linguagens, somar os textos "10" e "20" resulta em "1020", e não em 30.', true, 'Verdadeiro. Para textos, «+» costuma concatenar. Por isso é importante converter o texto para número antes de calcular.'),
                num('Após a sequência a <- 5; b <- 3; a <- a + b; b <- a - b; a <- a - b, qual é o valor final de a?', 3, 'a=8 depois da soma; b = 8−3 = 5; a = 8−5 = 3. Os valores de a e b foram trocados.'),
                mc('Qual é o melhor nome para uma variável que guarda o salário líquido de um funcionário?', ['x1', 'a', 'salarioLiquido', 'salário líquido do funcionário'], 2, 'Nomes descritivos tornam o código legível. Espaços (e muitas vezes acentos) não são permitidos em nomes de variáveis.'),
              ],
            }),
          ],
        },
        {
          slug: 'decisoes-e-repeticoes',
          title: 'Decisões e repetições',
          lessons: [
            lesson({
              slug: 'decisoes-condicionais',
              title: 'Decisões: estruturas condicionais',
              minutes: 15,
              prerequisites: ['Variáveis, tipos de dados e operadores'],
              objectives: ['Escrever decisões com se / senão / senão se', 'Combinar condições com e, ou, não', 'Identificar e testar casos limite'],
              content: `
## Fazendo o programa escolher

Programas reais decidem o tempo todo: aprovar ou negar um login, aplicar ou não um desconto. A estrutura básica é o **se**:

~~~
se media >= 7 então
  escreva "Aprovado"
senão se media >= 5 então
  escreva "Recuperação"
senão
  escreva "Reprovado"
fim-se
~~~

As condições são avaliadas **de cima para baixo**, e apenas o primeiro bloco verdadeiro é executado.

### Operadores relacionais

«=» (igual), «≠» (diferente), «<», «>», «<=», «>=». Atenção: **comparar** («x = 5», pergunta) é diferente de **atribuir** («x <- 5», ordem).

### Operadores lógicos

- **e**: verdadeiro só se as duas condições forem verdadeiras.
- **ou**: verdadeiro se ao menos uma for verdadeira.
- **não**: inverte o valor.

| A | B | A e B | A ou B |
|---|---|---|---|
| verdadeiro | verdadeiro | verdadeiro | verdadeiro |
| verdadeiro | falso | falso | verdadeiro |
| falso | verdadeiro | falso | verdadeiro |
| falso | falso | falso | falso |

Use parênteses para deixar a intenção explícita: «(idade >= 18 e temDocumento) ou acompanhado».

### Casos limite

A maioria dos erros mora nas bordas. Para a regra «aprovado se nota >= 7», teste 6,9 (não), 7,0 (sim) e 7,1 (sim). Trocar «>=» por «>» muda o resultado exatamente em 7,0 — e é um erro clássico.

### Ordem das condições

Em cadeias de «senão se», coloque primeiro as condições mais específicas. Se testarmos «nota >= 5» antes de «nota >= 7», todo aluno com 9 cairia em "Recuperação".`,
              practice: `Regra de uma bilheteria: ingresso custa R$ 40; estudantes e pessoas com 60 anos ou mais pagam metade; crianças de até 5 anos não pagam. Escreva a decisão em pseudocódigo e liste pelo menos cinco casos de teste (inclua 5, 6, 59 e 60 anos).`,
              summary: 'O «se» escolhe caminhos; condições são avaliadas em ordem. Operadores lógicos e/ou/não combinam condições. Teste sempre os casos limite e cuide da ordem das condições.',
              references: [refs.forbellone],
              exercises: [
                mc('Qual é o resultado da expressão não (verdadeiro e falso)?', ['Verdadeiro', 'Falso', 'Erro de sintaxe', 'Depende dos valores de entrada'], 0, '«verdadeiro e falso» é falso; «não falso» é verdadeiro.'),
                txt('Com nota <- 6,9 e a regra "se nota >= 7: Aprovado; senão se nota >= 5: Recuperação; senão: Reprovado", qual texto será escrito?', ['Recuperação', 'recuperacao'], '6,9 não é >= 7, então passa para a segunda condição; 6,9 >= 5 é verdadeiro, logo escreve "Recuperação".'),
                tf('A expressão (5 > 3) ou (2 > 4) é verdadeira.', true, 'Com «ou», basta uma parte verdadeira. 5 > 3 é verdadeiro, então o resultado é verdadeiro.'),
                match('Associe cada expressão ao seu resultado:', [['verdadeiro e falso', 'falso'], ['verdadeiro ou falso', 'verdadeiro'], ['não falso', 'verdadeiro'], ['falso ou falso', 'falso']], '«e» exige as duas verdadeiras; «ou» exige ao menos uma; «não» inverte.'),
                open('Descreva em pseudocódigo a regra da bilheteria (ingresso R$ 40; estudantes e 60+ pagam metade; até 5 anos não pagam) e liste pelo menos 3 casos de teste, incluindo um caso limite.', ['A regra de gratuidade (até 5 anos) é avaliada antes ou de forma excludente com as demais', 'A meia-entrada usa ou para estudante e 60+', 'Há pelo menos 3 casos de teste', 'Inclui um caso limite (ex.: 5 e 6 anos, ou 59 e 60 anos)'], 'se idade <= 5 então preco <- 0; senão se estudante ou idade >= 60 então preco <- 20; senão preco <- 40. Casos: 5 anos → 0; 6 anos → 40; 59 anos não estudante → 40; 60 anos → 20; 25 anos estudante → 20.', 'case_study'),
              ],
            }),
            lesson({
              slug: 'repeticoes',
              title: 'Repetições: laços',
              minutes: 15,
              prerequisites: ['Decisões: estruturas condicionais'],
              objectives: ['Escolher entre «para» e «enquanto»', 'Usar contadores e acumuladores', 'Evitar laços infinitos'],
              content: `
## Repetir sem copiar e colar

Se precisar mostrar os números de 1 a 100, ninguém escreve 100 linhas. Usamos **laços**.

### Laço «para» (quantidade conhecida)

~~~
soma <- 0
para i de 1 até 5 faça
  soma <- soma + i
fim-para
escreva soma   // 15
~~~

A variável «i» é o **contador**; «soma» é um **acumulador**: começa em um valor neutro (0 para soma, 1 para produto) e vai acumulando resultados.

### Laço «enquanto» (condição de parada)

Quando não sabemos quantas repetições serão necessárias, usamos a condição:

~~~
i <- 1
enquanto i <= 10 faça
  escreva i
  i <- i + 3
fim-enquanto
~~~

A condição é testada **antes de cada volta**. Aqui serão escritos 1, 4, 7 e 10.

### Laço infinito

Acontece quando a condição nunca se torna falsa — normalmente porque esquecemos de atualizar a variável testada:

~~~
i <- 1
enquanto i <= 3 faça
  escreva i       // faltou i <- i + 1
fim-enquanto
~~~

### Padrões que você usará sempre

- **Contar** ocorrências: «cont <- cont + 1» dentro de um «se».
- **Somar**: acumulador iniciado em 0.
- **Multiplicar** (fatorial): acumulador iniciado em 1. Para 5!: «fat <- 1; para i de 1 até 5: fat <- fat * i», resultando em 120.
- **Repetir até validar**: pedir um dado até que seja válido.

### Teste de mesa de laços

Anote uma linha por volta. Em «soma de 1 a 5», os valores de soma são 1, 3, 6, 10, 15. Esse registro mostra exatamente onde um erro aparece.`,
              practice: `Escreva um laço que peça a idade ao usuário até receber um valor entre 0 e 120, mostrando "valor inválido" a cada erro. Qual laço você escolheu e por quê? Faça o teste de mesa com as entradas 150, -3 e 28.`,
              summary: '«para» repete uma quantidade conhecida; «enquanto» repete até a condição falhar. Contadores e acumuladores resolvem a maioria dos problemas. Cuide de atualizar a variável da condição para evitar laços infinitos.',
              references: [refs.forbellone, refs.cormen],
              exercises: [
                num('Qual é o valor final de soma em: soma <- 0; para i de 1 até 5: soma <- soma + i?', 15, 'O acumulador soma cada valor do contador: 1+2+3+4+5 = 15.'),
                num('Quantos números serão escritos por: i <- 1; enquanto i <= 10: escreva i; i <- i + 3?', 4, 'São escritos 1, 4, 7 e 10; depois i vale 13 e a condição falha.'),
                mc('Qual é a causa do laço infinito em: i <- 1; enquanto i <= 3 faça escreva i?', ['O valor 3 é muito pequeno', 'A variável i nunca é atualizada dentro do laço', 'O laço «enquanto» não aceita números', 'Falta uma condição «senão»'], 1, 'Sem alterar «i», a condição «i <= 3» permanece verdadeira para sempre.'),
                tf('Um acumulador de soma deve ser inicializado (por exemplo, com 0) antes de o laço começar.', true, 'Verdadeiro. Sem valor inicial, a primeira soma operaria sobre um valor indefinido.'),
                num('Calcule o fatorial de 5 com fat <- 1; para i de 1 até 5: fat <- fat * i. Qual é o valor final de fat?', 120, 'O acumulador de produto começa em 1 e multiplica 1×1×2×3×4×5 = 120.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Organizando soluções',
      description: 'Funções, listas e busca.',
      modules: [
        {
          slug: 'funcoes-e-listas',
          title: 'Funções e listas',
          lessons: [
            lesson({
              slug: 'funcoes-decomposicao',
              title: 'Funções e decomposição de problemas',
              minutes: 14,
              prerequisites: ['Repetições: laços'],
              objectives: ['Criar funções com parâmetros e retorno', 'Entender escopo local', 'Decompor um problema grande em partes menores'],
              content: `
## Dar nome a um pedaço de solução

Uma **função** é um bloco de instruções com nome que pode ser executado quantas vezes quisermos. Ela recebe **parâmetros** (entradas) e pode **retornar** um valor (saída).

~~~
funcao calcularDesconto(preco, percentual)
  retorne preco - (preco * percentual / 100)
fim-funcao

total <- calcularDesconto(200, 10)   // 180
~~~

A linha com «calcularDesconto(200, 10)» é a **chamada**. Os valores passados são os **argumentos**.

### Por que usar funções

- **Reuso:** escreva uma vez, use em vários lugares (princípio DRY: não se repita).
- **Legibilidade:** o nome explica a intenção.
- **Testabilidade:** pequenas funções são fáceis de testar sozinhas.
- **Manutenção:** corrigir em um lugar corrige tudo.

### Escopo

Variáveis criadas dentro de uma função existem **somente ali** (escopo local). Isso evita que partes diferentes do programa se atrapalhem. Funções "puras" dependem só dos parâmetros e não alteram nada fora delas — são as mais fáceis de entender.

### Decomposição

Problemas grandes ficam fáceis quando divididos. Um caixa de supermercado pode virar: «lerProduto», «somarItem», «calcularTotal», «aplicarDesconto», «calcularTroco», «emitirCupom». Cada função faz **uma coisa** e tem um nome que diz qual.

### Funções chamando funções

«dobro(dobro(3))»: primeiro calcula-se o interno, «dobro(3) = 6», depois «dobro(6) = 12». Entender a ordem de avaliação é essencial para ler código de terceiros.`,
              practice: `Pegue o algoritmo do troco da primeira aula e transforme-o em duas funções: «calcularTroco(preco, pago)» e «formatarMoeda(valor)». Escreva três chamadas de teste com resultados esperados.`,
              summary: 'Funções nomeiam, reutilizam e isolam lógica. Parâmetros entram, retorno sai e variáveis internas têm escopo local. Decompor problemas em funções pequenas torna a solução legível e testável.',
              references: [refs.forbellone, refs.mdn],
              exercises: [
                num('Dada funcao dobro(n): retorne n * 2, qual é o resultado de dobro(dobro(3))?', 12, 'dobro(3) = 6 e dobro(6) = 12.'),
                mc('Qual é um benefício direto de organizar o código em funções?', ['O programa roda sempre mais rápido', 'Reutilização e isolamento da lógica', 'Não é mais necessário testar', 'Elimina a necessidade de variáveis'], 1, 'Funções permitem reuso e isolamento, o que facilita manutenção e testes. Não garantem desempenho nem dispensam testes.'),
                tf('Uma variável criada dentro de uma função normalmente existe apenas dentro dela (escopo local).', true, 'Verdadeiro. O escopo local evita conflitos de nomes e efeitos colaterais.'),
                match('Associe o termo à sua definição:', [['Parâmetro', 'Entrada declarada pela função'], ['Retorno', 'Valor devolvido a quem chamou'], ['Chamada', 'Execução da função com argumentos'], ['Escopo', 'Região onde uma variável é visível']], 'Parâmetro é a entrada declarada; retorno é a saída; chamada é a execução; escopo define onde o nome vale.'),
                open('Decomponha o sistema de um caixa de supermercado em, no mínimo, cinco funções. Para cada uma, indique parâmetros e o que retorna.', ['Lista ao menos cinco funções com nomes descritivos', 'Cada função tem uma responsabilidade única', 'Indica parâmetros e retorno de cada uma', 'As funções se conectam em um fluxo coerente (leitura → total → pagamento)'], 'lerProduto(codigo) → produto; somarItem(total, produto) → novo total; aplicarDesconto(total, percentual) → total com desconto; calcularTroco(total, pago) → troco; emitirCupom(itens, total, troco) → texto do cupom.', 'case_study'),
              ],
            }),
            lesson({
              slug: 'listas-e-busca',
              title: 'Listas, busca e noção de eficiência',
              minutes: 15,
              prerequisites: ['Funções e decomposição de problemas'],
              objectives: ['Ler e percorrer listas usando índices', 'Calcular soma, média e maior valor', 'Implementar busca linear e estimar o custo'],
              content: `
## Muitos valores, um nome

Uma **lista** (ou array/vetor) guarda vários valores sob um único nome, acessados por **índice**. Na maioria das linguagens, **o primeiro índice é 0**.

~~~
notas <- [4, 9, 2, 7]
escreva notas[0]       // 4
escreva notas[3]       // 7
escreva tamanho(notas) // 4
~~~

Uma lista com 4 elementos tem índices de 0 a 3. Acessar o índice 4 é um erro clássico ("fora dos limites").

### Percorrendo

~~~
soma <- 0
para i de 0 até tamanho(notas) - 1 faça
  soma <- soma + notas[i]
fim-para
media <- soma / tamanho(notas)
~~~

### Maior valor

Comece assumindo que o primeiro é o maior e compare com os demais:

~~~
maior <- notas[0]
para i de 1 até tamanho(notas) - 1 faça
  se notas[i] > maior então maior <- notas[i]
fim-para
~~~

Para [4, 9, 2, 7]: maior = 4, depois 9, e o 2 e o 7 não alteram. Resultado: 9.

### Busca linear

Percorrer da esquerda para a direita até achar, devolvendo o índice, ou -1 se não achar:

~~~
funcao buscar(lista, alvo)
  para i de 0 até tamanho(lista) - 1 faça
    se lista[i] = alvo então retorne i
  fim-para
  retorne -1
fim-funcao
~~~

### Noção de eficiência

No pior caso, a busca linear examina **todos** os elementos: em uma lista com 1.000 itens, até 1.000 comparações. Dobrar a lista dobra o trabalho. Mais adiante você verá estratégias mais rápidas (como a busca binária em listas ordenadas), mas o raciocínio começa aqui: **contar quantas vezes o laço roda**.`,
              practice: `Dada a lista de vendas diárias [120, 80, 150, 90, 200], escreva em pseudocódigo: (a) o total, (b) a média, (c) o maior valor e (d) em que posição (índice) ele está. Faça o teste de mesa completo.`,
              summary: 'Listas guardam vários valores acessados por índice iniciado em 0. Laços percorrem a lista para somar, achar o maior valor e buscar elementos. A busca linear custa até n comparações.',
              references: [refs.cormen, refs.mdn],
              exercises: [
                num('Em notas <- [10, 20, 30, 40], com índices começando em 0, qual valor está em notas[2]?', 30, 'Índices: 0→10, 1→20, 2→30, 3→40.'),
                num('Qual é o maior valor da lista [4, 9, 2, 7]?', 9, 'Ao percorrer, o maior parte de 4, passa para 9 e não é superado por 2 nem por 7.'),
                mc('Uma busca linear em uma lista de 1.000 elementos, no pior caso, examina quantos elementos?', ['10', '500', '1.000', '1.000.000'], 2, 'No pior caso o alvo é o último ou não existe, e todos os elementos são examinados.'),
                tf('Em uma lista de 5 elementos com índices começando em 0, o último índice válido é 5.', false, 'Falso. Os índices vão de 0 a 4; o índice 5 está fora dos limites.'),
                num('Qual é a média da lista [4, 8, 6]?', 6, 'Soma = 18; 18 / 3 = 6.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'logica-programacao-final',
    title: 'Avaliação final — Lógica de programação',
    passingScore: 0.7,
    questions: [
      mc('Qual característica torna uma instrução inadequada para um algoritmo?', ['Ser curta', 'Ser ambígua', 'Usar números', 'Estar em português'], 1, 'Instruções ambíguas permitem interpretações diferentes e impedem a execução correta.'),
      num('Com a <- 7 e b <- 2, qual é o valor de a mod b?', 1, '7 dividido por 2 dá 3 e resto 1.'),
      tf('«se x = 5» compara a variável com 5, enquanto «x <- 5» atribui o valor 5 à variável.', true, 'Comparar e atribuir são operações diferentes.'),
      num('Qual é o valor final de cont em: cont <- 0; para i de 1 até 10: se i mod 2 = 0 então cont <- cont + 1?', 5, 'Os pares de 1 a 10 são 2, 4, 6, 8 e 10: cinco ocorrências.'),
      mc('Para repetir um bloco até o usuário digitar "sair", sem saber quantas vezes, qual laço é mais adequado?', ['para, com contador fixo', 'enquanto, com condição de parada', 'Nenhum: é preciso copiar o bloco', 'se / senão'], 1, 'Quando a quantidade de repetições é desconhecida e depende de uma condição, usa-se «enquanto».'),
      num('Qual é a soma dos elementos da lista [3, 5, 8]?', 16, 'Percorrendo a lista e acumulando: 3 + 5 + 8 = 16.'),
      match('Associe o tipo de dado a um exemplo de valor:', [['inteiro', '42'], ['real', '3,14'], ['texto', '"Olá"'], ['lógico', 'verdadeiro']], 'Cada tipo guarda uma natureza de valor: inteiros, reais, sequências de caracteres e verdadeiro/falso.'),
    ],
  },
};
