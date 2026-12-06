import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf } from '../helpers';

const refs = {
  weber: ref('Weber, M. — A Política como Vocação (1919)'),
  tilly: ref('Tilly, C. — Coerção, Capital e Estados Europeus (Edusp)'),
  mann: ref('Mann, M. — The Autonomous Power of the State (European Journal of Sociology, 1984)'),
  evans: ref('Evans, P. — Embedded Autonomy: States and Industrial Transformation (Princeton University Press)'),
  gramsci: ref('Gramsci, A. — Cadernos do Cárcere (Civilização Brasileira)'),
  hobbes: ref('Hobbes, T. — Leviatã (1651)'),
  rousseau: ref('Rousseau, J.-J. — Do Contrato Social (1762)'),
  schumpeter: ref('Schumpeter, J. — Capitalismo, Socialismo e Democracia (Unesp)'),
  dahl: ref('Dahl, R. — Poliarquia: Participação e Oposição (Edusp)'),
  przeworski: ref('Przeworski, A. — Democracy and the Market (Cambridge University Press)'),
  lijphart: ref('Lijphart, A. — Modelos de Democracia (Civilização Brasileira)'),
  habermas: ref('Habermas, J. — Direito e Democracia: entre facticidade e validade (Tempo Brasileiro)'),
  pateman: ref('Pateman, C. — Participation and Democratic Theory (Cambridge University Press)'),
  hall: ref('Hall, P.; Taylor, R. — As três versões do neo-institucionalismo (Lua Nova, 2003)'),
  pierson: ref('Pierson, P. — Increasing Returns, Path Dependence, and the Study of Politics (American Political Science Review, 2000)'),
  ostrom: ref('Ostrom, E. — Governing the Commons (Cambridge University Press)'),
  acemoglu: ref('Acemoglu, D.; Robinson, J. — Por que as Nações Fracassam (Elsevier)'),
  duverger: ref('Duverger, M. — Os Partidos Políticos (Zahar)'),
  laakso: ref('Laakso, M.; Taagepera, R. — Effective Number of Parties (Comparative Political Studies, 1979)'),
  sartori: ref('Sartori, G. — Partidos e Sistemas Partidários (Zahar)'),
  linz: ref('Linz, J. — The Perils of Presidentialism (Journal of Democracy, 1990)'),
  cheibub: ref('Cheibub, J. A. — Presidentialism, Parliamentarism, and Democracy (Cambridge University Press)'),
  rawls: ref('Rawls, J. — Uma Teoria da Justiça (Martins Fontes)'),
  nozick: ref('Nozick, R. — Anarquia, Estado e Utopia (Zahar)'),
  sandel: ref('Sandel, M. — O Liberalismo e os Limites da Justiça (Fundação Calouste Gulbenkian)'),
  berlin: ref('Berlin, I. — Dois Conceitos de Liberdade (1958)'),
  sen: ref('Sen, A. — Desenvolvimento como Liberdade (Companhia das Letras)'),
  fraser: ref('Fraser, N.; Honneth, A. — Redistribuição ou Reconhecimento? (Verso)'),
  young: ref('Young, I. M. — Justice and the Politics of Difference (Princeton University Press)'),
  pettit: ref('Pettit, P. — Republicanismo: uma teoria sobre a liberdade e o governo (Loyola)'),
  bresser: ref('Brasil — Plano Diretor da Reforma do Aparelho do Estado (1995)'),
  lipsky: ref('Lipsky, M. — Street-Level Bureaucracy (Russell Sage Foundation)'),
  odonnell: ref('O’Donnell, G. — Accountability horizontal e novas poliarquias (Lua Nova, 1998)'),
  licitacoes: ref('Lei nº 14.133/2021 — Nova Lei de Licitações e Contratos', 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm'),
  anticorrupcao: ref('Lei nº 12.846/2013 — Lei Anticorrupção', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm'),
  improbidade: ref('Lei nº 8.429/1992 — Improbidade administrativa (alterada pela Lei nº 14.230/2021)', 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm'),
  kelsen: ref('Kelsen, H. — Jurisdição Constitucional (Martins Fontes)'),
  bickel: ref('Bickel, A. — The Least Dangerous Branch (Yale University Press)'),
  alexy: ref('Alexy, R. — Teoria dos Direitos Fundamentais (Malheiros)'),
  dworkin: ref('Dworkin, R. — Levando os Direitos a Sério (Martins Fontes)'),
  landau: ref('Landau, D. — Abusive Constitutionalism (UC Davis Law Review, 2013)'),
  cf88: ref('Constituição Federal de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
  stf: ref('Supremo Tribunal Federal — Pesquisa de jurisprudência', 'https://portal.stf.jus.br'),
  king: ref('King, G.; Keohane, R.; Verba, S. — Designing Social Inquiry (Princeton University Press)'),
  brady: ref('Brady, H.; Collier, D. (orgs.) — Rethinking Social Inquiry (Rowman & Littlefield)'),
  george: ref('George, A.; Bennett, A. — Case Studies and Theory Development in the Social Sciences (MIT Press)'),
  lijphart71: ref('Lijphart, A. — Comparative Politics and the Comparative Method (American Political Science Review, 1971)'),
  cns510: ref('Resolução CNS nº 510/2016 — Pesquisas em Ciências Humanas e Sociais', 'https://conselho.saude.gov.br/resolucoes/2016/Reso510.pdf'),
};

export const polN8Avancado: Course = {
  slug: 'pol-n8-ciencia-politica-avancada',
  academy: 'politics',
  title: 'Ciência política avançada',
  description: 'Nível de aprofundamento: teorias do Estado e da democracia, institucionalismo, sistemas eleitorais e partidários comparados, teoria política contemporânea, administração pública e accountability, direito constitucional avançado e métodos de pesquisa, com leitura de autores e projeto final.',
  syllabus: 'Teorias do Estado; teoria democrática; institucionalismos; sistemas eleitorais, partidários e de governo comparados; teoria política contemporânea (justiça, liberdade, reconhecimento); administração pública, governança e integridade; constitucionalismo e jurisdição constitucional; métodos de pesquisa e projeto final.',
  objectives: [
    'Comparar teorias do Estado e da democracia a partir de fontes primárias',
    'Aplicar os três institucionalismos a um mesmo problema',
    'Calcular e interpretar indicadores como o número efetivo de partidos',
    'Debater teorias de justiça e liberdade apresentando o melhor argumento de cada uma',
    'Desenhar uma pesquisa com pergunta, hipótese, método, limites e ética',
  ],
  difficulty: 'advanced',
  levelCode: 'N8',
  order: 8,
  units: [
    {
      title: 'Teorias do Estado, da democracia e das instituições',
      description: 'Autores e conceitos centrais da ciência política.',
      modules: [
        {
          slug: 'pol8-estado-democracia',
          title: 'Estado e democracia',
          lessons: [
            lesson({
              slug: 'pol8-teorias-estado',
              title: 'Teorias do Estado: contrato, força legítima, classe, pluralismo e capacidades',
              minutes: 20,
              objectives: ['Comparar teorias contratualistas, weberiana, marxista, pluralista e de capacidades estatais', 'Distinguir poder despótico e poder infraestrutural', 'Aplicar as teorias a um caso'],
              content: `
## A pergunta de fundo

**O que é o Estado e por que o obedecemos?** As respostas variam conforme o enfoque: justificar a autoridade, descrever como ela funciona, explicar a quem serve e medir sua capacidade.

## Contratualismo

- **Hobbes** (*Leviatã*, 1651): no estado de natureza, a vida seria «solitária, pobre, sórdida, brutal e curta»; os indivíduos transferem poder a um soberano para obter segurança.
- **Locke** (1689): o contrato protege direitos naturais (vida, liberdade, propriedade); o governo é limitado e pode ser resistido se os violar.
- **Rousseau** (*Do Contrato Social*, 1762): legitimidade vem da **vontade geral** de cidadãos que obedecem a leis que eles mesmos fazem.

O contratualismo é uma **ferramenta de justificação**, não uma narrativa histórica.

## Weber: monopólio da força legítima

**Max Weber** (*A Política como Vocação*, 1919) define o Estado como a comunidade humana que reivindica, com êxito, **o monopólio do uso legítimo da força física** em um território. Distingue três tipos de **dominação legítima**: **tradicional**, **carismática** e **racional-legal**. O Estado moderno se apoia sobretudo na última, com burocracia e leis impessoais.

## Marxismo e crítica

Para **Marx e Engels**, o Estado capitalista tende a refletir os interesses da classe dominante. Desenvolvimentos posteriores: **Gramsci** (*Cadernos do Cárcere*) enfatiza a **hegemonia**, isto é, a direção intelectual e moral exercida pelas classes dominantes por meio de instituições da sociedade civil, além da coerção; teóricos do Estado como «relativamente autônomo» (Poulantzas) discutem seu papel na organização do capitalismo. Críticos apontam que o enfoque pode subestimar a autonomia do Estado e o peso de outros conflitos (religião, etnia, território).

## Pluralismo

**Robert Dahl** (*Who Governs?*, 1961), em estudo de New Haven, concluiu que o poder era **disperso entre grupos** que prevaleciam em questões diferentes. O **pluralismo** vê o Estado como arena de competição entre grupos de interesse. Críticos (neocorporativistas, elitistas) lembram que nem todos os grupos têm os mesmos recursos e que algumas questões **nem entram** na agenda.

## Capacidades estatais

- **Charles Tilly**: «a guerra fez o Estado e o Estado fez a guerra». A competição militar levou à criação de impostos, burocracias e exércitos permanentes na Europa.
- **Michael Mann** distingue **poder despótico** (capacidade da elite estatal de agir sem negociar com a sociedade) e **poder infraestrutural** (capacidade de **penetrar o território** e implementar decisões: arrecadar, registrar, prover serviços). Estados democráticos fortes tendem a ter alto poder infraestrutural e baixo poder despótico.
- **Peter Evans**: **autonomia inserida**: burocracias coesas e com vínculos com a sociedade e o setor produtivo promovem desenvolvimento; autonomia sem inserção leva ao isolamento, e inserção sem autonomia, à captura.

## Aplicação: um mesmo caso por quatro lentes

Considere a criação de um sistema nacional de saúde. A lente **contratualista** pergunta sobre o dever do Estado perante cidadãos; a **weberiana**, sobre a burocracia que o administra; a **marxista**, sobre quem se beneficia e quem financia; a **pluralista**, sobre grupos que disputam recursos; a de **capacidades**, sobre a possibilidade real de chegar a todo o território.

## Cuidados

Teorias são **modelos**: iluminam aspectos e escondem outros. Compare-as, teste-as com evidências e evite aplicar uma só a todos os casos.`,
              practice: 'Escolha um Estado e um período (por exemplo, Brasil nos anos 1930 ou Coreia do Sul nos anos 1960). Descreva em um parágrafo cada: o que a teoria de Weber, a de Mann (poder infraestrutural) e a de Evans permitiriam dizer sobre a capacidade desse Estado, e que evidência você buscaria.',
              summary: 'Contratualismo justifica a autoridade; Weber a define pelo monopólio da força legítima; o marxismo enfatiza a relação com classes e hegemonia; o pluralismo, a competição entre grupos; Tilly, Mann e Evans, a formação e a capacidade do Estado. Cada teoria ilumina aspectos distintos.',
              references: [refs.hobbes, refs.rousseau, refs.weber, refs.gramsci, refs.dahl, refs.tilly, refs.mann, refs.evans],
              exercises: [
                mc('Como Weber define o Estado?', ['Pelo monopólio do uso legítimo da força física em um território', 'Pela existência de eleições livres', 'Pelo mercado', 'Pela religião oficial'], 0, 'A definição está em A Política como Vocação (1919).'),
                mc('O que Michael Mann chama de poder infraestrutural?', ['A capacidade de o Estado penetrar o território e implementar decisões', 'A capacidade de agir sem consultar ninguém', 'O orçamento militar', 'A rede elétrica nacional'], 0, 'Distingue-se do poder despótico, que é a capacidade de agir sem negociar com a sociedade.'),
                tf('Para Evans, autonomia sem vínculos com a sociedade e o setor produtivo é sempre a melhor combinação para promover desenvolvimento.', false, 'Falso. Evans defende a «autonomia inserida»: coesão burocrática combinada com vínculos que permitem informação e colaboração.'),
                match('Associe o autor à ideia:', [['Gramsci', 'Hegemonia'], ['Tilly', 'A guerra fez o Estado'], ['Dahl', 'Pluralismo e poder disperso']], 'Cada autor é referência de uma teoria diferente do Estado.'),
              ],
            }),
            lesson({
              slug: 'pol8-teoria-democratica',
              title: 'Teoria democrática: competição, poliarquia, deliberação e modelos de democracia',
              minutes: 20,
              objectives: ['Comparar concepções procedimental, poliárquica, deliberativa e participativa', 'Distinguir democracia majoritária e consensual em Lijphart', 'Avaliar a qualidade de uma democracia com critérios explícitos'],
              content: `
## Democracia: um conceito disputado

Concordamos que democracia é «governo do povo», mas divergimos sobre **o que isso exige**: eleições competitivas? participação ampla? deliberação? igualdade social? Eis as principais concepções.

### Concepção procedimental (competitiva)

**Joseph Schumpeter** (*Capitalismo, Socialismo e Democracia*, 1942) define democracia como o **arranjo institucional em que indivíduos adquirem poder de decidir por meio da luta competitiva pelo voto**. O povo escolhe governantes e pode destituí-los; não governa diretamente. **Adam Przeworski** resume: democracia é um sistema em que **partidos perdem eleições**, isto é, a **incerteza institucionalizada** de resultados com **regras aceitas**. Críticos: a definição pode ser «mínima» demais.

### Poliarquia (Dahl)

**Robert Dahl** (*Poliarquia*, 1971) usa duas dimensões: **contestação pública** (liberdade de oposição) e **inclusão/participação**. Lista condições institucionais: funcionários eleitos, eleições livres e justas, sufrágio inclusivo, direito de concorrer, liberdade de expressão, **fontes alternativas de informação**, liberdade de associação. Poliarquias são regimes reais **próximos** do ideal democrático.

### Democracia participativa

**Carole Pateman** (1970) argumenta que a participação em diferentes esferas (trabalho, comunidade) **educa** cidadãos e fortalece a democracia. Experiências como **orçamentos participativos** e **conselhos** são estudadas empiricamente, com resultados variados e dependentes de desenho institucional e vontade política.

### Democracia deliberativa

**Habermas** e outros propõem que a legitimidade vem da **troca pública de razões** entre cidadãos livres e iguais, e não só da agregação de preferências. Assembleias de cidadãos sorteados (minipúblicos) são experiências concretas. Críticas: exigem tempo e informação, e podem favorecer quem tem mais capital cultural; defensores respondem com desenhos institucionais que mitigam essas assimetrias.

### Agonismo

**Chantal Mouffe** sustenta que o conflito político é **inevitável**: a democracia deve transformar **antagonismo** (inimigos) em **agonismo** (adversários que respeitam as regras comuns).

## Padrões de democracia (Lijphart)

**Arend Lijphart** (*Modelos de Democracia*) compara democracias em duas dimensões:

- **Modelo majoritário:** poder concentrado na maioria (governos de partido único, sistema distrital, executivo dominante).
- **Modelo consensual:** poder compartilhado (coalizões, proporcionalidade, federalismo, bancos centrais independentes).

Em sociedades **muito divididas** (étnica, religiosa), o **consociativismo** busca estabilidade por meio de grandes coalizões, vetos mútuos e autonomia de segmentos. Lijphart argumenta que democracias consensuais tendem a ter melhor desempenho em representação inclusiva, embora haja debate sobre eficiência e responsabilização.

## Qualidade da democracia

Indicadores usados em pesquisa: **liberdades civis e políticas**, **estado de direito**, **competição eleitoral**, **participação**, **responsividade**, **prestação de contas** e **igualdade política**. Cada índice faz escolhas metodológicas; sempre cite a fonte e o critério.

## Democracia e desigualdade

Debate persistente: a democracia reduz desigualdades? Há evidência de efeito em alguns contextos (expansão de serviços públicos), mas também de **captura** por grupos com mais recursos. **Amartya Sen** sustenta que a democracia tem **valor intrínseco, instrumental e construtivo** (permite debater e formar valores), e menciona a relação entre liberdade de imprensa e prevenção de fomes.`,
              practice: 'Escolha duas democracias (por exemplo, Reino Unido e Suíça, ou Brasil e Alemanha) e classifique cada uma nas dimensões majoritária/consensual com três indicadores observáveis (sistema eleitoral, número de partidos, federalismo). Registre as fontes.',
              summary: 'Há concepções procedimental, poliárquica, participativa, deliberativa e agonista de democracia, cada uma com críticas. Lijphart distingue modelos majoritário e consensual. A qualidade da democracia se avalia por critérios explícitos, com fontes e metodologia.',
              references: [refs.schumpeter, refs.dahl, refs.przeworski, refs.pateman, refs.habermas, refs.lijphart, refs.sen],
              exercises: [
                mc('Como Przeworski resume a democracia?', ['Sistema em que partidos perdem eleições', 'Regime sem oposição', 'Governo de especialistas', 'Poder do mais forte'], 0, 'A incerteza institucionalizada dos resultados é traço central.'),
                mc('Quais são as duas dimensões da poliarquia de Dahl?', ['Contestação pública e inclusão/participação', 'Liberdade e propriedade', 'Federalismo e unitarismo', 'Direita e esquerda'], 0, 'Poliarquias combinam alta contestação e ampla participação.'),
                tf('Para Lijphart, o modelo consensual de democracia concentra o poder na maioria governante.', false, 'Falso. O modelo consensual compartilha o poder (coalizões, proporcionalidade, federalismo); o majoritário o concentra.'),
                open('Compare a concepção procedimental (Schumpeter/Przeworski) e a deliberativa (Habermas): o que cada uma enfatiza, qual crítica recebe e que evidência ajudaria a avaliá-las.', ['Descreve cada concepção fielmente', 'Apresenta uma crítica a cada uma', 'Indica evidência empírica possível', 'Mantém neutralidade'], 'A concepção procedimental enfatiza eleições competitivas e a possibilidade de remover governantes; é criticada como minimalista. A deliberativa enfatiza a troca pública de razões como fonte de legitimidade; é criticada por exigir tempo e informação e poder reproduzir desigualdades. Evidências: pesquisas sobre minipúblicos, qualidade da participação e efeitos sobre decisões e confiança, além da comparação entre países com diferentes desenhos institucionais.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol8-instituicoes-sistemas',
          title: 'Instituições e sistemas comparados',
          lessons: [
            lesson({
              slug: 'pol8-institucionalismos',
              title: 'Institucionalismos: histórico, de escolha racional e sociológico',
              minutes: 18,
              objectives: ['Explicar os três novos institucionalismos', 'Aplicar conceitos como dependência de trajetória e conjunturas críticas', 'Distinguir instituições inclusivas e extrativas'],
              content: `
## O que são instituições

**Instituições** são regras, formais e informais, que estruturam a interação social e política (**Douglass North**: «regras do jogo»). Incluem constituições, leis eleitorais, regras partidárias, costumes e normas. Explicam por que escolhas individuais agregam resultados coletivos.

## Os três novos institucionalismos (Hall e Taylor)

### 1. Institucionalismo histórico

Enfatiza o **tempo** e as **trajetórias**. Conceitos:

- **Dependência de trajetória (*path dependence*):** escolhas iniciais criam **retornos crescentes**, tornando mudanças futuras mais custosas (**Paul Pierson**, 2000). Exemplo: sistemas de previdência criados em um período condicionam reformas posteriores.
- **Conjunturas críticas:** momentos em que escolhas têm efeitos duradouros (como pós-guerras ou crises).
- **Mudança gradual:** instituições podem mudar por **conversão**, **camadas** e **deriva** sem ruptura formal.

### 2. Institucionalismo da escolha racional

Atores com **preferências** buscam maximizar benefícios sob **regras**; instituições reduzem custos de transação e resolvem problemas de ação coletiva. Instrumentos: teoria dos jogos, **atores com poder de veto** (Tsebelis), modelos de agenda. **Elinor Ostrom** (*Governing the Commons*, 1990, Nobel de 2009) mostrou, com estudos de caso, que comunidades podem gerir recursos comuns **sem** privatização nem controle estatal, quando há regras claras, monitoramento, sanções graduais e participação dos usuários.

### 3. Institucionalismo sociológico

Instituições incluem **normas, símbolos e esquemas cognitivos**; atores seguem a **lógica da adequação** (o que é apropriado nesta situação?), não apenas a lógica de consequências. Explica **isomorfismo institucional** (organizações tendem a se parecer por imitação e pressão normativa).

## Instituições inclusivas e extrativas

**Acemoglu e Robinson** (*Por que as Nações Fracassam*, 2012) defendem que instituições **inclusivas** (direitos de propriedade amplos, Estado de Direito, concorrência política) favorecem prosperidade, enquanto as **extrativas** concentram poder e riqueza em poucos. Há críticas sobre simplificação histórica e dificuldade de testar a causalidade, mas o trabalho estimulou ampla pesquisa.

## Mudança institucional

Fatores: **crises**, **choques externos**, **empreendedores institucionais**, **coalizões reformistas**, **aprendizado** e **mudança de ideias**. A literatura discute por que instituições formais iguais produzem resultados diferentes: **instituições informais**, **capacidades** e **contexto** importam.

## Aplicando às três lentes: a reforma da previdência

- **Histórico:** o desenho anterior condicionou os custos e as resistências à reforma.
- **Escolha racional:** quais atores têm veto e quais ganham ou perdem em cada proposta?
- **Sociológico:** que normas e expectativas de aposentadoria moldaram a percepção de justiça?

Cada lente produz perguntas diferentes e evidências diferentes.`,
              practice: 'Escolha uma instituição brasileira (por exemplo, o voto obrigatório, o Supremo, o SUS). Escreva uma pergunta de pesquisa para cada um dos três institucionalismos e indique que fontes ou dados usaria.',
              summary: 'O institucionalismo histórico destaca trajetória, conjunturas críticas e mudança gradual; o de escolha racional, incentivos, vetos e ação coletiva (Ostrom); o sociológico, normas e lógica da adequação. Acemoglu e Robinson contrastam instituições inclusivas e extrativas.',
              references: [refs.hall, refs.pierson, refs.ostrom, refs.acemoglu],
              exercises: [
                mc('O que é dependência de trajetória (path dependence)?', ['Escolhas iniciais criam retornos crescentes e tornam a mudança posterior mais custosa', 'A obrigatoriedade de seguir sempre a lei', 'A impossibilidade de reformas', 'A simples passagem do tempo'], 0, 'A ideia é de Pierson (2000) e relaciona-se a custos de mudar de trajetória.'),
                mc('O que Elinor Ostrom mostrou sobre recursos comuns?', ['Que só podem ser geridos por privatização', 'Que só podem ser geridos pelo Estado', 'Que comunidades podem geri-los com regras claras, monitoramento e sanções graduais', 'Que não podem ser geridos'], 2, 'Seus estudos de caso mostraram arranjos autogeridos bem-sucedidos.'),
                tf('Instituições se limitam a regras formais escritas em leis.', false, 'Falso. Incluem também normas, costumes e práticas informais.'),
                open('Aplique dois institucionalismos (por exemplo, histórico e de escolha racional) a um caso de reforma de uma instituição e diga que pergunta cada um priorizaria.', ['Descreve o caso', 'Aplica corretamente os dois enfoques', 'Formula perguntas diferentes para cada um', 'Aponta evidências possíveis'], 'No caso de uma reforma eleitoral, o enfoque histórico perguntaria como o desenho anterior e a conjuntura em que foi criado condicionaram as opções atuais. O da escolha racional perguntaria quais partidos ganham ou perdem com as novas regras e quem tem poder de veto. Evidências: documentos de criação das regras, votações nominais e simulações de resultados.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol8-sistemas-comparados',
              title: 'Sistemas eleitorais, partidários e de governo: análise comparada',
              minutes: 20,
              objectives: ['Explicar a lei de Duverger e suas qualificações', 'Calcular o número efetivo de partidos', 'Debater presidencialismo, parlamentarismo e semipresidencialismo'],
              content: `
## Sistemas eleitorais e partidários

**Maurice Duverger** (1951) formulou o que ficou conhecido como **lei de Duverger**: o sistema de **maioria simples em distritos uninominais** tende ao **bipartidarismo**, e a **representação proporcional** tende ao **multipartidarismo**. A tendência é explicada por um efeito **mecânico** (partidos pequenos obtêm poucas cadeiras) e um **psicológico** (eleitores evitam o «voto perdido» e votam estrategicamente). **Gary Cox** refina a ideia: o número de candidatos competitivos depende do número de vagas e das divisões sociais. A «lei» é uma **tendência**, com muitas exceções (Índia, Canadá).

### Número efetivo de partidos

Medida de **Laakso e Taagepera** (1979): **N = 1 ÷ Σ(pᵢ²)**, onde pᵢ é a fração de votos (ou cadeiras) do partido i. Pondera o tamanho de cada partido.

- Dois partidos iguais (50% e 50%): N = 1 ÷ (0,25 + 0,25) = 2.
- Partidos com 50%, 30% e 20%: N = 1 ÷ (0,25 + 0,09 + 0,04) = 1 ÷ 0,38 ≈ 2,63.

Um parlamento com muitos partidos pequenos tem N alto; um com dominância de poucos tem N baixo. **Sartori** (1976) propõe tipologias de sistemas partidários (partido dominante, bipartidarismo, pluralismo moderado e polarizado, atomizado), que levam em conta a **distância ideológica**, além do número.

## Sistemas de governo

- **Presidencialismo:** chefe de governo eleito separadamente do legislativo, com mandato fixo.
- **Parlamentarismo:** governo depende da confiança do parlamento; pode cair por voto de desconfiança.
- **Semipresidencialismo:** presidente eleito diretamente e primeiro-ministro responsável perante o parlamento.

### O debate

**Juan Linz** (1990), em «Os perigos do presidencialismo», argumentou que o presidencialismo cria **legitimidade dual** (presidente e legislativo, ambos eleitos) e **rigidez** (mandatos fixos), aumentando risco de impasses e quebras democráticas. Estudos posteriores relativizaram a tese: **Scott Mainwaring e Matthew Shugart** destacam que o resultado depende da combinação com o sistema partidário e dos poderes constitucionais do presidente; **José Antônio Cheibub** (2007) mostra que o risco maior está em contextos de **ditaduras prévias** e fatores econômicos, e que o presidencialismo com coalizões pode funcionar. O **presidencialismo de coalizão brasileiro** é caso estudado: o presidente forma coalizões multipartidárias, usa poderes de agenda (MPs, urgência) e distribui cargos e recursos.

## Fatores que moldam a competição

Além de fórmula eleitoral: **magnitude do distrito**, **cláusulas de barreira**, **financiamento**, **federalismo**, **clivagens sociais** (classe, religião, etnia, região) e **tecnologia de comunicação**.

## Perguntas de pesquisa comparada

- Como a mudança do sistema eleitoral afetou o número efetivo de partidos?
- Sistemas proporcionais produzem maior representação de minorias? Com que custos para a governabilidade?
- Em que condições o presidencialismo é estável?

## Cuidados metodológicos

Comparações entre países exigem **cuidado com casos** (poucos casos, muitas variáveis), **conceitos equivalentes** (o que é «partido»?) e **inferência causal** (instituições e sociedade se influenciam).`,
              practice: 'Pesquise a distribuição de votos para a Câmara dos Deputados em uma eleição e calcule o número efetivo de partidos (por votos ou cadeiras). Compare com o de outro país escolhido. Escreva duas hipóteses para a diferença.',
              summary: 'A lei de Duverger indica tendências entre sistema eleitoral e número de partidos; o número efetivo (N = 1/Σp²) mede a fragmentação. Linz criticou o presidencialismo, mas a literatura posterior destaca outros fatores. O presidencialismo de coalizão é um caso estudado.',
              references: [refs.duverger, refs.laakso, refs.sartori, refs.linz, refs.cheibub],
              exercises: [
                num('Em uma eleição, três partidos obtiveram 50%, 30% e 20% dos votos. Qual o número efetivo de partidos (N = 1/Σp²), com duas casas decimais?', 2.63, 'Σp² = 0,25 + 0,09 + 0,04 = 0,38; N = 1/0,38 ≈ 2,63.', 0.02),
                mc('O que afirma a lei de Duverger?', ['Maioria simples em distritos uninominais tende ao bipartidarismo e a proporcional, ao multipartidarismo', 'Eleições nunca influenciam o número de partidos', 'Todos os sistemas tendem ao partido único', 'A proporcional sempre leva ao bipartidarismo'], 0, 'É uma tendência, com exceções, explicada por efeitos mecânico e psicológico.'),
                tf('Linz argumentou que o presidencialismo cria legitimidade dual e rigidez, aumentando riscos de impasses.', true, 'Verdadeiro. A tese é discutida por Mainwaring, Shugart, Cheibub e outros, que apontam outros fatores.'),
                open('Escolha um dos debates (Duverger ou Linz) e apresente a tese, uma crítica baseada em evidências e uma pergunta de pesquisa derivada.', ['Descreve a tese corretamente', 'Apresenta crítica ou qualificação', 'Formula pergunta de pesquisa', 'Indica dados ou métodos'], 'Tese: o presidencialismo, por criar duas fontes de legitimidade e mandatos fixos, tende a gerar impasses e crises. Qualificação: estudos posteriores apontam que o desenho partidário e os poderes constitucionais do presidente, e não só o sistema de governo, afetam a estabilidade. Pergunta: em que medida a formação de coalizões reduz o risco de impasses em presidencialismos multipartidários? Dados: composição de gabinetes, apoio legislativo e episódios de crise em amostras comparadas.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol8-teoria-contemporanea',
          title: 'Teoria política contemporânea',
          lessons: [
            lesson({
              slug: 'pol8-justica-liberdade',
              title: 'Justiça, liberdade e reconhecimento: Rawls, Nozick, comunitaristas, Sen, Fraser e o republicanismo',
              minutes: 22,
              objectives: ['Explicar a teoria da justiça de Rawls e as principais críticas', 'Distinguir liberdade negativa, positiva e como não dominação', 'Comparar paradigmas de justiça distributiva e de reconhecimento'],
              content: `
## Rawls: justiça como equidade

**John Rawls** (*Uma Teoria da Justiça*, 1971) propõe um experimento: as regras básicas da sociedade seriam justas se escolhidas por pessoas racionais sob o **véu da ignorância**, sem saber sua classe, talentos, gênero, religião ou concepção de bem. Ele argumenta que escolheriam dois princípios:

1. **Liberdades básicas iguais** para todos.
2. **Igualdade equitativa de oportunidades** e o **princípio da diferença**: desigualdades só se justificam se beneficiarem os **menos favorecidos**.

### Críticas e debates

- **Nozick** (1974): o foco em padrões de distribuição desrespeita a **titularidade** (direito sobre o que se adquiriu justamente); tributar a renda seria semelhante a trabalho forçado, segundo ele. Rawlsianos respondem que a propriedade é um arranjo institucional definido por regras coletivas.
- **Comunitaristas** (**Sandel**, **Taylor**, **Walzer**, **MacIntyre**): o «eu» desvinculado de Rawls ignora que identidades são formadas em comunidades; justiça depende de significados compartilhados. Rawls respondeu em *Liberalismo Político* (1993) com a ideia de **consenso sobreposto** entre doutrinas razoáveis.
- **Sen** (*A Ideia de Justiça*, 2009): em vez de buscar instituições perfeitamente justas (abordagem «transcendental»), compare **arranjos concretos** para reduzir injustiças manifestas. Propõe a **abordagem das capacidades**: avaliar o que as pessoas são realmente capazes de ser e fazer (**Martha Nussbaum** desenvolve uma lista de capacidades).

## Três concepções de liberdade

**Isaiah Berlin** (1958) distingue:

- **Liberdade negativa:** ausência de **interferência** externa; «livre de».
- **Liberdade positiva:** capacidade de **autodeterminação**; «livre para». Berlin alerta que, em algumas versões, ela pode justificar coerção em nome da «verdadeira vontade» das pessoas; defensores respondem que condições materiais e educacionais ampliam a liberdade efetiva.
- **Liberdade como não dominação** (**Philip Pettit**, republicanismo): ser livre é **não estar sujeito à vontade arbitrária** de outrem, mesmo que não haja interferência efetiva (o escravo de um senhor benevolente continua dominado).

## Redistribuição e reconhecimento

**Nancy Fraser** e **Axel Honneth** debatem se as injustiças são de **má distribuição** (econômica) ou de **falta de reconhecimento** (status, identidade). **Iris Marion Young** (1990) sustenta que a justiça deve olhar para **dominação e opressão** de grupos, e não só para a distribuição de bens. Fraser propõe uma teoria bidimensional, com **representação** como terceira dimensão (quem tem voz nas decisões).

## Justiça global

Os princípios de justiça se aplicam apenas dentro de Estados, ou também entre eles? **Peter Singer** argumenta que ricos têm deveres de ajuda a pobres no exterior; **Rawls** (*O Direito dos Povos*) defende deveres de assistência, mas não distribuição global igualitária; **Thomas Pogge** destaca deveres negativos ligados a instituições globais injustas. Debate aberto.

## Como usar essas teorias

São **lentes normativas**, não fórmulas. Podem esclarecer o que está em jogo em debates como impostos, cotas, saúde, educação e migração. Evite concluir apenas porque uma teoria «dá» a resposta: examine premissas, consequências e objeções.`,
              practice: 'Escolha uma política (por exemplo, cotas em universidades ou renda básica). Escreva um parágrafo defendendo-a segundo Rawls e outro criticando-a segundo Nozick; depois um terceiro com a perspectiva de Fraser sobre redistribuição e reconhecimento. Indique qual premissa de cada autor pesa mais no argumento.',
              summary: 'Rawls justifica princípios de justiça pelo véu da ignorância; Nozick, comunitaristas, Sen, Fraser, Young e Pettit oferecem críticas e alternativas (titularidade, comunidade, capacidades, reconhecimento, não dominação). Berlin distingue liberdade negativa e positiva. Teorias são lentes normativas.',
              references: [refs.rawls, refs.nozick, refs.sandel, refs.berlin, refs.sen, refs.fraser, refs.young, refs.pettit],
              exercises: [
                mc('O que é o véu da ignorância em Rawls?', ['Condição em que as partes escolhem princípios de justiça sem conhecer sua posição social, talentos ou concepção de bem', 'Censura de informações públicas', 'Um tipo de voto secreto', 'Falta de educação'], 0, 'O artifício serve para garantir imparcialidade na escolha dos princípios.'),
                mc('Segundo o princípio da diferença, desigualdades são aceitáveis quando:', ['Beneficiam os menos favorecidos', 'São herdadas', 'Beneficiam a maioria', 'São pequenas'], 0, 'Esse é o segundo princípio de Rawls, combinado à igualdade equitativa de oportunidades.'),
                tf('Para Pettit, ser livre significa apenas não sofrer interferência efetiva, mesmo sob a vontade arbitrária de alguém.', false, 'Falso. Na liberdade como não dominação, estar sujeito à vontade arbitrária de outro já a compromete, mesmo sem interferência.'),
                match('Associe o autor à ideia:', [['Nozick', 'Titularidade e Estado mínimo'], ['Sen', 'Abordagem das capacidades'], ['Fraser', 'Redistribuição, reconhecimento e representação']], 'Cada autor oferece um paradigma diferente de justiça.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Prática avançada: governança, constituição e pesquisa',
      description: 'Administração pública, jurisdição constitucional e métodos de pesquisa.',
      modules: [
        {
          slug: 'pol8-governanca-constituicao',
          title: 'Governança, integridade e jurisdição constitucional',
          lessons: [
            lesson({
              slug: 'pol8-administracao-publica',
              title: 'Administração pública, accountability e integridade',
              minutes: 20,
              objectives: ['Comparar modelos de administração pública (patrimonialista, burocrático, gerencial)', 'Distinguir accountability vertical, horizontal e social', 'Descrever instrumentos brasileiros de integridade e controle'],
              content: `
## Modelos de administração

- **Patrimonialista:** o Estado é tratado como extensão do patrimônio do governante; favorecimentos pessoais, ausência de distinção entre público e privado.
- **Burocrático (Weber):** regras impessoais, hierarquia, mérito e profissionalização; busca combater o patrimonialismo. Pode se tornar **rígido** e voltado a processos, não a resultados.
- **Gerencial / Nova Gestão Pública:** foco em **resultados**, eficiência, metas, contratos de gestão e participação do setor privado e social na provisão de serviços. No Brasil, o **Plano Diretor da Reforma do Aparelho do Estado (1995)** e a **Emenda Constitucional 19/1998** introduziram o princípio da **eficiência** e instrumentos gerenciais. Críticos apontam o risco de reduzir a administração a indicadores e de enfraquecer carreiras; defensores destacam ganhos de desempenho e transparência.
- **Governança colaborativa / pública:** redes entre Estado, sociedade e mercado, com ênfase em coordenação e legitimidade.

Na prática, os modelos **coexistem** em um mesmo país.

## Burocracia de nível de rua

**Michael Lipsky** mostra que professores, policiais, médicos e assistentes sociais **decidem na ponta** como aplicar normas com poucos recursos e muita discricionariedade. Isso significa que a **implementação** reescreve a política e que a qualidade do serviço depende da capacidade e das condições de trabalho dessas pessoas.

## Accountability

**Guillermo O'Donnell** distingue:

- **Vertical:** eleitores controlam governantes (eleições).
- **Horizontal:** instituições estatais controlam umas às outras (Legislativo, Tribunais de Contas, Judiciário, Ministério Público, controladorias).
- **Social:** imprensa, organizações civis e cidadãos monitoram e denunciam.

Condições: **informação** (transparência), **justificação** (respostas) e **sanção** (consequências). Falhas em qualquer uma enfraquecem o controle.

## Controle e integridade no Brasil

- **Tribunais de Contas** (TCU e tribunais estaduais) e controladorias (CGU) fiscalizam contas e contratos.
- **Lei de Acesso à Informação** (12.527/2011) e portais de transparência.
- **Nova Lei de Licitações (Lei 14.133/2021):** disciplina contratações com ênfase em planejamento, gestão de riscos e transparência, incluindo o Portal Nacional de Contratações Públicas.
- **Lei Anticorrupção (12.846/2013):** responsabiliza **pessoas jurídicas** por atos contra a administração pública, com acordos de leniência e programas de integridade (*compliance*).
- **Lei de Improbidade Administrativa (8.429/1992)**, alterada pela **Lei 14.230/2021**, que passou a exigir, em regra, **dolo** (intenção) para a configuração de improbidade, tema debatido entre quem vê proteção a gestores de boa-fé e quem teme enfraquecimento do combate à corrupção.
- **Conflito de interesses (Lei 12.813/2013):** regras para ocupantes de cargos federais.

## Medir a corrupção

O **Índice de Percepção da Corrupção** (Transparência Internacional) usa **percepções** de especialistas e empresários, não medidas diretas; é útil como indicador comparativo, mas tem limites metodológicos (percepção, escolha de fontes). Outras abordagens: **auditorias aleatórias** de recursos públicos, **dados de contratos** e **experimentos**.

## Capacidades e reforma

Reformas administrativas exigem **capacidades técnicas, coordenação federativa e legitimidade**. Debates atuais: **carreiras e estabilidade**, **remuneração**, **governo digital**, **compras públicas**, **avaliação de desempenho** e **participação social**. A boa análise distingue **diagnóstico**, **instrumento** e **efeitos esperados**, e evita atribuir problemas apenas a um modelo.`,
              practice: 'Escolha um órgão público e mapeie: sua função, os mecanismos de accountability vertical, horizontal e social existentes, o acesso a dados (transparência) e um exemplo de decisão de nível de rua. Aponte um ponto fraco e uma recomendação.',
              summary: 'Modelos patrimonialista, burocrático e gerencial coexistem. A implementação depende da burocracia de nível de rua. Accountability tem dimensões vertical, horizontal e social e exige informação, justificação e sanção. O Brasil conta com Tribunais de Contas, CGU, Lei de Licitações, Lei Anticorrupção e Lei de Improbidade.',
              references: [refs.bresser, refs.lipsky, refs.odonnell, refs.licitacoes, refs.anticorrupcao, refs.improbidade],
              exercises: [
                mc('O que é accountability horizontal, segundo O’Donnell?', ['Controle exercido pelos eleitores nas urnas', 'Controle mútuo entre instituições estatais', 'Controle da imprensa', 'Controle por organizações internacionais'], 1, 'Refere-se à fiscalização entre agências e poderes do Estado, como tribunais de contas e Judiciário.'),
                mc('Qual lei brasileira responsabiliza pessoas jurídicas por atos contra a administração pública?', ['Lei 12.846/2013 (Lei Anticorrupção)', 'Lei 8.112/1990', 'Lei 9.868/1999', 'Lei 13.303/2016'], 0, 'A Lei Anticorrupção prevê responsabilização objetiva da pessoa jurídica, acordos de leniência e programas de integridade.'),
                tf('Para Lipsky, a implementação de uma política independe das decisões de quem atua na ponta, como professores e policiais.', false, 'Falso. Os burocratas de nível de rua exercem discricionariedade que molda a política na prática.'),
                open('Discuta, em sua melhor versão, a mudança que a Lei 14.230/2021 trouxe à improbidade administrativa (exigência de dolo): um argumento a favor e um argumento crítico, e que dados ajudariam a avaliar seus efeitos.', ['Descreve a mudança corretamente', 'Apresenta um argumento favorável', 'Apresenta um argumento crítico', 'Indica dados avaliáveis'], 'A mudança passou a exigir, em regra, dolo para caracterizar improbidade. A favor: protege gestores de boa-fé de punições por meros erros e evita o chamado «apagão das canetas». Crítica: pode dificultar a responsabilização em casos de negligência grave e enfraquecer o combate à corrupção. Dados úteis: número e resultado de ações antes e depois da lei, taxa de condenações e tempo de tramitação.', 'case_study'),
              ],
            }),
            lesson({
              slug: 'pol8-constitucionalismo',
              title: 'Constitucionalismo avançado: jurisdição constitucional, ponderação e democracia',
              minutes: 22,
              objectives: ['Explicar a origem e as críticas ao controle de constitucionalidade', 'Distinguir regras e princípios e a técnica da ponderação', 'Analisar um caso com critérios jurídicos e políticos explícitos'],
              content: `
## Constitucionalismo

**Constitucionalismo** é a ideia de que o poder deve ser **limitado por uma constituição** com normas superiores, direitos e separação de poderes. Distingue-se **poder constituinte originário** (que funda a ordem, teorizado por **Sieyès**) de **poder constituinte derivado** (que reforma dentro dos limites da constituição, como o poder de emenda sujeito a cláusulas pétreas).

## Origem do controle de constitucionalidade

- **Marbury v. Madison (EUA, 1803):** a Suprema Corte afirmou que cabe ao Judiciário declarar a nulidade de leis contrárias à Constituição. É o marco do **controle difuso**.
- **Hans Kelsen** (Constituição da Áustria, 1920): propôs um **tribunal constitucional** especializado, com controle **concentrado** e abstrato. Seu modelo influenciou a Europa. O Brasil combina os dois.

### A dificuldade contramajoritária

**Alexander Bickel** (1962) destacou o paradoxo: juízes **não eleitos** podem invalidar decisões de representantes eleitos. Respostas principais:

- **Proteção de direitos e das regras do jogo democrático** (como em **Dworkin**, que sustenta que direitos funcionam como «trunfos» contra maiorias).
- **Teoria procedimental** (**John Hart Ely**): o Judiciário deve **proteger o processo político** (participação, voto, representação de minorias) e não impor valores substantivos.
- **Constitucionalismo popular e diálogo institucional:** defendem que a interpretação constitucional se faz em **diálogo** com Legislativo e sociedade.
- **Minimalismo:** decisões estreitas, deixando espaço ao debate democrático.

Críticos como **Jeremy Waldron** sustentam que decisões sobre direitos em desacordo razoável devem ser tomadas por **maiorias democráticas**, não por tribunais.

## Regras, princípios e ponderação

**Dworkin** e **Alexy** distinguem **regras** (aplicadas por tudo ou nada) de **princípios** (mandados de otimização, que podem entrar em colisão e ser **ponderados**). A **proporcionalidade** examina: **adequação** (a medida promove o fim?), **necessidade** (há meio menos gravoso?) e **proporcionalidade em sentido estrito** (benefícios superam os custos ao direito afetado?). Críticos temem a **discricionariedade** e a insegurança; defensores a veem como método racional e controlável.

## No Brasil

- **Controle concentrado no STF:** **ADI**, **ADC**, **ADPF** (art. 102), com legitimados do art. 103 (Presidente, mesas das casas, partidos políticos com representação, confederações sindicais, OAB, entre outros).
- **Súmula vinculante** (EC 45/2004, art. 103-A) e **repercussão geral** (art. 102, §3º): orientam a uniformidade.
- **Modulação de efeitos** (Lei 9.868/1999, art. 27): o tribunal pode limitar os efeitos temporais da declaração de inconstitucionalidade, por razões de segurança jurídica, com maioria de dois terços.
- **Estado de coisas inconstitucional:** em 2015, na ADPF 347 (medida cautelar), o STF reconheceu violação massiva de direitos no sistema prisional, categoria inspirada na Corte Constitucional da Colômbia; o debate envolve a capacidade do Judiciário de induzir políticas públicas complexas.
- **Cláusulas pétreas** (art. 60, §4º) e o debate sobre **limites materiais** à reforma.

## Democracia militante e constitucionalismo abusivo

- **Democracia militante** (**Karl Loewenstein**, 1937): democracias podem adotar medidas defensivas contra forças que usam as liberdades democráticas para destruí-las. O debate: até onde restringir a liberdade para protegê-la?
- **Constitucionalismo abusivo** (**David Landau**, 2013): uso de mecanismos constitucionais (emendas, reformas judiciais) para **erodir a democracia** de modo gradual e formalmente legal.

## Estudo de caso para a prática

Escolha uma decisão do STF disponível no portal do tribunal e responda: **qual norma constitucional estava em jogo? quais princípios colidiram? como cada voto aplicou a proporcionalidade? o tribunal agiu como legislador negativo ou positivo? quais argumentos de legitimidade democrática foram usados por quem concordou e por quem divergiu?**

## Cautelas

A análise de decisões deve **separar** o que o tribunal decidiu do que as notícias disseram, **ler os votos** e reconhecer **divergências razoáveis**. Evite avaliar por simpatia pelas partes: avalie **argumentos**.`,
              practice: 'Escolha uma ADI ou ADPF julgada. Escreva uma ficha com tema, norma questionada, parâmetro constitucional, resultado, votos divergentes e uma crítica de legitimidade democrática a favor e outra contra a decisão.',
              summary: 'O controle de constitucionalidade nasceu em Marbury v. Madison e foi sistematizado por Kelsen; enfrenta a dificuldade contramajoritária, com respostas como proteção de direitos, teoria procedimental, diálogo e minimalismo. A ponderação e a proporcionalidade orientam colisões de princípios. No Brasil, há controle difuso e concentrado.',
              references: [refs.kelsen, refs.bickel, refs.dworkin, refs.alexy, refs.landau, refs.cf88, refs.stf],
              exercises: [
                mc('Que decisão de 1803 é marco do controle de constitucionalidade pelo Judiciário?', ['Marbury v. Madison', 'Brown v. Board of Education', 'Roe v. Wade', 'Dred Scott v. Sandford'], 0, 'Na decisão, a Suprema Corte dos EUA afirmou seu poder de declarar leis inconstitucionais.'),
                mc('O que é a «dificuldade contramajoritária»?', ['A possibilidade de juízes não eleitos invalidarem decisões de representantes eleitos', 'A regra de decisão por maioria simples', 'A impossibilidade de reformar a Constituição', 'O voto obrigatório'], 0, 'Foi formulada por Bickel (1962) e é central ao debate sobre jurisdição constitucional.'),
                tf('Em Alexy, princípios são mandados de otimização e, em caso de colisão, são ponderados segundo a proporcionalidade.', true, 'Verdadeiro. A proporcionalidade examina adequação, necessidade e proporcionalidade em sentido estrito.'),
                open('Escolha uma decisão do STF e discuta, com um argumento a favor e outro crítico, a legitimidade democrática da intervenção do tribunal naquele caso, sem tomar partido político.', ['Descreve o caso e a norma em jogo', 'Apresenta argumento a favor da atuação', 'Apresenta crítica de legitimidade', 'Usa critérios jurídicos explícitos'], 'No caso do estado de coisas inconstitucional (ADPF 347), a favor da atuação: havia violação massiva de direitos de pessoas privadas de liberdade, com inércia dos demais poderes, e o tribunal buscou induzir a ação coordenada. Crítica: a decisão envolve escolhas orçamentárias e de política penitenciária complexas, que cabem a representantes eleitos, e o Judiciário tem capacidade limitada para monitorar sua execução. Critérios: gravidade da violação, subsidiariedade e capacidade institucional.', 'case_study'),
              ],
            }),
          ],
        },
        {
          slug: 'pol8-metodos-projeto',
          title: 'Métodos de pesquisa e projeto final',
          lessons: [
            lesson({
              slug: 'pol8-metodos-pesquisa',
              title: 'Métodos de pesquisa em ciência política e projeto final',
              minutes: 25,
              objectives: ['Formular pergunta, hipótese, variáveis e desenho de pesquisa', 'Escolher entre métodos comparado, estudo de caso, survey e experimento', 'Considerar viés, validade e ética na pesquisa'],
              content: `
## Da curiosidade à pergunta de pesquisa

Uma boa pesquisa começa com uma **pergunta** que seja: **relevante** (para a teoria ou para o mundo real), **específica** e **respondível** com evidências. Evite perguntas com resposta óbvia, perguntas de valor puro («qual é o melhor sistema?») e perguntas amplas demais.

- Fraca: «A corrupção é ruim para a democracia?»
- Melhor: «Como a exposição a auditorias públicas aleatórias afetou o voto em prefeitos entre 2003 e 2008 em municípios brasileiros?»

## Teoria, hipótese e variáveis

1. **Teoria:** um conjunto de proposições sobre como e por que algo acontece (mecanismos).
2. **Hipótese:** afirmação testável derivada da teoria («Se X aumenta, Y aumenta»).
3. **Variáveis:** **dependente** (o que se quer explicar), **independente** (a possível causa), **de controle** (outros fatores a manter constantes).
4. **Operacionalização:** como medir cada conceito (por exemplo, «qualidade da democracia» por um índice específico, com limites reconhecidos).

**Falseabilidade** (Popper): uma hipótese científica deve poder ser **refutada** por evidências. Pergunte: **que resultado me faria mudar de ideia?**

## Inferência causal

**King, Keohane e Verba** (*Designing Social Inquiry*, 1994) argumentam que métodos qualitativos e quantitativos compartilham a **lógica da inferência**; **Brady e Collier** respondem que métodos qualitativos têm **ferramentas próprias** (rastreamento de processos). O desafio central é o **problema fundamental da inferência causal**: não observamos o mesmo caso com e sem o tratamento.

Fontes de viés: **variáveis omitidas**, **causalidade reversa**, **viés de seleção** (escolher casos pela variável dependente), **erros de medida**, **viés de publicação**.

## Principais desenhos

- **Experimentos** (de laboratório, de survey, de campo): a **aleatorização** permite isolar efeitos. Limitações: custo, ética e generalização.
- **Quase-experimentos** e **desenhos naturais:** regressão com descontinuidade, diferenças em diferenças, variáveis instrumentais, loterias naturais.
- **Surveys:** medem atitudes e comportamentos; exigem amostra representativa e cuidado com a formulação das perguntas.
- **Método comparado** (**Lijphart**, 1971; métodos de **Mill**, da concordância e da diferença): comparar poucos casos selecionados com cuidado.
- **Estudo de caso e rastreamento de processos** (**George e Bennett**): análise aprofundada de mecanismos causais e testes de hipóteses (por exemplo, testes «de palha no vento» e «arma fumegante»).
- **Análise de textos e dados em larga escala:** discursos, votações nominais, notícias, redes sociais, com cuidado com representatividade e ética.
- **Métodos mistos:** combinam desenhos para triangular evidências.

## Validade e confiabilidade

- **Validade interna:** o efeito observado é realmente causado pelo fator estudado?
- **Validade externa:** resultados valem em outros contextos?
- **Validade de construto:** a medida captura o conceito?
- **Confiabilidade:** a medida produz resultados consistentes?

## Ética e transparência

- Pesquisas com seres humanos no Brasil seguem normas éticas: a **Resolução CNS 510/2016** trata de pesquisas em Ciências Humanas e Sociais, com **consentimento livre e esclarecido** e análise por **comitês de ética** (Plataforma Brasil), salvo exceções previstas.
- **Proteção de dados** (LGPD) e **anonimização**.
- **Transparência:** registrar hipóteses antes (**pré-registro**), compartilhar dados e código, **replicar** resultados e reconhecer **limitações** e **conflitos de interesse**.
- **Citação:** referenciar corretamente (ABNT/APA) e evitar plágio.

## Estrutura de um projeto

1. **Título e pergunta.**
2. **Justificativa:** relevância e lacuna na literatura.
3. **Revisão da literatura e teoria:** autores centrais e mecanismos.
4. **Hipóteses.**
5. **Desenho e métodos:** casos ou amostra, variáveis, fontes de dados, técnicas de análise.
6. **Limitações e ameaças à validade.**
7. **Ética.**
8. **Cronograma.**
9. **Referências.**

## Projeto final do curso

O exercício de projeto desta aula é a **conclusão de todo o programa**: elabore um **projeto de pesquisa** sobre uma questão política, que mobilize ao menos **dois níveis** do curso (por exemplo, instituições + análise de dados), com **linguagem neutra**, **fontes verificáveis** e **limitações explícitas**.`,
              practice: 'Redija a primeira página de um projeto de pesquisa: título, pergunta, justificativa em 5 linhas, hipótese, variáveis, método e uma ameaça à validade. Troque com um colega ou revise sozinho aplicando a pergunta: «que resultado me faria mudar de ideia?».',
              summary: 'Uma pesquisa parte de uma pergunta relevante e respondível, formula hipóteses falseáveis, define variáveis e escolhe um desenho (experimento, quase-experimento, comparação, estudo de caso, survey). A inferência causal exige cuidado com viés. Ética, transparência e limitações são parte do método.',
              references: [refs.king, refs.brady, refs.george, refs.lijphart71, refs.cns510],
              exercises: [
                mc('O que torna uma hipótese falseável?', ['Poder ser refutada por evidências', 'Ser sempre verdadeira', 'Ser aceita por todos', 'Ser baseada em opinião'], 0, 'Para Popper, a refutabilidade é critério de científicidade: deve haver resultados incompatíveis com a hipótese.'),
                mc('Qual é o «problema fundamental da inferência causal»?', ['Não observamos o mesmo caso ao mesmo tempo com e sem o tratamento', 'A falta de computadores', 'O alto custo das pesquisas', 'A ausência de teoria'], 0, 'É preciso estimar o contrafactual, o que exige desenhos que criem comparações válidas.'),
                tf('Selecionar casos de estudo escolhendo apenas aqueles em que o resultado desejado ocorreu (variável dependente) é uma fonte de viés de seleção.', true, 'Verdadeiro. Isso pode levar a conclusões enganosas sobre causas.'),
                open('Projeto final: elabore um projeto de pesquisa (pergunta, justificativa, hipótese, variáveis, método, limites, ética, fontes) sobre uma questão política que mobilize pelo menos dois níveis do curso, usando linguagem neutra e fontes verificáveis.', ['Pergunta relevante, específica e respondível', 'Hipótese falseável e variáveis operacionalizadas', 'Método adequado e discussão de viés e validade', 'Ética, limitações e fontes verificáveis'], 'Exemplo: «Como a adoção do orçamento participativo em municípios brasileiros afetou a alocação de gastos em saneamento entre 2005 e 2015?» Justificativa: lacuna sobre efeitos distributivos. Hipótese: municípios com orçamento participativo gastam proporcionalmente mais em saneamento. Variáveis: dependente = proporção de gasto; independente = adoção do mecanismo; controles = população, renda, partido do prefeito. Método: diferença em diferenças com dados do Tesouro (Finbra) e do IBGE. Limitações: seleção dos municípios que adotam, qualidade dos dados. Ética: dados públicos agregados, sem dados pessoais.', 'project'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n8-avancada',
    title: 'Avaliação final — Ciência política avançada',
    passingScore: 0.7,
    questions: [
      mc('Para Hobbes, por que os indivíduos transferem poder a um soberano?', ['Para obter segurança e escapar da insegurança do estado de natureza', 'Para ampliar a propriedade privada acima de tudo', 'Porque o soberano é escolhido por voto universal', 'Para eliminar toda forma de lei'], 0, 'No Leviatã, a vida no estado de natureza seria «solitária, pobre, sórdida, brutal e curta»; o soberano garante a segurança.'),
      mc('Como Schumpeter define a democracia?', ['Como arranjo institucional em que elites competem pelo voto popular para decidir', 'Como governo direto de todos os cidadãos em assembleia permanente', 'Como a eliminação de toda desigualdade', 'Como o governo dos mais sábios'], 0, 'A concepção procedimental (competitiva) de Schumpeter (1942) enfatiza a luta competitiva pelo voto.'),
      num('Três partidos obtiveram 40%, 40% e 20% dos votos. Qual o número efetivo de partidos (N = 1/Σp²), com duas casas decimais?', 2.78, 'Σp² = 0,16 + 0,16 + 0,04 = 0,36; N = 1/0,36 ≈ 2,78.', 0.02),
      mc('Segundo Acemoglu e Robinson, o que caracteriza instituições inclusivas?', ['Direitos de propriedade amplos, Estado de Direito e concorrência política', 'Poder e riqueza concentrados em poucos', 'Ausência de qualquer regra formal', 'Controle estatal de toda a economia'], 0, 'Para os autores, instituições inclusivas favorecem a prosperidade; as extrativas concentram poder e riqueza.'),
      mc('Qual a crítica de Bickel ao controle de constitucionalidade?', ['A dificuldade contramajoritária', 'A inexistência de juízes', 'A excessiva participação popular', 'A falta de leis'], 0, 'Juízes não eleitos podem invalidar decisões de representantes eleitos.'),
      tf('Rawls defende que desigualdades são justificáveis se beneficiarem os menos favorecidos (princípio da diferença).', true, 'Verdadeiro; é o segundo princípio de justiça.'),
      mc('O que caracteriza a accountability horizontal?', ['Controle mútuo entre instituições do Estado', 'Voto nas eleições', 'Controle só pela imprensa', 'Controle só por organismos internacionais'], 0, 'Para O’Donnell, trata-se da fiscalização entre agências e poderes estatais.'),
      tf('Um viés de seleção ocorre quando os casos são escolhidos de forma a distorcer a relação entre as variáveis, como escolher apenas casos em que o resultado desejado ocorreu.', true, 'Verdadeiro; isso compromete a inferência causal.'),
      mc('Que resolução trata de pesquisas em Ciências Humanas e Sociais no Brasil?', ['Resolução CNS 510/2016', 'Lei 12.527/2011', 'Resolução CNJ 400', 'Lei 9.868/1999'], 0, 'A Resolução CNS 510/2016 estabelece normas éticas para essas pesquisas.'),
    ],
  },
};
