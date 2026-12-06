import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf } from '../helpers';

const refs = {
  cf88: ref('Constituição da República Federativa do Brasil de 1988', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
  camara: ref('Câmara dos Deputados — Processo legislativo e atividade parlamentar', 'https://www.camara.leg.br'),
  senado: ref('Senado Federal — Atividade legislativa', 'https://www.senado.leg.br'),
  stf: ref('Supremo Tribunal Federal — Competências e jurisprudência', 'https://portal.stf.jus.br'),
  tse: ref('Tribunal Superior Eleitoral — Eleições, partidos e sistema eleitoral', 'https://www.tse.jus.br'),
  abranches: ref('Abranches, S. — Presidencialismo de coalizão: o dilema institucional brasileiro (Dados, 1988)'),
  limongi: ref('Limongi, F.; Figueiredo, A. — Executivo e Legislativo na nova ordem constitucional (FGV)'),
  nicolau: ref('Nicolau, J. — Sistemas eleitorais (FGV Editora)'),
  lai: ref('Lei nº 12.527/2011 — Lei de Acesso à Informação', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm'),
  lrf: ref('Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm'),
  lei1079: ref('Lei nº 1.079/1950 — Crimes de responsabilidade', 'https://www.planalto.gov.br/ccivil_03/leis/l1079.htm'),
  kerche: ref('Arantes, R. B. — Judiciário e Política no Brasil (1997)'),
};

export const polN4SistemaBrasileiro: Course = {
  slug: 'pol-n4-sistema-politico-brasileiro',
  academy: 'politics',
  title: 'Sistema político brasileiro',
  description: 'Como funciona o Estado brasileiro hoje: Constituição de 1988, Executivo, Legislativo, Judiciário, Ministério Público, eleições e partidos, federalismo e participação, com base na Constituição e em fontes oficiais, e com os debates de reforma apresentados de forma equilibrada.',
  syllabus: 'Princípios e direitos da CF/88; Presidência, ministérios e administração; processo legislativo, Câmara e Senado; Judiciário, controle de constitucionalidade e funções essenciais à Justiça; sistema eleitoral, partidos e financiamento; federalismo, orçamento e participação popular.',
  objectives: [
    'Explicar a estrutura de poderes e suas atribuições com base na Constituição',
    'Acompanhar o caminho de um projeto de lei e de uma medida provisória',
    'Distinguir eleições majoritárias e proporcionais e calcular o quociente eleitoral',
    'Identificar quem decide o quê entre União, Estados e Municípios',
    'Localizar dados e documentos oficiais para verificar afirmações sobre política',
  ],
  difficulty: 'intermediate',
  levelCode: 'N4',
  order: 4,
  units: [
    {
      title: 'Os poderes e a Constituição',
      description: 'CF/88, Executivo, Legislativo, Judiciário.',
      modules: [
        {
          slug: 'pol4-constituicao-poderes',
          title: 'Constituição e Poderes da República',
          lessons: [
            lesson({
              slug: 'pol4-constituicao-1988',
              title: 'A Constituição de 1988: princípios, direitos e limites',
              minutes: 15,
              objectives: ['Explicar os fundamentos e objetivos da República', 'Distinguir direitos individuais, sociais e políticos', 'Descrever cláusulas pétreas e o processo de emenda'],
              content: `
## Uma Constituição analítica

A **Constituição da República Federativa do Brasil de 1988** foi promulgada em 5 de outubro de 1988, após o fim do regime militar, por uma Assembleia Nacional Constituinte. É **extensa e analítica**: trata de direitos, organização do Estado, ordem econômica e social, meio ambiente, cultura e povos indígenas. Por isso, o texto é alterado com frequência por **emendas constitucionais**.

### Artigo 1º: o que a República afirma ser

O art. 1º define o Brasil como **República Federativa**, formada pela união indissolúvel de **Estados, Municípios e Distrito Federal**, constituída em **Estado Democrático de Direito**. Seus **fundamentos** são: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo político. O parágrafo único afirma que **todo poder emana do povo**, exercido por representantes eleitos ou diretamente.

### Poderes e objetivos

O art. 2º declara **independentes e harmônicos** o Legislativo, o Executivo e o Judiciário. O art. 3º fixa objetivos fundamentais: construir uma sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos, sem preconceitos.

### Direitos e garantias

- **Direitos individuais e coletivos** (art. 5º): vida, liberdade, igualdade, segurança, propriedade; liberdade de expressão; devido processo legal; presunção de inocência; habeas corpus, habeas data e mandado de segurança.
- **Direitos sociais** (art. 6º): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, proteção à maternidade e à infância, assistência aos desamparados.
- **Direitos políticos** (art. 14): voto, plebiscito, referendo, iniciativa popular, elegibilidade.

### Cláusulas pétreas e emendas

O art. 60, §4º lista matérias que **não podem ser abolidas por emenda**: a forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos poderes; os direitos e garantias individuais. Uma **emenda** precisa de aprovação de **três quintos** dos membros de cada Casa, em **dois turnos**.

### Debates

Há discussões legítimas entre juristas e cientistas políticos sobre: se a Constituição é detalhista demais; como equilibrar direitos sociais e limites orçamentários; a atuação do Judiciário em questões de políticas públicas (judicialização). Cabe ao estudante conhecer o texto e os argumentos de ambos os lados.

### Como ler a Constituição

Leia o artigo no site oficial do Planalto e diferencie **princípio** (orientação geral), **regra** (comando específico) e **norma programática** (objetivo que depende de políticas).`,
              practice: 'Abra o texto oficial da Constituição e localize os artigos 1º, 3º, 5º, 6º, 14 e 60. Para cada um, escreva em uma linha o que ele garante ou limita.',
              summary: 'A CF/88 organiza o Estado Democrático de Direito, enumera direitos individuais, sociais e políticos, protege cláusulas pétreas e permite emendas por três quintos em dois turnos. Há debates legítimos sobre seu detalhismo e sobre a judicialização.',
              references: [refs.cf88],
              exercises: [
                mc('Qual quórum é exigido para aprovar uma emenda constitucional?', ['Maioria simples em um turno', 'Três quintos dos membros de cada Casa, em dois turnos', 'Dois terços do Senado apenas', 'Aprovação por plebiscito'], 1, 'O art. 60 exige três quintos dos membros de cada Casa do Congresso, em dois turnos de votação.'),
                mc('Qual dos itens abaixo é cláusula pétrea?', ['A forma federativa de Estado', 'O número de ministérios', 'O horário de funcionamento do Congresso', 'O nome dos partidos'], 0, 'O art. 60, §4º protege a forma federativa, o voto direto, secreto, universal e periódico, a separação dos poderes e os direitos e garantias individuais.'),
                tf('A Constituição de 1988 afirma que todo poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente.', true, 'Verdadeiro. É o parágrafo único do art. 1º.'),
                match('Associe o instrumento à sua finalidade:', [['Habeas corpus', 'Proteger a liberdade de locomoção'], ['Habeas data', 'Acessar ou retificar informações pessoais em bancos de dados públicos'], ['Mandado de segurança', 'Proteger direito líquido e certo contra ato de autoridade']], 'São garantias constitucionais previstas no art. 5º.'),
              ],
            }),
            lesson({
              slug: 'pol4-executivo',
              title: 'Poder Executivo: Presidência, ministérios, administração e responsabilização',
              minutes: 14,
              objectives: ['Descrever atribuições do Presidente e dos ministros', 'Explicar medidas provisórias e o impeachment', 'Distinguir administração direta e indireta'],
              content: `
## Quem exerce o Executivo

No plano federal, o Poder Executivo é exercido pelo **Presidente da República**, auxiliado pelos **ministros de Estado**. O Brasil adota o **presidencialismo**: o presidente é chefe de **Estado** e de **governo**, eleito diretamente, com mandato de **quatro anos** e possibilidade de **uma reeleição** consecutiva (EC 16/1997). Estados têm governadores e Municípios, prefeitos, com estrutura semelhante.

### Atribuições principais (art. 84)

Nomear e exonerar ministros; sancionar, promulgar e vetar projetos de lei; editar **medidas provisórias**; dirigir a administração federal; comandar as Forças Armadas; manter relações internacionais; nomear ministros do STF e de tribunais superiores, após aprovação do Senado; decretar estado de defesa e de sítio, em condições previstas e com controle do Congresso.

### Medida provisória (MP)

Em caso de **relevância e urgência**, o presidente pode editar MP com **força de lei imediata**. Ela vigora por 60 dias, prorrogáveis por mais 60; se o Congresso não a converter em lei nesse prazo, perde a eficácia. Há limites materiais (não pode tratar, por exemplo, de direito penal, nacionalidade e direitos políticos). O uso frequente de MPs é objeto de debate: defensores apontam a agilidade; críticos, o risco para o equilíbrio entre os poderes.

### Administração pública

- **Direta:** ministérios e órgãos da própria União.
- **Indireta:** autarquias, fundações, empresas públicas e sociedades de economia mista (como a Petrobras e o Banco do Brasil), com personalidade jurídica própria.

A administração obedece aos princípios do **art. 37**: legalidade, impessoalidade, moralidade, publicidade e eficiência (**LIMPE**). O ingresso em cargos efetivos depende de **concurso público**, com exceção dos cargos em comissão.

### Responsabilização

O presidente pode ser responsabilizado por **crimes de responsabilidade** (**art. 85**, regulados pela Lei nº 1.079/1950) e por crimes comuns. No **impeachment**, a **Câmara** autoriza a instauração do processo por **dois terços** dos membros; o **Senado** julga, sob a presidência do presidente do STF; a condenação exige dois terços e implica perda do cargo e inabilitação por oito anos. O STF define limites do rito em caso de dúvida.

### Controles sobre o Executivo

**Congresso Nacional** (com o auxílio do **Tribunal de Contas da União**), **Judiciário**, **Ministério Público**, **imprensa**, **sociedade civil** e **controles internos** (como a Controladoria-Geral da União).

### Presidencialismo de coalizão

**Sérgio Abranches** (1988) usou essa expressão: como muitos partidos têm cadeiras no Congresso, o presidente tende a formar **coalizões** para governar. Estudos como os de Limongi e Figueiredo mostram que o Executivo tem muitos instrumentos para coordenar a agenda legislativa. Há discussões sobre estabilidade, custos e transparência dessas coalizões.`,
              practice: 'Pesquise no site do Planalto uma medida provisória recente: qual era o tema, em que data foi editada, se foi convertida em lei ou perdeu a eficácia. Anote o número da MP e da lei de conversão, se houver.',
              summary: 'O presidente é chefe de Estado e de governo, com atribuições do art. 84 e poder de editar MPs sujeitas ao Congresso. A administração é direta e indireta, regida pelo art. 37. O impeachment segue rito constitucional e a Lei 1.079/1950.',
              references: [refs.cf88, refs.lei1079, refs.abranches, refs.limongi],
              exercises: [
                mc('Qual é o prazo inicial de vigência de uma medida provisória?', ['30 dias', '60 dias, prorrogáveis por mais 60', '120 dias, sem prorrogação', 'Indeterminado'], 1, 'A MP vigora por 60 dias, prorrogáveis por igual período; se não for convertida em lei, perde a eficácia.'),
                mc('Que casa legislativa autoriza a instauração do processo de impeachment do presidente por dois terços?', ['Senado', 'Câmara dos Deputados', 'STF', 'Tribunal de Contas da União'], 1, 'A Câmara autoriza por dois terços; o Senado julga.'),
                tf('Autarquias e empresas públicas fazem parte da administração indireta.', true, 'Verdadeiro. Elas têm personalidade jurídica própria e são vinculadas à administração direta.'),
                open('Explique o que se quer dizer com «presidencialismo de coalizão» e apresente um argumento a favor e outro crítico a esse arranjo.', ['Explica o conceito corretamente', 'Apresenta um argumento favorável', 'Apresenta uma crítica', 'Mantém neutralidade'], 'O termo descreve o fato de que, com muitos partidos no Congresso, o presidente governa por meio de coalizões. A favor: coalizões ampliam o apoio e permitem aprovar reformas com base mais ampla. Críticas: podem levar à barganha de cargos e recursos, reduzir a transparência e dificultar a responsabilização. Estudos mostram que o Executivo tem muitos instrumentos para coordenar a agenda, o que torna a análise empírica essencial.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol4-legislativo',
              title: 'Poder Legislativo: Câmara, Senado e o caminho de uma lei',
              minutes: 15,
              objectives: ['Distinguir composição e atribuições da Câmara e do Senado', 'Descrever as etapas do processo legislativo', 'Reconhecer instrumentos de fiscalização'],
              content: `
## O Congresso Nacional

O Poder Legislativo federal é exercido pelo **Congresso Nacional**, composto pela **Câmara dos Deputados** e pelo **Senado Federal** (**bicameralismo**).

| | Câmara dos Deputados | Senado Federal |
|---|---|---|
| Representa | O povo | Os Estados e o DF (federação) |
| Membros | 513 deputados federais | 81 senadores (3 por unidade da federação) |
| Mandato | 4 anos | 8 anos (renovação de um e de dois terços alternadamente) |
| Eleição | Sistema proporcional | Sistema majoritário |
| Número por Estado | Proporcional à população, mínimo de 8 e máximo de 70 | Fixo (3) |

### Funções do Legislativo

1. **Legislar:** elaborar e aprovar leis.
2. **Fiscalizar:** controlar o Executivo (com o apoio do **Tribunal de Contas da União**), por meio de comissões, **CPIs** (Comissões Parlamentares de Inquérito, criadas com assinatura de um terço dos membros), pedidos de informação e convocação de ministros.
3. **Representar** a sociedade e **debater**.
4. Funções atípicas: julgar o presidente em crimes de responsabilidade (Senado), aprovar autoridades (como ministros do STF), propor emendas.

## O processo legislativo (lei ordinária)

1. **Iniciativa:** deputados, senadores, comissões, Presidente da República, Judiciário, Ministério Público e cidadãos (iniciativa popular, com assinaturas de 1% do eleitorado nacional, em pelo menos cinco Estados). Alguns temas são de iniciativa privativa do Presidente.
2. **Comissões:** analisam o mérito e a constitucionalidade (por exemplo, a CCJ, Comissão de Constituição e Justiça).
3. **Plenário:** votação, em regra por **maioria simples**, presente a maioria absoluta dos membros.
4. **Casa revisora:** a outra Casa analisa; se alterar, volta à Casa iniciadora.
5. **Sanção ou veto** do Presidente (15 dias úteis). **Veto** pode ser total ou parcial.
6. **Promulgação e publicação.** O Congresso pode **derrubar o veto** por maioria absoluta de deputados e senadores em sessão conjunta.

### Outras espécies normativas

**Emendas constitucionais** (três quintos, dois turnos), **leis complementares** (maioria absoluta, para temas que a Constituição exige), **medidas provisórias**, **decretos legislativos** e **resoluções**.

## Debates e dados

Discute-se a representatividade (diferença entre população e número de cadeiras por Estado), a transparência de emendas parlamentares, o papel de lideranças partidárias, o tempo de tramitação e a participação feminina e de grupos sub-representados. Os dados de votações, presenças e gastos são **públicos** nos sites da Câmara e do Senado.`,
              practice: 'Escolha um projeto de lei que tenha virado lei e reconstitua sua tramitação no site da Câmara ou do Senado: quem propôs, quais comissões analisaram, em que data foi votado em cada Casa, houve veto?',
              summary: 'O Congresso é bicameral: Câmara (513 deputados, proporcional, 4 anos) e Senado (81, majoritário, 8 anos). Legisla e fiscaliza. A lei ordinária passa por iniciativa, comissões, plenário, casa revisora, sanção ou veto e promulgação.',
              references: [refs.cf88, refs.camara, refs.senado],
              exercises: [
                mc('Quantos senadores cada unidade da federação elege?', ['1', '2', '3', 'Depende da população'], 2, 'Cada Estado e o DF elege três senadores, com mandato de oito anos.'),
                mc('Quantas assinaturas de integrantes são necessárias para criar uma CPI, em regra?', ['Um terço dos membros da Casa', 'A maioria absoluta', 'Dois terços', 'Apenas a do presidente da Casa'], 0, 'A criação exige requerimento de um terço dos membros, para apurar fato determinado e por prazo certo.'),
                tf('Um veto presidencial é definitivo e não pode ser derrubado pelo Congresso.', false, 'Falso. O Congresso pode derrubar o veto por maioria absoluta de deputados e senadores, em sessão conjunta.'),
                open('Descreva, em suas palavras, o caminho de um projeto de lei ordinária do Executivo, da apresentação à promulgação, indicando duas ocasiões em que ele pode ser barrado.', ['Descreve as etapas na ordem correta', 'Indica comissões e plenário', 'Menciona sanção ou veto', 'Aponta pontos de bloqueio'], 'O projeto é enviado à Câmara, passa por comissões (mérito e CCJ), é votado em plenário, segue para o Senado (casa revisora) e, se aprovado sem alterações, vai à sanção; o presidente sanciona ou veta. Pode ser barrado nas comissões, no plenário de qualquer das Casas e pelo veto (que o Congresso pode derrubar).', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol4-judiciario',
              title: 'Judiciário, controle de constitucionalidade e funções essenciais à Justiça',
              minutes: 15,
              objectives: ['Descrever a estrutura do Judiciário', 'Explicar controle de constitucionalidade', 'Distinguir Ministério Público, Defensoria e Advocacia'],
              content: `
## Estrutura do Judiciário (art. 92)

O **Poder Judiciário** é composto por: **Supremo Tribunal Federal (STF)**, **Conselho Nacional de Justiça (CNJ)**, **Superior Tribunal de Justiça (STJ)**, tribunais regionais federais e juízes federais, tribunais e juízes do **Trabalho**, **Eleitorais** e **Militares**, além dos tribunais e juízes dos Estados e do DF.

### Garantias da magistratura

Para proteger a independência, os juízes têm **vitaliciedade**, **inamovibilidade** e **irredutibilidade de subsídios**. Não podem exercer atividade político-partidária. O ingresso na carreira se dá por **concurso**.

## O Supremo Tribunal Federal

Tem **11 ministros**, nomeados pelo Presidente da República após **aprovação do Senado por maioria absoluta**, entre cidadãos de **35 a 70 anos**, com **notável saber jurídico e reputação ilibada**. A aposentadoria é **compulsória aos 75 anos**. O STF é o guardião da Constituição e julga ações de **controle de constitucionalidade**, o presidente e autoridades em crimes comuns (foro por prerrogativa, hoje com limitações definidas pelo próprio tribunal), conflitos entre entes e recursos extraordinários.

## Controle de constitucionalidade

Verifica se leis e atos normativos respeitam a Constituição.

- **Difuso:** qualquer juiz pode deixar de aplicar uma norma inconstitucional em um caso concreto.
- **Concentrado:** o STF julga ações como **ADI** (ação direta de inconstitucionalidade), **ADC** (declaratória de constitucionalidade) e **ADPF** (arguição de descumprimento de preceito fundamental), com efeito para todos.

### Debate: judicialização e ativismo

Há discussão sobre o equilíbrio entre decisões judiciais e políticas decididas por maiorias eleitas. Um argumento: o Judiciário protege direitos e minorias contra maiorias eventuais. Outro: questões de políticas públicas devem ser definidas por representantes eleitos. Estudiosos propõem critérios como **autocontenção**, **deferência** ao legislador e **fundamentação**.

## O CNJ

Criado pela **Emenda 45/2004**, fiscaliza a atuação administrativa e financeira do Judiciário e os deveres funcionais dos juízes.

## Funções essenciais à Justiça

- **Ministério Público (art. 127):** defende a ordem jurídica, o regime democrático e interesses sociais; é o titular da ação penal pública; tem independência funcional.
- **Defensoria Pública (art. 134):** assistência jurídica integral e gratuita a quem não pode pagar.
- **Advocacia (art. 133):** advogado é indispensável à administração da Justiça.
- **Advocacia Pública (AGU e procuradorias):** representa e assessora os entes públicos.

## Justiça Eleitoral

Organiza eleições, cadastra eleitores e julga contenciosos eleitorais: **TSE**, TREs, juízes e juntas eleitorais. O TSE é composto por sete ministros: três do STF, dois do STJ e dois juristas nomeados pelo presidente.`,
              practice: 'No site do STF, procure um julgamento de ADI recente. Anote o tema, o que se alegava ser inconstitucional, a decisão e os argumentos principais, incluindo votos divergentes se houver.',
              summary: 'O Judiciário tem STF, STJ, tribunais e justiças especializadas, com garantias de independência. O STF (11 ministros) exerce controle de constitucionalidade. MP, Defensoria e Advocacia são funções essenciais à Justiça. O debate sobre judicialização é legítimo e plural.',
              references: [refs.cf88, refs.stf, refs.kerche],
              exercises: [
                mc('Quantos ministros compõem o STF?', ['7', '9', '11', '13'], 2, 'O STF tem 11 ministros, nomeados pelo presidente após aprovação do Senado.'),
                mc('Que ação é usada no STF para contestar a constitucionalidade de uma lei em abstrato, com efeito geral?', ['Habeas corpus', 'ADI', 'Mandado de segurança', 'Ação popular'], 1, 'A Ação Direta de Inconstitucionalidade (ADI) é típica do controle concentrado.'),
                tf('A aposentadoria compulsória dos ministros do STF ocorre aos 75 anos.', true, 'Verdadeiro, conforme a EC 88/2015.'),
                open('Apresente, de modo equilibrado, o argumento a favor e o argumento crítico à ideia de que o Judiciário deve decidir sobre políticas públicas.', ['Apresenta o argumento de proteção de direitos', 'Apresenta o argumento da legitimidade democrática', 'Cita ao menos um critério (autocontenção, deferência)', 'Não indica quem tem razão'], 'Quem defende uma atuação mais ativa afirma que o Judiciário protege direitos fundamentais e minorias quando outros poderes falham. Quem critica afirma que as escolhas sobre recursos e políticas cabem a representantes eleitos, que respondem nas urnas e têm mais capacidade técnica e orçamentária. Há soluções intermediárias, como a deferência ao legislador em temas complexos e a fundamentação rigorosa das decisões.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol4-eleicoes-federacao',
          title: 'Eleições, partidos, federalismo e participação',
          lessons: [
            lesson({
              slug: 'pol4-eleicoes-partidos',
              title: 'Sistema eleitoral e partidos: como se elegem presidente, deputados e vereadores',
              minutes: 16,
              objectives: ['Distinguir sistemas majoritário e proporcional', 'Calcular quociente eleitoral e partidário em um exemplo', 'Descrever regras sobre partidos, voto e financiamento'],
              content: `
## Quem vota

O voto é **obrigatório** para maiores de 18 e menores de 70 anos e **facultativo** para analfabetos, maiores de 70 e jovens de 16 e 17 anos (art. 14). A **urna eletrônica** é usada desde 1996 (em todo o país desde 2000). O sistema é administrado pela **Justiça Eleitoral** (TSE e TREs).

## Majoritário: ganha quem tem mais votos

- **Presidente, governador:** eleitos por **maioria absoluta dos votos válidos**; se ninguém atingir, há **segundo turno** entre os dois mais votados.
- **Prefeito:** segundo turno somente em municípios com mais de **200 mil eleitores**.
- **Senador:** eleição majoritária de turno único, com **um ou dois** cargos em disputa a cada eleição.

## Proporcional: vagas distribuídas conforme os votos dos partidos

Usado para **deputados federais, estaduais e distritais e vereadores**. O Brasil adota a **lista aberta**: o eleitor vota em um candidato (ou na legenda); os votos somam-se para o partido, e as vagas conquistadas são ocupadas pelos candidatos **mais votados do partido**.

### Cálculo (exemplo)

1. **Quociente eleitoral (QE)** = votos válidos ÷ número de vagas. Exemplo: 100.000 votos válidos e 10 vagas, então QE = 10.000.
2. **Quociente partidário (QP)** = votos do partido ÷ QE (parte inteira). Um partido com 35.000 votos tem QP = 3 vagas (35.000 ÷ 10.000 = 3,5).
3. **Sobras:** as vagas restantes são distribuídas por regras definidas em lei, que foram alteradas nos últimos anos; consulte a regra vigente no site do TSE.

## Regras sobre partidos

- **Fim das coligações em eleições proporcionais** (EC 97/2017), desde 2020.
- **Cláusula de desempenho** (EC 97/2017): para ter acesso ao fundo partidário e ao tempo de rádio e TV, partidos precisam atingir votos e deputados mínimos, em escala crescente até 2030.
- **Financiamento:** doações de empresas são vedadas desde 2015 (decisão do STF); há fundo público (Fundo Especial de Financiamento de Campanha) e fundo partidário, além de doações de pessoas físicas com limites.
- **Cotas de gênero:** ao menos 30% e no máximo 70% de candidaturas de cada sexo nas listas.
- **Ficha Limpa** (Lei Complementar 135/2010): impede candidaturas de quem foi condenado por órgão colegiado por certos crimes, entre outras hipóteses.

## Debates sobre reforma

Há propostas sobre o sistema eleitoral: **voto distrital** (circunscrição menor, aproxima eleitor e representante), **distritão** (elege os mais votados em cada Estado), **lista fechada** (eleitor vota no partido, que ordena os nomes), **sistema distrital misto**. Argumentos a favor de cada um incluem maior proximidade, simplicidade, fortalecimento partidário ou representação proporcional; os críticos citam, respectivamente, distorções de representação, desperdício de votos, menor escolha do eleitor e complexidade. A ciência política compara experiências de outros países para avaliar efeitos, sem consenso sobre um sistema ideal.

## Boas práticas de análise

Antes de afirmar algo sobre eleições, consulte os **dados do TSE** (resultados, candidaturas, prestações de contas), que são abertos.`,
              practice: 'Dado um município com 120.000 votos válidos e 12 vagas de vereador, calcule o quociente eleitoral. Depois, se um partido recebeu 31.000 votos, calcule seu quociente partidário.',
              summary: 'Cargos executivos e senador usam sistema majoritário; deputados e vereadores, proporcional de lista aberta, com quociente eleitoral e partidário. Há regras sobre coligações, cláusula de desempenho, financiamento e cotas. Reformas possíveis têm vantagens e riscos.',
              references: [refs.tse, refs.nicolau, refs.cf88],
              exercises: [
                mc('Para qual cargo é usado o sistema proporcional?', ['Presidente', 'Governador', 'Deputado federal', 'Senador'], 2, 'Deputados federais, estaduais, distritais e vereadores são eleitos pelo sistema proporcional.'),
                num('Em uma eleição proporcional com 100.000 votos válidos e 10 vagas, qual é o quociente eleitoral?', 10000, 'QE = votos válidos ÷ vagas = 100.000 ÷ 10 = 10.000.'),
                tf('O voto é obrigatório para todos os brasileiros maiores de 16 anos.', false, 'Falso. É facultativo para jovens de 16 e 17 anos, maiores de 70 e analfabetos.'),
                open('Escolha uma proposta de reforma do sistema eleitoral (voto distrital, distritão, lista fechada) e apresente uma vantagem e um risco apontados na literatura.', ['Descreve a proposta corretamente', 'Apresenta uma vantagem', 'Apresenta um risco ou crítica', 'Evita defender partido ou candidato'], 'No voto distrital, o território é dividido em distritos e cada um elege um representante. Vantagem: aproxima eleitor e representante e facilita a prestação de contas. Risco: pode gerar sub-representação de minorias e de partidos pequenos e distorções ao desenhar os distritos. Experiências de outros países ajudam a avaliar efeitos, que dependem do contexto.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol4-federalismo-participacao',
              title: 'Federalismo, orçamento e participação: quem decide e como o cidadão atua',
              minutes: 15,
              objectives: ['Explicar a repartição de competências entre União, Estados e Municípios', 'Descrever o ciclo orçamentário', 'Listar mecanismos de participação e de controle social'],
              content: `
## Federalismo brasileiro

O Brasil é uma **federação** com **três níveis autônomos**: **União**, **Estados e Distrito Federal** e **Municípios**. Cada ente tem governo próprio, competências definidas e arrecada tributos. A **forma federativa** é cláusula pétrea.

### Competências

- **Exclusivas da União** (art. 21): por exemplo, manter relações internacionais, emitir moeda, defesa nacional.
- **Legislativas privativas da União** (art. 22): direito civil, penal, trabalhista, eleitoral, entre outros.
- **Comuns** (art. 23): saúde, educação, proteção ao meio ambiente, combate à pobreza, exercidas por todos os entes.
- **Concorrentes** (art. 24): União edita normas gerais; Estados suplementam (ex.: direito tributário, educação, saúde, consumo).
- **Municipais** (art. 30): assuntos de interesse local, transporte coletivo, uso do solo, educação infantil e fundamental e saúde, com cooperação.

### Dinheiro e cooperação

A arrecadação é desigual: há **transferências constitucionais** (**Fundo de Participação dos Estados e dos Municípios**) e fundos como o **Fundeb** para a educação. O **SUS** é exemplo de cooperação: financiamento compartilhado e gestão descentralizada. Há debates sobre **pacto federativo**, repartição de receitas, dívidas estaduais e coordenação de políticas.

## Orçamento público

O ciclo orçamentário é definido pelo art. 165 e por leis complementares (como a **Lei de Responsabilidade Fiscal**, LC 101/2000):

1. **Plano Plurianual (PPA):** diretrizes de quatro anos.
2. **Lei de Diretrizes Orçamentárias (LDO):** metas e prioridades do ano seguinte.
3. **Lei Orçamentária Anual (LOA):** receitas e despesas do ano.

O orçamento é **lei**, aprovada pelo Legislativo; sua execução é fiscalizada pelos **Tribunais de Contas** e pela sociedade. Dados de execução orçamentária são públicos nos **portais da transparência**.

## Participação popular

Além do voto, a Constituição prevê:

- **Plebiscito e referendo** (art. 14): consulta popular antes (plebiscito) ou depois (referendo) da aprovação de uma norma. Exemplos: plebiscito de 1993 sobre forma e sistema de governo; referendo de 2005 sobre a comercialização de armas de fogo.
- **Iniciativa popular** de projetos de lei.
- **Conselhos de políticas públicas** (saúde, educação, assistência social), **conferências**, **audiências públicas**, **orçamento participativo** em alguns municípios.
- **Ação popular** e **ação civil pública** para defender o patrimônio público e interesses coletivos.

## Transparência e controle social

A **Lei de Acesso à Informação (Lei 12.527/2011)** garante que qualquer pessoa peça informações a órgãos públicos, salvo as sigilosas previstas em lei. Dados abertos permitem checar afirmações de políticos, jornalistas e redes sociais.

## Para analisar uma política pública

Pergunte: **qual nível de governo é responsável? qual o orçamento previsto e executado? quais indicadores são medidos? quem fiscaliza?** Isso ajuda a avaliar propostas sem depender de slogans.`,
              practice: 'Escolha um serviço do seu município (por exemplo, transporte coletivo ou saúde básica). Descubra qual nível de governo tem a competência principal, procure no portal da transparência o orçamento de um ano e anote uma pergunta que você pediria à prefeitura pela Lei de Acesso à Informação.',
              summary: 'O Brasil é uma federação com União, Estados e Municípios autônomos e competências repartidas. O orçamento segue PPA, LDO e LOA. Há mecanismos de participação (plebiscito, referendo, iniciativa popular, conselhos) e de transparência (Lei 12.527/2011).',
              references: [refs.cf88, refs.lai, refs.lrf],
              exercises: [
                mc('Quais são os três instrumentos do ciclo orçamentário previstos no art. 165?', ['PIB, PNAD e IPCA', 'PPA, LDO e LOA', 'CLT, CPC e CPP', 'FPE, FPM e Fundeb'], 1, 'O Plano Plurianual, a Lei de Diretrizes Orçamentárias e a Lei Orçamentária Anual compõem o ciclo.'),
                mc('Qual lei garante a qualquer pessoa o direito de pedir informações a órgãos públicos?', ['Lei de Responsabilidade Fiscal', 'Lei de Acesso à Informação', 'Lei Eleitoral', 'Lei Orgânica da Magistratura'], 1, 'A Lei 12.527/2011 regulamenta o direito de acesso à informação.'),
                tf('Os Municípios brasileiros são entes federativos autônomos, e não apenas divisões administrativas dos Estados.', true, 'Verdadeiro. O art. 1º e o art. 18 da Constituição os reconhecem como entes da federação.'),
                open('Descreva, para um serviço público local, que nível de governo é responsável, como o orçamento é definido e que mecanismo de controle social você usaria para acompanhá-lo.', ['Identifica o ente responsável', 'Descreve o ciclo orçamentário', 'Cita um mecanismo de controle social', 'Usa fontes oficiais'], 'Para a atenção básica à saúde, o Município é o principal executor, com cofinanciamento da União e dos Estados via SUS. O orçamento é proposto pelo prefeito e aprovado pela Câmara Municipal por meio de PPA, LDO e LOA. O cidadão pode acompanhar pelo portal da transparência, participar do Conselho Municipal de Saúde e fazer pedidos pela Lei de Acesso à Informação.', 'case_study'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n4-sistema-brasileiro',
    title: 'Avaliação final — Sistema político brasileiro',
    passingScore: 0.7,
    questions: [
      mc('Quantos deputados federais compõem a Câmara dos Deputados?', ['81', '171', '513', '594'], 2, 'A Câmara tem 513 deputados; o Senado tem 81 senadores.'),
      mc('Em quantos dias úteis o Presidente da República deve sancionar ou vetar um projeto de lei aprovado pelo Congresso?', ['5 dias úteis', '15 dias úteis', '30 dias úteis', '60 dias úteis'], 1, 'A Constituição (art. 66) dá ao Presidente quinze dias úteis, contados do recebimento, para sancionar ou vetar; o silêncio equivale à sanção tácita.'),
      tf('O Congresso pode derrubar um veto presidencial por maioria absoluta de deputados e senadores em sessão conjunta.', true, 'Verdadeiro, conforme o art. 66 da Constituição.'),
      mc('Qual é a composição do Supremo Tribunal Federal?', ['9 ministros', '11 ministros nomeados pelo presidente após aprovação do Senado', '15 ministros eleitos pelo povo', '7 ministros vitalícios sem limite de idade'], 1, 'O STF tem 11 ministros nomeados pelo presidente, após aprovação do Senado por maioria absoluta.'),
      num('Em uma eleição proporcional com 80.000 votos válidos e 8 vagas, qual é o quociente eleitoral?', 10000, 'QE = 80.000 ÷ 8 = 10.000.'),
      mc('O que são plebiscito e referendo?', ['Formas de consulta popular (antes e depois da norma)', 'Tipos de lei complementar', 'Recursos ao STF', 'Atos do Tribunal de Contas'], 0, 'São instrumentos de democracia direta previstos no art. 14.'),
      tf('Em qualquer município brasileiro pode haver segundo turno na eleição para prefeito.', false, 'Falso. O segundo turno só ocorre em municípios com mais de 200 mil eleitores, quando nenhum candidato obtém a maioria absoluta dos votos válidos.'),
      mc('Que ente da federação é responsável pela maior parte da educação infantil e do ensino fundamental, com apoio da União e dos Estados?', ['União', 'Município', 'Congresso Nacional', 'STF'], 1, 'Os Municípios atuam prioritariamente na educação infantil e no ensino fundamental (art. 211), em regime de colaboração.'),
    ],
  },
};
