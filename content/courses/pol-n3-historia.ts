import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf } from '../helpers';

const refs = {
  aristoteles: ref('Aristóteles — A Política'),
  tucidides: ref('Tucídides — História da Guerra do Peloponeso (discurso fúnebre de Péricles, livro II)'),
  hansen: ref('Hansen, M. H. — The Athenian Democracy in the Age of Demosthenes (Blackwell)'),
  polibio: ref('Políbio — Histórias, livro VI (a constituição romana)'),
  skinner: ref('Skinner, Q. — As Fundações do Pensamento Político Moderno (Companhia das Letras)'),
  anderson: ref('Anderson, P. — Linhagens do Estado Absolutista (Brasiliense)'),
  hunt: ref('Hunt, L. — A Invenção dos Direitos Humanos: uma história (Companhia das Letras)'),
  james: ref('James, C. L. R. — Os Jacobinos Negros (Boitempo)'),
  hobsbawm: ref('Hobsbawm, E. — A Era das Revoluções, 1789–1848 (Paz e Terra)'),
  imperios: ref('Hobsbawm, E. — A Era dos Impérios, 1875–1914 (Paz e Terra)'),
  extremos: ref('Hobsbawm, E. — Era dos Extremos: o breve século XX (Companhia das Letras)'),
  arendt: ref('Arendt, H. — Origens do Totalitarismo (Companhia das Letras)'),
  dudh: ref('Declaração Universal dos Direitos Humanos (ONU, 1948)', 'https://www.un.org/en/about-us/universal-declaration-of-human-rights'),
  huntington: ref('Huntington, S. — A Terceira Onda: a democratização no final do século XX (Ática)'),
  levitsky: ref('Levitsky, S.; Ziblatt, D. — Como as Democracias Morrem (Zahar)'),
  fausto: ref('Fausto, B. — História do Brasil (Edusp)'),
  carvalho: ref('Carvalho, J. M. de — Cidadania no Brasil: o longo caminho (Civilização Brasileira)'),
  schwarcz: ref('Schwarcz, L.; Starling, H. — Brasil: uma biografia (Companhia das Letras)'),
  cf88: ref('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
};

export const polN3Historia: Course = {
  slug: 'pol-n3-historia-politica',
  academy: 'politics',
  title: 'História política: do mundo antigo à democracia contemporânea',
  description: 'Como as instituições políticas foram inventadas, contestadas e reformadas: Atenas e Roma, Estado moderno, revoluções, imperialismo, guerras mundiais, Guerra Fria, ondas de democratização e a história política do Brasil, com fontes e debates historiográficos.',
  syllabus: 'Democracia ateniense e república romana; feudalismo, Igreja e formação do Estado moderno; revoluções liberais e independências; século XIX (industrialização, imperialismo, ampliação do voto); século XX (guerras, totalitarismos, ONU, Guerra Fria, descolonização); democratização e recuos democráticos; Brasil da colônia à Constituição de 1988.',
  objectives: [
    'Situar no tempo as principais transformações das instituições políticas',
    'Explicar causas e consequências de revoluções e guerras com base em fontes',
    'Reconhecer que há debates entre historiadores e que datas e rótulos simplificam processos',
    'Relacionar a história do Brasil ao contexto internacional',
    'Usar exemplos históricos sem anacronismos e sem instrumentalização partidária',
  ],
  difficulty: 'intermediate',
  levelCode: 'N3',
  order: 3,
  units: [
    {
      title: 'Da Antiguidade ao Estado moderno',
      description: 'Atenas, Roma, feudalismo, absolutismo e Westfália.',
      modules: [
        {
          slug: 'pol3-antiguidade-medievo',
          title: 'Antiguidade, Idade Média e Estado moderno',
          lessons: [
            lesson({
              slug: 'pol3-atenas-roma',
              title: 'Atenas e Roma: democracia direta, república e cidadania',
              minutes: 14,
              objectives: ['Descrever instituições da democracia ateniense e da república romana', 'Identificar quem era e quem não era cidadão', 'Evitar anacronismos ao comparar com a democracia atual'],
              content: `
## Por que voltar à Antiguidade

Termos como **democracia**, **república**, **senado** e **cidadania** vêm de Atenas e Roma. Conhecer os originais ajuda a perceber o que mudou e o que foi herdado, mas exige cuidado com o **anacronismo**: julgar o passado por categorias que só existem hoje.

## Atenas: democracia direta (séculos V–IV a.C.)

Tradicionalmente, associa-se a origem da democracia ateniense às reformas de **Clístenes** (508–507 a.C.). Em seu auge, no século V a.C., sob lideranças como **Péricles**, o poder estava na **Assembleia (Ekklesia)**, aberta a todos os cidadãos, que votava leis e decisões de guerra. O **Conselho dos Quinhentos** preparava a pauta e os cargos eram, em grande parte, **sorteados**, não eleitos. Havia ainda tribunais populares de júri e o **ostracismo**, que permitia exilar por dez anos alguém considerado ameaça à ordem.

### Quem era cidadão?

Apenas **homens adultos, livres e filhos de pai ateniense** (a regra mudou ao longo do tempo). Ficavam de fora **mulheres, escravizados e estrangeiros (metecos)**. Estimativas modernas indicam que os cidadãos eram uma minoria da população. Portanto, a democracia ateniense foi **direta e participativa**, mas **restrita**.

### Críticas da época

**Platão** e **Aristóteles** desconfiavam do governo de muitos, que poderia degenerar em demagogia. Aristóteles, em *A Política*, classifica regimes pelo **número de governantes** (um, poucos, muitos) e pelo **fim a que servem** (bem comum ou interesse próprio).

## Roma: da república ao império

Segundo a tradição, a **República Romana** começa em 509 a.C. e dura até a ascensão de **Augusto** (27 a.C.). Suas instituições combinavam:

- **Cônsules**, dois magistrados com mandato de um ano (elemento monárquico);
- **Senado**, de magistrados experientes (elemento aristocrático);
- **Assembleias populares e tribunos da plebe**, que podiam vetar decisões (elemento popular).

**Políbio** descreveu essa combinação como **constituição mista**, antecedente da ideia de **freios e contrapesos**. A **Lei das Doze Tábuas** (c. 450 a.C.) registrou leis por escrito, limitando a arbitrariedade dos magistrados. A expansão militar e conflitos sociais e políticos levaram a guerras civis e ao **Império**. A cidadania foi ampliada gradualmente e estendida a quase todos os habitantes livres pelo **Édito de Caracala** (212 d.C.).

## O que herdamos e o que não

Herdamos vocabulário, a ideia de participação, de lei escrita e de poderes que se controlam. Não herdamos a exclusão de mulheres e escravizados, nem o sorteio como método dominante. A democracia moderna é, em geral, **representativa**, o que **Benjamin Constant** descreveu como uma liberdade «dos modernos», diferente da «dos antigos».`,
              practice: 'Monte um quadro comparativo Atenas × democracia representativa atual: quem participa, como se escolhem os governantes, como se tomam decisões, quais são os limites ao poder. Indique um ponto em que a comparação pode induzir ao anacronismo.',
              summary: 'Atenas praticou democracia direta e restrita a cidadãos homens livres; Roma desenvolveu a república com cônsules, senado e tribunos, descrita por Políbio como constituição mista. A herança inclui vocabulário e instituições, não a exclusão que as acompanhava.',
              references: [refs.aristoteles, refs.tucidides, refs.hansen, refs.polibio],
              exercises: [
                mc('Qual instituição ateniense reunia os cidadãos para votar leis e decisões?', ['Senado', 'Assembleia (Ekklesia)', 'Tribunato da plebe', 'Conselho de Estado'], 1, 'A Ekklesia era a assembleia dos cidadãos; o Senado e os tribunos da plebe são instituições romanas.'),
                mc('O que Políbio descreveu como «constituição mista» em Roma?', ['A união de religião e Estado', 'A combinação de elementos monárquico, aristocrático e popular', 'A soberania exclusiva do imperador', 'A abolição do Senado'], 1, 'Cônsules, Senado e assembleias/tribunos representavam, respectivamente, os elementos monárquico, aristocrático e popular.'),
                tf('Na democracia ateniense do século V a.C., mulheres e escravizados eram cidadãos com direito de voto.', false, 'Falso. A cidadania era restrita a homens adultos livres, filhos de pais atenienses.'),
                open('Explique o que é anacronismo e dê um exemplo de como ele poderia aparecer ao comparar Atenas com uma democracia atual.', ['Define anacronismo corretamente', 'Dá um exemplo concreto', 'Relaciona o exemplo a Atenas ou Roma', 'Mostra como evitar o erro'], 'Anacronismo é julgar ou descrever o passado com conceitos ou valores que só existem no presente. Por exemplo, chamar Atenas de «democracia plena» ignora que mulheres, escravizados e estrangeiros eram excluídos da cidadania; por outro lado, condenar Atenas apenas por não ter sufrágio universal ignora que essa ideia só se consolidou muito depois. Para evitar o erro, é preciso descrever as instituições no contexto de sua época e só então compará-las.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol3-estado-moderno',
              title: 'Feudalismo, Igreja e a formação do Estado moderno',
              minutes: 14,
              objectives: ['Descrever a fragmentação do poder na Idade Média', 'Explicar o papel da Magna Carta, da Reforma e de Westfália', 'Relacionar absolutismo, soberania e teoria política moderna'],
              content: `
## O poder fragmentado do medievo

Após a queda do Império Romano do Ocidente (século V), o poder político na Europa ocidental ficou **fragmentado**. No **feudalismo**, relações de lealdade pessoal ligavam reis, senhores e vassalos; a terra era base da riqueza e do poder. A **Igreja Católica** era instituição de alcance continental, com tribunais, educação, grandes propriedades e disputas com imperadores e reis sobre quem tinha a autoridade última.

## Limitando o rei: a Magna Carta (1215)

Na Inglaterra, barões forçaram o rei **João** a aceitar a **Magna Carta** (1215), que afirmava que o rei estava sujeito à lei e que certas liberdades e garantias processuais deviam ser respeitadas. O texto protegia sobretudo os interesses de nobres e da Igreja, mas se tornou símbolo da ideia de **poder limitado** e de **devido processo**, retomada séculos depois.

## O Estado moderno

Entre os séculos XV e XVII, reis foram concentrando poderes: **exército permanente, tributos regulares, burocracia e direito comum**. Esse processo é chamado de formação do **Estado moderno**. Três marcos ajudam a compreendê-lo:

- **Maquiavel**, *O Príncipe* (escrito em 1513): analisa o poder como ele é praticado, separando a política do julgamento moral tradicional.
- **A Reforma Protestante** (1517 em diante): quebra a unidade religiosa da Europa e alimenta guerras, mas também debates sobre consciência, tolerância e autoridade.
- **A Paz de Vestfália** (1648): encerra a Guerra dos Trinta Anos e é tradicionalmente associada à ideia de **soberania estatal** e de igualdade formal entre Estados. Historiadores atuais lembram que o tratado, sozinho, não «inventou» o sistema de Estados; foi um passo em um processo mais longo.

## Absolutismo e teorias do poder

Em vários reinos (França de **Luís XIV**, por exemplo), o **absolutismo** concentrou poder no monarca, justificado por teorias do direito divino dos reis ou da razão de Estado. **Hobbes**, no *Leviatã* (1651), defendeu um soberano forte para escapar da guerra de todos contra todos; **Locke**, depois, defendeu governo limitado por direitos. As duas visões são pontos de partida para o debate entre autoridade e liberdade que atravessa o curso.

## Por que isso importa

O Estado moderno é a base da estrutura que hoje consideramos normal: território, população, governo, soberania e burocracia. Entender como ele se formou ajuda a perceber que **não é natural nem eterno**: foi construído por disputas, guerras e acordos.`,
              practice: 'Em um parágrafo, explique por que a Magna Carta é lembrada hoje mesmo tendo protegido, na época, sobretudo nobres. Em outro, compare a justificativa de Hobbes e a de Locke para o poder do governo.',
              summary: 'O feudalismo fragmentava o poder; a Magna Carta simboliza o poder limitado pela lei; o Estado moderno concentrou exército, tributos e burocracia, com marcos como Maquiavel, a Reforma e Vestfália. Hobbes e Locke oferecem justificativas rivais para a autoridade.',
              references: [refs.skinner, refs.anderson],
              exercises: [
                mc('O que a Magna Carta (1215) simboliza na história política?', ['A abolição da nobreza', 'A ideia de que o rei está sujeito à lei', 'O fim da Igreja', 'A criação da democracia direta'], 1, 'Apesar de ter protegido sobretudo nobres, tornou-se símbolo de poder limitado e de garantias processuais.'),
                mc('A Paz de Vestfália (1648) é tradicionalmente associada a:', ['Soberania estatal e igualdade formal entre Estados', 'A criação da ONU', 'O fim do feudalismo no Japão', 'A Revolução Francesa'], 0, 'Encerrou a Guerra dos Trinta Anos e é associada à ideia de soberania; historiadores matizam seu papel como «ponto zero».'),
                tf('O Estado moderno sempre existiu, em todas as sociedades, com as mesmas características.', false, 'Falso. Território, burocracia, exército permanente e soberania são resultado de um processo histórico entre os séculos XV e XVII.'),
                match('Associe o autor à obra ou ideia:', [['Maquiavel', 'O Príncipe'], ['Hobbes', 'Leviatã e soberano forte'], ['Locke', 'Governo limitado por direitos']], 'Os três autores ajudam a situar o debate sobre poder, obediência e limites na era moderna.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Revoluções e o mundo contemporâneo',
      description: 'Revoluções, séculos XIX e XX, democratização e recuos.',
      modules: [
        {
          slug: 'pol3-revolucoes',
          title: 'Revoluções, nações e ampliação da cidadania',
          lessons: [
            lesson({
              slug: 'pol3-revolucoes-liberais',
              title: 'Revoluções do Atlântico: Inglaterra, EUA, França, Haiti e a América Latina',
              minutes: 15,
              objectives: ['Comparar causas e resultados das principais revoluções dos séculos XVII–XIX', 'Reconhecer contradições entre os princípios proclamados e as exclusões', 'Relacionar as independências latino-americanas ao contexto atlântico'],
              content: `
## Um ciclo de revoluções

Entre o século XVII e o início do XIX, uma série de revoluções reconfigurou a política no mundo atlântico. Elas compartilharam ideias de **direitos, consentimento e limites ao poder**, mas diferiram em causas, violência e resultados.

### Inglaterra: Revolução Gloriosa (1688–1689)

O Parlamento depôs **Jaime II** e convidou **Guilherme de Orange**. A **Declaração de Direitos (Bill of Rights, 1689)** limitou o poder do monarca, garantiu eleições parlamentares e reforçou a supremacia do Parlamento. **Locke** legitimou o resultado em seus escritos políticos.

### Estados Unidos: independência e Constituição (1776–1791)

A **Declaração de Independência (1776)** afirmou que todos os homens são criados iguais e têm direitos inalienáveis. A **Constituição de 1787** estabeleceu uma **república federativa** com **separação de poderes**, e a **Carta de Direitos (1791)** reuniu as dez primeiras emendas. Há uma contradição historicamente documentada: os mesmos fundadores mantiveram a escravidão e excluíram mulheres e a maioria dos não proprietários do voto.

### França: 1789

A Revolução aboliu privilégios feudais e proclamou a **Declaração dos Direitos do Homem e do Cidadão (1789)**: liberdade, propriedade, segurança, resistência à opressão, soberania da nação. Passou depois pela radicalização do período do **Terror (1793–1794)** e pelo império de **Napoleão**, que difundiu o **Código Civil** (1804) por grande parte da Europa. Historiadores debatem por quanto tempo e em que medida as conquistas valeram a violência.

### Haiti (1791–1804)

Na colônia francesa de Saint-Domingue, pessoas escravizadas lideradas por **Toussaint Louverture** e depois **Jean-Jacques Dessalines** derrotaram forças francesas e proclamaram a independência em **1804**. Foi a primeira república liderada por antigos escravizados e a segunda independência das Américas, mostrando que o ideal de liberdade universal podia ser reivindicado também contra a escravidão. O novo país sofreu forte isolamento e cobranças internacionais.

### América Latina

Com a invasão napoleônica da Península Ibérica (1807–1808), as elites coloniais enfrentaram crise de legitimidade. As independências hispano-americanas (em torno de 1810–1825), lideradas por figuras como **Simón Bolívar** e **San Martín**, resultaram em repúblicas, frequentemente instáveis e dominadas por elites. O **Brasil** seguiu caminho distinto: independência em 1822 com monarquia, sob **D. Pedro I**, e manutenção da escravidão até 1888.

## O que as comparações mostram

Princípios universais foram proclamados **antes** de serem universalizados na prática. A história política de séculos seguintes é, em boa parte, a de **grupos excluídos reivindicando o cumprimento dos princípios**: abolicionistas, trabalhadores, mulheres, povos colonizados.`,
              practice: 'Escolha duas revoluções desta aula e preencha: causa imediata, quem liderou, o que proclamou, quem ficou de fora, que instituições deixou. Conclua com uma semelhança e uma diferença.',
              summary: 'As revoluções do Atlântico difundiram ideias de direitos e limites ao poder, mas conviveram com exclusões (escravidão, falta de voto). O Haiti mostrou o universalismo reivindicado por escravizados; a América Latina e o Brasil seguiram caminhos próprios.',
              references: [refs.hobsbawm, refs.hunt, refs.james],
              exercises: [
                mc('Qual documento inglês de 1689 limitou o poder do monarca e reforçou o Parlamento?', ['Magna Carta', 'Declaração de Direitos (Bill of Rights)', 'Código Napoleônico', 'Constituição de 1787'], 1, 'A Bill of Rights de 1689 consolidou a supremacia parlamentar após a Revolução Gloriosa.'),
                mc('O que a Revolução Haitiana (1791–1804) representou?', ['A primeira república liderada por antigos escravizados', 'Uma revolta camponesa sem resultados', 'O início da independência do Brasil', 'O fim do Império Britânico'], 0, 'Os escravizados de Saint-Domingue derrotaram forças francesas e proclamaram a independência em 1804.'),
                tf('Na independência de 1822, o Brasil se tornou uma república e aboliu imediatamente a escravidão.', false, 'Falso. O país manteve a monarquia sob D. Pedro I e a escravidão até 1888.'),
                open('Escolha um princípio proclamado em uma das revoluções (ex.: «todos os homens são criados iguais») e discuta a distância entre o princípio e a prática à época, sem anacronismo.', ['Indica o princípio e a fonte', 'Descreve quem era excluído', 'Considera o contexto da época', 'Mostra como o princípio foi depois reivindicado'], 'A Declaração de Independência dos EUA (1776) proclamou que «todos os homens são criados iguais», mas manteve a escravidão e excluiu mulheres e a maioria dos não proprietários do voto. Isso não significa que o princípio fosse vazio: abolicionistas, sufragistas e movimentos por direitos civis o usaram depois para exigir sua aplicação. Para evitar anacronismo, é preciso reconhecer que as exclusões eram normais na época, mas também que já havia críticos contemporâneos, como os próprios abolicionistas.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol3-seculo-xix',
              title: 'Século XIX: industrialização, nacionalismo, imperialismo e ampliação do voto',
              minutes: 14,
              objectives: ['Relacionar industrialização a novas questões políticas', 'Explicar nacionalismo e imperialismo como processos simultâneos', 'Datar marcos da ampliação do sufrágio'],
              content: `
## Um século de transformações

Após as revoluções, o século XIX combinou **Revolução Industrial**, crescimento urbano, novas classes sociais e a formação de **Estados nacionais**. Surgem partidos, sindicatos e imprensa de massa, e a política deixa de ser assunto de pequenas elites.

### Questão social e ideologias

A industrialização gerou riqueza e **condições duras de trabalho**: jornadas longas, trabalho infantil, habitação precária. Isso alimentou o **socialismo**, o **sindicalismo**, o **liberalismo social** e a **doutrina social da Igreja** (*Rerum Novarum*, 1891). Aos poucos, vieram leis sobre jornada, fábricas e seguridade (Alemanha de **Bismarck** criou seguros sociais nos anos 1880).

### Nacionalismo e unificações

A **Primavera dos Povos (1848)** foi uma onda de revoltas liberais e nacionais na Europa; a maioria foi derrotada, mas as ideias seguiram. A **Itália** foi unificada em 1861 e a **Alemanha** em 1871 (sob a liderança prussiana de Bismarck). O nacionalismo criou comunidades de cidadãos, mas também rivalidades entre Estados e tensões com minorias.

### Imperialismo

Na segunda metade do século, potências europeias ampliaram impérios na África e na Ásia. A **Conferência de Berlim (1884–1885)** definiu regras de ocupação da África sem participação de africanos; as fronteiras traçadas ignoraram povos e laços existentes, com efeitos duradouros. Defensores justificavam o imperialismo por «missão civilizadora» e interesses econômicos; críticos já então denunciavam violência, exploração e racismo. O debate historiográfico atual discute lucros, motivos estratégicos e consequências para as sociedades colonizadas.

### Ampliação do voto

No início do século, o voto era restrito a homens proprietários. Aos poucos, o sufrágio foi ampliado: no Reino Unido, as reformas de 1832, 1867 e 1884; em vários países, o voto masculino universal se consolidou no fim do século ou no início do XX. O **voto feminino** chegou mais tarde: **Nova Zelândia (1893)**, **Reino Unido** (1918, com restrições, e 1928, em igualdade), **EUA (1920)** e **Brasil (1932)**. Esses direitos vieram de **lutas prolongadas** (sufragistas, movimentos de trabalhadores), não de concessões espontâneas.

## O Brasil no século XIX

Império de 1822 a 1889, com monarquia constitucional, **Poder Moderador**, eleições censitárias, escravidão até 1888. Veremos mais adiante.`,
              practice: 'Construa uma linha do tempo com cinco marcos de ampliação de direitos políticos no século XIX e início do XX, explicando em uma frase quem foi incluído em cada um.',
              summary: 'A industrialização gerou a questão social e novas ideologias; nacionalismo produziu Estados como Itália e Alemanha; o imperialismo repartiu África e Ásia; o sufrágio foi se ampliando por lutas, com voto feminino somente no fim do século XIX e no XX.',
              references: [refs.hobsbawm, refs.imperios],
              exercises: [
                mc('Que evento de 1884–1885 estabeleceu regras para a ocupação europeia da África?', ['Congresso de Viena', 'Conferência de Berlim', 'Paz de Vestfália', 'Tratado de Versalhes'], 1, 'A Conferência de Berlim organizou a partilha sem participação africana.'),
                mc('Em que ano o Brasil concedeu o voto às mulheres (Código Eleitoral)?', ['1889', '1932', '1946', '1988'], 1, 'O Código Eleitoral de 1932, no governo Vargas, estabeleceu o voto feminino no Brasil.'),
                tf('A Alemanha e a Itália foram unificadas ainda no século XVIII.', false, 'Falso. A Itália foi unificada em 1861 e a Alemanha em 1871.'),
                open('Escolha um país e conte como o direito de voto foi ampliado ao longo do tempo, indicando datas e quem foi incluído em cada etapa.', ['Cita datas de forma correta', 'Indica os grupos incluídos', 'Mostra o papel de lutas sociais', 'Evita anacronismos'], 'No Reino Unido, as reformas de 1832, 1867 e 1884 ampliaram o voto masculino de proprietários para parcelas maiores da população; em 1918 as mulheres acima de 30 anos que cumpriam certos critérios ganharam o voto e, em 1928, o sufrágio feminino foi igualado ao masculino. Esses avanços resultaram de pressão de movimentos sindicais, reformistas e sufragistas.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol3-seculo-xx',
              title: 'Século XX: guerras, totalitarismos, ONU e Guerra Fria',
              minutes: 16,
              objectives: ['Explicar as causas gerais das guerras mundiais e dos regimes totalitários', 'Descrever a criação da ONU e a Declaração Universal de 1948', 'Resumir a Guerra Fria e a descolonização'],
              content: `
## A Primeira Guerra Mundial (1914–1918)

Combinou rivalidades imperialistas, corrida armamentista, alianças rígidas e nacionalismos. Causou milhões de mortes e derrubou quatro impérios (alemão, austro-húngaro, russo e otomano). O **Tratado de Versalhes (1919)** impôs condições duras à Alemanha e criou a **Liga das Nações**, que não conseguiu evitar nova guerra.

## Revolução Russa e entreguerras

Em **1917**, a Rússia passou por duas revoluções; a segunda, liderada pelos bolcheviques de **Lênin**, instaurou um governo de partido único, que se tornou a **União Soviética** (1922). A **crise de 1929** e a Grande Depressão destruíram empregos e confiança nas democracias. Nesse cenário surgiram regimes autoritários e totalitários. **Hannah Arendt** (*Origens do Totalitarismo*) aplicou o conceito de **totalitarismo** à **Alemanha nazista** (Hitler chanceler em 1933) e à **URSS stalinista** (partido único, terror e planificação). A **Itália fascista** (Mussolini no poder desde 1922), que popularizou o próprio termo «totalitário», é classificada como totalitária por alguns autores e como ditadura de partido único por outros, entre eles a própria Arendt.

Esses regimes combinaram **partido único, propaganda, polícia política, culto ao líder e violência contra opositores**. O nazismo promoveu perseguição racial que culminou no **Holocausto**, o assassinato de cerca de seis milhões de judeus e de milhões de outras vítimas.

## A Segunda Guerra Mundial (1939–1945) e a ordem de 1945

A guerra deixou dezenas de milhões de mortos. Em 1945 foi criada a **ONU**. Em **1948**, a **Declaração Universal dos Direitos Humanos** afirmou direitos que valem para todos, independentemente de nacionalidade. Surgiram também as instituições de Bretton Woods e, na Europa, processos que levariam à integração europeia.

## Guerra Fria (c. 1947–1991)

Competição entre **EUA** e **URSS** sem confronto direto entre as superpotências: **Plano Marshall** (1947), **OTAN** (1949), **Pacto de Varsóvia** (1955), corrida armamentista e espacial, guerras por procuração (Coreia, Vietnã, Afeganistão), crises como a dos **mísseis em Cuba (1962)**. Terminou com a **queda do Muro de Berlim (1989)** e a dissolução da URSS (1991).

## Descolonização

Após 1945, grande parte da Ásia e da África conquistou independência: **Índia (1947)**, **Gana (1957)**, **Argélia (1962)**, entre outros, por vias negociadas ou guerras de libertação. A **Conferência de Bandung (1955)** reuniu países afro-asiáticos. Muitos novos Estados enfrentaram fronteiras herdadas do período colonial, instabilidade e dependência econômica.

## Como estudar sem simplificar

Conflitos do século XX foram usados por todas as correntes para sustentar argumentos. Boa prática: **ir às fontes**, distinguir ideias de regimes, e usar rótulos como «fascista» ou «comunista» de forma precisa, não como ofensa.`,
              practice: 'Escolha um evento do século XX (por exemplo, a Declaração Universal de 1948) e escreva: o contexto que o produziu, a que problema respondeu e que debates ainda provoca.',
              summary: 'As guerras mundiais, a Revolução Russa e a crise de 1929 criaram o cenário dos totalitarismos; em 1945 surgiram a ONU e a Declaração Universal; a Guerra Fria opôs EUA e URSS; a descolonização criou dezenas de novos Estados.',
              references: [refs.extremos, refs.arendt, refs.dudh],
              exercises: [
                mc('Em que ano foi adotada a Declaração Universal dos Direitos Humanos?', ['1919', '1945', '1948', '1989'], 2, 'A Declaração foi adotada pela Assembleia Geral da ONU em 1948.'),
                mc('Qual evento simboliza o fim da Guerra Fria na Europa?', ['Crise de 1929', 'Queda do Muro de Berlim (1989)', 'Conferência de Berlim (1884)', 'Plano Marshall'], 1, 'A queda do Muro de Berlim (1989) e a dissolução da URSS (1991) encerraram o período.'),
                tf('Hannah Arendt chamou de totalitários regimes como o nazismo e o stalinismo, caracterizados por partido único, propaganda e terror.', true, 'Verdadeiro. A análise de Arendt em Origens do Totalitarismo destaca esses elementos.'),
                match('Associe o evento ao período:', [['Primeira Guerra Mundial', '1914–1918'], ['Revolução Russa (revolução bolchevique)', '1917'], ['Queda do Muro de Berlim', '1989']], 'A Primeira Guerra ocorreu entre 1914 e 1918; os bolcheviques tomaram o poder em 1917; o Muro de Berlim caiu em 1989.'),
              ],
            }),
          ],
        },
        {
          slug: 'pol3-democracia-hoje',
          title: 'Democratização, recuos democráticos e Brasil',
          lessons: [
            lesson({
              slug: 'pol3-democratizacao',
              title: 'Ondas de democratização e recuos democráticos',
              minutes: 13,
              objectives: ['Explicar as três ondas de democratização de Huntington', 'Descrever o debate sobre recuo democrático', 'Analisar dados com cuidado'],
              content: `
## As «ondas» de democratização

O cientista político **Samuel Huntington** propôs que a democratização ocorre em **ondas** seguidas por refluxos:

1. **Primeira onda longa (c. 1828–1926):** ampliação do voto e instituições representativas nos EUA e na Europa.
2. **Recuo (1922–1942):** ascensão de fascismos e ditaduras.
3. **Segunda onda (1943–1962):** pós-guerra, com democratização da Alemanha Ocidental, Itália, Japão, Índia e outros.
4. **Segundo recuo (1958–1975):** golpes na América Latina, Ásia e África.
5. **Terceira onda (a partir de 1974):** começa com a **Revolução dos Cravos em Portugal (1974)**, passa por Espanha, Grécia, América Latina (Argentina, Brasil, Chile), Leste Europeu (1989) e África do Sul.

Essa periodização é **uma interpretação**, útil mas simplificada: nem todos os países se encaixam e há debates sobre critérios.

## Por que democracias se consolidam ou falham?

Estudos apontam fatores como **desenvolvimento econômico**, instituições, **desigualdade**, cultura política, elites, **forças armadas** e **contexto internacional**. Nenhum fator isolado explica tudo.

## Recuo democrático

Autores como **Levitsky e Ziblatt** (*Como as democracias morrem*, 2018) argumentam que muitas democracias hoje não terminam em golpes militares, mas por **erosão gradual**: governantes eleitos enfraquecem imprensa, Judiciário e oposição por meios legais, enquanto normas informais (tolerância mútua, reserva institucional) se deterioram. Outros pesquisadores discutem **como medir** a qualidade da democracia, se há mesmo recuo global e o quanto polarização e desinformação contribuem.

## Cuidado com índices e comparações

Índices como os de organizações internacionais usam **critérios e especialistas** que envolvem escolhas metodológicas. Ao citar um índice, indique **quem produziu, como mede e qual o ano**. Evite usar dados selecionados para sustentar conclusões partidárias.

## Atividades de verificação

Ao ler uma notícia que diz «democracia em risco» ou «democracia fortalecida», pergunte: **qual evidência concreta?** (eleições livres, imprensa, independência judicial, direitos de minorias, alternância de poder). A análise fica mais objetiva quando se listam critérios.`,
              practice: 'Escolha um país e liste cinco indicadores concretos (eleições competitivas, liberdade de imprensa, independência do Judiciário, alternância, direitos de minorias). Marque quais encontrou documentados em fontes confiáveis e quais não.',
              summary: 'Huntington descreve ondas de democratização e recuos; a terceira onda começa em 1974. Debates atuais tratam de recuo democrático por erosão gradual. Índices exigem cuidado: é preciso saber quem mede, como e quando.',
              references: [refs.huntington, refs.levitsky],
              exercises: [
                mc('Que evento marca o início da terceira onda de democratização segundo Huntington?', ['Revolução Francesa', 'Revolução dos Cravos em Portugal (1974)', 'Queda de Constantinopla', 'Crise de 1929'], 1, 'A queda da ditadura portuguesa em 1974 é o marco inicial da terceira onda.'),
                mc('Segundo Levitsky e Ziblatt, como muitas democracias contemporâneas se deterioram?', ['Quase sempre por golpes militares', 'Por erosão gradual conduzida por governantes eleitos', 'Por invasão estrangeira', 'Por decisão unânime do povo'], 1, 'Eles destacam a erosão gradual de normas e instituições, sem necessariamente haver golpe clássico.'),
                tf('Um índice de qualidade democrática dispensa conhecer sua metodologia, pois é sempre objetivo e neutro.', false, 'Falso. Índices envolvem escolhas metodológicas e avaliações de especialistas; é preciso conhecer a metodologia.'),
                open('Explique por que é arriscado concluir que a democracia está «em crise» ou «fortalecida» apenas com um índice ou uma manchete.', ['Aponta a necessidade de critérios claros', 'Menciona metodologia e fonte', 'Sugere comparar mais de uma fonte', 'Evita viés partidário'], 'Porque índices e manchetes resumem fenômenos complexos em um número ou frase, e dependem de metodologia e de quem avalia. Para uma conclusão sólida, é preciso definir critérios concretos (eleições, imprensa, independência judicial, direitos), comparar diversas fontes e períodos, e conhecer limites dos dados.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol3-brasil',
              title: 'Brasil: da colônia à Constituição de 1988',
              minutes: 18,
              objectives: ['Periodizar a história política brasileira', 'Explicar as principais rupturas e continuidades', 'Relacionar o Brasil ao contexto internacional'],
              content: `
## Colônia (1500–1822)

A colonização portuguesa baseou-se em **grandes propriedades, exportação e trabalho escravo**. Mais de quatro milhões de africanos foram trazidos ao Brasil à força, número muito superior ao de qualquer outro país das Américas. A administração era exercida por funcionários da Coroa e por elites locais. Em 1808, a corte portuguesa chegou ao Rio de Janeiro, fugindo das tropas de Napoleão, o que transformou a colônia em sede do império.

## Império (1822–1889)

**7 de setembro de 1822:** independência proclamada por **D. Pedro I**. A **Constituição de 1824**, outorgada, criou quatro poderes, incluindo o **Poder Moderador** do imperador; o voto era **censitário** (exigia renda). Após a abdicação (1831) e o período regencial, **D. Pedro II** reinou de 1840 a 1889. A **escravidão** durou até a **Lei Áurea (13 de maio de 1888)**, e o Brasil foi um dos últimos países das Américas a aboli-la; o movimento abolicionista e as próprias pessoas escravizadas tiveram papel decisivo.

## Primeira República (1889–1930)

A República foi proclamada em **15 de novembro de 1889**. A **Constituição de 1891** instituiu o **federalismo** e o presidencialismo. O poder foi dominado por oligarquias estaduais (**política dos governadores**), com eleições marcadas por fraudes e coronelismo e exclusão de analfabetos, que eram a maioria. Houve revoltas como **Canudos (1896–1897)**, **Contestado** e do tenentismo.

## Era Vargas (1930–1945)

A **Revolução de 1930** levou **Getúlio Vargas** ao poder. Foram criados a **Justiça Eleitoral** e a legislação trabalhista (CLT, 1943); o voto feminino veio em 1932; a **Constituição de 1934** ampliou direitos sociais. Em **1937**, Vargas deu o golpe do **Estado Novo**, regime autoritário com censura e fechamento do Congresso, até 1945.

## República de 1946 e ditadura (1946–1985)

A **Constituição de 1946** restaurou a democracia, com partidos e eleições. Tensões políticas e sociais levaram ao **golpe de 1964** (a historiografia acadêmica emprega majoritariamente «golpe» ou «golpe civil-militar»; apoiadores do movimento o chamaram, e alguns ainda o chamam, de «revolução»), que instaurou um **regime militar** até 1985, com atos institucionais, censura, prisões, cassações e tortura, além de crescimento econômico no período do «milagre» (1968–1973) e crise posterior. O **AI-5 (1968)** aprofundou a repressão. A **Lei da Anistia (1979)** e a mobilização das **Diretas Já (1983–1984)** marcaram a abertura política. A transição se deu pelo **Colégio Eleitoral** em 1985.

## Nova República (1985–hoje)

A **Constituição de 1988** (promulgada em 5 de outubro) restabeleceu o Estado democrático de direito, ampliou direitos e criou o **SUS**, além de reforçar o Ministério Público. As eleições presidenciais diretas voltaram em **1989**. Em **1992**, o presidente **Collor** sofreu **impeachment**; em **1994**, o **Plano Real** estabilizou a moeda; em **2016**, a presidente **Dilma Rousseff** sofreu impeachment. Ambos os processos seguiram o rito previsto na Constituição, e a avaliação política desses eventos continua em debate; aqui, o foco é o que a história registra.

## Como usar esta história

Continuidades e rupturas, a relação entre Estado, elites e população, e o papel das Forças Armadas, do voto e da cidadania são temas que o curso retoma no nível seguinte, sobre o sistema político vigente.`,
              practice: 'Em uma linha do tempo, marque cinco constituições brasileiras (1824, 1891, 1934, 1946, 1988) e, para cada uma, escreva um aspecto de como o poder foi organizado e quem votava.',
              summary: 'A história política brasileira passa por colônia escravista, Império de monarquia constitucional, Primeira República oligárquica, Era Vargas, república de 1946, regime militar (1964–1985) e Constituição de 1988, com eleições diretas desde 1989.',
              references: [refs.fausto, refs.carvalho, refs.schwarcz, refs.cf88],
              exercises: [
                mc('Que instrumento legal aboliu a escravidão no Brasil em 1888?', ['Constituição de 1824', 'Lei Áurea', 'Código Eleitoral de 1932', 'Ato Institucional nº 5'], 1, 'A Lei Áurea, de 13 de maio de 1888, aboliu a escravidão no Brasil.'),
                mc('Que Constituição restaurou a democracia após o Estado Novo?', ['1934', '1937', '1946', '1967'], 2, 'A Constituição de 1946 restabeleceu eleições e liberdades após o período autoritário de 1937–1945.'),
                tf('A Constituição de 1988 foi promulgada em 5 de outubro e restabeleceu o Estado democrático de direito.', true, 'Verdadeiro. Ela sucedeu o regime militar e ampliou direitos civis, políticos e sociais.'),
                open('Escolha um período da história política brasileira e explique, com base em fontes, quem tinha direito de voto e como o poder era exercido.', ['Escolhe um período definido', 'Informa quem votava', 'Explica como o poder se organizava', 'Cita uma referência'], 'No Império (1824–1889), o voto era censitário, exigindo renda mínima, e excluía mulheres e escravizados; o poder era compartilhado entre o imperador, com o Poder Moderador, e um Parlamento eleito indiretamente. Essa descrição está em obras como Cidadania no Brasil, de José Murilo de Carvalho.', 'open_response'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n3-historia-politica',
    title: 'Avaliação final — História política',
    passingScore: 0.7,
    questions: [
      mc('Qual das alternativas descreve corretamente a cidadania ateniense do século V a.C.?', ['Incluía mulheres e escravizados', 'Restringia-se a homens adultos livres de pai ateniense', 'Era hereditária e exclusiva da nobreza', 'Era universal'], 1, 'Mulheres, escravizados e estrangeiros eram excluídos da cidadania ateniense.'),
      mc('Que documento inglês de 1689 consolidou a supremacia do Parlamento?', ['Magna Carta', 'Bill of Rights', 'Constituição dos EUA', 'Código Civil'], 1, 'A Bill of Rights decorreu da Revolução Gloriosa.'),
      tf('A Revolução Haitiana resultou na independência do Haiti em 1804, liderada por antigos escravizados.', true, 'Verdadeiro: foi a primeira república liderada por antigos escravizados.'),
      mc('Qual organização internacional foi criada em 1945 para manter a paz e a segurança internacionais?', ['Liga das Nações', 'ONU', 'OTAN', 'Pacto de Varsóvia'], 1, 'A ONU foi criada em 1945. A Liga das Nações (1919) não evitou a nova guerra; a OTAN (1949) e o Pacto de Varsóvia (1955) foram alianças militares da Guerra Fria.'),
      mc('Como Huntington descreve o padrão histórico das democratizações?', ['Em ondas de democratização seguidas de refluxos', 'Como um avanço contínuo e irreversível', 'Como ciclos idênticos a cada século', 'Como resultado exclusivo de revoluções armadas'], 0, 'Huntington propôs que a democratização ocorre em ondas, seguidas por períodos de recuo (refluxos).'),
      mc('Que Constituição brasileira foi promulgada em 5 de outubro de 1988?', ['A de 1824', 'A de 1946', 'A atual, que restabeleceu o Estado democrático de direito', 'A de 1967'], 2, 'A Constituição de 1988 é a vigente.'),
      tf('A escravidão no Brasil foi abolida em 1822, junto com a independência.', false, 'Falso. A abolição ocorreu em 1888, com a Lei Áurea.'),
    ],
  },
};
