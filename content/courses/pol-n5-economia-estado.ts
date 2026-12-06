import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf } from '../helpers';

const refs = {
  musgrave: ref('Musgrave, R. — The Theory of Public Finance (McGraw-Hill, 1959)'),
  mankiw: ref('Mankiw, N. G. — Princípios de Economia (Cengage)'),
  stiglitz: ref('Stiglitz, J. — Economics of the Public Sector (Norton)'),
  coase: ref('Coase, R. — The Problem of Social Cost (Journal of Law and Economics, 1960)'),
  akerlof: ref('Akerlof, G. — The Market for «Lemons» (Quarterly Journal of Economics, 1970)'),
  buchanan: ref('Buchanan, J.; Tullock, G. — The Calculus of Consent (1962)'),
  keynes: ref('Keynes, J. M. — A Teoria Geral do Emprego, do Juro e da Moeda (1936)'),
  hayek: ref('Hayek, F. — O Uso do Conhecimento na Sociedade (1945)'),
  tesouro: ref('Tesouro Nacional Transparente — Resultado do governo central', 'https://www.tesourotransparente.gov.br'),
  bcb: ref('Banco Central do Brasil — Regime de metas para a inflação', 'https://www.bcb.gov.br'),
  ibge: ref('IBGE — Indicadores (IPCA, PNAD Contínua, PIB)', 'https://www.ibge.gov.br'),
  lrf: ref('Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm'),
  lc179: ref('Lei Complementar nº 179/2021 — Autonomia do Banco Central', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp179.htm'),
  piketty: ref('Piketty, T. — O Capital no Século XXI (Intrínseca)'),
  atkinson: ref('Atkinson, A. — Desigualdade: o que pode ser feito? (Leya)'),
  banerjee: ref('Banerjee, A.; Duflo, E. — Poor Economics: A Radical Rethinking of the Way to Fight Global Poverty (PublicAffairs, 2011)'),
  ricardo: ref('Ricardo, D. — Princípios de Economia Política e Tributação (1817)'),
  ipea: ref('IPEA — Instituto de Pesquisa Econômica Aplicada: avaliações de políticas públicas', 'https://www.ipea.gov.br'),
  prebisch: ref('Prebisch, R. — O desenvolvimento econômico da América Latina e alguns de seus principais problemas (CEPAL, 1949)'),
};

export const polN5EconomiaEstado: Course = {
  slug: 'pol-n5-economia-e-estado',
  academy: 'politics',
  title: 'Economia, Estado e políticas públicas',
  description: 'O que o Estado faz na economia e por que há debates sobre isso: falhas de mercado e de governo, política fiscal e monetária, desigualdade e proteção social, comércio, regulação e avaliação de políticas com evidências. As principais escolas de pensamento são apresentadas em seu melhor argumento.',
  syllabus: 'Mercados e falhas de mercado; falhas de governo e escolha pública; funções do Estado (alocação, distribuição, estabilização); tributos, gasto e dívida; Banco Central, inflação e câmbio; desigualdade, pobreza e proteção social; comércio, regulação e estatais; avaliação de políticas públicas.',
  objectives: [
    'Explicar falhas de mercado e falhas de governo com exemplos',
    'Distinguir política fiscal e política monetária e os instrumentos de cada uma',
    'Ler indicadores econômicos oficiais sem confundir correlação e causa',
    'Apresentar argumentos de diferentes escolas sobre o papel do Estado',
    'Avaliar uma política pública com critérios e evidências',
  ],
  difficulty: 'intermediate',
  levelCode: 'N5',
  order: 5,
  units: [
    {
      title: 'Estado, mercado e estabilidade',
      description: 'Falhas, funções do Estado, fiscal e monetária.',
      modules: [
        {
          slug: 'pol5-mercado-estado',
          title: 'Mercado, Estado e suas falhas',
          lessons: [
            lesson({
              slug: 'pol5-falhas',
              title: 'Mercados, falhas de mercado e falhas de governo',
              minutes: 15,
              objectives: ['Descrever as principais falhas de mercado', 'Apresentar a teoria da escolha pública e as falhas de governo', 'Reconhecer que corrigir uma falha não é automático'],
              content: `
## O que o mercado faz bem

Em um mercado competitivo, **preços** transmitem informação e coordenam milhões de decisões descentralizadas. **Hayek** (*O Uso do Conhecimento na Sociedade*, 1945) enfatizou que ninguém detém todo o conhecimento relevante e que preços permitem agir sem um planejador central. **Adam Smith** destacou ganhos de especialização e troca. Essas são razões para confiar em mercados quando funcionam bem.

## Falhas de mercado

Economistas identificam situações em que o resultado de mercado, sem regras ou intervenção, **não é eficiente** nem desejável:

1. **Externalidades:** custos ou benefícios que recaem sobre terceiros. Poluição é externalidade **negativa**; vacinação, **positiva**. **Pigou** propôs tributar atividades que geram custos externos; **Ronald Coase** (1960) mostrou que, com direitos bem definidos e baixos custos de negociação, as partes poderiam resolver conflitos por acordo.
2. **Bens públicos:** **não rivais** (o uso de um não impede o de outros) e **não excludentes** (é difícil impedir o acesso). Exemplo clássico: defesa nacional, farol, iluminação pública. Surge o problema do **carona** (*free rider*).
3. **Poder de mercado:** monopólios e cartéis elevam preços e reduzem a quantidade. Justifica-se a defesa da concorrência (no Brasil, o **CADE**).
4. **Assimetria de informação:** **Akerlof** (1970), no artigo sobre o «mercado de limões», mostrou que, quando o vendedor sabe mais que o comprador, mercados podem ruir. Regras de transparência, certificação e seguros respondem a isso.
5. **Desigualdade e questões distributivas:** o mercado eficiente não garante resultado considerado justo; é uma questão de **valores**, não só de eficiência.

## Falhas de governo

A **teoria da escolha pública** (James Buchanan e Gordon Tullock, *The Calculus of Consent*, 1962) aplica o raciocínio econômico à política: políticos e burocratas também respondem a **incentivos**. Pontos discutidos:

- **Captura regulatória:** setores regulados podem influenciar o regulador.
- **Busca de renda (*rent-seeking*):** grupos investem em obter privilégios (subsídios, proteção), em vez de criar riqueza.
- **Miopia eleitoral:** ciclos eleitorais favorecem benefícios imediatos e custos futuros.
- **Informação limitada** de quem planeja e **dificuldade de avaliação** de resultados.

## Equilíbrio

Reconhecer falhas de mercado **não** significa que a intervenção funcionará; reconhecer falhas de governo **não** significa que o mercado seja suficiente. Perguntas melhores: **qual falha está em jogo? qual instrumento é mais adequado (imposto, regulação, provisão pública, informação, mercado de direitos)? quais são os custos e quem se beneficia? como será avaliado?**

Diferentes correntes enfatizam pesos diferentes: liberais clássicos tendem a destacar falhas de governo; keynesianos e sociais-democratas, falhas de mercado e desigualdade; instituicionalistas, a importância de regras e capacidades estatais. A evidência empírica de cada caso importa.`,
              practice: 'Escolha um problema (poluição de um rio, falta de vacinação, preços de medicamentos). Classifique a falha de mercado principal, proponha dois instrumentos de política e identifique um risco de falha de governo para cada um.',
              summary: 'Falhas de mercado (externalidades, bens públicos, poder de mercado, assimetria de informação) justificam, em tese, alguma intervenção; falhas de governo (captura, busca de renda, miopia, informação limitada) lembram que a intervenção também pode falhar. A discussão deve ser por caso, com evidências.',
              references: [refs.mankiw, refs.stiglitz, refs.coase, refs.akerlof, refs.buchanan, refs.hayek],
              exercises: [
                mc('Qual é um exemplo de externalidade negativa?', ['Vacinação em massa', 'Poluição de um rio por uma fábrica', 'Pagamento de salário', 'Compra de uma passagem aérea'], 1, 'A poluição impõe custos a terceiros que não participam da transação.'),
                mc('O que caracteriza um bem público puro?', ['Ser sempre produzido pelo Estado', 'Ser não rival e não excludente', 'Ser caro', 'Ser importado'], 1, 'Não rivalidade e não exclusão geram o problema do carona.'),
                tf('Reconhecer uma falha de mercado prova que a intervenção do governo vai corrigi-la.', false, 'Falso. A intervenção também pode falhar (captura, informação limitada, incentivos); é preciso avaliar caso a caso.'),
                match('Associe o conceito ao autor ou obra:', [['Mercado de limões', 'Akerlof'], ['Problema do custo social e negociação', 'Coase'], ['Escolha pública', 'Buchanan e Tullock']], 'Cada texto é referência em seu campo: informação assimétrica, externalidades e economia política.'),
              ],
            }),
            lesson({
              slug: 'pol5-funcoes-escolas',
              title: 'O que o Estado faz na economia: funções e escolas de pensamento',
              minutes: 14,
              objectives: ['Descrever as três funções do Estado segundo Musgrave', 'Comparar as principais escolas de pensamento econômico sobre o papel do Estado', 'Reconhecer pontos de consenso e de desacordo'],
              content: `
## As três funções de Musgrave

**Richard Musgrave** (1959) organizou o papel econômico do setor público em três funções:

1. **Alocativa:** fornecer bens e serviços que o mercado não fornece de forma adequada (segurança, justiça, infraestrutura, saneamento) e corrigir externalidades.
2. **Distributiva:** ajustar a distribuição de renda e riqueza por meio de impostos e transferências, conforme o que a sociedade considera justo.
3. **Estabilizadora:** reduzir flutuações de emprego, produção e preços, por meio de política fiscal e monetária.

Mesmo quem diverge sobre o tamanho do Estado costuma concordar que **segurança, justiça e proteção da propriedade** exigem instituições públicas; os desacordos aparecem na **extensão** das demais funções.

## Escolas de pensamento: o melhor argumento de cada uma

- **Clássica e neoclássica:** mercados concorrenciais tendem à eficiência; a intervenção deve ser limitada e justificada por falhas de mercado.
- **Keynesiana:** **Keynes** (*Teoria Geral*, 1936) argumenta que a demanda agregada pode ficar abaixo do necessário para o pleno emprego e que o gasto público pode estabilizar a economia, sobretudo em recessões.
- **Monetarista:** **Milton Friedman** enfatiza o papel da moeda e a importância de **regras estáveis** para o crescimento da oferta de moeda, em contraste com ajustes discricionários.
- **Austríaca:** **Hayek** e **Mises** destacam o conhecimento disperso, os preços como sinais e o risco de distorções causadas pela intervenção e pelo crédito fácil.
- **Institucionalista:** **Douglass North** e **Acemoglu e Robinson** argumentam que **instituições** (direitos de propriedade, Estado de Direito, limites aos poderosos) explicam grande parte das diferenças de prosperidade.
- **Desenvolvimentista / estruturalista:** pensadores como **Raúl Prebisch** e a **CEPAL** defenderam que países periféricos precisam de políticas ativas de industrialização para superar dependência de exportação de bens primários. Críticos apontam ineficiências, protecionismo prolongado e falhas de governo.
- **Economia comportamental e experimental:** mostra que pessoas não decidem sempre de forma racional e que **desenhos de políticas** (opções padrão, lembretes) podem ter efeitos relevantes.

## Consenso e desacordo

Há **consensos amplos** entre economistas (por exemplo, inflação alta e descontrolada prejudica o crescimento e os mais pobres; a abertura ao comércio tende a elevar a renda média, embora gere perdedores em setores específicos) e **desacordos legítimos** (tamanho ideal do Estado, grau de redistribuição, uso do gasto público em recessões, política industrial). Pesquisas em que se perguntam a economistas se concordam com afirmações específicas mostram que o acordo é maior em **diagnósticos** do que em **valores e prioridades**.

## Como usar essas escolas

Elas são **lentes**, não times. Ao ler uma proposta, pergunte: **qual teoria a sustenta? que evidência a apoia? que resultados a contradiriam? quem ganha e quem perde?**`,
              practice: 'Escolha uma política econômica discutida atualmente (por exemplo, subsídio, isenção fiscal ou programa de infraestrutura). Descreva como a corrente keynesiana, a austríaca e a institucionalista tenderiam a avaliá-la, apontando uma pergunta de evidência para cada uma.',
              summary: 'Musgrave classifica o papel do Estado em alocação, distribuição e estabilização. As escolas (clássica, keynesiana, monetarista, austríaca, institucionalista, desenvolvimentista, comportamental) oferecem lentes diferentes. Há consensos em diagnósticos e desacordos em valores e prioridades.',
              references: [refs.musgrave, refs.keynes, refs.hayek, refs.prebisch],
              exercises: [
                mc('Quais são as três funções do Estado na classificação de Musgrave?', ['Executiva, legislativa e judiciária', 'Alocativa, distributiva e estabilizadora', 'Fiscal, tributária e monetária', 'Federal, estadual e municipal'], 1, 'Musgrave organizou o papel do setor público nessas três funções.'),
                mc('Qual corrente enfatiza que a demanda agregada pode ficar abaixo do pleno emprego e que o gasto público pode estabilizar a economia?', ['Austríaca', 'Keynesiana', 'Institucionalista', 'Mercantilista'], 1, 'Keynes defendeu a política fiscal anticíclica em recessões.'),
                tf('Todas as escolas de pensamento econômico concordam sobre o tamanho ideal do Estado.', false, 'Falso. Há desacordos significativos sobre tamanho, redistribuição e política industrial; o acordo é maior em diagnósticos.'),
                open('Escolha duas escolas de pensamento e explique, em sua melhor versão, como cada uma vê o papel do Estado em uma recessão.', ['Apresenta cada escola fielmente', 'Distingue as recomendações de cada uma', 'Menciona evidências ou argumentos', 'Evita tomar partido'], 'A visão keynesiana sustenta que, em recessão, a queda da demanda pode se retroalimentar e que o gasto público e a política monetária expansiva podem sustentar emprego e renda. A visão austríaca destaca que recessões ajustam distorções criadas por expansões de crédito e que intervenções podem prolongar o ajuste ou criar novas distorções. Ambas oferecem argumentos que dependem de evidências sobre o tipo de choque, o espaço fiscal e a credibilidade das instituições.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol5-fiscal-monetaria',
          title: 'Política fiscal e política monetária',
          lessons: [
            lesson({
              slug: 'pol5-fiscal',
              title: 'Política fiscal: tributos, gasto, dívida e regras fiscais',
              minutes: 16,
              objectives: ['Distinguir tributos progressivos e regressivos', 'Explicar resultado primário e dívida pública', 'Apresentar o debate sobre regras fiscais no Brasil'],
              content: `
## Receita, despesa e resultado

**Política fiscal** é o uso de **tributos e gastos públicos** para financiar serviços, redistribuir renda e estabilizar a economia. O **resultado primário** é a diferença entre receitas e despesas, **sem** contar os juros da dívida; o **resultado nominal** inclui os juros. Quando o governo gasta mais do que arrecada, precisa se financiar emitindo **dívida pública**; a **dívida bruta** é medida em proporção do PIB.

## Tributos

- **Diretos:** incidem sobre renda e patrimônio (imposto de renda, IPTU, IPVA).
- **Indiretos:** incidem sobre consumo (ICMS, IPI, ISS, PIS/Cofins). Como pessoas de baixa renda gastam maior parte da renda em consumo, tributos indiretos tendem a ser **regressivos**.
- **Progressivo:** a alíquota cresce com a base (o imposto de renda da pessoa física tem faixas). **Regressivo:** pesa proporcionalmente mais sobre quem tem menos renda.
- A **carga tributária** brasileira é de cerca de um terço do PIB, valor próximo ao de países de renda média-alta e inferior ao de países europeus com Estados de bem-estar amplos; consulte dados atualizados do Tesouro e do IBGE.

### Exemplo de cálculo (imposto por faixa)

Suponha um imposto de 10% apenas sobre a **parte da renda que excede R$ 2.000**. Para uma renda de R$ 3.500, a base é R$ 1.500 e o imposto é R$ 150. A **alíquota média** é 150 ÷ 3.500 ≈ 4,3%, menor que a marginal (10%).

## Regras fiscais

A **Lei de Responsabilidade Fiscal (LC 101/2000)** exige planejamento, transparência e limites para gastos com pessoal e endividamento. Entre 2017 e 2023 vigorou o **teto de gastos** (EC 95/2016), que limitava o crescimento da despesa federal à inflação; em 2023 foi instituído o **regime fiscal sustentável** (LC 200/2023, o «arcabouço fiscal»), com metas de resultado primário e limites de crescimento da despesa vinculados à receita. Como regras fiscais mudam, **consulte a norma vigente**.

### O debate, sem torcida

- **Defesa de regras rígidas:** reduzem o risco de endividamento excessivo, preservam a confiança e a estabilidade, e protegem gerações futuras.
- **Críticas:** podem comprimir investimentos e serviços essenciais em momentos de crise; defendem regras mais flexíveis e anticíclicas.
- **Pontos de consenso frequentes:** transparência, qualidade do gasto, avaliação de resultados e importância de reduzir ineficiências.

## Reforma tributária

A **Emenda Constitucional 132/2023** iniciou a reforma da tributação sobre o consumo, com transição gradual. Seus objetivos declarados incluem simplificação e menor cumulatividade; o acompanhamento de sua implementação deve ser feito em **fontes oficiais**.

## Por que a dívida importa

Dívida elevada exige pagamento de juros, o que reduz espaço para outras despesas. Ao mesmo tempo, dívida pode financiar investimentos com retorno. O que importa é a **sustentabilidade**: relação entre dívida, crescimento, juros e resultado primário.`,
              practice: 'No site do Tesouro Transparente, localize o resultado primário do governo central do último ano completo e a dívida bruta em % do PIB divulgada pelo Banco Central. Anote as fontes e as datas e explique em uma frase o que cada número mede.',
              summary: 'A política fiscal usa tributos e gastos. Resultado primário exclui juros. Tributos indiretos tendem a ser regressivos e diretos podem ser progressivos. O Brasil já teve teto de gastos e hoje tem o regime fiscal sustentável. O debate sobre regras mistura valores e evidências.',
              references: [refs.tesouro, refs.lrf, refs.stiglitz],
              exercises: [
                mc('O que é resultado primário?', ['Receitas menos despesas, sem contar os juros da dívida', 'Dívida total do governo', 'Saldo do comércio exterior', 'Receita de empresas estatais'], 0, 'O resultado primário desconsidera pagamentos de juros; o nominal os inclui.'),
                num('Um imposto de 10% incide apenas sobre a parte da renda que excede R$ 2.000. Qual o imposto devido por quem tem renda de R$ 3.500 (em reais)?', 150, 'Base = 3.500 − 2.000 = 1.500; 10% de 1.500 = R$ 150.'),
                tf('Impostos sobre consumo tendem a pesar proporcionalmente mais sobre quem tem menor renda.', true, 'Verdadeiro. Pessoas de menor renda destinam maior parcela da renda ao consumo, o que torna esses tributos regressivos.'),
                open('Apresente um argumento a favor e outro crítico a regras fiscais rígidas, e indique que evidência ajudaria a avaliar cada um.', ['Apresenta o argumento de estabilidade e credibilidade', 'Apresenta a crítica sobre rigidez em crises', 'Indica evidência verificável', 'Mantém neutralidade'], 'A favor: regras rígidas dão credibilidade, reduzem o risco de endividamento insustentável e protegem o futuro. Crítica: podem limitar investimentos e proteção social em crises. Evidências úteis: trajetória da dívida e dos juros em países com e sem regras, qualidade do gasto e efeitos de cortes em investimento sobre o crescimento.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol5-monetaria',
              title: 'Política monetária: Banco Central, inflação, juros e câmbio',
              minutes: 15,
              objectives: ['Explicar o regime de metas de inflação', 'Descrever a atuação do Copom e da taxa Selic', 'Reconhecer o papel da independência do Banco Central e os debates em torno dela'],
              content: `
## Moeda, preços e Banco Central

**Política monetária** é o controle da quantidade de moeda e do custo do crédito para manter a **estabilidade de preços** e, secundariamente, suavizar flutuações do emprego e da atividade. No Brasil, o **Banco Central (BC)** executa a política monetária e supervisiona o sistema financeiro. O **Conselho Monetário Nacional (CMN)** define a **meta de inflação**.

## Inflação: um problema histórico

Antes do **Plano Real (1994)**, o Brasil conviveu por mais de uma década com **inflação muito alta**, que atingiu taxas anuais de milhares por cento no início dos anos 1990. A inflação alta corrói salários, penaliza quem não tem acesso a proteção financeira e dificulta o planejamento. O Real estabilizou a moeda com uma combinação de ajuste fiscal, reforma monetária e abertura comercial.

## Regime de metas

Desde **1999**, o Brasil adota o **regime de metas de inflação**: o CMN fixa a meta (medida pelo **IPCA**, calculado pelo **IBGE**), com intervalo de tolerância, e o BC busca cumpri-la. O **Comitê de Política Monetária (Copom)** reúne-se periodicamente e define a **taxa Selic**, juro básico da economia.

### Como os juros afetam os preços

Juros mais altos encarecem o crédito, reduzem consumo e investimento e, com defasagem, **desaceleram a inflação**; juros mais baixos estimulam a atividade. O efeito depende de expectativas, câmbio e fatores de oferta (como choques de preços de alimentos e energia).

### Juro real

O **juro real** é o juro nominal ajustado pela inflação. Exemplo: juro nominal de 12% ao ano e inflação de 4% resultam em juro real de (1,12 ÷ 1,04) − 1 ≈ 7,69% ao ano.

## Câmbio

O Brasil adota **câmbio flutuante**, com intervenções ocasionais do BC. A desvalorização do real tende a encarecer importados e pressionar a inflação; a valorização barateia importados, mas pode prejudicar exportadores. Reservas internacionais funcionam como seguro contra choques.

## Independência do Banco Central

A **Lei Complementar 179/2021** estabeleceu **autonomia formal** do BC: mandatos fixos de quatro anos para presidente e diretores, não coincidentes com o do Presidente da República, com hipóteses restritas de exoneração.

- **Argumentos a favor:** reduz o risco de uso da política monetária por motivos eleitorais, fortalece a credibilidade e ajuda a ancorar expectativas.
- **Críticas e ressalvas:** preocupações com a prestação de contas democrática e com a distância entre decisões técnicas e efeitos sociais; defesa de metas que considerem também o emprego (mandato duplo, como no Fed).

A literatura empírica sugere que a credibilidade pode reduzir o custo da desinflação, mas os resultados dependem do contexto institucional.

## Leitura de comunicados

O Copom publica **atas e comunicados**; neles se encontram a avaliação do cenário, os riscos e a decisão. Ler a fonte primária evita distorções em manchetes.`,
              practice: 'Leia o último comunicado do Copom no site do Banco Central. Anote a decisão sobre a Selic, a meta de inflação vigente e dois riscos citados. Depois escreva, em três linhas, como um economista keynesiano e um monetarista poderiam interpretar a decisão.',
              summary: 'O BC executa a política monetária; o CMN fixa a meta de inflação (IPCA) desde 1999; o Copom define a Selic. Juros afetam a inflação com defasagem. A autonomia do BC (LC 179/2021) busca credibilidade, mas suscita debates sobre prestação de contas.',
              references: [refs.bcb, refs.ibge, refs.lc179],
              exercises: [
                mc('Quem fixa a meta de inflação no Brasil?', ['O Copom', 'O Conselho Monetário Nacional', 'O Senado', 'O IBGE'], 1, 'O CMN fixa a meta; o BC busca cumpri-la e o IBGE mede o IPCA.'),
                num('Juro nominal de 12% ao ano e inflação de 4% ao ano. Qual o juro real aproximado em % ao ano (duas casas decimais)?', 7.69, 'Juro real = (1,12 ÷ 1,04) − 1 ≈ 0,0769, ou 7,69%.', 0.05),
                tf('A taxa Selic é definida pelo Copom, do Banco Central.', true, 'Verdadeiro. O Copom define a meta para a Selic nas reuniões periódicas.'),
                open('Explique por que uma alta dos juros pode reduzir a inflação e cite uma situação em que esse efeito pode ser limitado.', ['Explica canais de transmissão (crédito, consumo, expectativas)', 'Menciona defasagem', 'Cita limitação (choque de oferta, câmbio)', 'Evita posições partidárias'], 'Juros mais altos encarecem o crédito e reduzem consumo e investimento, o que diminui a pressão de demanda e ajuda a ancorar expectativas, com defasagem. O efeito pode ser limitado quando a inflação vem de choques de oferta (como alimentos ou energia) ou de depreciação cambial forte, que o juro controla apenas parcialmente.', 'open_response'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Desigualdade, comércio e avaliação de políticas',
      description: 'Proteção social, comércio, regulação e evidências.',
      modules: [
        {
          slug: 'pol5-social-comercio',
          title: 'Proteção social, comércio, regulação e evidências',
          lessons: [
            lesson({
              slug: 'pol5-desigualdade',
              title: 'Desigualdade, pobreza e proteção social',
              minutes: 15,
              objectives: ['Interpretar o índice de Gini e outros indicadores', 'Descrever instrumentos de proteção social', 'Apresentar debates sobre focalização e universalização'],
              content: `
## Medindo desigualdade e pobreza

- **Índice de Gini:** vai de 0 (igualdade perfeita) a 1 (desigualdade máxima). No Brasil, o Gini da renda domiciliar per capita tem ficado em torno de **0,5** nos últimos anos, segundo o IBGE, entre os mais altos do mundo; consulte a série atualizada.
- **Razão entre quantis:** compara a renda dos 10% mais ricos com a dos 40% mais pobres, por exemplo.
- **Linhas de pobreza:** definições variam (Banco Mundial, programas nacionais); sempre cite o critério.
- **Mobilidade social:** chance de filhos ascenderem em relação à renda dos pais.

Desigualdade de **renda** não é igual à de **riqueza** nem à de **oportunidades**; cada medida responde a uma pergunta diferente. **Piketty** (*O Capital no Século XXI*) discute a concentração de riqueza; **Atkinson** propõe medidas de política para reduzir desigualdade.

## Instrumentos de proteção social

- **Previdência social:** aposentadorias e pensões (regime geral e regimes próprios). A reforma de 2019 (EC 103/2019) alterou idades mínimas e regras de cálculo.
- **Assistência social:** benefícios como o **Benefício de Prestação Continuada (BPC)** e programas de **transferência condicionada de renda**, como o **Bolsa Família** (criado em 2003).
- **Serviços universais:** **SUS** (saúde) e **educação pública**.
- **Seguro-desemprego, FGTS e salário mínimo.**

## Debates

- **Focalização × universalização:** programas focalizados direcionam recursos aos mais pobres (maior eficiência por real gasto, mas risco de erros de inclusão e exclusão e de baixo apoio político); programas universais atingem todos (mais apoio político e simplicidade, mas custo maior).
- **Incentivos ao trabalho:** estudos avaliam se transferências reduzem a oferta de trabalho; no caso das transferências condicionadas, grande parte das evidências internacionais aponta efeitos pequenos, com benefícios em saúde e educação das crianças, embora os resultados variem por contexto e desenho.
- **Redistribuição × crescimento:** há quem defenda que a redistribuição reduz incentivos; outros, que investimentos em capital humano e proteção social ampliam o crescimento de longo prazo.
- **Sistema tributário e gasto:** a desigualdade final depende de **quem paga** e de **quem recebe**.

## Evidências e honestidade intelectual

Programas sociais são avaliados com dados administrativos, pesquisas e experimentos (como os estudos premiados com o **Nobel de Economia de 2019**: **Banerjee, Duflo e Kremer**). Ao ler uma afirmação sobre o efeito de um programa, pergunte: **comparado a quê? em que período? com qual critério?**`,
              practice: 'Escolha um programa social e escreva uma ficha: objetivo, público, instrumento, financiamento, indicador de sucesso e uma evidência (estudo ou dado oficial) sobre seus resultados. Aponte uma limitação da evidência.',
              summary: 'Desigualdade se mede por vários indicadores (Gini, quantis); renda, riqueza e oportunidades são diferentes. A proteção social combina previdência, assistência e serviços universais. Focalização, incentivos e redistribuição geram debates que dependem de evidências.',
              references: [refs.ibge, refs.piketty, refs.atkinson, refs.banerjee],
              exercises: [
                mc('O que significa um índice de Gini igual a 0?', ['Desigualdade máxima', 'Igualdade perfeita de renda', 'Pobreza extrema', 'Inflação zero'], 1, 'O Gini varia de 0 (igualdade perfeita) a 1 (desigualdade máxima).'),
                mc('O Bolsa Família é um exemplo de qual tipo de política?', ['Transferência condicionada de renda', 'Política monetária', 'Privatização', 'Tarifa de importação'], 0, 'É um programa de transferência de renda com condicionalidades em saúde e educação.'),
                tf('Desigualdade de renda e desigualdade de riqueza são a mesma coisa e se medem do mesmo jeito.', false, 'Falso. Renda é fluxo (ganhos em um período); riqueza é estoque (patrimônio). Seus padrões e medições diferem.'),
                open('Apresente os argumentos a favor de políticas sociais focalizadas e de políticas universais, e uma evidência que ajudaria a escolher entre elas.', ['Explica a lógica da focalização', 'Explica a lógica da universalização', 'Indica evidência verificável (custo, cobertura, erros de inclusão)', 'Não escolhe lado por ideologia'], 'Focalização concentra recursos nos mais pobres e tende a ter menor custo por resultado; porém sofre erros de inclusão e exclusão e pode ter menos apoio político. Universalização atinge todos, simplifica e costuma ter apoio amplo, mas custa mais. Evidências úteis: cobertura efetiva dos mais pobres, custo por beneficiário, estabilidade política do programa e resultados medidos em saúde, renda e educação.', 'case_study'),
              ],
            }),
            lesson({
              slug: 'pol5-comercio-regulacao',
              title: 'Comércio, regulação, estatais e avaliação de políticas públicas',
              minutes: 17,
              objectives: ['Explicar vantagens comparativas e debates sobre protecionismo', 'Descrever agências reguladoras, privatizações e concessões', 'Aplicar critérios para avaliar uma política pública'],
              content: `
## Comércio internacional

**David Ricardo** (1817) formulou a **vantagem comparativa**: mesmo um país que produz tudo com menos eficiência pode ganhar ao se especializar no que tem menor custo de oportunidade e trocar. A evidência indica que o comércio tende a **elevar a renda média**, mas pode gerar **perdedores** localizados, o que exige políticas de transição (requalificação, proteção social).

### Debate sobre proteção

- **Defesa de maior abertura:** concorrência, acesso a insumos e tecnologia, preços menores.
- **Defesa de proteção seletiva:** a tese da **indústria nascente** (Alexander Hamilton, Friedrich List), o **desenvolvimentismo** latino-americano (**substituição de importações**, Prebisch) e razões estratégicas. Críticos apontam que proteção prolongada gera ineficiência e rent-seeking; defensores apontam que países hoje desenvolvidos usaram proteção em fases de industrialização.
- A experiência brasileira inclui fases de **substituição de importações** (décadas de 1950–1980) e de **abertura** (anos 1990); o **Mercosul** (1991) e a **OMC** (1995) fazem parte desse contexto.

## Regulação, concessões e estatais

- **Agências reguladoras** (Anatel, ANEEL, ANP, ANS, entre outras) surgiram nos anos 1990 para regular setores com serviços públicos e infraestruturas concedidas. Seus riscos incluem **captura** e instabilidade de regras; defende-se que tenham autonomia técnica e prestação de contas.
- **Privatizações:** o **Programa Nacional de Desestatização** (1990) deu base à venda de empresas estatais nos anos 1990; **concessões** transferem a exploração de serviços (rodovias, aeroportos) à iniciativa privada, com contratos e fiscalização.
- **Empresas estatais:** a **Lei das Estatais** (Lei 13.303/2016) estabelece regras de governança e transparência. Argumentos a favor de empresas públicas incluem serviços estratégicos e universalização; críticas citam captura política, ineficiência e custos fiscais.

Nem **estatal** nem **privado** garantem, por si, bons resultados: **concorrência, regulação, governança e transparência** importam.

## Como avaliar uma política pública

Use um roteiro simples:

1. **Problema:** qual é, quantos afeta, há dados?
2. **Teoria da mudança:** por que esta ação deveria resolver o problema?
3. **Alternativas:** quais outras opções existiriam e a que custo?
4. **Custos e benefícios:** diretos e indiretos, quem paga e quem ganha.
5. **Indicadores e metas:** como medir sucesso antes e depois?
6. **Evidência causal:** há **grupo de comparação** (experimentos, quase-experimentos)? Correlação não é causa.
7. **Efeitos colaterais e riscos:** incentivos perversos, captura, desigualdade.
8. **Revisão:** o que levaria a **mudar de ideia**?

### Cuidado com falácias

- **Post hoc:** «depois disso, logo por causa disso».
- **Cherry-picking:** escolher os dados que confirmam a tese.
- **Efeito de um único indicador:** avaliar o todo por um só número.
- **Confundir intenção com resultado.**

Instituições como o **IPEA**, o **IBGE**, o **Tesouro**, tribunais de contas e universidades publicam avaliações e dados que ajudam a verificar afirmações.`,
              practice: 'Escolha uma política pública que você conhece e preencha o roteiro de oito perguntas. Marque quais respostas você consegue sustentar com dado oficial e quais ainda dependem de pesquisa.',
              summary: 'Vantagens comparativas sustentam o ganho do comércio, com perdedores que exigem políticas de transição; protecionismo seletivo e abertura têm defensores e críticos. Agências, concessões e estatais exigem governança. Avaliar política pública exige problema, teoria, custos, indicadores e evidência causal.',
              references: [refs.ricardo, refs.prebisch, refs.ipea, refs.banerjee],
              exercises: [
                mc('O que afirma a teoria das vantagens comparativas de Ricardo?', ['Cada país deve produzir tudo internamente', 'Países ganham ao se especializar onde têm menor custo de oportunidade e comerciar', 'O comércio só beneficia exportadores', 'O comércio prejudica todos os países'], 1, 'A especialização conforme o menor custo de oportunidade gera ganhos de troca, ainda que com perdedores locais.'),
                mc('Qual argumento sustenta a proteção temporária a setores em início de desenvolvimento?', ['Vantagem absoluta', 'Indústria nascente', 'Equivalência ricardiana', 'Curva de Laffer'], 1, 'A tese da indústria nascente defende proteção temporária até que o setor ganhe escala e competitividade.'),
                tf('Para avaliar o efeito causal de uma política, basta observar que um indicador melhorou depois dela.', false, 'Falso. É preciso um grupo de comparação ou desenho que isole o efeito; caso contrário confunde-se correlação com causa (falácia post hoc).'),
                open('Escolha uma política pública e aplique o roteiro de avaliação (problema, alternativas, custos e benefícios, indicadores, evidência causal), apontando duas limitações das evidências disponíveis.', ['Define o problema e a teoria da mudança', 'Compara com alternativas', 'Indica indicadores e fontes', 'Aponta limitações'], 'Exemplo com programa de merenda escolar: problema é a insegurança alimentar e o baixo desempenho; a teoria é que alimentação adequada aumenta frequência e aprendizagem; alternativas incluem transferência de renda; custos incluem compra e logística; indicadores são frequência, nutrição e notas; evidências vêm de avaliações com grupos de comparação; limitações incluem diferenças regionais e dificuldade de isolar o efeito de outros programas.', 'case_study'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n5-economia-e-estado',
    title: 'Avaliação final — Economia, Estado e políticas públicas',
    passingScore: 0.7,
    questions: [
      mc('Qual é um exemplo de falha de mercado?', ['Externalidade negativa, como a poluição', 'Cobrança de impostos', 'Concurso público', 'Câmbio flutuante'], 0, 'Externalidades são custos ou benefícios que recaem sobre terceiros.'),
      mc('Qual dessas é uma função do Estado segundo Musgrave?', ['Estabilizadora', 'Eleitoral', 'Esportiva', 'Cartorial'], 0, 'As funções são alocativa, distributiva e estabilizadora.'),
      num('Um imposto de 10% incide apenas sobre a parte da renda que excede R$ 2.000. Qual o imposto, em reais, para uma renda de R$ 4.000?', 200, 'Base = 4.000 − 2.000 = 2.000; 10% = R$ 200.'),
      mc('Que índice de preços é usado como referência para a meta de inflação no Brasil?', ['IPCA', 'Selic', 'PIB', 'Índice de Gini'], 0, 'A meta é medida pelo IPCA, calculado pelo IBGE; o Banco Central busca cumpri-la dentro do intervalo de tolerância.'),
      tf('O índice de Gini igual a 1 indica igualdade perfeita de renda.', false, 'Falso. Gini 1 indica desigualdade máxima; 0 indica igualdade perfeita.'),
      mc('O que a «falácia post hoc» faz?', ['Confunde sucessão temporal com causalidade', 'Evita qualquer comparação', 'Usa apenas dados oficiais', 'Mede desigualdade'], 0, '«Depois disso, logo por causa disso» ignora outras explicações possíveis.'),
      tf('Privatizar ou manter uma empresa estatal garante, por si, bons resultados; governança, concorrência e regulação não importam.', false, 'Falso. Governança, concorrência, regulação e transparência influenciam os resultados em ambos os casos.'),
      mc('Qual norma criou a autonomia formal do Banco Central do Brasil?', ['Lei Complementar 179/2021', 'Emenda Constitucional 95/2016', 'Lei 13.303/2016', 'Lei 12.527/2011'], 0, 'A LC 179/2021 estabeleceu mandatos fixos e autonomia formal ao BC.'),
    ],
  },
};
