import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  mankiw: ref('Mankiw, N. G. — Introdução à Economia (Cengage)'),
  bcb: ref('Banco Central do Brasil — Educação financeira e política monetária', 'https://www.bcb.gov.br'),
  ibge: ref('IBGE — Índices de preços e contas nacionais', 'https://www.ibge.gov.br'),
  vasconcellos: ref('Vasconcellos, M. A. S. — Economia: Micro e Macro (Atlas)'),
};

export const economiaFundamentos: Course = {
  slug: 'economia-fundamentos',
  academy: 'intellectual',
  title: 'Fundamentos de economia',
  description: 'Entenda escassez, preços, oferta e demanda, inflação, juros, PIB e câmbio com exemplos do dia a dia e do Brasil, para ler o noticiário econômico e decidir melhor sobre dinheiro.',
  syllabus: 'Escassez e custo de oportunidade; oferta, demanda e equilíbrio de mercado; inflação e poder de compra; juros simples e compostos e política monetária; PIB, emprego e crescimento; comércio internacional e câmbio. Aborda correntes econômicas de forma descritiva, sem recomendações de investimento.',
  objectives: [
    'Explicar escassez, escolha e custo de oportunidade',
    'Analisar mudanças de preço com oferta e demanda',
    'Interpretar inflação e calcular perda de poder de compra',
    'Calcular juros simples e compostos',
    'Ler indicadores como PIB, desemprego e câmbio e entender suas limitações',
  ],
  difficulty: 'beginner',
  order: 1,
  units: [
    {
      title: 'Microeconomia: escolhas e mercados',
      description: 'Escassez, oferta, demanda e preços.',
      modules: [
        {
          slug: 'escolhas-mercados',
          title: 'Escolhas e mercados',
          lessons: [
            lesson({
              slug: 'eco-escassez-custo-oportunidade',
              title: 'Escassez, escolha e custo de oportunidade',
              minutes: 12,
              objectives: ['Definir escassez e explicar por que obriga a escolher', 'Calcular o custo de oportunidade de uma decisão', 'Aplicar o raciocínio marginal'],
              content: `
## O problema econômico fundamental

**Economia** estuda como pessoas, empresas e governos **escolhem** como usar recursos **escassos** (tempo, dinheiro, trabalho, terra, capital) para satisfazer desejos que são, em princípio, ilimitados. Como não dá para ter tudo, **toda escolha implica abrir mão de algo**.

### Custo de oportunidade

É o **valor da melhor alternativa que deixamos de lado** ao escolher. Se você tem 3 horas livres e escolhe assistir a uma série em vez de estudar para uma prova, o custo de oportunidade é o que você deixou de ganhar com o estudo (mais preparo, possivelmente uma nota melhor). Custos de oportunidade não aparecem em notas fiscais, mas pesam nas decisões.

**Exemplo:** fazer faculdade custa mensalidade **e** os salários que se deixa de receber, se o tempo de estudo impede um trabalho em tempo integral. Esse salário não recebido faz parte do custo.

### Pensar na margem

Muitas decisões são **graduais**: «mais uma hora de estudo», «mais uma unidade produzida». O **raciocínio marginal** compara o **benefício adicional** com o **custo adicional**. Vale a pena fazer mais um enquanto o benefício marginal for maior que o custo marginal.

### Incentivos

Pessoas respondem a **incentivos**: se o preço da energia sobe, o consumo tende a cair; se um bônus depende de metas, o comportamento muda. Bons desenhos de política pública e de gestão consideram incentivos e **efeitos colaterais** (inclusive involuntários).

### Trocas voluntárias geram valor

Quando as duas partes escolhem livremente trocar, em geral ambas esperam sair ganhando. Isso ajuda a explicar a **especialização** e o comércio — mas também há situações (poluição, informação desigual, poder de mercado) em que mercados falham e a discussão sobre regras e intervenção é legítima e plural.

### Duas perguntas da economia

- **Positiva:** *o que é?* (afirmações verificáveis: «o desemprego subiu 1 ponto»).
- **Normativa:** *o que deveria ser?* (juízos de valor: «o salário mínimo deve subir»).

Distinguir as duas é fundamental para um debate honesto.`,
              practice: 'Pense em uma decisão importante que você tomou ou vai tomar (por exemplo, comprar algo caro, trocar de emprego, fazer um curso). Liste as alternativas, identifique a melhor alternativa descartada e descreva o custo de oportunidade em dinheiro, tempo e outros benefícios.',
              summary: 'Escassez obriga a escolher, e todo escolher tem um custo de oportunidade: o valor da melhor alternativa deixada de lado. O raciocínio marginal compara custos e benefícios adicionais, e pessoas respondem a incentivos. Distinga afirmações positivas e normativas.',
              references: [refs.mankiw],
              exercises: [
                mc('O que é custo de oportunidade?', ['O valor em dinheiro gasto em uma compra', 'O valor da melhor alternativa à qual se renuncia ao fazer uma escolha', 'O custo de produzir uma unidade extra', 'Um imposto sobre oportunidades'], 1, 'O custo de oportunidade inclui tudo a que se renuncia na melhor alternativa descartada, mesmo sem desembolso.'),
                tf('«O salário mínimo deve subir» é uma afirmação normativa (juízo de valor).', true, 'Verdadeiro. Ela expressa o que deveria ser, não uma constatação verificável.'),
                match('Associe cada tipo de afirmação ao exemplo:', [['Positiva', 'A taxa de desemprego subiu 1 ponto percentual'], ['Normativa', 'O governo deve aumentar os investimentos em educação'], ['Marginal', 'Vale produzir mais uma unidade se a receita adicional for maior que o custo adicional']], 'Afirmações positivas descrevem fatos; as normativas expressam valores; o raciocínio marginal compara variações adicionais.'),
                open('Descreva o custo de oportunidade de passar um sábado inteiro trabalhando como freelancer em vez de descansar e estudar.', ['Identifica a melhor alternativa descartada', 'Considera ganhos e perdas não monetários', 'Compara com o benefício obtido', 'Conclui com uma decisão fundamentada'], 'Ao trabalhar o sábado, abro mão de descanso e de 6 horas de estudo (a melhor alternativa descartada). O custo de oportunidade inclui menor preparo para a prova e cansaço. Se o ganho de R$ 300 superar esse valor para mim, compensa; se não, descarto.'),
              ],
            }),
            lesson({
              slug: 'eco-oferta-demanda',
              title: 'Oferta, demanda e preços',
              minutes: 16,
              prerequisites: ['Escassez, escolha e custo de oportunidade'],
              objectives: ['Explicar a lei da demanda e da oferta', 'Determinar o preço e a quantidade de equilíbrio', 'Prever o efeito de choques de demanda e oferta'],
              content: `
## Mercados e preços

Um **mercado** reúne compradores e vendedores de um bem. O **preço** funciona como sinal: informa a escassez relativa e incentiva decisões de consumo e produção.

### Demanda

A **demanda** mostra quanto os consumidores querem comprar a cada preço. **Lei da demanda:** *mantidos constantes outros fatores*, quanto **maior** o preço, **menor** a quantidade demandada (curva decrescente).

A **curva** desloca-se (a demanda aumenta ou diminui) quando mudam: **renda**, **preços de bens relacionados** (substitutos e complementares), **gostos**, **expectativas** e **número de compradores**. Mudança no preço do próprio bem causa **movimento ao longo da curva**, não deslocamento.

### Oferta

A **oferta** mostra quanto os produtores querem vender a cada preço. **Lei da oferta:** quanto **maior** o preço, **maior** a quantidade ofertada (curva crescente). Desloca-se com **custos de produção**, **tecnologia**, **impostos e subsídios**, **expectativas** e **número de vendedores**.

### Equilíbrio

O **preço de equilíbrio** é aquele em que a quantidade demandada **iguala** a ofertada. Se o preço está **acima** dele, sobra produto (excesso de oferta) e há pressão para o preço cair; se está **abaixo**, falta produto (excesso de demanda) e o preço tende a subir.

### Choques

- **Aumento de demanda** (curva desloca para a direita): preço e quantidade de equilíbrio **sobem**.
- **Queda de oferta** (ex.: geada que reduz a safra de café): a curva desloca para a esquerda; o preço **sobe** e a quantidade **cai**.
- **Aumento de oferta** (nova tecnologia): preço **cai**, quantidade **sobe**.

### Elasticidade

A **elasticidade-preço da demanda** mede quanto a quantidade reage a uma mudança de preço. Bens com **substitutos** próximos e que não são essenciais tendem a ser mais **elásticos**; bens essenciais, como remédios de uso contínuo, tendem a ser mais **inelásticos**. Importa para empresas (aumentar o preço aumenta a receita?) e para a política tributária.

### Limites do modelo

Mercados reais têm **informação imperfeita**, **poder de mercado**, **externalidades** (custos ou benefícios para terceiros) e regras. O modelo é um ponto de partida, não uma resposta final.`,
              practice: 'Escolha um bem (café, passagem de ônibus, aluguel). Descreva um evento real ou hipotético que desloque a demanda ou a oferta e explique, passo a passo, o efeito sobre preço e quantidade, desenhando o gráfico à mão.',
              summary: 'A lei da demanda diz que preço maior reduz a quantidade demandada; a lei da oferta, que preço maior aumenta a quantidade ofertada. O equilíbrio iguala as quantidades. Choques deslocam as curvas e alteram preço e quantidade; a elasticidade mostra a sensibilidade ao preço.',
              references: [refs.mankiw, refs.vasconcellos],
              exercises: [
                mc('Uma geada reduz a safra de café. O que tende a ocorrer no mercado de café?', ['Preço cai e quantidade sobe', 'Preço sobe e quantidade cai', 'Nada muda', 'Preço e quantidade sobem'], 1, 'A oferta diminui (curva à esquerda): o preço de equilíbrio sobe e a quantidade transacionada cai.'),
                tf('Um aumento do preço do próprio bem desloca a curva de demanda para a esquerda.', false, 'Falso. Mudança no preço do próprio bem causa movimento ao longo da curva, não deslocamento dela.'),
                match('Associe o efeito ao choque:', [['Aumento de demanda', 'Preço e quantidade de equilíbrio sobem'], ['Aumento de oferta', 'Preço cai e quantidade sobe'], ['Queda de oferta', 'Preço sobe e quantidade cai']], 'Cada deslocamento de curva produz um efeito previsível no equilíbrio.'),
                mc('Se o preço está acima do equilíbrio, tende a haver:', ['Excesso de demanda e preços subindo', 'Excesso de oferta e pressão para preços caírem', 'Equilíbrio estável', 'Falta de produtos'], 1, 'Acima do equilíbrio, a quantidade ofertada supera a demandada; sobram produtos e o preço tende a cair.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Macroeconomia: economia como um todo',
      description: 'Inflação, juros, PIB e câmbio.',
      modules: [
        {
          slug: 'macroeconomia-basica',
          title: 'Inflação, juros, PIB e câmbio',
          lessons: [
            lesson({
              slug: 'eco-inflacao',
              title: 'Inflação e poder de compra',
              minutes: 14,
              prerequisites: ['Oferta, demanda e preços'],
              objectives: ['Definir inflação e explicar como é medida', 'Calcular perda de poder de compra', 'Citar causas comuns da inflação'],
              content: `
## Preços que sobem em geral

**Inflação** é o aumento **generalizado e contínuo** do nível de preços. Quando a inflação é positiva, o mesmo dinheiro **compra menos** com o tempo: perde **poder de compra**. **Deflação** é a queda generalizada dos preços.

### Como se mede

Institutos calculam **índices de preços** a partir do custo de uma **cesta de bens e serviços** típica de consumo. No Brasil, o índice oficial é o **IPCA**, calculado pelo **IBGE**. A variação percentual do índice entre dois períodos é a inflação do período.

### O poder de compra

Se a inflação do ano é 5%, um item que custava R$ 100 passa a custar **R$ 105** (em média). Para manter o poder de compra, o salário precisa ao menos acompanhar essa variação. A **renda real** é a renda nominal corrigida pela inflação. Quem tem dinheiro parado "perde" para a inflação.

### Causas comuns (debatidas)

- **Demanda aquecida:** o consumo cresce mais que a capacidade de produção (inflação de demanda).
- **Custos:** alta de petróleo, energia, câmbio ou salários repassada aos preços (inflação de custos).
- **Expectativas:** se todos esperam preços mais altos, reajustam preços e salários antes, alimentando o processo.
- **Choques de oferta:** quebras de safra, problemas logísticos.
- **Excesso de emissão de moeda** e crises fiscais severas podem levar a inflações altas.

Economistas de diferentes escolas **discutem o peso de cada causa** e quais políticas são mais adequadas.

### Quem controla

No Brasil, o **Conselho Monetário Nacional (CMN)** define a **meta de inflação** e o **Banco Central** usa instrumentos de política monetária, principalmente a **taxa Selic**, para tentar cumpri-la. Consulte os números atuais no site do Banco Central.

### Por que inflação alta preocupa

Reduz o poder de compra, atinge mais quem tem renda fixa e menos acesso a proteção, **dificulta o planejamento** e distorce decisões. Inflação muito baixa ou deflação prolongada também pode ser problemática, pois adia consumo e investimento.`,
              examples: `
Um salário de R$ 3.000 e inflação de 4% no ano: para manter o poder de compra, o salário deveria passar a R$ 3.120 (3.000 × 1,04). Se o reajuste for só de 2%, o salário real **caiu** cerca de 2%.`,
              practice: 'Consulte no site do IBGE a variação do IPCA acumulada em 12 meses. Calcule quanto um item que custava R$ 200 há um ano deveria custar hoje se subisse exatamente igual ao IPCA, e compare com o seu reajuste salarial (se tiver).',
              summary: 'Inflação é o aumento generalizado e contínuo dos preços e reduz o poder de compra. No Brasil, o IPCA (IBGE) é o índice oficial; a meta é definida pelo CMN e o Banco Central usa a Selic para persegui-la. As causas são debatidas por economistas de diferentes escolas.',
              references: [refs.ibge, refs.bcb, refs.mankiw],
              exercises: [
                num('Um produto custava R$ 200 e subiu 5%. Quanto custa agora, em reais? (só o número)', '210', 'Aumento de 5% equivale a multiplicar por 1,05: 200 × 1,05 = 210 reais.', 0.01),
                mc('Qual órgão calcula o IPCA, índice oficial de inflação no Brasil?', ['Banco Central', 'IBGE', 'Receita Federal', 'TSE'], 1, 'O IBGE calcula o IPCA; o Banco Central persegue a meta de inflação.'),
                tf('Se o salário sobe 2% e a inflação é de 5%, o poder de compra aumenta.', false, 'Falso. O salário real cai porque os preços sobem mais que o salário.'),
                mc('Qual instrumento principal o Banco Central usa para buscar a meta de inflação?', ['A taxa Selic', 'A tabela do imposto de renda', 'O preço do dólar fixado por lei', 'A cotação das ações'], 0, 'A taxa básica de juros (Selic) influencia o consumo, o crédito e as expectativas de inflação.'),
              ],
            }),
            lesson({
              slug: 'eco-juros-selic',
              title: 'Juros simples, compostos e a taxa Selic',
              minutes: 16,
              prerequisites: ['Inflação e poder de compra'],
              objectives: ['Calcular juros simples e compostos', 'Entender como a Selic influencia a economia', 'Perceber os efeitos dos juros em dívidas e poupança'],
              content: `
## O preço do dinheiro no tempo

**Juros** são o preço pago por usar dinheiro de terceiros (ou o ganho por emprestar). Dinheiro hoje vale mais que dinheiro amanhã porque pode ser usado, rende e há risco e inflação.

### Juros simples

Calculados **sempre sobre o capital inicial**: \`J = C × i × n\` e \`M = C + J\`, em que C é o capital, i a taxa por período e n o número de períodos.

R$ 1.000 a 10% ao mês por 3 meses: J = 1.000 × 0,10 × 3 = R$ 300; M = R$ 1.300.

### Juros compostos

Os juros de cada período **incorporam-se ao capital** e rendem juros nos períodos seguintes ("juros sobre juros"): \`M = C × (1 + i)^n\`.

R$ 1.000 a 10% ao mês por 3 meses: M = 1.000 × 1,1³ = 1.000 × 1,331 = **R$ 1.331** (e não R$ 1.300). Quanto maior o prazo e a taxa, maior a diferença.

### Efeito nas dívidas

Juros compostos explicam por que **dívidas caras** (cartão rotativo, cheque especial) crescem rapidamente e por que investir cedo ajuda: o tempo é aliado de quem poupa e adversário de quem se endivida em taxas altas. Sempre compare **taxas na mesma unidade de tempo** (ao mês × ao ano; 1% ao mês corresponde a cerca de 12,68% ao ano, não 12%).

### A taxa Selic

A **Selic** é a **taxa básica de juros** da economia brasileira. É definida pelo **Comitê de Política Monetária (Copom)** do Banco Central, que se reúne periodicamente. Ao elevar a Selic, o crédito encarece, o consumo e o investimento tendem a esfriar e a inflação desacelera; ao reduzi-la, ocorre o oposto. O efeito não é imediato e depende de outros fatores, e há debate sobre o nível adequado e os custos de cada decisão (por exemplo, para o crescimento e para o custo da dívida pública).

### Taxa real

A **taxa real** de juros desconta a inflação: de forma aproximada, taxa real ≈ taxa nominal − inflação. Um investimento que rende 8% ao ano com inflação de 5% ao ano tem rendimento real próximo de 3%.

### Cuidado

Este curso é educacional e **não recomenda produtos financeiros**. Antes de decidir, compare custos, riscos e liquidez e consulte fontes confiáveis.`,
              practice: 'Calcule, em uma planilha, o saldo de R$ 2.000 a 2% ao mês por 12 meses nos regimes simples e composto. Em seguida simule uma dívida de R$ 1.000 a 12% ao mês por 6 meses e compare quanto foi pago de juros.',
              summary: 'Juros simples incidem só sobre o capital; os compostos incidem também sobre os juros acumulados (M = C × (1 + i)^n). A Selic, definida pelo Copom, influencia crédito, consumo e inflação. Taxas devem ser comparadas na mesma unidade de tempo e a taxa real desconta a inflação.',
              references: [refs.bcb, refs.mankiw],
              exercises: [
                num('R$ 1.000 a 10% ao mês em juros SIMPLES por 3 meses. Qual o montante final em reais? (só o número)', '1300', 'J = 1.000 × 0,10 × 3 = 300; M = 1.300.', 0.01),
                num('R$ 1.000 a 10% ao mês em juros COMPOSTOS por 2 meses. Qual o montante final em reais? (só o número)', '1210', 'M = 1.000 × 1,1² = 1.000 × 1,21 = 1.210.', 0.01),
                tf('Quem define a taxa Selic é o Copom, do Banco Central.', true, 'Verdadeiro. O Comitê de Política Monetária decide a meta da taxa Selic.'),
                mc('Um investimento rende 8% ao ano e a inflação é de 5% ao ano. O rendimento real é aproximadamente:', ['13%', '3%', '40%', '0%'], 1, 'A taxa real aproximada é a nominal menos a inflação: 8% − 5% = 3%.'),
              ],
            }),
            lesson({
              slug: 'eco-pib-emprego-cambio',
              title: 'PIB, emprego e câmbio',
              minutes: 14,
              prerequisites: ['Juros simples, compostos e a taxa Selic'],
              objectives: ['Definir PIB e seus componentes', 'Interpretar taxas de desemprego e crescimento', 'Explicar o efeito da variação cambial'],
              content: `
## PIB

O **Produto Interno Bruto (PIB)** é o **valor de mercado dos bens e serviços finais produzidos dentro de um país em um período**. Pela ótica da despesa:

\`PIB = C + I + G + (X − M)\`

- **C** consumo das famílias; **I** investimento (empresas e construção); **G** gastos do governo; **X − M** exportações menos importações.

No Brasil, o IBGE calcula o PIB trimestralmente. O **crescimento real** do PIB desconta a inflação. O **PIB per capita** (PIB ÷ população) dá uma ideia da renda média, mas **não mostra a distribuição**: a média pode subir enquanto a desigualdade também sobe.

### Limites do PIB

Não mede bem **trabalho doméstico não pago**, **economia informal**, **qualidade de vida**, **degradação ambiental** nem **distribuição de renda**. Por isso é usado junto com outros indicadores, como o **IDH**, o **índice de Gini** (desigualdade) e a taxa de pobreza.

### Emprego e desemprego

A **taxa de desocupação** é a parcela da **força de trabalho** que procura emprego e não encontra. Quem não trabalha e **não procura** (estudantes, aposentados, desalentados) fica fora da força de trabalho. Há ainda a **informalidade** e a **subocupação**, que a taxa de desocupação sozinha não mostra.

### Câmbio

A **taxa de câmbio** é o preço de uma moeda em termos de outra (por exemplo, quantos reais custa um dólar). Quando o real **se desvaloriza** (o dólar sobe), importados e insumos importados encarecem, o que pode pressionar a inflação; exportadores recebem mais reais por dólar vendido. Quando o real **se valoriza**, importar fica mais barato e exportar fica menos vantajoso. O câmbio responde a **juros, fluxo de comércio, fluxo de capitais, expectativas e conjuntura internacional**.

### Comércio internacional

A teoria das **vantagens comparativas** (David Ricardo) sugere que os países ganham ao se especializar no que produzem com menor custo de oportunidade e comerciar. O debate real discute **ganhos e perdas** entre setores e regiões, a proteção de indústrias e as regras do comércio.

### Lendo o noticiário

Ao ver «PIB cresceu 1%», pergunte: **em qual período? Em relação a quê** (ao trimestre anterior ou ao mesmo período do ano passado)? **Real ou nominal?** E quem se beneficiou?`,
              practice: 'Acesse o site do IBGE e encontre a última divulgação do PIB trimestral e a taxa de desocupação. Escreva em 5 linhas o que cada número informa e o que ele não mostra.',
              summary: 'O PIB mede o valor dos bens e serviços finais produzidos em um país (C + I + G + X − M), mas não captura distribuição de renda nem bem-estar. A taxa de desocupação exige atenção à força de trabalho e à informalidade. A variação cambial afeta preços, comércio e inflação.',
              references: [refs.ibge, refs.mankiw],
              exercises: [
                num('Em uma economia, C = 700, I = 200, G = 300, X = 150 e M = 100. Qual o PIB? (só o número)', '1250', 'PIB = C + I + G + (X − M) = 700 + 200 + 300 + 50 = 1.250.', 0),
                mc('Se o dólar sobe frente ao real, o que tende a ocorrer?', ['Produtos importados ficam mais baratos', 'Importados e insumos importados encarecem, pressionando preços', 'Nada muda', 'O PIB cai por lei'], 1, 'Com o real mais fraco, o custo em reais do que é importado aumenta, o que pode pressionar a inflação.'),
                tf('O PIB per capita mostra como a renda está distribuída entre as pessoas.', false, 'Falso. É uma média: não mostra a distribuição, que se mede por outros indicadores, como o índice de Gini.'),
                match('Associe o indicador ao que ele mede:', [['PIB', 'Valor dos bens e serviços finais produzidos'], ['Índice de Gini', 'Desigualdade de renda'], ['Taxa de desocupação', 'Parcela da força de trabalho sem ocupação que procura emprego']], 'Cada indicador responde a uma pergunta diferente e nenhum sozinho conta toda a história.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-economia-fundamentos',
    title: 'Avaliação final — Fundamentos de economia',
    passingScore: 0.7,
    questions: [
      mc('O custo de oportunidade de uma escolha é:', ['Apenas o valor pago', 'O valor da melhor alternativa à qual se renuncia', 'O custo de produção', 'Um tributo'], 1, 'Corresponde ao que se deixa de ganhar na melhor alternativa descartada.'),
      mc('Se a demanda por um bem aumenta e a oferta não muda, o preço de equilíbrio tende a:', ['Subir', 'Cair', 'Ficar igual', 'Chegar a zero'], 0, 'Mais demanda com a mesma oferta pressiona o preço para cima.'),
      num('Com inflação de 10%, um item de R$ 50 passa a custar quanto, em reais? (só o número)', '55', 'Inflação de 10% equivale a multiplicar por 1,10: 50 × 1,10 = 55 reais.', 0.01),
      num('R$ 2.000 a 5% ao mês em juros compostos por 2 meses. Qual o montante final? (só o número)', '2205', '2.000 × 1,05² = 2.000 × 1,1025 = 2.205.', 0.01),
      tf('Ao elevar a taxa Selic, o crédito tende a ficar mais caro e a inflação tende a desacelerar.', true, 'Verdadeiro. Juros mais altos encarecem o crédito, esfriam consumo e investimento e ajudam a conter os preços.'),
      mc('Qual a fórmula do PIB pela ótica da despesa?', ['C + I + G + (X − M)', 'C − I − G', 'X + M', 'I + G − C'], 0, 'PIB = consumo + investimento + gastos do governo + exportações líquidas.'),
      tf('Uma alta do dólar tende a encarecer produtos e insumos importados.', true, 'Verdadeiro. Em reais, o custo do que é importado sobe.'),
    ],
  },
};
