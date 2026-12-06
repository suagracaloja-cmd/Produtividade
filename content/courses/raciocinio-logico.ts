import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  alencar: ref('Alencar Filho, E. — Iniciação à Lógica Matemática (Nobel)'),
  copi: ref('Copi, I. M. — Introdução à Lógica (Mestre Jou)'),
  iezzi: ref('Iezzi, G. et al. — Fundamentos de Matemática Elementar (Atual)'),
};

export const raciocinioLogico: Course = {
  slug: 'raciocinio-logico',
  academy: 'concurso',
  title: 'Raciocínio lógico para concursos',
  description: 'Domine o raciocínio lógico cobrado em concursos: proposições, conectivos, tabelas-verdade, equivalências, argumentos, quantificadores e problemas com porcentagem, razão e regra de três.',
  syllabus: 'Proposições simples e compostas; conectivos e negações; tabelas-verdade; equivalências (contrapositiva, De Morgan); argumentos e validade; quantificadores (todo, algum, nenhum); razão, proporção, porcentagem e regra de três. Exercícios de autoria própria, no estilo de bancas, sem reprodução de provas oficiais.',
  objectives: [
    'Identificar proposições e construir tabelas-verdade',
    'Negar proposições compostas e usar equivalências',
    'Avaliar a validade de argumentos',
    'Negar proposições com quantificadores',
    'Resolver problemas de porcentagem, razão, proporção e regra de três',
  ],
  difficulty: 'intermediate',
  order: 1,
  units: [
    {
      title: 'Lógica proposicional',
      description: 'Proposições, conectivos, tabelas-verdade e equivalências.',
      modules: [
        {
          slug: 'proposicoes-conectivos',
          title: 'Proposições e conectivos',
          lessons: [
            lesson({
              slug: 'rl-proposicoes-conectivos',
              title: 'Proposições e conectivos lógicos',
              minutes: 14,
              objectives: ['Reconhecer o que é uma proposição', 'Conhecer os conectivos e (∧), ou (∨), não (¬), se...então (→) e se e somente se (↔)', 'Construir tabelas-verdade'],
              content: `
## Proposição

**Proposição** é uma sentença declarativa que pode ser classificada como **verdadeira (V)** ou **falsa (F)**, mas não ambas. Exemplos: «8 é par» (V); «Brasília fica na Bahia» (F).

**Não são proposições:** perguntas («Que horas são?»), ordens («Estude!»), exclamações e sentenças abertas como «x + 2 = 5» (depende de x), que não têm valor lógico definido.

Representamos proposições por letras: **p, q, r**.

### Conectivos

| Conectivo | Símbolo | Leitura | Quando é verdadeira |
|---|---|---|---|
| Negação | ¬p | não p | p é falsa |
| Conjunção | p ∧ q | p e q | as **duas** são verdadeiras |
| Disjunção | p ∨ q | p ou q | **pelo menos uma** é verdadeira |
| Condicional | p → q | se p, então q | **falsa só quando p é V e q é F** |
| Bicondicional | p ↔ q | p se e somente se q | p e q têm o **mesmo valor** |

### Tabela-verdade

Lista todas as combinações possíveis de valores. Com **n** proposições simples, há **2ⁿ** linhas.

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

### Pontos que mais caem

- **Condicional:** se p é falsa, «p → q» é **verdadeira** (nada se afirma). Exemplo: «Se eu ganhar na loteria, dou a volta ao mundo» só é falsa se eu ganhar e não der a volta.
- **Ou inclusivo:** «p ∨ q» é verdadeira também quando as duas são verdadeiras. O **ou exclusivo** (⊻) é verdadeiro quando **só uma** é.
- **Tautologia** é sempre verdadeira; **contradição** é sempre falsa; **contingência** pode ser V ou F.`,
              practice: 'Construa a tabela-verdade de (p ∧ ¬q) → r (8 linhas). Depois classifique-a como tautologia, contradição ou contingência.',
              summary: 'Proposições são sentenças que podem ser V ou F. Os conectivos ∧, ∨, →, ↔ e ¬ têm tabelas-verdade fixas; a condicional só é falsa quando o antecedente é V e o consequente é F. Com n proposições a tabela tem 2^n linhas.',
              references: [refs.alencar],
              exercises: [
                mc('Qual das sentenças abaixo é uma proposição?', ['Que horas são?', 'Estude para a prova!', '12 é um número ímpar', 'x + 3 = 10'], 2, '«12 é um número ímpar» é declarativa e falsa. As demais são pergunta, ordem e sentença aberta.'),
                mc('A condicional p → q é FALSA somente quando:', ['p é F e q é F', 'p é V e q é F', 'p é F e q é V', 'p é V e q é V'], 1, 'A condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso.'),
                num('Quantas linhas tem a tabela-verdade de uma proposição composta com 3 proposições simples? (só o número)', '8', 'O número de linhas é 2³ = 8.', 0),
                tf('A disjunção p ∨ q é falsa apenas quando p e q são ambas falsas.', true, 'Verdadeiro. Com o "ou" inclusivo, basta uma ser verdadeira para a disjunção ser verdadeira.'),
              ],
            }),
            lesson({
              slug: 'rl-equivalencias-negacoes',
              title: 'Negações e equivalências lógicas',
              minutes: 16,
              prerequisites: ['Proposições e conectivos lógicos'],
              objectives: ['Negar conjunções, disjunções e condicionais', 'Aplicar as leis de De Morgan', 'Usar a equivalência contrapositiva'],
              content: `
## Negar corretamente

Negar uma proposição é afirmar o contrário. Atenção: a negação de «O carro é azul» **não** é «O carro é vermelho», e sim «O carro **não** é azul».

### Leis de De Morgan

- **¬(p ∧ q) ≡ ¬p ∨ ¬q** — negar «e» troca por «ou» e nega cada parte.
- **¬(p ∨ q) ≡ ¬p ∧ ¬q** — negar «ou» troca por «e» e nega cada parte.

Exemplo: negar «Estudo **e** trabalho» → «**Não** estudo **ou não** trabalho».

### Negação da condicional

**¬(p → q) ≡ p ∧ ¬q** — a condicional é falsa quando o antecedente é V e o consequente é F; logo, sua negação é "p e não q".

Exemplo: negar «Se chove, então a rua molha» → «Chove **e** a rua **não** molha».

### Equivalências da condicional

- **p → q ≡ ¬q → ¬p** (contrapositiva). «Se estudo, passo» equivale a «Se não passo, então não estudei».
- **p → q ≡ ¬p ∨ q**. «Se estudo, passo» equivale a «Não estudo ou passo».

Cuidado com as armadilhas: a **recíproca** (q → p) e a **inversa** (¬p → ¬q) **não** são equivalentes à condicional original.

### Equivalências úteis

- **Dupla negação:** ¬(¬p) ≡ p.
- **p ↔ q ≡ (p → q) ∧ (q → p).**
- **Distributiva:** p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r).

### Dica de prova

Para checar uma equivalência, monte a **tabela-verdade** das duas proposições e compare as colunas finais: se forem iguais em todas as linhas, são equivalentes.`,
              practice: 'Escreva a negação e a contrapositiva de «Se um candidato é aprovado, então ele estudou». Depois monte as tabelas para provar que a condicional e sua contrapositiva são equivalentes.',
              summary: 'A negação de «p e q» é «não p ou não q», e a de «p ou q» é «não p e não q» (De Morgan). A negação de «se p, então q» é «p e não q». A contrapositiva (¬q → ¬p) e a forma ¬p ∨ q são equivalentes à condicional; recíproca e inversa não são.',
              references: [refs.alencar, refs.copi],
              exercises: [
                mc('A negação de «Maria estuda e João trabalha» é:', ['Maria não estuda e João não trabalha', 'Maria não estuda ou João não trabalha', 'Maria estuda ou João trabalha', 'Maria estuda e João não trabalha'], 1, 'Pela lei de De Morgan, a negação de "p e q" é "não p ou não q".'),
                mc('A negação de «Se chove, então a rua molha» é:', ['Se não chove, então a rua não molha', 'Chove e a rua não molha', 'Não chove e a rua molha', 'Se a rua molha, então chove'], 1, 'A negação da condicional é "p e não q": chove e a rua não molha.'),
                mc('Qual proposição é equivalente a «Se estudo, passo»?', ['Se passo, estudei', 'Se não estudo, não passo', 'Se não passo, então não estudei', 'Estudo e não passo'], 2, 'A contrapositiva (¬q → ¬p) é equivalente à condicional original.'),
                tf('A recíproca de uma condicional é logicamente equivalente a ela.', false, 'Falso. A recíproca (q → p) pode ter valor lógico diferente da condicional original (p → q).'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Argumentos, quantificadores e números',
      description: 'Validade de argumentos, todo/algum/nenhum e matemática aplicada.',
      modules: [
        {
          slug: 'argumentos-quantificadores-numeros',
          title: 'Argumentos, quantificadores e problemas numéricos',
          lessons: [
            lesson({
              slug: 'rl-argumentos',
              title: 'Argumentos e validade',
              minutes: 14,
              prerequisites: ['Negações e equivalências lógicas'],
              objectives: ['Definir argumento, premissa e conclusão', 'Distinguir argumento válido de verdadeiro', 'Reconhecer formas clássicas e falácias'],
              content: `
## Premissas e conclusão

Um **argumento** é um conjunto de proposições (as **premissas**) que se oferece como fundamento de outra (a **conclusão**).

### Validade

Um argumento é **válido** quando, **supondo as premissas verdadeiras, é impossível a conclusão ser falsa**. Validade é uma questão de **forma**, não de o conteúdo ser real. Um argumento pode ter premissas falsas e ser válido:

> Todos os gatos voam. Tom é um gato. Logo, Tom voa. (**válido**, mas com premissa falsa)

Um argumento é **sólido** quando é válido **e** tem premissas verdadeiras.

### Formas válidas clássicas

- **Modus ponens:** p → q; p; logo q. (Se chove, a rua molha; chove; logo a rua molha.)
- **Modus tollens:** p → q; ¬q; logo ¬p. (Se chove, a rua molha; a rua não molhou; logo não choveu.)
- **Silogismo hipotético:** p → q; q → r; logo p → r.
- **Silogismo disjuntivo:** p ∨ q; ¬p; logo q.

### Falácias formais comuns

- **Afirmação do consequente:** p → q; q; logo p. **Inválido**: a rua pode molhar por outro motivo.
- **Negação do antecedente:** p → q; ¬p; logo ¬q. **Inválido**.

### Como testar a validade

Método da **tabela-verdade:** liste as linhas em que **todas as premissas são V**; se em **alguma** dessas linhas a conclusão for F, o argumento é **inválido**. Outro método: tentar **supor a conclusão falsa e as premissas verdadeiras**; se chegar a contradição, é válido.

### Em concursos

As questões costumam trazer premissas e pedir **qual conclusão decorre delas**. Atenção ao **estilo**: use o que está **dado**, não conhecimentos externos.`,
              practice: 'Construa um argumento válido e um inválido usando condicionais (modus ponens e afirmação do consequente). Em cada caso, explique por que a conclusão decorre ou não decorre das premissas.',
              summary: 'Um argumento é válido quando premissas verdadeiras tornam impossível uma conclusão falsa. Modus ponens, modus tollens, silogismo hipotético e disjuntivo são válidos; afirmar o consequente e negar o antecedente são falácias. Validade é questão de forma, não de conteúdo.',
              references: [refs.copi, refs.alencar],
              exercises: [
                mc('Qual forma é um argumento válido?', ['p → q; q; logo p', 'p → q; p; logo q', 'p → q; ¬p; logo ¬q', 'p ∨ q; p; logo ¬q'], 1, 'Modus ponens: de "se p, então q" e "p", conclui-se q.'),
                mc('Se a rua não molhou e sabemos que "se chove, a rua molha", o que podemos concluir?', ['Choveu', 'Não choveu', 'Nada', 'A rua é impermeável'], 1, 'Modus tollens: de p → q e ¬q, conclui-se ¬p.'),
                tf('Um argumento com premissas falsas nunca pode ser válido.', false, 'Falso. Validade depende da forma: se as premissas fossem verdadeiras, a conclusão teria de ser verdadeira.'),
                match('Associe a forma ao nome:', [['p → q; p; logo q', 'Modus ponens'], ['p → q; ¬q; logo ¬p', 'Modus tollens'], ['p → q; q → r; logo p → r', 'Silogismo hipotético']], 'Conhecer as formas clássicas agiliza a análise de argumentos.'),
              ],
            }),
            lesson({
              slug: 'rl-quantificadores',
              title: 'Quantificadores: todo, algum e nenhum',
              minutes: 12,
              prerequisites: ['Argumentos e validade'],
              objectives: ['Interpretar proposições com todo, algum e nenhum', 'Negar proposições quantificadas', 'Representar com diagramas'],
              content: `
## Quantificadores

- **Universal (todo):** «Todo A é B».
- **Existencial (algum):** «Algum A é B» (significa **ao menos um**; pode haver mais).
- **Nenhum:** «Nenhum A é B».

### Negações (muito cobradas)

| Proposição | Negação |
|---|---|
| Todo A é B | **Algum A não é B** |
| Algum A é B | **Nenhum A é B** |
| Nenhum A é B | **Algum A é B** |
| Algum A não é B | **Todo A é B** |

Exemplo: negar «Todos os alunos foram aprovados» → «**Pelo menos um** aluno **não** foi aprovado». Não é «Nenhum aluno foi aprovado»!

### Diagramas de Venn

- **Todo A é B:** o círculo de A está **dentro** do de B.
- **Algum A é B:** os círculos se **interceptam**.
- **Nenhum A é B:** os círculos são **separados**.

### Cuidados de interpretação

- «Algum A é B» **não** significa que «algum A não é B» (embora possa ser verdade); só garante que existe pelo menos um que é B.
- «Todo A é B» **não** implica «todo B é A».
- Em concursos, preste atenção a palavras como **pelo menos**, **no máximo**, **exatamente** e **somente**.`,
              practice: 'Escreva as negações de cinco frases com todo, algum e nenhum sobre temas do seu dia a dia. Depois desenhe os diagramas das frases originais e das negações.',
              summary: 'A negação de "todo A é B" é "algum A não é B", e a de "algum A é B" é "nenhum A é B". Diagramas de Venn ajudam a visualizar as relações; cuidado com "todo A é B" não implicar "todo B é A".',
              references: [refs.alencar],
              exercises: [
                mc('A negação de «Todos os alunos foram aprovados» é:', ['Nenhum aluno foi aprovado', 'Pelo menos um aluno não foi aprovado', 'Todos foram reprovados', 'Alguns alunos foram aprovados'], 1, 'Negar "todo" resulta em "algum não": pelo menos um aluno não foi aprovado.'),
                mc('A negação de «Algum político é honesto» é:', ['Algum político não é honesto', 'Nenhum político é honesto', 'Todo político é honesto', 'Nem todo político é desonesto'], 1, 'A negação de "algum A é B" é "nenhum A é B".'),
                tf('Se "todo A é B", então necessariamente "todo B é A".', false, 'Falso. Todo cachorro é animal, mas nem todo animal é cachorro.'),
                txt('Complete: a negação de «Nenhum A é B» é «___ A é B». (digite uma palavra)', ['algum'], 'A negação de "nenhum A é B" é "algum A é B".'),
              ],
            }),
            lesson({
              slug: 'rl-porcentagem-regra-de-tres',
              title: 'Razão, proporção, porcentagem e regra de três',
              minutes: 16,
              prerequisites: ['Quantificadores: todo, algum e nenhum'],
              objectives: ['Calcular porcentagens e variações percentuais', 'Resolver regra de três simples, direta e inversa', 'Compor aumentos e descontos sucessivos'],
              content: `
## Razão e proporção

**Razão** é a divisão de duas grandezas (a/b). **Proporção** é a igualdade de duas razões (a/b = c/d). Em uma proporção, o **produto dos extremos é igual ao produto dos meios**: a × d = b × c.

## Porcentagem

**Porcentagem** é uma razão com denominador 100: 20% = 20/100 = 0,20.

- 20% de 150 = 0,20 × 150 = **30**.
- **Aumento de x%:** multiplique por (1 + x/100). Aumentar 20% = × 1,20.
- **Desconto de x%:** multiplique por (1 − x/100). Desconto de 20% = × 0,80.
- **Variação percentual:** (valor final − valor inicial) ÷ valor inicial × 100.

### Variações sucessivas

Não somam: **multiplicam**. Um aumento de 20% seguido de um desconto de 20% resulta em 1,20 × 0,80 = **0,96**, ou seja, **queda de 4%**.

## Regra de três

Relaciona grandezas **proporcionais**.

- **Direta:** quando uma aumenta, a outra também. 3 kg custam R$ 12; 5 kg custam x: 3/5 = 12/x → x = 20.
- **Inversa:** quando uma aumenta, a outra diminui. 4 operários terminam em 6 dias; quanto levam 6 operários? 4 × 6 = 6 × x → x = **4 dias**.

Procedimento: (1) organize as grandezas em colunas; (2) verifique se são **diretas** ou **inversas**; (3) monte a proporção; (4) resolva e **confira se o resultado faz sentido**.

### Dicas de prova

- Converta percentuais em decimais antes de calcular.
- Leia o que é a **base** do percentual («20% **de** quê?»).
- Estime o resultado antes de calcular para descartar alternativas absurdas.`,
              practice: 'Resolva: (a) uma loja aumenta um produto de R$ 80 em 25% e depois dá 20% de desconto; qual o preço final e a variação total? (b) 6 pedreiros constroem um muro em 8 dias; em quantos dias 4 pedreiros constroem o mesmo muro?',
              summary: 'Porcentagem é razão de denominador 100; aumentos e descontos sucessivos se multiplicam. A regra de três direta usa proporção direta e a inversa usa o produto cruzado das grandezas inversamente proporcionais; sempre confira se o resultado faz sentido.',
              references: [refs.iezzi],
              exercises: [
                num('Quanto é 20% de 150? (só o número)', '30', 'Converta 20% em 0,20 e multiplique pela base: 0,20 × 150 = 30.', 0),
                num('Um aumento de 20% seguido de um desconto de 20% sobre R$ 100 resulta em qual valor final, em reais? (só o número)', '96', '100 × 1,20 × 0,80 = 96, queda de 4%.', 0.01),
                num('3 kg de arroz custam R$ 12. Quanto custam 5 kg, em reais? (só o número)', '20', 'Regra de três direta: 12 ÷ 3 = 4 por kg; 5 × 4 = 20.', 0.01),
                num('4 operários terminam uma obra em 6 dias. Em quantos dias 6 operários terminam a mesma obra? (só o número)', '4', 'Grandezas inversas: 4 × 6 = 6 × x, logo x = 4.', 0),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-raciocinio-logico',
    title: 'Avaliação final — Raciocínio lógico',
    passingScore: 0.7,
    questions: [
      mc('Qual a negação de «Pedro estuda ou Maria trabalha»?', ['Pedro não estuda ou Maria não trabalha', 'Pedro não estuda e Maria não trabalha', 'Pedro estuda e Maria trabalha', 'Pedro estuda e Maria não trabalha'], 1, 'Negar "ou" resulta em "e" com cada parte negada (De Morgan).'),
      mc('A negação de «Se estudo, então passo» é:', ['Se não estudo, então não passo', 'Estudo e não passo', 'Não estudo e passo', 'Se passo, então estudo'], 1, 'A negação de p → q é p ∧ ¬q.'),
      mc('A contrapositiva de «Se p então q» é:', ['Se q então p', 'Se não p então não q', 'Se não q então não p', 'p e não q'], 2, 'A contrapositiva ¬q → ¬p é equivalente à condicional.'),
      tf('A condicional "se p, então q" é verdadeira quando p é falsa.', true, 'Verdadeiro. A condicional só é falsa quando p é V e q é F.'),
      mc('A negação de «Todos os candidatos são honestos» é:', ['Nenhum candidato é honesto', 'Algum candidato não é honesto', 'Todos são desonestos', 'Algum candidato é honesto'], 1, 'A negação de "todo A é B" é "algum A não é B".'),
      num('Quanto é 15% de 200? (só o número)', '30', 'Converta 15% em 0,15 e multiplique pela base: 0,15 × 200 = 30.', 0),
      num('3 máquinas fazem um serviço em 12 horas. Quantas horas levariam 4 máquinas iguais? (só o número)', '9', 'Grandezas inversas: 3 × 12 = 4 × x, logo x = 9.', 0),
      mc('Qual forma de argumento é válida?', ['p → q; q; logo p', 'p → q; ¬p; logo ¬q', 'p → q; ¬q; logo ¬p', 'p ∨ q; p; logo ¬q'], 2, 'Modus tollens é válido: de p → q e ¬q, conclui-se ¬p.'),
    ],
  },
};
