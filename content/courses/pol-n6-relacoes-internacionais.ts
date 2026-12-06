import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf } from '../helpers';

const refs = {
  morgenthau: ref('Morgenthau, H. — A Política entre as Nações (Editora UnB)'),
  waltz: ref('Waltz, K. — Teoria das Relações Internacionais (Gradiva)'),
  mearsheimer: ref('Mearsheimer, J. — A Tragédia da Política das Grandes Potências (Gradiva)'),
  kant: ref('Kant, I. — A Paz Perpétua (1795)'),
  keohane: ref('Keohane, R.; Nye, J. — Power and Interdependence (Pearson)'),
  wendt: ref('Wendt, A. — Anarchy Is What States Make of It (International Organization, 1992)'),
  cardoso: ref('Cardoso, F. H.; Faletto, E. — Dependência e Desenvolvimento na América Latina (LTC)'),
  nye: ref('Nye, J. — Soft Power: the means to success in world politics (PublicAffairs)'),
  carta: ref('Carta das Nações Unidas (1945)', 'https://www.un.org/en/about-us/un-charter'),
  estatuto: ref('Estatuto de Roma do Tribunal Penal Internacional (1998)', 'https://www.icc-cpi.int'),
  herz: ref('Herz, J. — Idealist Internationalism and the Security Dilemma (World Politics, 1950)'),
  paris: ref('Acordo de Paris (UNFCCC, 2015)', 'https://unfccc.int/process-and-meetings/the-paris-agreement'),
  tnp: ref('Tratado de Não Proliferação de Armas Nucleares (1968)', 'https://www.un.org/disarmament/wmd/nuclear/npt/'),
  cf88: ref('Constituição Federal de 1988, art. 4º (princípios das relações internacionais)', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
  itamaraty: ref('Ministério das Relações Exteriores (Itamaraty)', 'https://www.gov.br/mre'),
  cervo: ref('Cervo, A.; Bueno, C. — História da Política Exterior do Brasil (Editora UnB)'),
  kosovo: ref('Independent International Commission on Kosovo — The Kosovo Report (2000)'),
  gilpin: ref('Gilpin, R. — Global Political Economy (Princeton University Press)'),
  baldwin: ref('Baldwin, D. (org.) — Neorealism and Neoliberalism (Columbia University Press)'),
};

export const polN6RelacoesInternacionais: Course = {
  slug: 'pol-n6-relacoes-internacionais',
  academy: 'politics',
  title: 'Relações internacionais e política global',
  description: 'Como Estados, organizações e empresas interagem no cenário mundial: teorias de relações internacionais, ONU e organizações regionais, direito internacional e direitos humanos, segurança e armas nucleares, economia política global, meio ambiente e política externa brasileira.',
  syllabus: 'Teorias (realismo, liberalismo, construtivismo, dependência); ONU, OMC, FMI, OTAN, União Europeia, Mercosul, BRICS e G20; direito internacional, TPI, CIJ e direitos humanos; segurança, dissuasão e não proliferação; globalização, comércio e clima; política externa brasileira.',
  objectives: [
    'Explicar a política internacional por mais de uma teoria e comparar suas previsões',
    'Descrever o funcionamento e os limites das principais organizações internacionais',
    'Distinguir legalidade e legitimidade em casos de uso da força',
    'Relacionar segurança, comércio, finanças e clima',
    'Compreender os princípios e as tradições da política externa brasileira',
  ],
  difficulty: 'advanced',
  levelCode: 'N6',
  order: 6,
  units: [
    {
      title: 'Teorias e instituições',
      description: 'Como explicar a política internacional e quem a organiza.',
      modules: [
        {
          slug: 'pol6-teorias',
          title: 'Teorias de relações internacionais',
          lessons: [
            lesson({
              slug: 'pol6-teorias-ri',
              title: 'Realismo, liberalismo, construtivismo e dependência',
              minutes: 17,
              objectives: ['Explicar as premissas centrais de cada teoria', 'Aplicar as teorias a um mesmo caso', 'Reconhecer críticas e limites de cada abordagem'],
              content: `
## Por que teorias

Diferente da política interna, o sistema internacional não tem um governo mundial com monopólio da força: é descrito como **anárquico** no sentido de **ausência de autoridade central**, não de caos. Teorias oferecem lentes para entender **por que Estados cooperam ou entram em conflito**.

## Realismo

**Premissas:** Estados são os atores centrais; buscam **poder e segurança**; o sistema é anárquico; em última instância, cada um depende de si.

- **Realismo clássico:** **Hans Morgenthau** (*A Política entre as Nações*, 1948) fundamenta a política em uma natureza humana que busca poder.
- **Neorrealismo (realismo estrutural):** **Kenneth Waltz** (1979) explica o comportamento pelos **constrangimentos da estrutura** (distribuição de poder), não pela natureza humana. Tende a enfatizar o **equilíbrio de poder**.
- **Realismo ofensivo:** **John Mearsheimer** sustenta que grandes potências buscam **maximizar** poder para garantir sobrevivência.
- **Dilema de segurança** (**John Herz**, 1950): medidas defensivas de um Estado parecem ameaçadoras a outros, que respondem com mais armamentos, podendo gerar espirais de conflito sem que ninguém o deseje.

**Críticas:** subestima o papel de instituições, normas e economia; difícil explicar a **paz prolongada** entre certas democracias e a integração europeia.

## Liberalismo

**Premissas:** a cooperação é possível; atores incluem **organizações, empresas e indivíduos**; instituições e comércio reduzem incertezas e custos.

- **Kant**, em *A Paz Perpétua* (1795), propôs três condições para a paz: **repúblicas**, **federação de Estados livres** e **direito cosmopolita** (base da tese da **paz democrática**, segundo a qual democracias raramente combatem entre si, embora combatam não democracias; o tema é debatido).
- **Keohane e Nye** (*Power and Interdependence*, 1977): a **interdependência complexa** cria laços que limitam o uso da força.
- **Institucionalismo liberal** (Keohane): organizações reduzem custos de transação, dão informação e facilitam acordos.

**Críticas:** realistas apontam que instituições refletem o poder dos mais fortes e que cooperação desmorona quando interesses vitais estão em jogo.

## Construtivismo

**Alexander Wendt** (1992): «a anarquia é o que os Estados fazem dela». **Identidades, ideias e normas** moldam interesses. Dois Estados com muitas armas podem ser amigos ou inimigos, dependendo do significado atribuído. O foco recai em como normas (direitos humanos, proibição de armas químicas) surgem e mudam.

**Críticas:** dificuldade de prever; ênfase em ideias pode subestimar poder material.

## Dependência e teorias críticas

**Cardoso e Faletto** (*Dependência e Desenvolvimento na América Latina*) e **Wallerstein** (sistema-mundo) analisam como a **posição na economia global** limita o desenvolvimento de países periféricos. Vertentes **feministas** e **pós-coloniais** questionam quem é incluído nas análises e quais experiências são invisibilizadas.

## Aplicando as lentes: um mesmo caso

Considere a criação da **ONU** em 1945. Um realista destacará que as grandes potências garantiram o **veto**; um liberal, a institucionalização da cooperação e da solução pacífica de conflitos; um construtivista, a emergência de normas (como a proibição do uso da força); um autor crítico, a persistência de assimetrias entre centro e periferia. Cada leitura revela algo e deixa algo de fora.

## Uso responsável

Teorias **simplificam** a realidade; não são leis naturais. Boa análise combina lentes, verifica evidências e admite incertezas.`,
              practice: 'Escolha um episódio recente de cooperação ou conflito internacional e escreva, em cinco linhas cada, como realismo, liberalismo e construtivismo o explicariam. Em seguida, indique que evidência ajudaria a escolher entre as explicações.',
              summary: 'Realismo enfatiza poder e segurança; liberalismo, cooperação e instituições; construtivismo, ideias e identidades; teorias da dependência, a posição na economia mundial. Nenhuma explica tudo; combiná-las exige evidências.',
              references: [refs.morgenthau, refs.waltz, refs.mearsheimer, refs.kant, refs.keohane, refs.wendt, refs.cardoso, refs.baldwin],
              exercises: [
                mc('O que descreve o «dilema de segurança»?', ['A impossibilidade de comerciar durante guerras', 'Medidas defensivas de um Estado parecerem ameaças a outros e provocarem espirais de armamento', 'O direito de veto no Conselho de Segurança', 'A obrigação de intervir em crises humanitárias'], 1, 'Herz (1950) descreveu como ações defensivas podem gerar insegurança mútua mesmo sem intenção agressiva.'),
                mc('Quem formulou a frase «a anarquia é o que os Estados fazem dela»?', ['Morgenthau', 'Waltz', 'Alexander Wendt', 'Kant'], 2, 'Wendt (1992) é a referência do construtivismo nas RI.'),
                tf('A tese da paz democrática afirma que democracias raramente fazem guerra entre si, embora esse tema seja debatido.', true, 'Verdadeiro. A tese vem de Kant e de estudos empíricos, com críticas sobre causalidade e definição de democracia.'),
                match('Associe a teoria à ideia central:', [['Realismo', 'Poder e segurança em um sistema anárquico'], ['Liberalismo institucionalista', 'Instituições facilitam a cooperação'], ['Construtivismo', 'Ideias e identidades moldam interesses']], 'As teorias oferecem leituras distintas dos mesmos fatos.'),
              ],
            }),
          ],
        },
        {
          slug: 'pol6-organizacoes-direito',
          title: 'Organizações internacionais e direito internacional',
          lessons: [
            lesson({
              slug: 'pol6-organizacoes',
              title: 'ONU, organizações econômicas, blocos regionais e grupos de países',
              minutes: 16,
              objectives: ['Descrever a estrutura da ONU e o papel do Conselho de Segurança', 'Distinguir organizações universais, regionais e grupos informais', 'Apresentar críticas e propostas de reforma'],
              content: `
## A ONU

A **Organização das Nações Unidas** foi criada em 1945 (Carta assinada em São Francisco, em vigor desde 24 de outubro de 1945) para manter a **paz e a segurança internacionais**, promover **direitos humanos**, **desenvolvimento** e **cooperação**. Hoje tem **193 Estados-membros**.

### Principais órgãos

- **Assembleia Geral:** todos os membros, cada um com um voto; adota resoluções, em regra não vinculantes.
- **Conselho de Segurança:** 15 membros; **cinco permanentes com poder de veto** (Estados Unidos, Rússia, China, França e Reino Unido) e dez não permanentes, eleitos por dois anos. Suas decisões são **vinculantes**; exigem nove votos favoráveis e nenhum veto de permanente.
- **Secretário-Geral**, **Secretariado**, **Conselho Econômico e Social**, **Corte Internacional de Justiça (CIJ)**, em Haia.

### Críticas e reformas

O Conselho de Segurança reflete a distribuição de poder de **1945**. Críticos apontam a falta de representatividade (África e América Latina sem assento permanente) e a paralisia causada por vetos; defensores lembram que o veto foi condição para a adesão das grandes potências e que reformas exigem consenso difícil. Propostas incluem ampliar os membros permanentes e limitar o uso do veto em atrocidades em massa.

## Organizações econômicas

- **FMI** e **Banco Mundial** (Bretton Woods, 1944): estabilidade financeira e desenvolvimento. Seus programas de ajuste são alvo de debates sobre condicionalidades e soberania.
- **OMC** (1995, sucessora do GATT de 1947): regras do comércio e solução de controvérsias. O Órgão de Apelação enfrenta impasses recentes na nomeação de seus membros.

## Segurança coletiva e regional

- **OTAN** (1949): aliança militar com cláusula de **defesa coletiva** (art. 5).
- **União Europeia:** nasce das Comunidades Europeias (Tratado de Roma, 1957) e se aprofunda com **Maastricht (1992)**; moeda única (euro), mercado interno, instituições supranacionais. O **Brexit** (referendo de 2016; saída efetiva em 2020) mostrou que a integração pode ser contestada.
- **Mercosul** (1991, Tratado de Assunção): união aduaneira imperfeita entre países sul-americanos; discussões sobre profundidade e flexibilidade.
- **OEA**, **União Africana**, **ASEAN** e outras.

## Grupos informais

- **G7** e **G20**: o G20 reúne as principais economias e nasceu como foro de ministros de finanças (1999); desde a crise de 2008, os líderes se reúnem.
- **BRICS**: expressão cunhada pelo economista **Jim O'Neill** (2001) para grandes economias emergentes; transformou-se em agrupamento político, com cúpulas desde 2009 e ampliação recente de membros.

## Para analisar

Pergunte: **a organização é universal ou regional? suas decisões são vinculantes? tem mecanismos de aplicação? quem tem voto ou veto? quem financia?**`,
              practice: 'Escolha uma crise ou tema recente tratado pela ONU e anote qual órgão atuou, que decisão foi tomada (resolução da Assembleia Geral ou do Conselho de Segurança), se era vinculante e qual foi o placar da votação.',
              summary: 'A ONU tem Assembleia Geral e Conselho de Segurança (cinco membros permanentes com veto). FMI, Banco Mundial e OMC organizam finanças e comércio; OTAN, UE, Mercosul e outras atuam regionalmente; G20 e BRICS são grupos informais. Reformas são debatidas, com impasses.',
              references: [refs.carta, refs.gilpin],
              exercises: [
                mc('Quantos membros permanentes com direito de veto tem o Conselho de Segurança da ONU?', ['3', '5', '10', '15'], 1, 'Estados Unidos, Rússia, China, França e Reino Unido são os cinco membros permanentes.'),
                mc('Que instituição foi criada em Bretton Woods (1944) com foco na estabilidade financeira internacional?', ['OTAN', 'FMI', 'Mercosul', 'OEA'], 1, 'FMI e Banco Mundial nasceram em Bretton Woods.'),
                tf('As resoluções da Assembleia Geral da ONU são, em regra, juridicamente vinculantes para todos os Estados.', false, 'Falso. Em regra, não são vinculantes; as decisões do Conselho de Segurança, sim.'),
                open('Apresente um argumento a favor e outro crítico à estrutura atual do Conselho de Segurança, em sua melhor versão.', ['Explica a lógica do veto e da adesão das potências', 'Apresenta a crítica sobre representatividade ou paralisia', 'Menciona possíveis reformas', 'Evita tomar partido'], 'A favor: o veto foi condição para que as grandes potências aderissem à organização, e um Conselho sem elas teria pouca capacidade de ação. Crítica: a composição reflete 1945, exclui regiões inteiras de assentos permanentes e o veto pode paralisar respostas a atrocidades. Propostas incluem ampliar o número de membros e limitar o veto em casos de atrocidades em massa, o que exige consenso difícil.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol6-direito-internacional',
              title: 'Direito internacional, direitos humanos e o uso da força',
              minutes: 17,
              objectives: ['Distinguir fontes do direito internacional', 'Explicar a proibição do uso da força e suas exceções', 'Debater legalidade e legitimidade em um caso'],
              content: `
## Fontes do direito internacional

O direito internacional se forma por **tratados** (acordos entre Estados), **costume** (prática reiterada aceita como obrigatória) e **princípios gerais de direito**; decisões judiciais e doutrina são meios auxiliares. Existem **normas imperativas** (*jus cogens*), como a proibição de genocídio, escravidão e tortura, das quais nenhum Estado pode se afastar por acordo.

### Aplicação e limites

Não há polícia mundial: a aplicação depende de **consentimento**, **reciprocidade**, **sanções**, **reputação** e, em alguns casos, de **tribunais**. Por isso, há quem questione o caráter «jurídico» do sistema; defensores lembram que a maior parte das normas é cumprida na maioria das vezes, sobretudo nas relações cotidianas (comércio, aviação, telecomunicações).

## Tribunais internacionais

- **Corte Internacional de Justiça (CIJ):** solve disputas **entre Estados**, mediante consentimento, e emite pareceres.
- **Tribunal Penal Internacional (TPI):** criado pelo **Estatuto de Roma (1998, em vigor em 2002)**, julga **indivíduos** por genocídio, crimes contra a humanidade, crimes de guerra e agressão, de forma **complementar** às cortes nacionais. Nem todos os Estados são partes.
- **Cortes regionais de direitos humanos:** a **Corte Interamericana** (Convenção Americana, ou Pacto de São José, 1969) e a **Corte Europeia**.

## Direitos humanos

A **Declaração Universal (1948)** e os pactos de 1966 fundamentam o regime internacional. Há debate entre **universalismo** (direitos válidos para todos) e **relativismo cultural** (valorização de tradições locais). Hoje, a posição predominante é a de que há um núcleo universal, com margem para variação de implementação. Outra discussão: a tensão entre **soberania** e **proteção de direitos**, expressa na doutrina da **responsabilidade de proteger** (2005), que afirma que Estados têm o dever de proteger suas populações de atrocidades e que, em último caso, a comunidade internacional pode agir por meio do Conselho de Segurança.

## Uso da força

A **Carta da ONU**, art. 2(4), proíbe a ameaça ou o uso da força contra a integridade territorial ou a independência política de outro Estado. Há duas exceções reconhecidas:

1. **Legítima defesa** individual ou coletiva contra ataque armado (art. 51);
2. **Autorização do Conselho de Segurança** (Capítulo VII).

Debates doutrinários envolvem a **legítima defesa preventiva** (contra ameaças iminentes ou futuras) e as chamadas «intervenções humanitárias» sem autorização.

### Estudo de caso: Kosovo (1999)

A OTAN bombardeou a Iugoslávia sem autorização do Conselho de Segurança, alegando prevenir atrocidades contra a população albanesa de Kosovo. A **Comissão Internacional Independente sobre Kosovo (2000)** concluiu que a intervenção foi **«ilegal, mas legítima»**, sinalizando a distinção entre **legalidade** (conformidade com as regras) e **legitimidade** (justificação moral e política). Críticos veem risco de abrir precedentes que enfraqueçam a proibição; defensores vêem a omissão diante de atrocidades como moralmente inaceitável. A discussão continua entre juristas.

## Direito humanitário

As **Convenções de Genebra (1949)** e seus protocolos regulam a conduta na guerra: proteção de civis, feridos, prisioneiros; proibição de ataques indiscriminados; princípios de **distinção**, **proporcionalidade** e **necessidade militar**.

## Como analisar um caso

Pergunte: **qual norma se aplica? quem tem jurisdição? há exceção alegada? quais fatos estão comprovados e por quem? como diferentes países e tribunais reagiram?** Evite concluir só com base em manchetes.`,
              practice: 'Descreva, em um parágrafo, um caso histórico de uso da força (por exemplo, Kosovo 1999 ou Iraque 2003) e escreva duas conclusões possíveis: uma sobre sua legalidade e outra sobre sua legitimidade. Indique as fontes que usaria para verificar fatos.',
              summary: 'O direito internacional se baseia em tratados, costume e princípios, com aplicação dependente de consentimento e reputação. A Carta da ONU proíbe o uso da força, com exceções (legítima defesa e autorização do Conselho). Distinguir legalidade e legitimidade ajuda a analisar casos como Kosovo.',
              references: [refs.carta, refs.estatuto, refs.kosovo],
              exercises: [
                mc('Qual artigo da Carta da ONU proíbe a ameaça ou o uso da força contra outro Estado?', ['Art. 2(4)', 'Art. 5', 'Art. 51', 'Art. 109'], 0, 'O art. 2(4) estabelece a proibição; o art. 51 prevê a legítima defesa.'),
                mc('Quem o Tribunal Penal Internacional julga?', ['Estados', 'Indivíduos acusados de crimes graves', 'Empresas', 'Organizações internacionais'], 1, 'O TPI julga indivíduos por genocídio, crimes contra a humanidade, crimes de guerra e agressão.'),
                tf('Legalidade e legitimidade sempre coincidem: uma ação legal é necessariamente legítima e vice-versa.', false, 'Falso. A Comissão sobre Kosovo, por exemplo, considerou a intervenção ilegal, mas legítima; os conceitos podem divergir.'),
                open('Aplique a distinção entre legalidade e legitimidade ao caso de Kosovo (1999), apresentando um argumento a favor e outro crítico à intervenção, e indique que fonte consultaria.', ['Explica o caso brevemente', 'Distingue legalidade e legitimidade', 'Apresenta argumentos de ambos os lados', 'Indica fonte confiável'], 'A OTAN agiu sem autorização do Conselho de Segurança, o que, segundo a Carta, a torna ilegal; a Comissão Independente a considerou legítima porque visava a evitar atrocidades. Quem defende a intervenção cita a prevenção de violência em massa; quem a critica teme o precedente de uso da força sem autorização. A fonte principal seria o Relatório da Comissão Independente sobre Kosovo (2000), complementado por documentos da ONU e análise jurídica.', 'case_study'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Segurança, economia global e Brasil',
      description: 'Conflitos, economia política internacional, clima e política externa brasileira.',
      modules: [
        {
          slug: 'pol6-seguranca-economia',
          title: 'Segurança e economia política internacional',
          lessons: [
            lesson({
              slug: 'pol6-seguranca',
              title: 'Segurança internacional: equilíbrio de poder, dissuasão e armas nucleares',
              minutes: 15,
              objectives: ['Explicar equilíbrio de poder e dissuasão', 'Descrever o regime de não proliferação nuclear', 'Reconhecer novas dimensões de segurança (ciberespaço, terrorismo, segurança humana)'],
              content: `
## Segurança: o que é e para quem

Tradicionalmente, segurança significa proteção do **Estado** contra ameaças militares externas. Desde os anos 1990, a noção de **segurança humana** (PNUD, 1994) inclui ameaças à vida e à dignidade das pessoas: fome, doenças, violência, degradação ambiental.

## Equilíbrio de poder e alianças

Na visão realista, Estados buscam **equilibrar** o poder de rivais por meio de **rearmamento** (balanceamento interno) ou **alianças** (balanceamento externo). Historicamente, o **Concerto Europeu** do século XIX e a **bipolaridade** da Guerra Fria são exemplos de sistemas de equilíbrio. Liberais destacam a importância das instituições; construtivistas, de normas e identidades.

## Dissuasão nuclear

As armas nucleares (usadas apenas em Hiroshima e Nagasaki, em 1945) alteraram a lógica da guerra. A **dissuasão** consiste em convencer o adversário de que o custo de um ataque superaria qualquer ganho, devido à capacidade de retaliação (**destruição mútua assegurada**). Defensores da dissuasão afirmam que ela evitou guerras entre grandes potências; críticos apontam riscos de **erro, acidente e escalada**, e questões éticas.

### O regime de não proliferação

- **Tratado de Não Proliferação (TNP)**, aberto à assinatura em **1968** e em vigor desde **1970**: reconhece cinco potências nucleares (EUA, Rússia, Reino Unido, França e China), compromete as demais a não adquirir armas nucleares e prevê o compromisso de desarmamento e o direito ao uso pacífico da energia nuclear.
- **Agência Internacional de Energia Atômica (AIEA)**: verifica o uso pacífico por meio de salvaguardas.
- Estados fora do TNP ou que o abandonaram (Índia, Paquistão, Israel, Coreia do Norte) são fonte constante de debates. O Brasil aderiu ao TNP em 1998 e sua Constituição determina que a atividade nuclear só será admitida para fins pacíficos (art. 21, XXIII).

Críticas ao regime: **discriminação** entre os que têm e os que não têm armas, e ritmo lento do desarmamento.

## Conflitos contemporâneos

Predominam conflitos **internos** e **assimétricos**, atores não estatais, **terrorismo**, **guerra híbrida** (combinação de meios militares, informacionais, econômicos e cibernéticos) e **ciberataques**. Isso desafia o direito e as doutrinas militares tradicionais. A **atribuição** de ataques cibernéticos é tecnicamente difícil, o que complica a dissuasão e a responsabilização.

## Operações de paz

A ONU conduz **missões de paz** com consentimento das partes, imparcialidade e uso limitado da força. O Brasil comandou o componente militar da missão no Haiti (**MINUSTAH**, 2004–2017), experiência estudada por especialistas com avaliações variadas sobre seus resultados.

## Como ler notícias sobre segurança

Procure **fontes primárias** (documentos oficiais, relatórios da ONU e da AIEA), compare **fontes de lados diferentes**, desconfie de números não verificados e distinga **fato**, **estimativa** e **declaração política**.`,
              practice: 'Escolha um tema (por exemplo, o TNP ou uma missão de paz) e escreva uma ficha com: objetivo, atores, instrumentos, resultados documentados e duas críticas. Indique a fonte de cada informação.',
              summary: 'Equilíbrio de poder, alianças e dissuasão estruturam a segurança tradicional; o TNP (1968/1970) e a AIEA formam o regime de não proliferação, criticado por discriminação; segurança humana, terrorismo e ciberespaço ampliaram a agenda. Operações de paz têm resultados variados.',
              references: [refs.herz, refs.tnp, refs.waltz],
              exercises: [
                mc('O que o Tratado de Não Proliferação (TNP) estabelece?', ['Que todos os países podem ter armas nucleares', 'Que cinco potências são reconhecidas como nucleares e as demais se comprometem a não adquirir armas nucleares', 'Que a energia nuclear é proibida', 'A criação do Conselho de Segurança'], 1, 'O TNP reconhece cinco Estados nucleares e proíbe aos demais a aquisição de armas, assegurando o uso pacífico.'),
                mc('O que é «dissuasão»?', ['Convencer o adversário de que atacar custaria mais do que ganharia', 'Invadir preventivamente', 'Renunciar às Forças Armadas', 'Assinar um tratado comercial'], 0, 'A dissuasão depende de capacidade e credibilidade de retaliação.'),
                tf('A noção de segurança humana inclui ameaças como fome, doenças e violência, além de ameaças militares ao Estado.', true, 'Verdadeiro. Foi popularizada pelo PNUD em 1994.'),
                open('Apresente um argumento a favor e outro crítico à dissuasão nuclear como forma de evitar guerras entre grandes potências.', ['Explica a lógica da dissuasão', 'Apresenta risco ou crítica ética', 'Usa exemplo histórico', 'Mantém neutralidade'], 'A favor: a capacidade de retaliação torna o custo de um ataque inaceitável, e nenhuma guerra direta entre potências nucleares ocorreu desde 1945. Crítica: depende de decisões racionais e de sistemas sem falhas; crises como a dos mísseis em Cuba (1962) mostraram o risco de escalada e de erro, e há objeções éticas à ameaça de destruição em massa.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol6-economia-clima',
              title: 'Economia política global e meio ambiente: globalização, cadeias de valor e clima',
              minutes: 16,
              objectives: ['Explicar globalização e cadeias globais de valor', 'Descrever o regime internacional do clima', 'Analisar tensões entre economia, soberania e meio ambiente'],
              content: `
## O que é economia política internacional

É o estudo de como **política e economia** se influenciam no cenário mundial: quem estabelece as regras do comércio, das finanças e do investimento, e quem ganha ou perde com elas. **Robert Gilpin** descreve três perspectivas clássicas: **liberal** (mercados e cooperação), **nacionalista** (Estado e interesse nacional) e **marxista/estruturalista** (classes e desigualdade).

## Globalização

A **globalização** é o aumento da integração econômica, tecnológica e cultural entre países: comércio, investimento, finanças, migração, comunicação. Entre 1945 e a década de 2000, o comércio cresceu muito mais que o produto mundial; a **conteinerização** e as **tecnologias de informação** reduziram custos.

### Cadeias globais de valor

Produtos como celulares e automóveis são fabricados com **peças de muitos países**. Isso permite especialização e redução de custos, mas expõe a **choques** (pandemia, guerras, desastres) e a dependências estratégicas (semicondutores, minerais críticos). Daí o debate recente sobre **resiliência** e **segurança econômica**, com políticas de relocalização parcial e de **política industrial**.

### Ganhadores e perdedores

Estudos mostram que a globalização contribuiu para tirar centenas de milhões de pessoas da pobreza extrema, sobretudo na Ásia, e para reduzir a desigualdade **entre** países em alguns períodos; ao mesmo tempo, grupos de trabalhadores em setores expostos à concorrência perderam empregos e renda em vários países, e a desigualdade **dentro** de muitos países aumentou. O debate político sobre abertura, protecionismo e compensações vem daí.

## Finanças e crises

Fluxos de capital podem financiar investimentos, mas também gerar **crises** (Ásia 1997, **crise financeira global de 2008**). Após 2008, o G20 ganhou protagonismo. Há debates sobre **regulação financeira**, **paraísos fiscais**, tributação mínima global de multinacionais e o papel do **dólar** como moeda de reserva.

## Sanções econômicas

Estados e organizações usam sanções (embargos, restrições financeiras) como instrumento de política externa. Resultados são mistos: podem pressionar governos, mas também afetar populações e gerar adaptações; a avaliação exige estudos caso a caso.

## O regime internacional do clima

- **Convenção-Quadro das Nações Unidas sobre Mudança do Clima (UNFCCC)**, adotada em 1992 e aberta à assinatura na Rio-92, no Rio de Janeiro.
- **Protocolo de Quioto (1997)**: metas obrigatórias para países desenvolvidos.
- **Acordo de Paris (2015)**: manter o aquecimento «bem abaixo de 2 °C» em relação aos níveis pré-industriais e buscar limitá-lo a 1,5 °C, com **contribuições nacionalmente determinadas** (NDCs) revistas periodicamente.

### Os principais debates

- **Responsabilidades comuns, porém diferenciadas:** países ricos emitiram mais ao longo da história; países em desenvolvimento reivindicam espaço para crescer e financiamento. Países ricos apontam que as emissões atuais dos emergentes são grandes e crescentes.
- **Financiamento e tecnologia:** quanto e quem paga a transição.
- **Custos e oportunidades:** setores intensivos em carbono podem perder; outros (energias renováveis, eficiência) ganham. Instrumentos como **preço do carbono** são debatidos.
- **Soberania e comércio:** mecanismos de ajuste de carbono na fronteira geram controvérsias em instituições comerciais.

## Boa prática de análise

Quando um texto afirma que «a economia exige X» ou «o clima exige Y», pergunte: **qual evidência? qual horizonte de tempo? quem arca com os custos e quem se beneficia? que alternativas existem?**`,
              practice: 'Escolha um produto que você usa e pesquise de onde vêm seus componentes. Descreva um risco que a cadeia global traz e uma vantagem, e depois escreva como uma perspectiva liberal e uma nacionalista tratariam o risco.',
              summary: 'A globalização integrou comércio, finanças e produção, com ganhos e perdedores; cadeias globais geram eficiência e riscos. O regime do clima (UNFCCC 1992, Quioto 1997, Paris 2015) enfrenta debates sobre responsabilidade, financiamento e custos de transição.',
              references: [refs.gilpin, refs.paris, refs.cardoso],
              exercises: [
                mc('Qual é a meta central do Acordo de Paris (2015)?', ['Eliminar todo uso de combustíveis fósseis em 2020', 'Manter o aquecimento bem abaixo de 2 °C e buscar limitá-lo a 1,5 °C', 'Criar um imposto mundial sobre carbono', 'Proibir o comércio internacional de madeira'], 1, 'O Acordo prevê limitar o aquecimento global, com metas nacionais (NDCs) revistas periodicamente.'),
                mc('O que são «cadeias globais de valor»?', ['Redes de produção distribuídas entre vários países', 'Rotas de navios apenas', 'Acordos de moeda única', 'Empresas estatais'], 0, 'Etapas de produção se distribuem entre países, com vantagens de especialização e riscos de choques.'),
                tf('O princípio das «responsabilidades comuns, porém diferenciadas» reconhece que países têm contribuições históricas e capacidades distintas para enfrentar a mudança do clima.', true, 'Verdadeiro. É um princípio da UNFCCC, objeto de debate sobre sua aplicação.'),
                open('Escolha um dilema (por exemplo, quem deve arcar com os custos da transição energética) e apresente dois argumentos de países ou grupos diferentes, indicando que evidência ajudaria a avaliar cada um.', ['Descreve o dilema', 'Apresenta dois pontos de vista fiéis', 'Indica evidência (emissões históricas, atuais, capacidade econômica)', 'Evita tomar partido'], 'Países desenvolvidos afirmam que as emissões atuais dos grandes emergentes são significativas e que a mitigação exige esforço de todos. Países em desenvolvimento destacam que as emissões acumuladas históricas são majoritariamente dos países ricos e que precisam de financiamento e tecnologia para a transição. Dados de emissões históricas e per capita, e de capacidade de financiamento, ajudam a avaliar cada posição.', 'case_study'),
              ],
            }),
          ],
        },
        {
          slug: 'pol6-brasil-mundo',
          title: 'O Brasil no mundo',
          lessons: [
            lesson({
              slug: 'pol6-politica-externa-brasil',
              title: 'Política externa brasileira: princípios, tradições e debates',
              minutes: 16,
              objectives: ['Listar os princípios constitucionais das relações internacionais do Brasil', 'Descrever marcos históricos da diplomacia brasileira', 'Apresentar debates sobre prioridades externas de forma plural'],
              content: `
## Quem faz a política externa

No Brasil, a condução das relações internacionais cabe ao **Presidente da República** (art. 84, VII e VIII), com o auxílio do **Ministério das Relações Exteriores (Itamaraty)**, e depende da **aprovação do Congresso Nacional** para tratados (art. 49, I). Diplomatas de carreira ingressam por concurso e se formam no **Instituto Rio Branco**.

## Princípios constitucionais (art. 4º)

A Constituição estabelece que o Brasil se rege nas relações internacionais pelos princípios de:

1. independência nacional;
2. prevalência dos direitos humanos;
3. autodeterminação dos povos;
4. não intervenção;
5. igualdade entre os Estados;
6. defesa da paz;
7. solução pacífica dos conflitos;
8. repúdio ao terrorismo e ao racismo;
9. cooperação entre os povos para o progresso da humanidade;
10. concessão de asilo político.

O **parágrafo único** determina que o Brasil buscará a **integração econômica, política, social e cultural** dos povos da América Latina.

## Marcos históricos

- **Barão do Rio Branco** (ministro de 1902 a 1912): consolidou as **fronteiras** por meio de negociações e arbitragens, como na incorporação do **Acre** (Tratado de Petrópolis, 1903).
- **Pós-guerra:** participação na **Segunda Guerra Mundial** ao lado dos Aliados (Força Expedicionária Brasileira, 1944–1945); fundação da ONU.
- **Política Externa Independente** (início dos anos 1960) e **pragmatismo responsável** (anos 1970): busca de autonomia e diversificação de parcerias.
- **Redemocratização e anos 1990:** **Mercosul (1991)**, adesão ao TNP (1998), abertura econômica; sedia a **Rio-92** (Conferência da ONU sobre Meio Ambiente e Desenvolvimento).
- **Anos 2000 em diante:** maior atuação em foros como o **G20**, **BRICS**, **IBAS** (Índia, Brasil e África do Sul), campanha por **assento permanente no Conselho de Segurança**, **comando militar da MINUSTAH** (Haiti), sediou a **Rio+20 (2012)**.

## Tradições da diplomacia brasileira

Especialistas descrevem como traços recorrentes: **multilateralismo**, preferência por **soluções negociadas**, ênfase no **direito internacional**, **universalismo** de relações (relações com muitos países) e a busca de **autonomia**. Estudos sobre o tema (como os de Amado Cervo) mostram que essas tradições foram **reinterpretadas** em diferentes governos.

## Debates plurais

Os temas abaixo são objeto de discussão entre acadêmicos, diplomatas e a sociedade, com argumentos diversos:

- **Prioridade regional × global:** foco na América do Sul e no Mercosul, ou ênfase em parcerias com grandes potências e emergentes.
- **Abertura comercial × proteção:** acordos como Mercosul–União Europeia, com debates sobre benefícios (acesso a mercados) e riscos (setores industriais e agrícolas, ambiente).
- **Alinhamento × autonomia:** aproximação com os EUA, com a China, com a Europa ou diversificação.
- **Meio ambiente e Amazônia:** soberania sobre o território e cooperação internacional para conservação e financiamento.
- **Democracia e direitos humanos × não intervenção:** como aplicar os princípios do art. 4º em casos concretos.

### Como analisar

Para cada decisão de política externa pergunte: **qual princípio constitucional está em jogo? quais interesses econômicos, de segurança e de imagem? que alternativas existiam? qual evidência de resultado há?** O curso não indica a posição correta; indica **como argumentar com fundamento**.`,
              practice: 'Escolha uma decisão recente da diplomacia brasileira (voto em foro multilateral, acordo comercial, posição sobre um conflito). Relacione-a com dois princípios do art. 4º e escreva o argumento de quem a apoia e o de quem a critica.',
              summary: 'A política externa é conduzida pelo Presidente com o Itamaraty e submetida ao Congresso no caso de tratados; o art. 4º fixa princípios e a integração latino-americana. Tradições multilateralistas convivem com debates plurais sobre prioridades, comércio, alinhamentos e meio ambiente.',
              references: [refs.cf88, refs.itamaraty, refs.cervo],
              exercises: [
                mc('Que artigo da Constituição lista os princípios que regem as relações internacionais do Brasil?', ['Art. 1º', 'Art. 4º', 'Art. 37', 'Art. 60'], 1, 'O art. 4º lista, entre outros, independência nacional, direitos humanos, autodeterminação, não intervenção e solução pacífica de conflitos.'),
                mc('Quem aprova tratados internacionais assinados pelo Presidente, para que sejam incorporados ao ordenamento brasileiro?', ['O Congresso Nacional', 'O Tribunal de Contas', 'O Conselho de Segurança da ONU', 'O Ministério Público'], 0, 'O Congresso aprova por decreto legislativo (art. 49, I), seguindo-se a ratificação e a promulgação.'),
                tf('O Barão do Rio Branco foi ministro das Relações Exteriores e consolidou fronteiras brasileiras por meio de negociações e arbitragens.', true, 'Verdadeiro. Atuou entre 1902 e 1912 e é associado à definição das fronteiras, como no caso do Acre.'),
                open('Escolha um debate da política externa (por exemplo, acordo comercial Mercosul–União Europeia) e apresente os argumentos de quem apoia e de quem critica, indicando que dados verificariam cada afirmação.', ['Descreve o debate', 'Apresenta dois lados com fidelidade', 'Indica dados verificáveis', 'Conecta a princípios do art. 4º ou interesses'], 'Quem apoia o acordo destaca acesso a mercados para produtos brasileiros, redução de tarifas sobre insumos e atração de investimentos; quem o critica teme efeitos sobre a indústria nacional, exigências ambientais e assimetrias. Dados úteis: fluxo de comércio por setor, tarifas, estudos de impacto econômico e ambiental e prazos de transição.', 'case_study'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n6-relacoes-internacionais',
    title: 'Avaliação final — Relações internacionais e política global',
    passingScore: 0.7,
    questions: [
      mc('Qual teoria enfatiza poder e segurança em um sistema anárquico?', ['Realismo', 'Construtivismo', 'Institucionalismo liberal', 'Teoria da dependência'], 0, 'Realistas destacam o poder e a autoajuda em um sistema sem autoridade central.'),
      mc('Quantos membros tem o Conselho de Segurança da ONU, somando permanentes e não permanentes?', ['10', '12', '15', '20'], 2, 'São 15: cinco permanentes, com poder de veto, e dez não permanentes, eleitos por dois anos.'),
      tf('O Brasil é membro permanente do Conselho de Segurança da ONU.', false, 'Falso. Os cinco membros permanentes são EUA, Rússia, China, França e Reino Unido; o Brasil defende a reforma do Conselho e a ampliação dos assentos permanentes.'),
      mc('Qual das alternativas descreve uma exceção reconhecida à proibição do uso da força pela Carta da ONU?', ['Legítima defesa contra ataque armado (art. 51)', 'Intervenção por motivos econômicos', 'Pressão diplomática', 'Sanções comerciais'], 0, 'As exceções são a legítima defesa e a autorização do Conselho de Segurança.'),
      mc('O que significa dizer que o Tribunal Penal Internacional atua de forma complementar?', ['Só atua quando os tribunais nacionais não querem ou não conseguem julgar de fato', 'Substitui os tribunais nacionais em todos os casos', 'Julga Estados, e não indivíduos', 'Só julga crimes cometidos por membros do Conselho de Segurança'], 0, 'O TPI julga indivíduos e é complementar às cortes nacionais: entra em cena quando elas não podem ou não querem investigar e julgar de forma genuína.'),
      mc('O que são as «contribuições nacionalmente determinadas» (NDCs) do Acordo de Paris?', ['Metas e ações climáticas definidas por cada país e revistas periodicamente', 'Impostos globais sobre carbono cobrados pela ONU', 'Limites de emissão impostos pelo Conselho de Segurança', 'Listas de países proibidos de usar petróleo'], 0, 'Cada país define suas próprias metas e ações e as revê periodicamente; o Acordo não impõe um limite único a cada Estado.'),
      tf('O art. 4º da Constituição prevê princípios como prevalência dos direitos humanos, não intervenção e solução pacífica dos conflitos.', true, 'Verdadeiro. O art. 4º também inclui independência nacional e repúdio ao terrorismo e ao racismo.'),
      mc('Quem foi o ministro das Relações Exteriores associado à consolidação das fronteiras brasileiras (1902–1912)?', ['Barão do Rio Branco', 'Rui Barbosa', 'Oswaldo Cruz', 'Santos Dumont'], 0, 'Rio Branco conduziu negociações e arbitragens de fronteira, como a do Acre.'),
    ],
  },
};
