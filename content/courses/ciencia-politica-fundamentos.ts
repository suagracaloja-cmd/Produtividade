import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf, txt } from '../helpers';

const refs = {
  bobbio: ref('Bobbio, N.; Matteucci, N.; Pasquino, G. — Dicionário de Política (Editora UnB)'),
  dahl: ref('Dahl, R. — Poliarquia: Participação e Oposição (Edusp)'),
  montesquieu: ref('Montesquieu — Do Espírito das Leis (1748)'),
  cf88: ref('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
  tse: ref('Tribunal Superior Eleitoral — Eleições e sistema eleitoral', 'https://www.tse.jus.br'),
  heywood: ref('Heywood, A. — Political Ideologies: An Introduction (Palgrave)'),
};

export const cienciaPoliticaFundamentos: Course = {
  slug: 'ciencia-politica-fundamentos',
  academy: 'politics',
  title: 'Fundamentos de ciência política',
  description: 'Uma introdução plural e apartidária: o que é política, Estado, regimes e sistemas de governo, separação de poderes, eleições, panorama das ideologias e como analisar informações políticas com evidências.',
  syllabus: 'Conceitos de poder e política; Estado, formas de Estado e de governo; regimes políticos e sistemas de governo; separação dos poderes e Constituição; sistemas eleitorais e partidos; panorama descritivo das principais ideologias e suas críticas; análise crítica de fatos, argumentos e fontes. O curso não recomenda partidos, candidatos ou ideologias.',
  objectives: [
    'Distinguir fatos, valores, hipóteses e argumentos em debates políticos',
    'Explicar Estado, regime e sistema de governo com exemplos',
    'Descrever a separação de poderes e a estrutura política brasileira',
    'Compreender como funcionam os sistemas eleitorais',
    'Apresentar o melhor argumento de diferentes correntes de pensamento, com fontes',
  ],
  difficulty: 'beginner',
  levelCode: 'N1',
  order: 1,
  units: [
    {
      title: 'Conceitos e instituições',
      description: 'Poder, Estado, regimes, poderes e eleições.',
      modules: [
        {
          slug: 'poder-estado-regimes',
          title: 'Poder, Estado e regimes',
          lessons: [
            lesson({
              slug: 'pol-o-que-e-politica',
              title: 'O que é política e o que estuda a ciência política',
              minutes: 12,
              objectives: ['Definir política e poder', 'Distinguir afirmações de fato, de valor e hipóteses', 'Reconhecer o compromisso de pluralismo do curso'],
              content: `
## Política vai além de eleições

**Política** é a atividade de tomar e executar **decisões coletivas** sobre como organizar a vida em sociedade: quem decide, como se decide, quem ganha e quem perde o quê. Ela existe em governos, mas também em associações, empresas, escolas e famílias.

### Poder, autoridade e legitimidade

- **Poder:** capacidade de fazer com que outros ajam de determinada forma.
- **Autoridade:** poder reconhecido como **legítimo**.
- **Legitimidade:** aceitação de que o poder é justo ou apropriado. Max Weber descreveu três fontes: **tradicional** (costume), **carismática** (qualidades de um líder) e **racional-legal** (regras e leis impessoais), a base dos Estados modernos.

### O que a ciência política faz

Estuda **instituições** (parlamentos, tribunais, partidos), **comportamentos** (voto, participação), **ideias** e **políticas públicas**, buscando descrever, comparar e explicar. Usa **evidências**: dados, documentos, experimentos, estudos de caso e comparações entre países.

### Fatos, valores e hipóteses

Para analisar o debate político, separe três tipos de afirmação:

- **Afirmação de fato (empírica):** pode ser verificada com evidência. «A inflação de 2023 foi X%» (conferível em fonte oficial).
- **Afirmação de valor (normativa):** diz como as coisas **deveriam** ser. «O Estado deve garantir saúde gratuita» é um juízo de valor, que se discute com argumentos sobre justiça, liberdade e prioridades, não só com dados.
- **Hipótese causal:** propõe relação de causa e efeito. «Mais policiamento reduz crimes» pode ser testada, mas exige cuidado para não confundir correlação com causa.

Muitas discussões azedam porque as pessoas discordam de **valores** e fingem que discordam de **fatos** (ou vice-versa).

### Compromisso deste curso

Este curso é **apartidário e plural**: apresenta correntes de pensamento e seus melhores argumentos e críticas, indica fontes e **não recomenda candidatos, partidos ou ideologias**. A conclusão é sua.`,
              practice: 'Escolha uma frase política que você ouviu recentemente. Classifique-a como fato, valor ou hipótese causal. Se for fato, aponte uma fonte primária que poderia verificá-la; se for valor, escreva um argumento a favor e um contra.',
              summary: 'Política é a tomada de decisões coletivas. Poder legítimo é autoridade. A ciência política usa evidências para descrever e explicar. Separar fatos, valores e hipóteses causais melhora o debate; o curso é plural e não recomenda partidos ou ideologias.',
              references: [refs.bobbio],
              exercises: [
                mc('Qual afirmação é um juízo de valor (normativo)?', ['A taxa de desemprego foi de 8% no trimestre', 'O governo deve priorizar a educação básica', 'O Senado tem 81 integrantes', 'A inflação caiu em março'], 1, 'Dizer o que "deve" ser feito é um juízo de valor, não uma afirmação que se resolve apenas com dados.'),
                match('Associe o conceito à definição:', [['Poder', 'Capacidade de fazer com que outros ajam de certa forma'], ['Legitimidade', 'Aceitação de que o poder é justo ou apropriado'], ['Hipótese causal', 'Proposta de relação de causa e efeito']], 'Os três conceitos aparecem em quase toda análise política.'),
                tf('A ciência política só se interessa por eleições e partidos.', false, 'Falso. Estuda também instituições, comportamento, ideias e políticas públicas, entre outros temas.'),
                open('Dê um exemplo de debate em que as pessoas discordam de valores, mas parecem discordar de fatos. Explique a diferença.', ['Identifica um tema concreto', 'Separa a discordância de valores da discordância factual', 'Mostra como evidências ajudam com os fatos', 'Reconhece que valores exigem argumentação ética'], 'Em debates sobre impostos, duas pessoas podem concordar que a arrecadação aumentou (fato), mas discordar se o Estado deve redistribuir mais ou menos (valor). Dados resolvem o primeiro ponto; o segundo depende de prioridades como igualdade, liberdade e eficiência.'),
              ],
            }),
            lesson({
              slug: 'pol-estado-regimes-sistemas',
              title: 'Estado, regimes políticos e sistemas de governo',
              minutes: 16,
              prerequisites: ['O que é política e o que estuda a ciência política'],
              objectives: ['Listar os elementos do Estado', 'Diferenciar forma de Estado, forma de governo, regime e sistema de governo', 'Comparar presidencialismo e parlamentarismo'],
              content: `
## Estado

Os elementos clássicos do **Estado** são **território**, **povo** (população) e **soberania** (poder supremo dentro do território, sem subordinação a outro Estado), exercidos por meio de um **governo**. Não confunda: **Estado** é a estrutura permanente; **governo** é o grupo que dirige o Estado por um período.

### Quatro conceitos que costumam ser misturados

1. **Forma de Estado:** como o poder é distribuído **no território**.
   - **Unitário:** um centro de poder político (ex.: França, Portugal).
   - **Federal:** poder dividido entre o governo central e entes regionais com autonomia (ex.: Brasil, Estados Unidos, Alemanha). No Brasil: União, Estados, Distrito Federal e Municípios.
   - **Confederação:** união de Estados soberanos por tratado (rara hoje).
2. **Forma de governo:** como se organiza o **chefe de Estado**.
   - **República:** chefe de Estado eleito para mandato temporário.
   - **Monarquia:** chefe de Estado em regra vitalício e hereditário (ex.: Reino Unido, Espanha, Japão — em geral monarquias **constitucionais**, com poderes limitados).
3. **Regime político:** como o poder é **exercido e limitado** e como os cidadãos participam.
   - **Democracia:** eleições livres e competitivas, direitos políticos e civis, liberdade de imprensa e de associação, alternância possível no poder e limites legais ao governo.
   - **Autoritarismo:** poder concentrado, pluralismo político restrito.
   - **Totalitarismo:** controle estatal ampliado sobre quase toda a vida social (ex.: nazismo, estalinismo).
   Na prática, existem **regimes híbridos** e graus de democracia: índices como os de V-Dem, Freedom House e The Economist Intelligence Unit tentam medi-los, com metodologias e resultados que variam e devem ser consultados com espírito crítico.
4. **Sistema de governo:** como se relacionam **Executivo e Legislativo**.

### Sistemas de governo

| | Presidencialismo | Parlamentarismo |
|---|---|---|
| Chefe de Estado e de governo | Mesma pessoa (presidente) | Separados: chefe de Estado (presidente ou monarca) e chefe de governo (primeiro-ministro) |
| Origem do chefe de governo | Eleição direta ou indireta, com mandato fixo | Escolhido pelo parlamento, depende da sua confiança |
| Remoção | Em geral, só por impeachment ou crime | Pode cair com voto de desconfiança |
| Exemplos | Brasil, EUA, México | Reino Unido, Alemanha, Japão |

Existe ainda o **semipresidencialismo** (por exemplo, França e Portugal), com presidente eleito e primeiro-ministro responsável perante o parlamento.

Nenhum sistema é "o certo": cada um tem pontos fortes e fragilidades discutidos por cientistas políticos, como a rigidez dos mandatos no presidencialismo e a necessidade de coalizões estáveis no parlamentarismo.`,
              practice: 'Escolha três países (por exemplo, Brasil, Alemanha e França). Preencha uma tabela com forma de Estado, forma de governo, sistema de governo e quem é o chefe de Estado e o chefe de governo. Consulte fontes oficiais ou enciclopédias confiáveis.',
              summary: 'O Estado tem território, povo e soberania. Distinga forma de Estado (unitário/federal), forma de governo (república/monarquia), regime (democracia, autoritarismo, totalitarismo) e sistema de governo (presidencialismo, parlamentarismo, semipresidencialismo).',
              references: [refs.bobbio, refs.dahl, refs.cf88],
              exercises: [
                mc('Qual dos itens NÃO é um elemento clássico do Estado?', ['Território', 'Povo', 'Soberania', 'Partido político majoritário'], 3, 'Território, povo e soberania são os elementos clássicos; partidos não são elemento definidor do Estado.'),
                match('Associe cada conceito à pergunta que ele responde:', [['Forma de Estado', 'Como o poder se distribui no território?'], ['Forma de governo', 'República ou monarquia?'], ['Sistema de governo', 'Como se relacionam Executivo e Legislativo?']], 'Forma de Estado, forma de governo, regime e sistema de governo respondem a perguntas diferentes.'),
                tf('No presidencialismo, em geral, chefe de Estado e chefe de governo são a mesma pessoa.', true, 'Verdadeiro. No presidencialismo, o presidente acumula as duas funções.'),
                mc('Qual característica é típica do parlamentarismo?', ['O chefe de governo tem mandato fixo e independe do parlamento', 'O chefe de governo depende da confiança do parlamento e pode cair com voto de desconfiança', 'Não existe Poder Legislativo', 'Os juízes escolhem o primeiro-ministro'], 1, 'No parlamentarismo, o governo responde ao parlamento e pode ser destituído por perda de confiança.'),
              ],
            }),
            lesson({
              slug: 'pol-poderes-constituicao',
              title: 'Separação dos poderes e Constituição',
              minutes: 14,
              prerequisites: ['Estado, regimes políticos e sistemas de governo'],
              objectives: ['Explicar a separação dos poderes e os freios e contrapesos', 'Descrever o que é uma Constituição e os direitos fundamentais', 'Identificar a estrutura dos poderes no Brasil'],
              content: `
## Dividir para limitar

A ideia de **separação dos poderes**, associada a Montesquieu (*Do Espírito das Leis*, 1748), propõe que **funções diferentes** sejam exercidas por **órgãos diferentes**, para que o poder não se concentre:

- **Executivo:** administra e executa as leis, conduz as políticas públicas.
- **Legislativo:** elabora leis e fiscaliza o Executivo.
- **Judiciário:** aplica as leis a casos concretos e resolve conflitos, inclusive controlando se leis respeitam a Constituição.

### Freios e contrapesos

Cada poder **limita** os outros. Exemplos no Brasil: o presidente pode **vetar** projetos aprovados pelo Congresso, que pode **derrubar o veto**; o Judiciário pode declarar uma lei **inconstitucional**; o Legislativo pode instaurar **processo de impeachment** contra o presidente, observados os ritos da Constituição; o Senado aprova ministros do Supremo indicados pelo presidente.

### Constituição

A **Constituição** é a lei fundamental de um Estado: organiza os poderes, define competências e **garante direitos fundamentais** (como liberdade de expressão, igualdade perante a lei, devido processo legal, direitos sociais). Normalmente é **hierarquicamente superior** às demais leis e **mais difícil de alterar** (no Brasil, por emenda constitucional com votação qualificada).

A **Constituição Federal de 1988** estabelece, entre outros pontos, que o Brasil é uma **República Federativa** e um **Estado Democrático de Direito**, com poderes **independentes e harmônicos** entre si (art. 2º) e voto direto, secreto, universal e periódico.

### Estrutura no Brasil

- **Legislativo (Congresso Nacional):** Câmara dos Deputados (513 membros) e Senado Federal (81 membros, três por unidade da federação), além de Assembleias Legislativas (estados) e Câmaras Municipais.
- **Executivo:** presidente, governadores e prefeitos, com seus ministérios e secretarias.
- **Judiciário:** Supremo Tribunal Federal, Superior Tribunal de Justiça, tribunais regionais e estaduais, juízes de primeira instância, entre outros.
- **Instituições autônomas importantes:** Ministério Público e tribunais de contas.

### Estado de Direito

Significa que **governantes também estão submetidos às leis**. Informações sobre normas e decisões estão disponíveis em fontes primárias (Planalto, Congresso, tribunais).`,
              practice: 'Pesquise um caso real em que um poder limitou outro (um veto derrubado, uma lei declarada inconstitucional, uma CPI). Descreva em 5 linhas qual poder agiu, qual instrumento usou e qual foi o resultado, citando a fonte primária.',
              summary: 'A separação de poderes distribui as funções de executar, legislar e julgar, e os freios e contrapesos fazem cada poder limitar os outros. A Constituição é a lei fundamental que organiza o Estado e garante direitos; no Brasil, a CF/88 define uma República Federativa e um Estado Democrático de Direito.',
              references: [refs.montesquieu, refs.cf88],
              exercises: [
                match('Associe cada poder à sua função principal:', [['Executivo', 'Administrar e executar as leis'], ['Legislativo', 'Elaborar leis e fiscalizar o Executivo'], ['Judiciário', 'Aplicar a lei a casos concretos e resolver conflitos']], 'Cada poder exerce uma função típica, ainda que haja funções atípicas.'),
                mc('Qual exemplo ilustra "freios e contrapesos"?', ['O presidente poder vetar um projeto de lei e o Congresso poder derrubar o veto', 'Um único órgão fazer, executar e julgar as leis', 'Os poderes nunca interagirem', 'O Judiciário nomear o Legislativo'], 0, 'O veto e a derrubada do veto mostram dois poderes controlando-se mutuamente.'),
                tf('Pela Constituição de 1988, os poderes da União são independentes e harmônicos entre si.', true, 'Verdadeiro. O art. 2º estabelece que o Legislativo, o Executivo e o Judiciário são independentes e harmônicos.'),
                txt('Quantos senadores cada unidade da federação elege no Brasil? (só o número)', ['3', 'três', 'tres'], 'Cada estado e o Distrito Federal elegem três senadores, totalizando 81.'),
              ],
            }),
            lesson({
              slug: 'pol-eleicoes-partidos',
              title: 'Eleições, sistemas eleitorais e partidos',
              minutes: 14,
              prerequisites: ['Separação dos poderes e Constituição'],
              objectives: ['Diferenciar sistema majoritário e proporcional', 'Descrever o sistema eleitoral brasileiro em linhas gerais', 'Explicar o papel dos partidos'],
              content: `
## Transformando votos em representantes

Um **sistema eleitoral** é o conjunto de regras que converte votos em cargos. As regras importam: com os mesmos votos, regras diferentes podem produzir resultados diferentes.

### Principais famílias

- **Majoritário:** vence quem tem mais votos (ou a maioria). Exemplo: eleição para presidente, governadores, prefeitos e senadores no Brasil. Pode ter **um turno** (maioria simples) ou **dois turnos** (se ninguém alcançar a maioria absoluta dos votos válidos, os dois mais votados disputam um segundo turno).
- **Proporcional:** as cadeiras são distribuídas de acordo com a **proporção de votos** de cada partido ou coligação. Exemplo no Brasil: deputados federais, estaduais e vereadores. Tende a representar mais correntes, mas pode levar a muitos partidos.
- **Misto:** combina elementos dos dois (ex.: Alemanha).

### O caso brasileiro em linhas gerais

- **Voto obrigatório** entre 18 e 70 anos; **facultativo** para jovens de 16 e 17, maiores de 70 e analfabetos.
- Presidente: mandato de 4 anos, com possibilidade de **uma reeleição consecutiva**, em dois turnos se necessário.
- Senado: mandato de 8 anos, com renovação alternada de um e de dois terços.
- Câmara dos Deputados: sistema proporcional, com distribuição das cadeiras por estado, observados mínimo e máximo por unidade da federação.
- **Justiça Eleitoral** organiza e fiscaliza as eleições; regras mudam por emendas e leis, portanto confira sempre o **TSE**.

### Partidos políticos

Organizam a competição eleitoral e a representação: agregam interesses, apresentam candidatos e programas, estruturam o debate e a atuação no Legislativo. Sistemas variam: **bipartidário** (poucos partidos competitivos), **multipartidário** (muitos). Estudos mostram que o número de partidos se relaciona com o sistema eleitoral, mas não é o único fator.

### Participação política além do voto

Associações, sindicatos, conselhos, consultas e audiências públicas, movimentos sociais, petições e controle social dos gastos públicos (portais de transparência) são formas de participar entre as eleições.

### Informação eleitoral confiável

Dados de candidatos, prestação de contas e resultados estão em fontes oficiais, como o portal do TSE. Para decidir o voto, compare **propostas, histórico e fontes diversas**; este curso não indica candidatos nem partidos.`,
              practice: 'Pesquise no portal do TSE o resultado de uma eleição municipal da sua cidade. Identifique quem foi eleito, quantos votos válidos houve e se houve segundo turno. Calcule o percentual do candidato vencedor sobre os votos válidos.',
              summary: 'Sistemas majoritários elegem quem tem mais votos; os proporcionais distribuem cadeiras conforme a proporção de votos. O Brasil usa majoritário para chefes do Executivo e senadores e proporcional para o Legislativo, exceto o Senado. Partidos organizam a competição; fontes oficiais como o TSE são essenciais para se informar.',
              references: [refs.tse, refs.cf88],
              exercises: [
                match('Associe o cargo ao sistema eleitoral predominante no Brasil:', [['Presidente da República', 'Majoritário, com possibilidade de segundo turno'], ['Deputado federal', 'Proporcional'], ['Senador', 'Majoritário']], 'Cargos do Executivo e de senador são majoritários; deputados e vereadores, proporcionais.'),
                mc('O que caracteriza o sistema proporcional?', ['Vence apenas quem tem mais votos individualmente', 'As cadeiras são distribuídas conforme a proporção de votos dos partidos', 'Só existem dois partidos', 'Os mandatos são vitalícios'], 1, 'No sistema proporcional, a distribuição das cadeiras reflete a proporção de votos recebidos.'),
                tf('No Brasil, o voto é obrigatório para jovens de 16 e 17 anos.', false, 'Falso. Aos 16 e 17 anos o voto é facultativo, assim como para maiores de 70 anos e analfabetos.'),
                open('Cite uma vantagem e uma limitação do sistema majoritário e do proporcional.', ['Aponta ao menos uma vantagem do majoritário', 'Aponta ao menos uma limitação do majoritário', 'Aponta ao menos uma vantagem do proporcional', 'Aponta ao menos uma limitação do proporcional'], 'Majoritário: tende a produzir resultados claros e governos mais definidos, mas deixa sem representação quem votou nos derrotados. Proporcional: reflete melhor a diversidade de votos, mas pode fragmentar o Legislativo em muitos partidos e dificultar a formação de maiorias.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Ideias e análise',
      description: 'Panorama das ideologias e análise crítica.',
      modules: [
        {
          slug: 'ideias-e-analise',
          title: 'Ideologias e pensamento crítico',
          lessons: [
            lesson({
              slug: 'pol-panorama-ideologias',
              title: 'Panorama plural das principais ideologias',
              minutes: 16,
              prerequisites: ['O que é política e o que estuda a ciência política'],
              objectives: ['Descrever as ideias centrais de diferentes correntes políticas', 'Apresentar críticas feitas a cada corrente', 'Reconhecer os limites do eixo esquerda-direita'],
              content: `
## Uma advertência inicial

**Ideologia** é um conjunto de ideias sobre como a sociedade é e como deveria ser. Este panorama **descreve** correntes com as suas próprias palavras e as **críticas** que recebem, sem tomar partido. Dentro de cada corrente há **muita diversidade**, e as pessoas costumam combinar ideias de várias delas.

### Liberalismo (clássico)

Ênfase na **liberdade individual**, em **direitos civis e propriedade**, em limites ao poder do Estado, no Estado de Direito e, em geral, na **economia de mercado**. Referências históricas: Locke, Adam Smith, Stuart Mill. *Críticas comuns:* pode tolerar desigualdades e deixar necessidades básicas sem cobertura; correntes liberais **igualitárias** respondem defendendo direitos sociais compatíveis com a liberdade.

### Conservadorismo

Valoriza **tradição, instituições, estabilidade e mudança gradual**, desconfiando de reformas radicais (Burke é referência clássica). Existem versões mais voltadas à moral e à cultura, à economia ou à ordem. *Críticas comuns:* pode resistir a mudanças necessárias e preservar privilégios; os defensores respondem que o gradualismo evita danos imprevistos.

### Socialismo e social-democracia

Ênfase na **igualdade** e na **redução das desigualdades**, na ação coletiva e, em diferentes graus, na regulação ou propriedade social de meios de produção. A **tradição marxista** analisa classes e conflitos econômicos; a **social-democracia** busca combinar democracia, mercado e um forte Estado de bem-estar. *Críticas comuns:* riscos de ineficiência, de concentração de poder e de redução de liberdades; os defensores apontam ganhos em proteção social e redução de desigualdades em diversos países.

### Anarquismo

Desconfiança da **autoridade coercitiva**, particularmente do Estado, e defesa da **organização voluntária e horizontal**. Há vertentes individualistas e coletivistas. *Críticas comuns:* dificuldade de garantir segurança e cooperação em larga escala.

### Nacionalismo

Valoriza a **nação** como comunidade política e cultural, a soberania e a identidade comum. Pode ser **cívico** (baseado em instituições e cidadania) ou **étnico-cultural**. *Críticas comuns:* risco de exclusão de minorias e de conflitos entre nações.

### Outras correntes e movimentos

**Ambientalismo** (limites ecológicos e justiça entre gerações), **feminismo** (igualdade de gênero e fim de discriminações), **republicanismo** (virtude cívica e participação), **democracia cristã**, entre outras, e movimentos que cruzam as categorias acima.

### O eixo esquerda-direita

É útil, mas **simplifica**: pessoas podem ser, por exemplo, favoráveis à liberdade econômica e à proteção ambiental, ou a mais proteção social e a valores tradicionais. O significado de "esquerda" e "direita" **muda** com o país e a época. Prefira discutir **propostas e valores específicos** a rótulos.

### Como usar este panorama

Para cada corrente, pergunte: qual **problema** ela quer resolver? Qual **valor** prioriza? Que **evidências** a favorecem ou contrariam? Quais **trade-offs** envolve? Tente expor **o melhor argumento de cada uma** antes de criticá-la.`,
              practice: 'Escolha um tema concreto (por exemplo, política de moradia, imposto sobre grandes fortunas ou regulação de plataformas digitais). Escreva em 3 a 4 linhas o melhor argumento que cada uma de três correntes diferentes daria, sem ironia, e depois um dado que você precisaria conferir para avaliá-los.',
              summary: 'Liberalismo, conservadorismo, socialismo e social-democracia, anarquismo, nacionalismo e movimentos contemporâneos priorizam valores diferentes e recebem críticas diferentes. O eixo esquerda-direita simplifica e varia; discuta propostas e evidências, e exponha o melhor argumento de cada corrente.',
              references: [refs.heywood, refs.bobbio],
              exercises: [
                match('Associe a corrente à ênfase central descrita por seus defensores:', [['Liberalismo clássico', 'Liberdade individual e limites ao poder do Estado'], ['Conservadorismo', 'Tradição, instituições e mudança gradual'], ['Social-democracia', 'Democracia e mercado com Estado de bem-estar para reduzir desigualdades']], 'Cada corrente tem prioridades de valor diferentes; descrevê-las fielmente é o primeiro passo para debater com respeito.'),
                tf('O eixo esquerda-direita descreve perfeitamente todas as posições políticas e tem o mesmo significado em todos os países e épocas.', false, 'Falso. Ele é útil mas simplifica, e seu significado muda conforme o país e o momento histórico.'),
                mc('Qual atitude é recomendada ao estudar uma ideologia?', ['Aprender apenas as críticas de seus adversários', 'Expor o melhor argumento da corrente e também as críticas que ela recebe', 'Ignorar fontes primárias', 'Rotular quem pensa diferente'], 1, 'O estudo plural combina o melhor argumento de cada corrente com as críticas e as evidências.'),
                open('Escolha uma política pública e apresente o melhor argumento de duas correntes diferentes sobre ela, sem caricaturar nenhuma.', ['Escolhe uma política pública concreta', 'Apresenta o argumento de duas correntes com fidelidade', 'Evita ironia e rótulos', 'Indica um dado ou evidência para verificar'], 'Tema: política de cotas em universidades. Argumento de uma corrente igualitária: reduzem desigualdades históricas e ampliam o acesso. Argumento de uma corrente liberal-meritocrática: o critério ideal deve ser individual, e há alternativas, como ampliar a qualidade do ensino básico. Para avaliar: dados sobre desempenho e permanência dos cotistas e sobre o acesso antes e depois.'),
              ],
            }),
            lesson({
              slug: 'pol-analise-critica-evidencias',
              title: 'Analisando informações políticas com evidências',
              minutes: 14,
              prerequisites: ['Panorama plural das principais ideologias'],
              objectives: ['Distinguir correlação e causalidade', 'Avaliar a qualidade de uma fonte', 'Reconhecer vieses e falácias comuns no debate político'],
              content: `
## Pensar antes de compartilhar

Notícias, vídeos e publicações políticas misturam **fato, opinião e emoção**. Algumas ferramentas ajudam a analisar com calma.

### 1. Qual é a fonte?

- **Primária:** o documento, dado ou fala original (texto da lei, resultado oficial do TSE, série do IBGE, discurso na íntegra).
- **Secundária:** quem interpreta ou resume (reportagens, análises).
- Pergunte: quem produziu? Com que **método**? Há **conflito de interesse**? A informação aparece em **fontes independentes**? Qual é a **data**? (Estatísticas antigas podem estar desatualizadas.)

### 2. Correlação não é causalidade

Duas coisas variarem juntas não prova que uma causa a outra: pode haver **terceiro fator**, **coincidência** ou **causalidade reversa**. Para sustentar causalidade, estudos buscam **comparações cuidadosas**, **grupos de controle** e experimentos naturais.

### 3. Atenção aos números

- **Absoluto × relativo:** «dobrou» de 1 para 2 casos não é o mesmo que de 1.000 para 2.000.
- **Média × mediana:** a média da renda pode subir por causa de poucos muito ricos.
- **Escala do gráfico:** eixos cortados exageram diferenças.
- **Amostra:** pesquisas têm **margem de erro** e dependem de amostra representativa.

### 4. Vieses e falácias comuns

- **Viés de confirmação:** aceitar o que confirma o que já pensamos e rejeitar o contrário.
- **Ad hominem:** atacar a pessoa em vez do argumento.
- **Espantalho:** distorcer o argumento do outro para derrotá-lo mais fácil.
- **Falso dilema:** apresentar só duas opções quando existem mais.
- **Apelo à autoridade ou à maioria:** "todo mundo sabe" não é evidência.
- **Generalização apressada:** concluir sobre um grupo a partir de um caso.

### 5. Hábitos de um leitor crítico

1. Leia além do título.
2. **Cheque** em pelo menos duas fontes de perspectivas diferentes.
3. Procure o **dado original**.
4. Diferencie **notícia** de **opinião**.
5. Esteja disposto a **mudar de ideia** diante de evidências.
6. Antes de compartilhar, pergunte: "isso é verdadeiro e útil?".`,
              practice: 'Escolha uma notícia política recente. Encontre a fonte primária (dado, texto ou documento). Responda: quem produziu a informação? A matéria representa fielmente a fonte? Há outra leitura possível? Se houver gráfico, observe a escala do eixo.',
              summary: 'Analisar informações políticas exige identificar a fonte (primária ou secundária), separar correlação de causalidade, cuidar de números e escalas e reconhecer vieses e falácias. Checar em fontes diversas e estar aberto a mudar de ideia são hábitos essenciais.',
              references: [refs.bobbio, refs.heywood],
              exercises: [
                mc('Qual é um exemplo de fonte primária?', ['Um post que resume o conteúdo de uma lei', 'O texto oficial da lei publicado no Diário Oficial', 'Um vídeo de opinião sobre a lei', 'Um comentário em rede social'], 1, 'A fonte primária é o documento original; os demais interpretam ou comentam.'),
                match('Associe a falácia ao seu significado:', [['Ad hominem', 'Atacar a pessoa e não o argumento'], ['Espantalho', 'Distorcer o argumento do outro para derrotá-lo mais fácil'], ['Falso dilema', 'Apresentar apenas duas opções quando existem mais']], 'Reconhecer falácias ajuda a manter o debate focado em argumentos e evidências.'),
                tf('Se duas variáveis variam juntas, uma necessariamente causa a outra.', false, 'Falso. Pode haver um terceiro fator, coincidência ou causalidade reversa; correlação não prova causa.'),
                mc('Qual é o problema de um gráfico de colunas com eixo vertical cortado?', ['Nenhum, é sempre recomendável', 'Pode exagerar diferenças e induzir a erro', 'Impede a leitura dos dados', 'Só funciona com dados negativos'], 1, 'Colunas representam magnitude pelo comprimento; cortar o eixo distorce a comparação.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-ciencia-politica-fundamentos',
    title: 'Avaliação final — Fundamentos de ciência política',
    passingScore: 0.7,
    questions: [
      mc('Qual afirmação é empírica (de fato) e pode ser verificada com dados?', ['O governo deve reduzir impostos', 'A taxa de desemprego no 3º trimestre foi X%, segundo o IBGE', 'Todos merecem moradia', 'A política é suja'], 1, 'Afirmações de fato podem ser verificadas em fontes e dados; as demais expressam valores ou opiniões.'),
      mc('Qual dos itens descreve a forma de governo?', ['Unitário ou federal', 'República ou monarquia', 'Democracia ou autoritarismo', 'Majoritário ou proporcional'], 1, 'República e monarquia são formas de governo; unitário/federal são formas de Estado.'),
      tf('No parlamentarismo, o chefe de governo depende da confiança do parlamento.', true, 'Verdadeiro. O governo pode cair por voto de desconfiança.'),
      mc('O que representa o sistema de "freios e contrapesos"?', ['Cada poder limita e controla os demais', 'Um poder domina os outros', 'Os poderes não podem interagir', 'Apenas o Judiciário limita os outros'], 0, 'Freios e contrapesos distribuem controles recíprocos entre os poderes.'),
      match('Associe o cargo ao tipo de sistema eleitoral predominante:', [['Governador', 'Majoritário'], ['Vereador', 'Proporcional'], ['Prefeito', 'Majoritário']], 'Cargos executivos são majoritários; cargos legislativos municipais e estaduais, proporcionais.'),
      mc('Qual é a duração do mandato de um senador no Brasil?', ['4 anos', '6 anos', '8 anos', '10 anos'], 2, 'Os senadores têm mandato de oito anos, com renovação alternada de um e de dois terços a cada eleição.'),
      mc('Qual atitude é mais adequada ao avaliar uma notícia política?', ['Compartilhar rapidamente se concordar', 'Checar a fonte primária e comparar fontes diversas', 'Confiar apenas no título', 'Ignorar a data'], 1, 'Checar fontes primárias e múltiplas fontes reduz o risco de desinformação.'),
    ],
  },
};
