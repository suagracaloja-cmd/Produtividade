/**
 * Material de referência da Escola de Ciência Política. Regras editoriais (não negociáveis):
 *  - apartidário e plural: nenhum candidato, partido ou ideologia é recomendado ou ridicularizado;
 *  - conceitos descrevem o que cada corrente AFIRMA e o que seus críticos AFIRMAM, atribuindo as posições;
 *  - leituras incluem autores de tradições diferentes; casos mostram mais de uma perspectiva;
 *  - nada de dados atuais (eleições, pesquisas): isso viria de fontes oficiais com data, nunca estático aqui.
 */
const r = (title: string, url?: string, note?: string) => ({ title, ...(url ? { url } : {}), ...(note ? { note } : {}) });

export const politicalConcepts = [
  {
    term: 'Estado',
    definition: 'Organização política que exerce autoridade sobre um território e uma população, geralmente definida pela combinação de território, povo e governo. Max Weber o descreveu como a comunidade que reivindica, com sucesso, o monopólio do uso legítimo da força física em um território.',
    historicalContext: 'O Estado moderno se consolida na Europa entre os séculos XVI e XVIII, com a centralização do poder, a burocracia e a ideia de soberania.',
    related: ['Soberania', 'Legitimidade', 'Estado de direito'],
    references: [r('Weber, M. — A Política como Vocação (1919)')],
  },
  {
    term: 'Soberania',
    definition: 'Poder supremo de um Estado de decidir sobre seu território e povo sem se subordinar a outra autoridade. Distingue-se a soberania externa (independência perante outros Estados) da interna (autoridade final dentro do território).',
    historicalContext: 'Jean Bodin (1576) e Thomas Hobbes (1651) desenvolveram o conceito; Rousseau (1762) associou a soberania ao povo.',
    related: ['Estado', 'Democracia'],
    references: [r('Bodin, J. — Os Seis Livros da República (1576)'), r('Rousseau, J.-J. — Do Contrato Social (1762)')],
  },
  {
    term: 'Legitimidade',
    definition: 'Aceitação social de que a autoridade tem o direito de mandar. Weber distinguiu três tipos ideais: tradicional, carismática e legal-racional (baseada em regras impessoais).',
    historicalContext: 'A discussão sobre legitimidade percorre a filosofia política desde Platão e ganhou formulação sociológica clássica em Weber, no início do século XX.',
    related: ['Estado', 'Estado de direito'],
    references: [r('Weber, M. — Economia e Sociedade (1922)')],
  },
  {
    term: 'Democracia',
    definition: 'Forma de governo em que o poder político é exercido pelo povo, diretamente ou por representantes escolhidos em eleições livres e competitivas. Há concepções mínimas (procedimentais, como as de Schumpeter e Dahl) e concepções mais exigentes, que incluem participação ampla e igualdade substantiva.',
    historicalContext: 'Nasceu em Atenas (séc. V a.C.) como democracia direta; a democracia representativa moderna se desenvolve a partir dos séculos XVIII e XIX, com a ampliação gradual do direito ao voto.',
    related: ['Representação política', 'Pluralismo', 'Cidadania'],
    references: [r('Dahl, R. — Poliarquia (1971)'), r('Bobbio, N. — O Futuro da Democracia (1984)')],
  },
  {
    term: 'República',
    definition: 'Forma de organização política em que o chefe de Estado não é hereditário nem vitalício, e em que o poder é exercido em nome do interesse público (res publica), com cargos eletivos e mandatos definidos.',
    historicalContext: 'A tradição republicana remonta a Roma; o Brasil tornou-se república em 1889, e a forma de governo foi submetida a plebiscito em 1993.',
    related: ['Democracia', 'Separação de poderes'],
    references: [r('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')],
  },
  {
    term: 'Separação de poderes',
    definition: 'Princípio de que as funções do Estado (legislar, executar e julgar) devem ser exercidas por órgãos distintos, que se controlam mutuamente, para limitar o abuso de poder. No Brasil, o art. 2º da Constituição prevê os Poderes Legislativo, Executivo e Judiciário, independentes e harmônicos entre si.',
    historicalContext: 'Sistematizada por Montesquieu em O Espírito das Leis (1748), a partir de ideias de Locke, e adotada nas constituições modernas.',
    related: ['República', 'Constitucionalismo', 'Estado de direito'],
    references: [r('Montesquieu — O Espírito das Leis (1748)')],
  },
  {
    term: 'Constitucionalismo',
    definition: 'Ideia de que o poder político deve ser limitado e organizado por uma constituição, que estabelece direitos fundamentais e define a estrutura do Estado. Constituições podem ser rígidas ou flexíveis e variam muito em extensão e conteúdo.',
    historicalContext: 'As revoluções do final do século XVIII (Estados Unidos e França) e as constituições liberais do século XIX difundiram o modelo; o Brasil teve sete constituições, a mais recente promulgada em 1988.',
    related: ['Estado de direito', 'Separação de poderes', 'Federalismo'],
    references: [r('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')],
  },
  {
    term: 'Estado de direito',
    definition: 'Situação em que governantes e governados se submetem a leis conhecidas, gerais e aplicadas por tribunais independentes. Visões divergem sobre se o conceito é meramente formal (legalidade) ou inclui conteúdos materiais, como direitos fundamentais.',
    historicalContext: 'O termo, de origem alemã (Rechtsstaat), e a tradição inglesa do rule of law consolidaram-se no século XIX.',
    related: ['Constitucionalismo', 'Legitimidade'],
    references: [r('Bobbio, N. — Liberalismo e Democracia (1985)')],
  },
  {
    term: 'Federalismo',
    definition: 'Forma de Estado em que o poder é repartido entre um governo central e entes subnacionais (estados e municípios, no Brasil), cada um com competências definidas na Constituição. Defensores destacam a proximidade das decisões e a diversidade; críticos apontam riscos de desigualdade e sobreposição de competências.',
    historicalContext: 'O modelo moderno nasceu com a Constituição dos Estados Unidos (1787). No Brasil, o federalismo foi adotado em 1891 e reconfigurado em 1988, com os municípios como entes federativos.',
    related: ['Constitucionalismo', 'Separação de poderes'],
    references: [r('Hamilton, A.; Madison, J.; Jay, J. — O Federalista (1787–1788)')],
  },
  {
    term: 'Representação política',
    definition: 'Mecanismo pelo qual cidadãos escolhem pessoas para decidir em seu nome. Há debates sobre se o representante deve seguir a vontade dos eleitores (mandato imperativo) ou exercer o próprio julgamento (mandato livre) e sobre quão bem os eleitos refletem a sociedade.',
    historicalContext: 'A representação moderna se desenvolveu nos parlamentos europeus e nas repúblicas do século XVIII; sua ampliação veio com o sufrágio universal no século XX.',
    related: ['Democracia', 'Sistema eleitoral', 'Partidos políticos'],
    references: [r('Pitkin, H. — The Concept of Representation (1967)')],
  },
  {
    term: 'Sistema eleitoral',
    definition: 'Conjunto de regras que transforma votos em cargos. Nos sistemas majoritários, vence quem obtém mais votos (ou maioria); nos proporcionais, as cadeiras são distribuídas em proporção aos votos das listas ou partidos. Cada desenho tem vantagens e desvantagens debatidas, como simplicidade, proporcionalidade e governabilidade.',
    historicalContext: 'A literatura de ciência política, como a de Duverger (1951), analisa como regras eleitorais influenciam o número de partidos.',
    related: ['Representação política', 'Partidos políticos'],
    references: [r('Duverger, M. — Os Partidos Políticos (1951)'), r('Nicolau, J. — Sistemas Eleitorais (Editora FGV)')],
  },
  {
    term: 'Partidos políticos',
    definition: 'Organizações que reúnem pessoas em torno de programas e candidaturas para disputar e exercer o poder. Funções frequentemente apontadas: agregar interesses, recrutar lideranças, estruturar a competição eleitoral e organizar governos e oposições.',
    historicalContext: 'Os partidos de massa surgem no século XIX com a ampliação do voto; no Brasil, o sistema atual foi moldado pela redemocratização e pela Constituição de 1988.',
    related: ['Representação política', 'Sistema eleitoral', 'Ideologia'],
    references: [r('Duverger, M. — Os Partidos Políticos (1951)')],
  },
  {
    term: 'Ideologia',
    definition: 'Conjunto relativamente coerente de ideias, valores e crenças sobre como a sociedade é e como deveria ser. O termo é usado de forma descritiva (famílias como liberalismo, socialismo, conservadorismo) e, em outros usos, de forma crítica (ideologia como distorção da realidade). Compreender as ideologias exige reconstruí-las em seus próprios termos antes de criticá-las.',
    historicalContext: 'A palavra foi cunhada por Destutt de Tracy (1796). Marx, Mannheim e outros autores deram sentidos diferentes ao conceito.',
    related: ['Pluralismo', 'Partidos políticos'],
    references: [r('Heywood, A. — Ideologias Políticas (Ática)')],
  },
  {
    term: 'Liberalismo (família de ideias)',
    definition: 'Família de ideias que dá centralidade à liberdade individual, aos direitos, ao governo limitado e ao império da lei. Há variantes, do liberalismo clássico (ênfase no mercado e em um Estado mínimo) ao liberalismo igualitário, de Rawls (ênfase na justiça distributiva). Críticos questionam, entre outros pontos, o peso dado ao indivíduo e à desigualdade material.',
    historicalContext: 'Desenvolveu-se com autores como Locke, Stuart Mill e Tocqueville e influenciou as constituições modernas.',
    related: ['Ideologia', 'Constitucionalismo', 'Pluralismo'],
    references: [r('Locke, J. — Segundo Tratado sobre o Governo Civil (1689)'), r('Mill, J. S. — Sobre a Liberdade (1859)'), r('Rawls, J. — Uma Teoria da Justiça (1971)')],
  },
  {
    term: 'Socialismo (família de ideias)',
    definition: 'Família de ideias que enfatiza a igualdade, a crítica às desigualdades geradas pelo mercado e, em muitas versões, a propriedade coletiva ou social dos meios de produção e a ampliação dos direitos sociais. Inclui correntes revolucionárias e reformistas (social-democracia). Críticos apontam, por exemplo, problemas de eficiência, incentivos e concentração de poder.',
    historicalContext: 'Ganhou forma no século XIX, com autores como Marx e Engels (Manifesto Comunista, 1848), e deu origem a movimentos, partidos e Estados com experiências muito diferentes entre si.',
    related: ['Ideologia', 'Pluralismo'],
    references: [r('Marx, K.; Engels, F. — Manifesto do Partido Comunista (1848)'), r('Bernstein, E. — Socialismo Evolucionário (1899)')],
  },
  {
    term: 'Conservadorismo (família de ideias)',
    definition: 'Família de ideias que valoriza a continuidade, as instituições e tradições testadas pelo tempo e a mudança gradual, desconfiando de reformas radicais. Há variantes (tradicionalista, liberal-conservadora, entre outras). Críticos argumentam, por exemplo, que a defesa da tradição pode preservar injustiças.',
    historicalContext: 'Tem como referência clássica as Reflexões sobre a Revolução na França (1790), de Edmund Burke.',
    related: ['Ideologia', 'Pluralismo'],
    references: [r('Burke, E. — Reflexões sobre a Revolução na França (1790)'), r('Oakeshott, M. — Rationalism in Politics (1962)')],
  },
  {
    term: 'Pluralismo',
    definition: 'Reconhecimento de que a sociedade abriga diferentes interesses, valores e visões de mundo, que devem poder coexistir e competir de forma pacífica. É um dos fundamentos da República Brasileira (pluralismo político, art. 1º, V, da Constituição) e condição para o debate público saudável.',
    historicalContext: 'Ganhou destaque na ciência política do século XX, com Robert Dahl e a ideia de poliarquia, e na filosofia política com Isaiah Berlin e John Rawls.',
    related: ['Democracia', 'Ideologia', 'Cidadania'],
    references: [r('Dahl, R. — Poliarquia (1971)'), r('Berlin, I. — Quatro Ensaios sobre a Liberdade (1969)')],
  },
  {
    term: 'Cidadania',
    definition: 'Condição de membro pleno de uma comunidade política, com direitos e deveres. T. H. Marshall distinguiu os direitos civis, políticos e sociais; José Murilo de Carvalho analisou como essas dimensões se desenvolveram, de forma própria, no Brasil.',
    historicalContext: 'Marshall (1950) descreveu a evolução inglesa em três séculos; no Brasil, o voto das mulheres foi garantido em 1932 e o voto dos analfabetos em 1985.',
    related: ['Democracia', 'Pluralismo'],
    references: [r('Marshall, T. H. — Cidadania, Classe Social e Status (1950)'), r('Carvalho, J. M. — Cidadania no Brasil: o longo caminho (2001)')],
  },
];

