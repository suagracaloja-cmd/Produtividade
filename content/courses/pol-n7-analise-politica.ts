import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf } from '../helpers';

const refs = {
  kahneman: ref('Kahneman, D. — Rápido e Devagar: duas formas de pensar (Objetiva)'),
  tversky: ref('Tversky, A.; Kahneman, D. — Judgment under Uncertainty: Heuristics and Biases (Science, 1974)'),
  kahan: ref('Kahan, D. et al. — Motivated Numeracy and Enlightened Self-Government (Behavioural Public Policy, 2017)'),
  sagan: ref('Sagan, C. — O Mundo Assombrado pelos Demônios (Companhia das Letras)'),
  wardle: ref('Wardle, C.; Derakhshan, H. — Information Disorder (Council of Europe, 2017)'),
  wineburg: ref('Wineburg, S.; McGrew, S. — Lateral Reading and the Nature of Expertise: Reading Less and Learning More When Evaluating Digital Information (Teachers College Record, 2019)'),
  pariser: ref('Pariser, E. — O Filtro Invisível (Zahar)'),
  mci: ref('Lei nº 12.965/2014 — Marco Civil da Internet', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm'),
  lgpd: ref('Lei nº 13.709/2018 — Lei Geral de Proteção de Dados', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'),
  huff: ref('Huff, D. — Como Mentir com Estatística (Intrínseca)'),
  tse: ref('Tribunal Superior Eleitoral — Pesquisas eleitorais (registro e regras)', 'https://www.tse.jus.br'),
  secchi: ref('Secchi, L. — Políticas Públicas: conceitos, esquemas de análise, casos práticos (Cengage)'),
  souza: ref('Souza, C. — Políticas Públicas: uma revisão da literatura (Sociologias, 2006)'),
  kingdon: ref('Kingdon, J. — Agendas, Alternatives, and Public Policies (Pearson)'),
  tsebelis: ref('Tsebelis, G. — Atores com Poder de Veto: como funcionam as instituições políticas (FGV)'),
  downs: ref('Downs, A. — Uma Teoria Econômica da Democracia (Edusp)'),
  campbell: ref('Campbell, A. et al. — The American Voter (1960)'),
  fiorina: ref('Fiorina, M. — Retrospective Voting in American National Elections (Yale University Press)'),
  iyengar: ref('Iyengar, S. et al. — The Origins and Consequences of Affective Polarization (Annual Review of Political Science, 2019)'),
  ipea: ref('IPEA — Guia prático de análise ex ante e ex post de políticas públicas', 'https://www.ipea.gov.br'),
};

export const polN7AnalisePolitica: Course = {
  slug: 'pol-n7-analise-politica',
  academy: 'politics',
  title: 'Análise política e pensamento crítico',
  description: 'Ferramentas práticas para analisar política com rigor: estrutura de argumentos e falácias, vieses cognitivos, fontes e desinformação, leitura de dados e pesquisas, análise de políticas públicas e de atores, comportamento eleitoral e escrita analítica neutra.',
  syllabus: 'Argumentos, falácias e vieses; fontes, checagem e desinformação; estatística básica para política (amostras, margem de erro, correlação e causa); ciclo e análise de políticas públicas, atores e vetos; comportamento eleitoral e opinião pública; memorando de política e debate respeitoso.',
  objectives: [
    'Identificar premissas, conclusões e falácias em textos e discursos',
    'Verificar fontes e afirmações usando leitura lateral e dados primários',
    'Ler pesquisas e gráficos sem confundir correlação, causa e amostra',
    'Mapear atores, incentivos e pontos de veto de uma política pública',
    'Redigir um memorando analítico neutro, com opções e incertezas',
  ],
  difficulty: 'advanced',
  levelCode: 'N7',
  order: 7,
  units: [
    {
      title: 'Pensar com rigor',
      description: 'Argumentos, vieses, fontes e dados.',
      modules: [
        {
          slug: 'pol7-argumentos-fontes',
          title: 'Argumentos, vieses, fontes e dados',
          lessons: [
            lesson({
              slug: 'pol7-argumentos-vieses',
              title: 'Argumentos, falácias e vieses cognitivos',
              minutes: 16,
              objectives: ['Decompor um argumento em premissas e conclusão', 'Reconhecer falácias frequentes no debate político', 'Descrever vieses cognitivos e estratégias para reduzi-los'],
              content: `
## Anatomia de um argumento

Um **argumento** é um conjunto de **premissas** que sustentam uma **conclusão**. Avalie dois pontos: as premissas são **verdadeiras ou plausíveis**? A conclusão **decorre** delas? Argumentos podem falhar em um ou nos dois. Distinga também:

- **Fato:** verificável (a taxa de desemprego foi X% no trimestre Y).
- **Valor:** juízo sobre o que é bom ou justo (a igualdade deve ter prioridade sobre a eficiência).
- **Previsão:** afirmação sobre o futuro (a medida reduzirá a inflação).
- **Interpretação:** leitura de um fato à luz de uma teoria.

Muitos desacordos políticos combinam fatos e valores. Separar os dois permite saber **o que pode ser resolvido com dados** e **o que exige argumentação moral**.

## Falácias frequentes

| Falácia | O que é | Exemplo |
|---|---|---|
| **Ad hominem** | Atacar a pessoa em vez do argumento | «Você não pode opinar sobre economia, pois nunca trabalhou em empresa.» |
| **Espantalho** | Distorcer a posição do outro para refutá-la | «Quem defende regras fiscais quer acabar com a saúde.» |
| **Falso dilema** | Apresentar só duas opções quando há mais | «Ou aprova esta lei, ou o país vai quebrar.» |
| **Apelo à autoridade** | Aceitar algo apenas porque alguém famoso disse | «Um ator disse que a vacina é perigosa.» |
| **Ladeira escorregadia** | Afirmar uma cadeia de consequências sem evidência | «Se permitirmos isso, logo permitirão tudo.» |
| **Post hoc** | Confundir sequência com causa | «O desemprego caiu depois que o governo X assumiu, logo foi mérito dele.» |
| **Generalização apressada** | Concluir sobre o todo com poucos casos | «Conheci um político corrupto, todos são corruptos.» |
| **Whataboutism** | Responder a uma crítica apontando outro erro | «E o governo anterior?» (usado para evitar o tema) |
| **Apelo à emoção** | Substituir evidências por medo ou indignação | Imagens chocantes sem contexto. |

**Atenção:** apontar uma falácia **não prova** que a conclusão é falsa; apenas que aquele argumento não a sustenta.

## Vieses cognitivos

**Daniel Kahneman e Amos Tversky** (1974) mostraram que usamos atalhos mentais (**heurísticas**) que geram **vieses** sistemáticos:

- **Viés de confirmação:** buscar e aceitar informações que confirmam o que já pensamos.
- **Heurística de disponibilidade:** julgar a frequência de algo pelos exemplos que vêm à mente (casos vívidos nas notícias).
- **Efeito de enquadramento:** reagir de modo diferente à mesma informação conforme a formulação («90% de sobrevivência» × «10% de mortalidade»).
- **Raciocínio motivado:** **Dan Kahan** e colegas mostram que pessoas com mais habilidade numérica podem usar sua habilidade para defender a posição de seu grupo quando o tema é identitário.
- **Efeito de grupo e ancoragem:** a opinião do grupo e números iniciais influenciam o julgamento.

### Estratégias

1. **Considere o contrário:** liste razões pelas quais você poderia estar errado.
2. **Defina antes o que mudaria sua opinião.**
3. **Busque fontes que discordam** e leia a melhor versão do argumento oposto.
4. **Separe a pessoa da posição.**
5. **Use dados e base de comparação**, não apenas exemplos.
6. **Atualize crenças** em graus, não em tudo ou nada.

Sagan propôs um «kit de detecção de besteiras»: peça confirmação independente dos fatos, considere hipóteses alternativas, não se prenda a uma hipótese só porque é sua, e pergunte se a afirmação é **falsificável**.`,
              practice: 'Pegue um texto de opinião ou discurso político e extraia: a conclusão, duas premissas, um valor implícito e uma possível falácia. Reescreva o argumento em sua versão mais forte e indique que evidência o confirmaria ou refutaria.',
              summary: 'Argumentos têm premissas e conclusão; é preciso separar fatos, valores, previsões e interpretações. Falácias como espantalho, falso dilema e post hoc são comuns e não provam, por si, que a conclusão seja falsa. Vieses cognitivos afetam a todos e podem ser mitigados com hábitos de checagem.',
              references: [refs.tversky, refs.kahneman, refs.kahan, refs.sagan],
              exercises: [
                mc('Qual é a falácia de afirmar que, como um fato ocorreu depois de outro, o primeiro causou o segundo?', ['Ad hominem', 'Post hoc', 'Espantalho', 'Falso dilema'], 1, 'Post hoc ergo propter hoc: confunde sucessão temporal com causalidade.'),
                mc('O que é viés de confirmação?', ['Buscar e valorizar informações que confirmam o que já acreditamos', 'Aceitar só dados oficiais', 'Evitar qualquer opinião', 'Confiar sempre em especialistas'], 0, 'É a tendência a procurar, lembrar e interpretar informações de modo a confirmar crenças prévias.'),
                tf('Apontar que um argumento contém uma falácia prova que sua conclusão é falsa.', false, 'Falso. A conclusão pode ser verdadeira por outras razões; apenas aquele argumento não a sustenta.'),
                match('Associe a falácia ao exemplo:', [['Espantalho', 'Atribuir ao oponente uma posição extrema que ele não defende'], ['Falso dilema', 'Apresentar só duas alternativas quando há mais'], ['Ad hominem', 'Atacar quem fala, não o que diz']], 'Reconhecer o padrão ajuda a responder ao argumento real.'),
              ],
            }),
            lesson({
              slug: 'pol7-fontes-desinformacao',
              title: 'Fontes, checagem de fatos e desinformação',
              minutes: 16,
              objectives: ['Distinguir fontes primárias, secundárias e opinativas', 'Aplicar leitura lateral e checagem em etapas', 'Descrever formas de desinformação e o marco legal brasileiro'],
              content: `
## Tipos de fonte

- **Primárias:** documentos originais, dados brutos, leis, atas, relatórios, entrevistas completas (por exemplo, a íntegra de uma decisão do STF, uma tabela do IBGE).
- **Secundárias:** análises e reportagens que interpretam as primárias (jornalismo, estudos).
- **Terciárias:** sínteses (enciclopédias, manuais).
- **Opinativas:** colunas, editoriais, posts: expressam pontos de vista e devem ser lidas como tal.

Sempre que possível, **vá à fonte primária**: muitas distorções surgem entre o dado e a manchete.

## Desordem informacional

**Claire Wardle e Hossein Derakhshan** (2017) distinguem:

- **Informação equivocada (*misinformation*):** falsa, mas compartilhada sem intenção de enganar.
- **Desinformação (*disinformation*):** falsa e criada ou difundida **com intenção** de enganar ou causar dano.
- **Informação maliciosa (*malinformation*):** verdadeira, mas usada para prejudicar (por exemplo, divulgação de dados privados).

Formas comuns: **conteúdo fabricado**, **imagens fora de contexto**, **sátira tomada como notícia**, **dados cortados**, **manipulações por IA (deepfakes)**, **contas falsas coordenadas**.

## Leitura lateral

**Sam Wineburg e Sarah McGrew** observaram que verificadores profissionais não se aprofundam na página que estão lendo: eles **saem dela** para ver o que outras fontes dizem sobre o site ou autor. Isso se chama **leitura lateral**.

### Passos práticos (checagem em 6 perguntas)

1. **Quem produziu?** Há autoria, instituição, contato?
2. **Qual a fonte original?** Há link para o dado ou a decisão? Abra-o.
3. **O que outras fontes dizem?** Procure pelo tema em sites de naturezas diferentes.
4. **Há data e contexto?** Imagens e textos antigos circulam como atuais.
5. **O conteúdo apela para emoção forte?** Sinal de alerta, não de falsidade.
6. **Posso verificar por outro meio?** Busca reversa de imagens, bases oficiais.

Agências de checagem (no Brasil, por exemplo, Lupa e Aos Fatos) publicam seus métodos; avalie se as fontes e as metodologias estão expostas. Verificadores também erram, por isso vale comparar diferentes checagens.

## Algoritmos, bolhas e ecossistema de informação

Plataformas recomendam conteúdo com base em engajamento. **Eli Pariser** popularizou a ideia de **bolha de filtro**; a pesquisa empírica indica que o efeito varia e que escolhas pessoais e redes de contato também importam, sem consenso sobre a magnitude. Concluir sobre os efeitos exige **estudos**, não só intuições.

## Marco legal brasileiro

- **Marco Civil da Internet (Lei 12.965/2014):** princípios como liberdade de expressão, neutralidade da rede e proteção da privacidade; regras sobre responsabilidade de provedores.
- **LGPD (Lei 13.709/2018):** proteção de dados pessoais.
- **Legislação eleitoral:** propaganda, direito de resposta e regras sobre desinformação, que o TSE regulamenta a cada eleição.

O equilíbrio entre **liberdade de expressão** e **combate à desinformação** é debatido: uns enfatizam o risco de censura; outros, os danos à democracia e à saúde pública. O debate exige distinguir **conteúdo ilícito** (por exemplo, incitação a crime) de **conteúdo falso porém lícito**.

## Higiene informacional

- Antes de compartilhar, **espere e verifique**.
- Diversifique fontes.
- Desconfie de conteúdo que **confirma perfeitamente** o que você já pensa.
- Corrija publicamente seus erros: é sinal de credibilidade.`,
              practice: 'Escolha um conteúdo viral recente e aplique as seis perguntas de checagem. Registre as fontes consultadas, o que foi possível confirmar e o que permaneceu incerto. Indique se se trata de informação equivocada, desinformação ou informação maliciosa.',
              summary: 'Priorize fontes primárias e identifique o tipo de cada fonte. Distinga informação equivocada, desinformação e informação maliciosa. Use leitura lateral e checagem em etapas. O marco legal brasileiro inclui o Marco Civil, a LGPD e a legislação eleitoral; o debate sobre regulação de conteúdo é plural.',
              references: [refs.wardle, refs.wineburg, refs.pariser, refs.mci, refs.lgpd],
              exercises: [
                mc('O que é leitura lateral?', ['Ler apenas o título', 'Sair da página para verificar o que outras fontes dizem sobre o autor ou o site', 'Ler de trás para a frente', 'Confiar apenas na primeira fonte'], 1, 'Verificadores profissionais confirmam a credibilidade consultando outras fontes antes de aprofundar a leitura.'),
                mc('Como Wardle e Derakhshan definem desinformação (disinformation)?', ['Informação falsa criada ou difundida com intenção de enganar', 'Informação verdadeira divulgada por engano', 'Qualquer opinião impopular', 'Notícia atrasada'], 0, 'A intenção de enganar é o critério que a distingue da informação equivocada.'),
                tf('Antes de compartilhar um conteúdo que parece incrível, é recomendável verificar a fonte original e a data.', true, 'Verdadeiro. Conteúdos antigos ou fora de contexto circulam como atuais.'),
                open('Descreva, em passos, como você verificaria uma imagem ou frase atribuída a um político que circula nas redes, e que sinais indicariam que ela é falsa ou fora de contexto.', ['Descreve passos de checagem verificáveis', 'Cita busca de fonte primária', 'Considera data e contexto', 'Reconhece limites da verificação'], 'Eu procuraria a fonte original (vídeo, discurso, documento), faria busca reversa da imagem, verificaria a data, buscaria checagens de agências diferentes e noticiário de fontes variadas. Sinais de alerta: ausência de fonte, corte sem contexto, data antiga, linguagem emocional, e contas anônimas coordenadas. Se não for possível confirmar, eu trataria como não verificado e evitaria compartilhar.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol7-dados-pesquisas',
              title: 'Dados, pesquisas e gráficos: leitura crítica',
              minutes: 17,
              objectives: ['Interpretar amostra, margem de erro e intervalo de confiança', 'Distinguir correlação e causa', 'Reconhecer gráficos e números enganosos'],
              content: `
## Pesquisas de opinião

Uma pesquisa estima a opinião de uma **população** a partir de uma **amostra**. Dois pontos centrais:

- **Margem de erro:** indica a precisão estatística da estimativa, supondo amostra probabilística. Uma regra prática, para **95% de confiança**, é **margem ≈ 1 ÷ √n** (em proporção). Com **n = 1.000**, a margem é de cerca de **3 pontos percentuais**; com **n = 400**, cerca de **5 pontos**.
- **Intervalo de confiança:** se uma pesquisa mostra 40% com margem de 3 pontos, o valor verdadeiro provavelmente está entre 37% e 43%. Dois candidatos com 40% e 38% estão em **empate técnico** se a margem for de 3 pontos: não se pode afirmar quem lidera.

### O que a pesquisa **não** é

- **Não é previsão:** é uma fotografia do momento, e a opinião muda até a eleição.
- **Não elimina erros não amostrais:** não resposta, formulação enviesada das perguntas, amostra não representativa, mudança de eleitores indecisos.
- **Não vale por si só:** verifique **quem contratou**, **método** (telefone, presencial, internet), **datas de campo**, **tamanho e composição da amostra**, **questionário**. No Brasil, pesquisas eleitorais devem ser **registradas na Justiça Eleitoral** antes da divulgação, com informações metodológicas.

## Correlação e causa

Duas variáveis podem estar associadas por **acaso**, por um **terceiro fator** (**confundidor**), por **causalidade reversa** ou por causa direta. Exemplo: o consumo de sorvete e afogamentos aumentam no verão; o fator comum é o calor.

Para estabelecer **causa**, usam-se **experimentos** (randomizados), **quase-experimentos** (comparações antes e depois com grupo de controle, regressão com descontinuidade) e modelos que controlam confundidores, sempre com **incertezas**.

## Médias, medianas e distribuições

A **média** é sensível a valores extremos; a **mediana** é o valor central. Em renda, a média pode ser muito maior que a mediana por causa da cauda superior. Pergunte qual é a medida usada e se há **dispersão** (desvio-padrão, quantis).

## Números absolutos e relativos

Compare **taxas** ou **per capita**, não apenas números absolutos: um estado grande terá mais casos de qualquer coisa. Atenção também a **bases de comparação** (variação de 100% sobre uma base muito pequena) e a **períodos** (escolher um ano de pico ou de queda para distorcer).

## Gráficos enganosos

Sinais de alerta (inspirados em Darrell Huff):

- **Eixo truncado:** barras que não partem do zero exageram diferenças.
- **Escalas diferentes** em gráficos lado a lado.
- **Cortes de período** que escondem tendências.
- **Dois eixos** que sugerem correlação inexistente.
- **Área e volume** em vez de comprimento.

## Boas práticas

1. **Veja a fonte e a metodologia.**
2. **Compare com um parâmetro** (o que seria esperado?).
3. **Considere a incerteza** e **reconheça o que os dados não dizem.**
4. **Use mais de uma fonte.**
5. **Evite concluir sobre causas** a partir de correlações simples.`,
              practice: 'Escolha uma pesquisa eleitoral ou de opinião recente. Anote: quem contratou, método, datas, amostra, margem de erro e registro. Escreva duas frases corretas e uma incorreta que a imprensa poderia dizer a partir dela, e explique por que a incorreta é inadequada.',
              summary: 'Pesquisas estimam a opinião a partir de amostras e têm margem de erro (≈ 1/√n a 95%). Empate técnico ocorre dentro da margem. Correlação não prova causa; compare taxas, use medianas quando há extremos e desconfie de gráficos com eixo truncado.',
              references: [refs.huff, refs.tse, refs.kahneman],
              exercises: [
                num('Usando a regra prática margem ≈ 1 ÷ √n (95% de confiança), qual a margem de erro aproximada, em pontos percentuais, de uma pesquisa com n = 400 entrevistas?', 5, 'Margem ≈ 1 ÷ √400 = 1 ÷ 20 = 0,05, ou 5 pontos percentuais.', 0.2),
                mc('Dois candidatos aparecem com 41% e 39% em uma pesquisa com margem de erro de 3 pontos. Qual a interpretação mais adequada?', ['O primeiro lidera com certeza', 'Empate técnico: a diferença está dentro da margem de erro', 'O segundo lidera', 'A pesquisa é inválida'], 1, 'Com margem de 3 pontos, as faixas se sobrepõem; não é possível afirmar quem lidera.'),
                tf('Uma correlação entre duas variáveis demonstra, por si só, que uma causa a outra.', false, 'Falso. Pode haver acaso, confundidores, causalidade reversa ou outros fatores.'),
                open('Explique por que um gráfico de barras com eixo vertical truncado pode induzir ao erro e como você reescreveria a visualização para ser justa.', ['Explica o exagero visual de diferenças', 'Indica início no zero ou outro formato adequado', 'Cita rótulos e fonte', 'Mostra preocupação com honestidade'], 'Se o eixo não começa em zero, barras com diferença pequena parecem muito distintas, pois a altura sugere proporção. Eu reescreveria com o eixo iniciando no zero ou usaria gráfico de pontos ou linhas, que não dependem da base, indicaria claramente a escala, a fonte e o período, e mostraria também a margem de erro quando houver.', 'open_response'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Analisar políticas, atores e eleitores',
      description: 'Políticas públicas, comportamento político e escrita analítica.',
      modules: [
        {
          slug: 'pol7-politicas-atores',
          title: 'Políticas públicas, atores e escrita analítica',
          lessons: [
            lesson({
              slug: 'pol7-politicas-publicas',
              title: 'Análise de políticas públicas: ciclo, atores e pontos de veto',
              minutes: 17,
              objectives: ['Descrever o ciclo de políticas públicas e a abordagem de múltiplos fluxos', 'Mapear atores, interesses e pontos de veto', 'Aplicar análise de custo-benefício e de impacto'],
              content: `
## O ciclo de políticas

Uma forma de organizar a análise é o **ciclo de políticas públicas**:

1. **Identificação do problema e agenda:** como um tema vira prioridade.
2. **Formulação de alternativas.**
3. **Tomada de decisão** (legislação, decretos, orçamento).
4. **Implementação:** quem executa, com que recursos e capacidade.
5. **Avaliação:** resultados e aprendizado.

O ciclo é uma **simplificação**: na prática, as fases se sobrepõem e retroalimentam. Leonardo Secchi e Celina Souza apresentam essas fases e outras abordagens para o contexto brasileiro.

### Múltiplos fluxos (Kingdon)

**John Kingdon** propõe que um tema entra na agenda quando três fluxos convergem em uma **janela de oportunidade**:

- **Problemas:** indicadores, crises, eventos focais.
- **Soluções (políticas):** ideias e propostas amadurecidas por especialistas.
- **Política (*politics*):** clima político, eleições, mudança de governo, grupos de pressão.

Isso explica por que boas ideias esperam anos por uma janela, e por que crises abrem oportunidades.

## Atores e interesses

Mapeie **quem ganha, quem perde e quem decide**:

- **Governo** (Executivo, ministérios, burocracia), **Legislativo**, **Judiciário**, **órgãos de controle**.
- **Setor privado, sindicatos, organizações da sociedade civil, mídia, academia, usuários**.
- **Entes federativos** (União, Estados, Municípios).

Para cada ator, identifique **interesse, recursos (votos, informação, dinheiro, legitimidade), posição** e **capacidade de bloquear** a política.

### Atores com poder de veto

**George Tsebelis** define **atores com poder de veto** como aqueles cujo acordo é necessário para alterar o *status quo* (por exemplo, câmaras legislativas, presidente, tribunais constitucionais, entes federativos). Quanto **mais atores de veto e quanto mais diferentes suas preferências**, **mais estável** é o *status quo* e mais difícil mudar. Essa abordagem ajuda a prever a facilidade de reformas.

## Implementação

Muitas políticas falham não por serem mal desenhadas, mas por **problemas de implementação**: falta de capacidade administrativa, coordenação federativa, recursos, incentivos para quem executa («burocratas de nível de rua»), ou resistência. Pergunte sempre **quem executa, com que recursos e como será monitorado**.

## Avaliação

- **Ex ante:** antes de implementar (análise de impacto regulatório, custo-benefício, estudo de alternativas).
- **Ex post:** depois (indicadores, avaliações de impacto com grupo de comparação, auditorias).

**Análise de custo-benefício:** compara custos e benefícios, monetizados quando possível, incluindo efeitos indiretos e **distribuição** (quem paga e quem ganha). **Análise custo-efetividade:** compara custo por unidade de resultado (por exemplo, custo por vida salva) quando benefícios não são facilmente monetizáveis.

## Passo a passo para análise de um caso

1. **Defina o problema** com dados.
2. **Liste opções**, incluindo «não fazer nada».
3. **Mapeie atores e vetos.**
4. **Estime custos, benefícios, riscos.**
5. **Avalie viabilidade política e administrativa.**
6. **Defina indicadores de acompanhamento.**
7. **Explicite incertezas e valores envolvidos.**`,
              practice: 'Escolha um problema público do seu município (por exemplo, trânsito, coleta de lixo ou fila em postos de saúde). Faça o mapa de atores com interesse e poder de veto, três opções de política e uma matriz de custos e benefícios. Indique o que seria necessário para a implementação.',
              summary: 'O ciclo de políticas organiza a análise, mas é simplificação. Kingdon explica a entrada na agenda por três fluxos; Tsebelis, a dificuldade de mudar o status quo pelo número de atores com veto. Implementação e avaliação (ex ante e ex post) são tão importantes quanto o desenho.',
              references: [refs.secchi, refs.souza, refs.kingdon, refs.tsebelis, refs.ipea],
              exercises: [
                mc('Segundo Kingdon, que elementos convergem na «janela de oportunidade» para um tema entrar na agenda?', ['Problemas, soluções e política', 'Receita, despesa e dívida', 'Executivo, Legislativo e Judiciário', 'Partidos, sindicatos e mídia'], 0, 'Os fluxos de problemas, de soluções (políticas) e de política (politics) se juntam em uma janela.'),
                mc('O que são atores com poder de veto (Tsebelis)?', ['Atores cuja concordância é necessária para mudar o status quo', 'Qualquer cidadão', 'Apenas partidos pequenos', 'Somente órgãos de controle'], 0, 'Quanto mais atores com veto e quanto mais divergentes, mais difícil mudar o status quo.'),
                tf('A análise de custo-benefício deve considerar apenas o custo para o governo, sem avaliar quem arca com os custos e quem se beneficia.', false, 'Falso. Uma boa análise inclui efeitos indiretos e a distribuição de custos e benefícios entre grupos.'),
                open('Escolha uma política (por exemplo, a criação de um novo imposto ou programa) e aponte três atores com poder de veto ou de influência, seus interesses prováveis e uma estratégia de implementação que reduza resistências.', ['Identifica atores relevantes', 'Descreve interesses e recursos', 'Propõe estratégia de implementação', 'Reconhece incertezas'], 'Para um programa municipal de saúde, os atores incluem a Câmara Municipal (aprova orçamento e leis), o Conselho Municipal de Saúde (controle social) e entidades profissionais (apoio técnico e possíveis resistências). A estratégia inclui projeto-piloto, indicadores públicos, diálogo com conselhos e treinamento das equipes, reconhecendo incertezas sobre custo e adesão.', 'case_study'),
              ],
            }),
            lesson({
              slug: 'pol7-comportamento-escrita',
              title: 'Comportamento eleitoral, opinião pública e escrita analítica neutra',
              minutes: 17,
              objectives: ['Comparar modelos explicativos do voto', 'Reconhecer polarização afetiva e seus efeitos', 'Redigir um memorando analítico com opções, evidências e incertezas'],
              content: `
## Por que as pessoas votam como votam

A ciência política oferece **modelos**, nenhum suficiente sozinho:

- **Sociológico (Escola de Columbia, Lazarsfeld):** o voto reflete **grupos sociais** (classe, religião, local) e **redes de relações**.
- **Psicossocial (Escola de Michigan, Campbell et al.):** a **identificação partidária**, formada cedo na vida, orienta percepções e voto.
- **Racional (Anthony Downs, 1957):** eleitores comparam **benefícios esperados** de cada candidato; partidos e candidatos buscam votos. Críticas apontam que votar tem custo e probabilidade ínfima de decidir a eleição, o que torna a participação um desafio de explicação.
- **Voto retrospectivo (Morris Fiorina):** eleitores avaliam o **desempenho passado** do governo, sobretudo na economia, e premiam ou punem.
- **Fatores de curto prazo:** candidatos, campanhas, mídia, eventos, pesquisas.

No Brasil, estudos apontam a importância de **avaliação do governo**, **fatores regionais**, **redes de apoio locais**, **identidades** e, nos últimos anos, **polarização** e **redes sociais**, com discussões sobre o peso relativo de cada um. A **volatilidade** eleitoral e a **fragmentação partidária** são temas de pesquisa.

## Opinião pública

Opinião pública não é uma soma mecânica de opiniões fixas: depende de **enquadramentos**, **informação**, **grupos de referência** e do **modo como as perguntas são feitas**. Respostas a pesquisas podem mudar com a formulação. **Atitudes** tendem a ser mais estáveis do que **intenções de voto**.

## Polarização

**Polarização ideológica** é a distância entre posições; **polarização afetiva** é a antipatia entre grupos políticos (**Iyengar** e colegas). Estudos associam a polarização afetiva a menor disposição ao diálogo, à desconfiança em instituições e a viés na percepção de fatos. Pesquisadores discutem causas (mídia, redes, instituições, desigualdade) e efeitos, sem consenso.

### O que fazer como cidadão

- Procure **entender o melhor argumento** do outro lado.
- Distinga **crítica a ideias** de **ataque a pessoas**.
- Desconfie de textos que **só retratam o outro lado como mau ou tolo**.
- Reconheça **pontos em comum** (por exemplo, preocupação com segurança ou educação) mesmo quando as soluções divergem.

## Escrita analítica: o memorando de política

Um **memorando de política** (*policy memo*) é um texto curto para quem precisa decidir. Estrutura sugerida (1 a 2 páginas):

1. **Resumo:** problema e recomendação em 3 a 5 linhas.
2. **Problema:** o que acontece, com dados e fontes.
3. **Opções:** 2 a 4 alternativas, incluindo manter como está.
4. **Critérios:** como comparar (custo, eficácia, equidade, viabilidade, riscos).
5. **Análise:** cada opção segundo os critérios, com evidências.
6. **Recomendação** ou próximos passos, deixando claras as **incertezas** e os **valores** em jogo.
7. **Fontes.**

### Princípios de neutralidade e rigor

- **Descreva antes de prescrever.**
- Use **linguagem neutra**; evite adjetivos de torcida.
- Apresente a **melhor versão** de cada opção.
- Separe **fatos**, **estimativas** e **juízos de valor**.
- Informe **limitações** e o que mudaria a conclusão.
- Cite **fontes verificáveis** e reconheça **conflitos de interesse**.
- **Proteja dados pessoais** e evite expor pessoas privadas.

### Exemplo de frase neutra

«Os dados do IBGE para 2023 indicam X. Defensores da proposta A argumentam Y; críticos apontam Z. A evidência disponível não permite concluir sobre W.»`,
              practice: 'Redija um memorando de uma página sobre um problema público real: resumo, problema, três opções com critérios explícitos, recomendação condicional («se o critério prioritário for X, então a opção A») e incertezas. Peça a uma pessoa de visão política diferente que aponte se ela se sentiu representada.',
              summary: 'Há vários modelos explicativos do voto (sociológico, psicossocial, racional, retrospectivo), nenhum suficiente sozinho. Polarização afetiva afeta o diálogo. Um bom memorando apresenta problema, opções, critérios, evidências e incertezas, com linguagem neutra e fontes verificáveis.',
              references: [refs.downs, refs.campbell, refs.fiorina, refs.iyengar],
              exercises: [
                mc('Que modelo explica o voto sobretudo pela avaliação do desempenho passado do governo?', ['Modelo sociológico', 'Voto retrospectivo', 'Identificação partidária apenas', 'Modelo religioso'], 1, 'Fiorina e outros mostram que eleitores recompensam ou punem o governo por resultados, sobretudo econômicos.'),
                mc('O que é polarização afetiva?', ['A distância entre posições ideológicas apenas', 'A antipatia e a desconfiança entre grupos políticos', 'O voto em branco', 'A abstenção'], 1, 'Refere-se à hostilidade emocional entre grupos políticos, e não só à distância de ideias.'),
                tf('Um bom memorando de política deve apresentar apenas a opção preferida pelo autor, sem discutir alternativas.', false, 'Falso. Deve comparar alternativas com critérios explícitos, incluindo manter o status quo, e informar incertezas.'),
                open('Escolha um problema público e escreva o resumo (5 linhas) de um memorando de política que apresente duas opções com critérios explícitos, sem indicar partido ou candidato.', ['Define o problema com um dado', 'Apresenta duas opções', 'Explicita critérios de comparação', 'Usa linguagem neutra e indica incertezas'], 'Problema: a fila para consultas básicas na rede municipal de saúde supera 40 dias (dados do município). Opção A: ampliar horário das unidades; Opção B: contratar mais equipes com telessaúde. Critérios: custo, tempo de espera, equidade de acesso e viabilidade administrativa. A evidência sobre B ainda é limitada em locais com baixa conectividade; a escolha depende do peso dado a velocidade de implementação e a equidade territorial.', 'project'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n7-analise-politica',
    title: 'Avaliação final — Análise política e pensamento crítico',
    passingScore: 0.7,
    questions: [
      mc('Qual falácia consiste em distorcer a posição do oponente para refutá-la com mais facilidade?', ['Espantalho', 'Post hoc', 'Apelo à autoridade', 'Falso dilema'], 0, 'O espantalho substitui o argumento real por uma versão enfraquecida.'),
      mc('Qual é a melhor descrição de desinformação (disinformation)?', ['Informação falsa difundida com intenção de enganar', 'Erro inocente', 'Notícia verdadeira e útil', 'Opinião impopular'], 0, 'A intenção é o critério que a distingue da informação equivocada.'),
      num('Pela regra prática margem ≈ 1 ÷ √n, qual a margem de erro aproximada, em pontos percentuais, de uma pesquisa com n = 1.600 entrevistas?', 2.5, 'Margem ≈ 1 ÷ √1600 = 1 ÷ 40 = 0,025, ou 2,5 pontos percentuais.', 0.1),
      tf('Quando dois candidatos estão dentro da margem de erro, não se pode afirmar com segurança quem lidera.', true, 'Verdadeiro: é o chamado empate técnico.'),
      mc('Segundo Tsebelis, o que torna mais difícil mudar o status quo?', ['Poucos atores de veto com preferências semelhantes', 'Muitos atores de veto com preferências diferentes', 'Mais eleições', 'Mais impostos'], 1, 'Quanto mais vetos e quanto mais distintas as preferências, maior a estabilidade do status quo.'),
      mc('Que elemento NÃO deve faltar em um memorando de política?', ['Opções e critérios explícitos', 'Slogans de campanha', 'Ataques a adversários', 'Previsões sem fonte'], 0, 'Um bom memorando compara alternativas por critérios claros, com fontes e incertezas.'),
      mc('Qual situação ilustra o efeito de enquadramento (framing)?', ['Reagir de modo diferente a «90% de sobrevivência» e a «10% de mortalidade», que informam o mesmo fato', 'Buscar só as informações que confirmam o que já pensamos', 'Lembrar melhor do que ocorreu por último', 'Ignorar dados oficiais'], 0, 'No enquadramento, a mesma informação provoca reações distintas conforme a formulação.'),
      mc('Que modelo explica o voto sobretudo pela identificação partidária formada cedo na vida?', ['Escola de Michigan (psicossocial)', 'Escola de Columbia (sociológico)', 'Modelo racional de Downs', 'Voto retrospectivo'], 0, 'A Escola de Michigan (Campbell et al.) enfatiza a identificação partidária.'),
    ],
  },
};