export const politicalReadings = [
  { title: 'Política', author: 'Aristóteles', description: 'Obra fundadora que classifica formas de governo, discute a cidade e a vida em comunidade e influencia toda a teoria política posterior.', type: 'book' as const, publicationDate: 'séc. IV a.C.' },
  { title: 'O Príncipe', author: 'Nicolau Maquiavel', description: 'Tratado sobre a conquista e a manutenção do poder; marco da análise realista da política, até hoje debatido em suas interpretações.', type: 'book' as const, publicationDate: '1532' },
  { title: 'Leviatã', author: 'Thomas Hobbes', description: 'Defende a origem contratual do Estado e a necessidade de uma autoridade soberana para evitar o conflito generalizado.', type: 'book' as const, publicationDate: '1651' },
  { title: 'Segundo Tratado sobre o Governo Civil', author: 'John Locke', description: 'Apresenta os direitos naturais, o consentimento dos governados e o direito de resistência a governos que violam direitos; base do liberalismo político.', type: 'book' as const, publicationDate: '1689' },
  { title: 'O Espírito das Leis', author: 'Montesquieu', description: 'Analisa a relação entre leis, costumes e formas de governo e formula a separação de poderes.', type: 'book' as const, publicationDate: '1748' },
  { title: 'Do Contrato Social', author: 'Jean-Jacques Rousseau', description: 'Propõe que a legitimidade política deriva da vontade geral do povo; influenciou tradições democráticas e republicanas.', type: 'book' as const, publicationDate: '1762' },
  { title: 'O Federalista', author: 'Hamilton, Madison e Jay', description: 'Conjunto de ensaios de 1787–1788 que defendem a Constituição dos Estados Unidos e discutem federalismo, representação e separação de poderes.', type: 'primary_source' as const, publicationDate: '1787–1788' },
  { title: 'Sobre a Liberdade', author: 'John Stuart Mill', description: 'Defesa clássica da liberdade de pensamento e de expressão e dos limites do poder da sociedade sobre o indivíduo.', type: 'book' as const, publicationDate: '1859' },
  { title: 'Manifesto do Partido Comunista', author: 'Karl Marx e Friedrich Engels', description: 'Texto fundamental da tradição socialista, que apresenta a leitura da história como luta de classes e propõe a transformação da sociedade.', type: 'primary_source' as const, publicationDate: '1848' },
  { title: 'A Política como Vocação', author: 'Max Weber', description: 'Conferência de 1919 que define o Estado pelo monopólio da força legítima e discute a ética de quem faz política.', type: 'academic' as const, publicationDate: '1919' },
  { title: 'O Caminho da Servidão', author: 'Friedrich Hayek', description: 'Crítica ao planejamento central e defesa da ordem de mercado e do Estado de direito, representativa do liberalismo clássico do século XX.', type: 'book' as const, publicationDate: '1944' },
  { title: 'Declaração Universal dos Direitos Humanos', author: 'Organização das Nações Unidas', description: 'Documento adotado em 1948 que enumera direitos civis, políticos, econômicos, sociais e culturais, referência para constituições e tratados.', sourceUrl: 'https://www.un.org/en/about-us/universal-declaration-of-human-rights', type: 'institutional_document' as const, publicationDate: '1948' },
  { title: 'Uma Teoria da Justiça', author: 'John Rawls', description: 'Propõe princípios de justiça escolhidos sob um "véu de ignorância" e é referência do liberalismo igualitário.', type: 'book' as const, publicationDate: '1971' },
  { title: 'Poliarquia: participação e oposição', author: 'Robert Dahl', description: 'Define critérios empíricos para regimes democráticos, como eleições livres, liberdade de associação e contestação pública.', type: 'academic' as const, publicationDate: '1971' },
  { title: 'Constituição da República Federativa do Brasil de 1988', author: 'Assembleia Nacional Constituinte', description: 'Texto constitucional vigente no Brasil: organização do Estado, direitos e garantias fundamentais, e a organização dos Poderes.', sourceUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', type: 'institutional_document' as const, publicationDate: '1988' },
  { title: 'Cidadania no Brasil: o longo caminho', author: 'José Murilo de Carvalho', description: 'Análise histórica da formação dos direitos civis, políticos e sociais no Brasil, com uma sequência própria, diferente da inglesa.', type: 'academic' as const, publicationDate: '2001' },
];

export const politicalCases = [
  {
    title: 'A elaboração da Constituição de 1988',
    period: '1987–1988',
    description: 'A Assembleia Nacional Constituinte, instalada em 1987, redigiu a atual Constituição brasileira em um processo de ampla participação de parlamentares, movimentos sociais e entidades. O resultado foi um texto extenso, que combina direitos individuais, direitos sociais e a organização detalhada do Estado. O caso permite discutir quanto uma constituição deve prever.',
    perspectives: [
      { label: 'Constituição detalhada como proteção', view: 'Defensores argumentam que, em um país de passado autoritário e grande desigualdade, inscrever direitos e políticas no texto constitucional os protege de maiorias passageiras e dá segurança aos grupos historicamente excluídos.' },
      { label: 'Constituição enxuta como flexibilidade', view: 'Críticos afirmam que um texto extenso e detalhado leva a muitas emendas, dificulta mudanças legítimas em políticas públicas e transfere para o debate constitucional (e para o Judiciário) assuntos que seriam de decisão ordinária.' },
    ],
    references: [r('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'), r('Carvalho, J. M. — Cidadania no Brasil: o longo caminho (2001)')],
  },
  {
    title: 'Voto obrigatório ou voto facultativo',
    period: 'Debate contínuo',
    description: 'No Brasil, o voto é obrigatório para a maioria dos eleitores adultos e facultativo para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos. Países democráticos adotam modelos variados. O caso serve para treinar a análise de argumentos e a busca de evidências de diferentes tipos.',
    perspectives: [
      { label: 'Em defesa do voto obrigatório', view: 'Argumenta-se que o voto é um dever cívico, que a obrigatoriedade amplia a participação, inclusive de grupos de menor renda, e reduz a influência da mobilização de nichos sobre os resultados.' },
      { label: 'Em defesa do voto facultativo', view: 'Argumenta-se que o voto é um direito individual, que a obrigatoriedade gera votos sem interesse ou informação (brancos, nulos e abstenções), e que a participação voluntária refletiria melhor o engajamento real.' },
    ],
    references: [r('Constituição da República Federativa do Brasil de 1988, art. 14', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'), r('Nicolau, J. — Sistemas Eleitorais (Editora FGV)')],
  },
  {
    title: 'Sistemas eleitorais: proporcional e majoritário',
    period: 'Debate contínuo',
    description: 'Cada sistema transforma votos em cadeiras de maneira diferente. O sistema majoritário tende a produzir vencedores claros por distrito; o proporcional tende a refletir melhor a distribuição de votos entre partidos. O caso permite comparar critérios (proporcionalidade, governabilidade, proximidade com o eleitor, custo de campanha).',
    perspectives: [
      { label: 'Argumentos a favor do sistema proporcional', view: 'Defensores destacam que ele reflete melhor a diversidade de opiniões do eleitorado, dá espaço a minorias e evita que muitos votos sejam desperdiçados.' },
      { label: 'Argumentos a favor de sistemas majoritários', view: 'Defensores destacam a clareza na relação entre eleitor e representante, a tendência a maiorias de governo mais estáveis e a simplicidade de entendimento.' },
    ],
    references: [r('Duverger, M. — Os Partidos Políticos (1951)'), r('Nicolau, J. — Sistemas Eleitorais (Editora FGV)')],
  },
  {
    title: 'O plebiscito de 1993 sobre forma e sistema de governo',
    period: '1993',
    description: 'Em abril de 1993, conforme previsto nas disposições transitórias da Constituição de 1988, os brasileiros votaram em plebiscito sobre a forma de governo (república ou monarquia) e o sistema de governo (presidencialismo ou parlamentarismo). A república e o presidencialismo foram escolhidos pela maioria dos votos válidos. O caso mostra como as instituições podem ser submetidas à consulta popular e a como argumentos foram apresentados.',
    perspectives: [
      { label: 'Presidencialismo', view: 'Os defensores apontavam a escolha direta do chefe de governo, a tradição republicana brasileira e a clareza de responsabilidade por parte do Executivo.' },
      { label: 'Parlamentarismo', view: 'Os defensores apontavam maior capacidade de resolver crises de governo sem ruptura institucional e a responsabilização do governo perante o Parlamento.' },
    ],
    references: [r('Constituição da República Federativa do Brasil de 1988, art. 2º do ADCT', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'), r('Tribunal Superior Eleitoral — Memória das eleições e plebiscitos', 'https://www.tse.jus.br')],
  },
];
