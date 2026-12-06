import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf } from '../helpers';

const refs = {
  heywood: ref('Heywood, A. — Political Ideologies: An Introduction (Palgrave)'),
  locke: ref('Locke, J. — Segundo Tratado sobre o Governo Civil (1689)'),
  mill: ref('Mill, J. S. — Sobre a Liberdade (1859)'),
  rawls: ref('Rawls, J. — Uma Teoria da Justiça (1971)'),
  burke: ref('Burke, E. — Reflexões sobre a Revolução em França (1790)'),
  oakeshott: ref('Oakeshott, M. — Rationalism in Politics and Other Essays (1962)'),
  marx: ref('Marx, K.; Engels, F. — Manifesto Comunista (1848)'),
  bernstein: ref('Bernstein, E. — Socialismo Evolucionário (1899)'),
  hayek: ref('Hayek, F. — O Caminho da Servidão (1944)'),
  kropotkin: ref('Kropotkin, P. — Apoio Mútuo: um fator de evolução (1902)'),
  nozick: ref('Nozick, R. — Anarquia, Estado e Utopia (1974)'),
  anderson: ref('Anderson, B. — Comunidades Imaginadas (1983)'),
  mudde: ref('Mudde, C.; Rovira Kaltwasser, C. — Populism: A Very Short Introduction (Oxford UP)'),
  bobbio: ref('Bobbio, N. — Direita e Esquerda: razões e significados de uma distinção política (Unesp)'),
};

export const polN2Ideologias: Course = {
  slug: 'pol-n2-ideologias',
  academy: 'politics',
  title: 'Ideologias e pensamentos políticos',
  description: 'As grandes correntes do pensamento político apresentadas pelo seu melhor argumento: origem histórica, autores, princípios, variações internas, críticas e aplicações. Sem caricaturas e sem indicar qual escolher.',
  syllabus: 'Liberalismo; conservadorismo; socialismo, comunismo e social-democracia; anarquismo e libertarianismo; nacionalismo, progressismo, feminismo, ecologismo, democracia cristã, republicanismo e populismo; método para comparar ideologias com justiça intelectual.',
  objectives: [
    'Explicar cada corrente como seus próprios defensores a explicariam',
    'Relacionar correntes a autores, contextos históricos e aplicações práticas',
    'Distinguir variações internas de uma mesma corrente',
    'Apresentar críticas relevantes feitas por outras correntes e as respostas dadas',
    'Comparar ideologias por critérios explícitos, sem espantalhos',
  ],
  difficulty: 'beginner',
  levelCode: 'N2',
  order: 2,
  units: [
    {
      title: 'As grandes correntes',
      description: 'Origem, princípios, variações, críticas e aplicações.',
      modules: [
        {
          slug: 'pol2-liberdade-e-tradicao',
          title: 'Liberalismo e conservadorismo',
          lessons: [
            lesson({
              slug: 'pol2-liberalismo',
              title: 'Liberalismo: liberdade individual, direitos e limites ao poder',
              minutes: 14,
              objectives: ['Explicar os princípios centrais do liberalismo', 'Diferenciar liberalismo clássico e liberalismo social', 'Apresentar críticas e aplicações'],
              content: `
## A ideia central

O **liberalismo** nasce entre os séculos XVII e XVIII, em oposição ao poder absoluto de reis e a privilégios herdados. Sua pergunta fundadora é: **como proteger a liberdade de cada pessoa diante do poder?** A resposta típica combina **direitos individuais**, **governo limitado por leis**, **separação de poderes** e **consentimento dos governados**.

### Autores e ideias

- **John Locke** (1632–1704): defende direitos naturais à vida, à liberdade e à propriedade; o governo existe para protegê-los e perde legitimidade se os viola.
- **Adam Smith** (1723–1790): argumenta que a livre troca em mercados, sob regras justas, pode gerar prosperidade.
- **Benjamin Constant** (1767–1830): distingue a «liberdade dos antigos» (participar do poder) da «liberdade dos modernos» (viver sem interferência arbitrária).
- **John Stuart Mill** (1806–1873): formula o **princípio do dano**: o poder só pode ser exercido contra a vontade de alguém para impedir dano a terceiros.

### Variações internas

- **Liberalismo clássico:** foco em liberdades civis, propriedade, Estado enxuto e livre mercado.
- **Liberalismo social ou igualitário:** sustenta que liberdade real exige condições mínimas (educação, saúde, oportunidades). **John Rawls** propõe que as desigualdades só se justificam se beneficiarem os menos favorecidos.
- **Neoliberalismo:** termo usado tanto por defensores quanto por críticos para a defesa de mercados, desregulação e disciplina fiscal; seu sentido varia muito conforme quem fala.

### Críticas e respostas

- **Esquerda:** a liberdade formal pouco vale sem condições materiais; o mercado produz desigualdades que viram poder.
- **Comunitaristas:** o indivíduo isolado é uma abstração; somos formados por comunidades.
- **Conservadores:** a tradição e as instituições importam mais do que a escolha individual.
- **Resposta liberal:** direitos iguais e Estado de Direito protegem justamente quem não tem poder; as variantes sociais incorporam parte das críticas.

### Aplicações históricas

Declarações de direitos, constituições escritas, liberdade de imprensa e de religião, independência do Judiciário e abertura comercial são heranças do pensamento liberal, aceitas em graus diferentes por correntes variadas.`,
              practice: 'Escreva em 5 linhas o princípio do dano de Mill e aplique-o a um caso concreto (por exemplo, restrições em espaço público). Depois escreva uma objeção que um comunitarista faria.',
              summary: 'O liberalismo prioriza liberdade individual, direitos e poder limitado por leis. Tem variantes (clássico, social) e críticas de esquerda, conservadoras e comunitaristas. Suas instituições (constituições, Estado de Direito) foram amplamente incorporadas.',
              references: [refs.locke, refs.mill, refs.rawls],
              exercises: [
                mc('Segundo o princípio do dano de Mill, quando o poder pode ser exercido contra a vontade de um indivíduo?', ['Sempre que a maioria desejar', 'Para impedir dano a terceiros', 'Para proteger a pessoa dela mesma em qualquer caso', 'Apenas em tempos de guerra'], 1, 'Mill defende que a coerção só se justifica para evitar dano a outros, não para impor o que a maioria considera melhor ao indivíduo.'),
                mc('Qual variante do liberalismo sustenta que liberdade real exige condições mínimas como educação e saúde?', ['Liberalismo clássico estrito', 'Liberalismo social ou igualitário', 'Anarquismo', 'Absolutismo esclarecido'], 1, 'O liberalismo social ou igualitário (como em Rawls) liga a liberdade efetiva a condições materiais mínimas.'),
                tf('Todos os liberais defendem exatamente o mesmo grau de intervenção do Estado na economia.', false, 'Falso. Há variações importantes: clássicos defendem Estado mais enxuto; liberais sociais aceitam mais redistribuição e serviços públicos.'),
                open('Escolha uma crítica ao liberalismo (de esquerda, conservadora ou comunitarista) e apresente-a em sua versão mais forte. Depois escreva a resposta que um liberal daria.', ['Apresenta a crítica de forma fiel, sem caricatura', 'Indica de que tradição ela vem', 'Formula uma resposta liberal plausível', 'Não declara um lado vencedor'], 'Exemplo: críticos de esquerda dizem que direitos formais não bastam quando há desigualdade extrema, pois ela converte-se em poder político. Um liberal social responderia que justamente por isso o Estado deve garantir educação, saúde e oportunidades, enquanto um liberal clássico responderia que a prosperidade gerada pelo mercado, sob regras iguais, beneficia os mais pobres no longo prazo.'),
              ],
            }),
            lesson({
              slug: 'pol2-conservadorismo',
              title: 'Conservadorismo: tradição, prudência e mudança gradual',
              minutes: 12,
              objectives: ['Explicar o argumento conservador em favor da prudência', 'Distinguir variantes do conservadorismo', 'Reconhecer críticas e usos do termo'],
              content: `
## A ideia central

O **conservadorismo** moderno surge como reação às rupturas da Revolução Francesa. **Edmund Burke** (1729–1797) sustenta que instituições, costumes e hábitos carregam **conhecimento acumulado** por gerações, e que reformas devem ser feitas com **prudência**, preservando o que funciona. Não é oposição a toda mudança: é desconfiança de mudanças **rápidas, abstratas e totais**.

### Princípios frequentes

- **Prudência e cautela:** consequências imprevistas são comuns em engenharia social de grande escala.
- **Instituições intermediárias:** família, comunidade, associações e igrejas formam pessoas e limitam o poder do Estado.
- **Tradição como fonte de sabedoria prática:** **Michael Oakeshott** critica o «racionalismo na política», que trata a sociedade como problema técnico a ser resolvido por planos.
- **Ordem e autoridade legítima:** sem ordem, a liberdade fica ameaçada.

### Variações internas

- **Conservadorismo tradicionalista:** valoriza religião e hierarquias herdadas (**Joseph de Maistre**).
- **Liberal-conservador:** combina mercado e instituições estáveis.
- **Conservadorismo social e cultural:** destaca valores morais e identidade.
- **Conservadorismo de Estado ou paternalista:** aceita que o Estado proteja a comunidade (tradição de «um só país», no Reino Unido).

### Um termo relativo

Conservar o quê? Depende do lugar e da época. Em um país com forte tradição republicana, conservar pode significar defender a república; em outro, a monarquia. Por isso, «conservador» descreve uma **atitude** diante da mudança, além de um conjunto de ideias.

### Críticas e respostas

- **Progressistas:** a tradição pode preservar injustiças (escravidão, exclusão); sem mudanças rápidas, direitos não avançam.
- **Radicais:** o apego às instituições protege quem já tem poder.
- **Resposta conservadora:** o ônus da prova deve recair sobre quem propõe mudar; reformas graduais acumulam ganhos com menos riscos, e muitos avanços vieram de reformas por etapas.`,
              practice: 'Pense em uma reforma que você conhece (educação, trabalho, política). Escreva como um conservador prudente avaliaria os riscos e como um reformista defenderia a mudança.',
              summary: 'O conservadorismo valoriza prudência, instituições e conhecimento acumulado, preferindo mudanças graduais. Tem variantes (tradicionalista, liberal-conservador, social) e enfrenta a crítica de que pode preservar injustiças.',
              references: [refs.burke, refs.oakeshott, refs.heywood],
              exercises: [
                mc('Para Burke, qual é o principal valor ao pensar mudanças políticas?', ['Rapidez para romper com o passado', 'Prudência, preservando o que funciona', 'Abolição das instituições', 'Obediência a qualquer governo'], 1, 'Burke defende reformas prudentes e graduais, desconfiando de rupturas totais que ignoram o conhecimento embutido nas instituições.'),
                mc('O que significa dizer que «conservador» é um termo relativo?', ['Ele nunca muda de significado', 'O que se conserva depende do lugar e da época', 'Só existe na Europa', 'Só se aplica a religião'], 1, 'Conservar a república ou a monarquia, por exemplo, depende do contexto: o termo descreve uma atitude diante da mudança.'),
                tf('Conservadores são, por definição, contrários a qualquer reforma.', false, 'Falso. A posição clássica é a preferência por reformas graduais e prudentes, não a rejeição de toda mudança.'),
                open('Apresente o argumento conservador sobre reformas rápidas e a objeção progressista, ambos em sua melhor versão.', ['Explica o risco de consequências imprevistas', 'Apresenta a objeção sobre injustiças preservadas', 'Usa um exemplo concreto', 'Evita ridicularizar qualquer lado'], 'Conservadores argumentam que sistemas sociais são complexos e que mudanças amplas geram efeitos imprevistos; por isso preferem reformas em etapas, avaliando resultados. Progressistas respondem que a espera mantém injustiças reais, como a exclusão de grupos de direitos, e que mudanças de grande escala foram necessárias para ampliar a cidadania. Um exemplo comum é a ampliação do voto, defendida por reformistas e discutida em seu ritmo por correntes prudentes.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol2-igualdade-e-autoridade',
          title: 'Socialismo, comunismo, social-democracia, anarquismo e libertarianismo',
          lessons: [
            lesson({
              slug: 'pol2-socialismo-comunismo-socialdemocracia',
              title: 'Socialismo, comunismo e social-democracia',
              minutes: 15,
              objectives: ['Distinguir socialismo, comunismo e social-democracia', 'Explicar as ideias de Marx e as vertentes reformista e revolucionária', 'Apresentar críticas e defesas com precisão histórica'],
              content: `
## Origem

O socialismo surge com a **Revolução Industrial**, diante de longas jornadas, pobreza urbana e concentração de riqueza. Seu núcleo é a ideia de que a **igualdade** e a **cooperação** devem organizar a economia e a sociedade, reduzindo o poder do capital privado sobre a vida das pessoas.

### Marx e Engels

**Karl Marx** e **Friedrich Engels** (*Manifesto Comunista*, 1848; *O Capital*, 1867) propõem o **materialismo histórico**: as formas de organização da produção moldam a política e as ideias. A sociedade capitalista teria duas classes principais (burguesia, que detém os meios de produção, e proletariado, que vende sua força de trabalho). A **mais-valia** seria a parcela do trabalho não paga. A superação do capitalismo levaria à propriedade coletiva dos meios de produção.

### Três caminhos que não se confundem

- **Socialismo:** termo amplo para correntes que defendem propriedade social ou forte controle democrático da economia.
- **Comunismo:** na teoria de Marx, uma sociedade sem classes e sem Estado; na prática do século XX, passou a designar o movimento ligado a **Lênin** (partido de vanguarda, revolução de 1917) e regimes de partido único (URSS, China, Cuba).
- **Social-democracia:** vertente **reformista** (Eduard Bernstein), que busca o socialismo ou a justiça social por meio da **democracia eleitoral**, com mercado regulado, sindicatos fortes e **Estado de bem-estar** (modelo nórdico, Relatório Beveridge de 1942 no Reino Unido).

### Críticas e respostas

- **Liberais** (como Hayek): planejar a economia exige informações que nenhum governo possui e ameaça liberdades; regimes de partido único violaram direitos políticos e humanos de forma documentada.
- **Críticos de esquerda da social-democracia:** o reformismo acomoda o capitalismo em vez de superá-lo.
- **Defesas:** socialistas democráticos afirmam que os regimes de partido único traíram o ideal, e que a experiência nórdica mostra ser possível combinar mercado, serviços universais e democracia.

### Aplicações

Direitos trabalhistas, saúde e educação públicas, previdência e impostos progressivos são, em boa medida, heranças históricas das pressões socialistas e social-democratas, hoje aceitas em graus variados por correntes distintas.`,
              practice: 'Monte uma tabela com três colunas (socialismo democrático, comunismo de partido único, social-democracia) e compare: propriedade dos meios de produção, método de chegar ao poder e papel das eleições.',
              summary: 'Socialismo, comunismo e social-democracia compartilham a ênfase na igualdade, mas diferem em método e instituições. A crítica liberal aponta riscos à liberdade e à eficiência; os defensores apontam conquistas sociais e distinguem experiências democráticas de regimes de partido único.',
              references: [refs.marx, refs.bernstein, refs.hayek],
              exercises: [
                mc('Quem defendeu uma via reformista, buscando justiça social por meio da democracia eleitoral?', ['Lênin', 'Eduard Bernstein', 'Bakunin', 'Mussolini'], 1, 'Bernstein é associado à vertente reformista, base da social-democracia, em contraste com a via revolucionária leninista.'),
                match('Associe o termo à descrição:', [['Materialismo histórico', 'As formas de produção moldam política e ideias'], ['Mais-valia', 'Parcela do trabalho não paga ao trabalhador, segundo Marx'], ['Estado de bem-estar', 'Serviços e proteção sociais universais, ligados à social-democracia']], 'Os três conceitos aparecem na tradição marxista e social-democrata e ajudam a distinguir diagnósticos e propostas.'),
                tf('Na teoria de Marx, o comunismo é uma sociedade sem classes e sem Estado; os regimes de partido único do século XX são outra coisa.', true, 'Verdadeiro. A distinção entre o ideal teórico e os regimes históricos é central para discutir as críticas e as defesas.'),
                open('Escreva a crítica liberal ao planejamento central da economia e a resposta de um socialista democrático, ambas em sua melhor versão.', ['Apresenta o problema do conhecimento e das liberdades', 'Apresenta a distinção entre democracia e partido único', 'Cita exemplos ou conceitos', 'Mantém tom analítico'], 'Liberais como Hayek afirmam que preços e escolhas dispersas transmitem informação que planejadores não conseguem reunir, e que concentrar poder econômico e político ameaça liberdades. Socialistas democráticos respondem que o problema está na ausência de democracia e pluralismo nos regimes de partido único, e que economias mistas com forte regulação e serviços universais mostram ser possível combinar mercado, igualdade de oportunidades e liberdades civis.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol2-anarquismo-libertarianismo',
              title: 'Anarquismo e libertarianismo',
              minutes: 12,
              objectives: ['Explicar a crítica à autoridade coercitiva nessas correntes', 'Distinguir anarquismo e libertarianismo', 'Apresentar críticas e respostas'],
              content: `
## Duas famílias que se confundem

Ambas desconfiam do poder estatal, mas partem de valores e propostas diferentes.

### Anarquismo

O **anarquismo** rejeita hierarquias coercitivas, em especial o Estado, e propõe organização **voluntária, federativa e cooperativa**. Autores clássicos: **Proudhon** (1809–1865; «a propriedade é um roubo», em sentido polêmico contra rendas sem trabalho), **Bakunin** (1814–1876) e **Kropotkin** (1842–1921), que em *Apoio Mútuo* defende que a cooperação é fator de evolução tão importante quanto a competição.

Variantes: **mutualista**, **coletivista**, **comunista** (sem propriedade privada dos meios de produção), **sindicalista** (organização a partir dos sindicatos) e **individualista**.

### Libertarianismo

O **libertarianismo** contemporâneo prioriza a **liberdade individual**, a **propriedade de si mesmo** e o **princípio da não agressão**. **Robert Nozick** (*Anarquia, Estado e Utopia*, 1974) defende um **Estado mínimo**, limitado a proteger contra força, fraude e roubo. Outros, como **Murray Rothbard**, vão além e defendem a ausência do Estado com serviços providos em mercado (anarcocapitalismo).

### Atenção ao vocabulário

A palavra «libertário» na tradição europeia designou anarquistas de esquerda; nos EUA, a partir do século XX, passou a nomear defensores de mercados livres e Estado mínimo. Ler o autor e seu contexto evita confusões.

### Críticas e respostas

- **Problema da ação coletiva e dos bens públicos:** sem alguma autoridade, como financiar defesa, ambiente, infraestrutura? Respostas: cooperativas, contratos, comunidades voluntárias ou, no libertarianismo, serviços privados.
- **Poder privado:** a ausência de Estado pode deixar espaço para dominação de grupos mais fortes. Anarquistas respondem com federações e controle direto; libertários, com direitos de propriedade e concorrência.
- **Escala:** sociedades complexas podem exigir coordenação ampla. Defensores citam experiências locais, cooperativas e comunidades como provas parciais.

### Aplicações

Influenciaram movimentos sindicais, cooperativas, defesa de liberdades civis, debates sobre privacidade, descentralização e mercados abertos.`,
              practice: 'Escolha um serviço público (segurança, saneamento ou iluminação). Escreva como um anarquista cooperativista e como um libertário propondo Estado mínimo o organizariam, e quais dificuldades cada um enfrentaria.',
              summary: 'Anarquismo (vertente de esquerda) rejeita hierarquias coercitivas e propõe cooperação voluntária; libertarianismo prioriza propriedade de si, não agressão e Estado mínimo ou nenhum. Ambos enfrentam críticas sobre ação coletiva e poder privado.',
              references: [refs.kropotkin, refs.nozick, refs.heywood],
              exercises: [
                mc('Qual obra defende o Estado mínimo limitado a proteger contra força, fraude e roubo?', ['Apoio Mútuo', 'Anarquia, Estado e Utopia', 'O Capital', 'Reflexões sobre a Revolução em França'], 1, 'Nozick, em Anarquia, Estado e Utopia (1974), defende o Estado mínimo como o único moralmente justificável.'),
                mc('Qual ideia é central em Kropotkin?', ['A cooperação como fator de evolução', 'A superioridade da monarquia', 'O livre mercado sem regras', 'A obediência ao partido'], 0, 'Em Apoio Mútuo, Kropotkin sustenta que a cooperação é um fator evolutivo tão relevante quanto a competição.'),
                tf('O termo «libertário» sempre significou defesa do Estado mínimo e do livre mercado.', false, 'Falso. Na tradição europeia, designou anarquistas de esquerda; o sentido de defesa do Estado mínimo se consolidou sobretudo nos EUA.'),
                open('Explique por que a questão dos bens públicos é um desafio para o anarquismo e para o libertarianismo, e como cada corrente poderia responder.', ['Define bem público e problema de carona', 'Apresenta uma resposta anarquista', 'Apresenta uma resposta libertária', 'Aponta limites das respostas'], 'Bens públicos beneficiam todos, mesmo quem não paga, o que gera o problema do carona (free rider). Anarquistas propõem cooperativas, federações e normas comunitárias para financiar e gerir tais bens. Libertários propõem contratos, associações voluntárias e provisão privada, ou um Estado mínimo para itens essenciais. Críticos respondem que a escala e o número de beneficiários tornam difícil sustentar essas soluções sem alguma coerção.', 'open_response'),
              ],
            }),
          ],
        },
        {
          slug: 'pol2-nacao-progresso-outras',
          title: 'Nacionalismo, progressismo e outras correntes',
          lessons: [
            lesson({
              slug: 'pol2-nacionalismo-progressismo',
              title: 'Nacionalismo e progressismo',
              minutes: 12,
              objectives: ['Distinguir nacionalismo cívico e étnico', 'Explicar a ideia de progresso e o progressismo', 'Reconhecer usos legítimos, críticas e riscos de cada termo'],
              content: `
## Nacionalismo

O **nacionalismo** sustenta que a **nação** é a comunidade política relevante e que deve ter autodeterminação. Para **Benedict Anderson**, nações são **comunidades imaginadas**: não por serem falsas, mas porque seus membros nunca se conhecem e, ainda assim, sentem pertencer ao mesmo grupo. **Ernest Gellner** relaciona o nacionalismo à industrialização e à necessidade de uma cultura comum para sociedades modernas.

### Variações

- **Cívico:** a nação é definida por cidadania, leis e valores compartilhados; qualquer pessoa pode aderir.
- **Étnico ou cultural:** a nação é definida por origem, língua ou religião comuns.
- **Anticolonial:** luta por independência contra impérios (Américas, África, Ásia).
- **Econômico ou desenvolvimentista:** defende a proteção e a promoção da indústria e dos interesses nacionais.

### Defesas e críticas

- **Defesas:** autodeterminação dos povos, solidariedade que sustenta Estados de bem-estar, identidade e coesão necessárias à democracia.
- **Críticas:** pode excluir minorias, alimentar conflitos e justificar agressões (chauvinismo); o apelo à «nação» pode ser usado para silenciar divergências. Críticos de esquerda e liberais preferem lealdades universais, como direitos humanos.
- **Resposta:** nacionalistas cívicos afirmam que identidade compartilhada e direitos universais são compatíveis.

## Progressismo

**Progressismo** é a orientação que valoriza **reformas** para ampliar direitos, reduzir desigualdades e usar conhecimento científico em políticas públicas. Tem raízes na ideia iluminista de progresso e na **Era Progressista** dos EUA (cerca de 1890–1920), com combate a monopólios, reformas trabalhistas e sanitárias.

### Defesas e críticas

- **Defesas:** muitas conquistas (voto amplo, direitos trabalhistas, saneamento) vieram de reformas.
- **Críticas:** a ideia de progresso linear pode ser ingênua; reformas podem ter custos imprevistos; o termo é amplo e usado para pautas bem diferentes. Críticos conservadores alertam contra a pressa; críticos radicais acham as reformas insuficientes.

### Cuidado com o rótulo

«Progressista» e «nacionalista» são usados em sentidos muito distintos conforme país e época. Ao analisar, pergunte sempre: **o que exatamente está sendo proposto e por quais argumentos?**`,
              practice: 'Pegue um discurso ou texto político atual (de qualquer corrente) e identifique: o que a pessoa diz que deve ser preservado, o que deve ser mudado e quem ela inclui em «nós».',
              summary: 'Nacionalismo trata a nação como comunidade política e pode ser cívico ou étnico, com defesas (autodeterminação, coesão) e críticas (exclusão, conflito). Progressismo valoriza reformas e ampliação de direitos; seus críticos apontam riscos de pressa e imprecisão do termo.',
              references: [refs.anderson, refs.heywood],
              exercises: [
                mc('Qual definição corresponde ao nacionalismo cívico?', ['Nação definida por cidadania e valores compartilhados', 'Nação definida por origem étnica', 'Rejeição de qualquer identidade coletiva', 'Defesa do império'], 0, 'No nacionalismo cívico, pertence à nação quem adere às leis e aos valores comuns, independentemente de origem.'),
                mc('O que Benedict Anderson quis dizer com «comunidades imaginadas»?', ['Que as nações são falsas', 'Que os membros não se conhecem, mas se sentem parte do mesmo grupo', 'Que só existem na Europa', 'Que dependem de um rei'], 1, 'Anderson afirma que a comunidade é imaginada porque seus membros nunca se conhecem todos, mas partilham um sentimento de pertencimento.'),
                tf('A Era Progressista dos EUA (c. 1890–1920) é um exemplo histórico de agenda de reformas sociais e contra monopólios.', true, 'Verdadeiro. O período teve reformas trabalhistas, sanitárias e de regulação econômica.'),
                open('Escolha nacionalismo ou progressismo e apresente uma defesa e uma crítica, ambas em sua melhor versão.', ['Apresenta defesa de forma fiel', 'Apresenta crítica relevante', 'Evita caricaturas', 'Usa um exemplo ou conceito'], 'Sobre nacionalismo: defensores afirmam que a identidade compartilhada sustenta solidariedade e democracia e que a autodeterminação foi decisiva contra impérios; críticos dizem que a ênfase na nação pode excluir minorias e alimentar conflitos. A distinção entre nacionalismo cívico e étnico ajuda a avaliar cada caso.', 'open_response'),
              ],
            }),
            lesson({
              slug: 'pol2-outras-correntes',
              title: 'Feminismo, ecologismo, democracia cristã, republicanismo e populismo',
              minutes: 13,
              objectives: ['Reconhecer outras correntes relevantes e suas origens', 'Explicar populismo como estilo e ideologia de núcleo fino', 'Entender por que o espectro esquerda-direita é insuficiente'],
              content: `
## Mais correntes importantes

Ideologias não se esgotam no eixo esquerda-direita. Outras tradições influenciam leis, partidos e movimentos.

- **Feminismo:** parte da crítica à exclusão das mulheres da vida política e econômica. **Mary Wollstonecraft** (*Reivindicação dos Direitos da Mulher*, 1792) é uma referência inicial; o movimento sufragista lutou pelo voto; vertentes posteriores discutem trabalho, família, violência e interseccionalidade. Há correntes liberais, socialistas, radicais e outras, com debates internos relevantes.
- **Ecologismo:** defende limites ecológicos e justiça entre gerações. *Primavera Silenciosa* (Rachel Carson, 1962) é marco; hoje há ambientalismo de mercado, de regulação e vertentes críticas ao crescimento.
- **Democracia cristã:** inspirada na doutrina social da Igreja (encíclica *Rerum Novarum*, 1891), combina dignidade da pessoa, subsidiariedade e justiça social; marcou partidos europeus no pós-guerra.
- **Republicanismo cívico:** liberdade como **não dominação** (Philip Pettit): ser livre é não depender da vontade arbitrária de outro, o que exige instituições, leis e virtude cívica.
- **Populismo:** para **Cas Mudde** e **Cristóbal Rovira Kaltwasser**, é uma ideologia de «núcleo fino» que divide a sociedade entre «povo puro» e «elite corrupta» e defende que a política expresse a vontade do povo. Pode aparecer à esquerda e à direita. Defensores veem inclusão de grupos ignorados; críticos veem risco ao pluralismo e às instituições de controle.

## Uma nota sobre regimes totalitários

O **fascismo** e o **nazismo** são estudados como fenômenos históricos: ultranacionalismo, partido único, culto ao líder e violência política contra opositores e minorias. São rejeitados pelas democracias constitucionais, e entendê-los ajuda a reconhecer sinais de risco para as liberdades, sem usar o rótulo como xingamento genérico.

## Limites do espectro esquerda-direita

O eixo surgiu na Assembleia francesa de 1789 e é útil para falar de **igualdade versus hierarquia** (Norberto Bobbio), mas simplifica demais: um mesmo grupo pode ser conservador em costumes e liberal na economia, ou o contrário, e os significados mudam entre países. Ferramentas com mais de um eixo (economia, costumes, autoridade) ajudam, mas também são simplificações.`,
              practice: 'Escolha uma pauta (por exemplo, política ambiental, cotas ou imigração) e liste quais correntes desta aula poderiam ter posições internas divergentes sobre ela. Conclua mostrando por que um único eixo não explicaria tudo.',
              summary: 'Feminismo, ecologismo, democracia cristã, republicanismo e populismo mostram que ideologias vão além de esquerda e direita. Populismo é ideologia de núcleo fino; o espectro é simplificação útil, não verdade absoluta; totalitarismos são estudados como história, não como ofensa genérica.',
              references: [refs.mudde, refs.bobbio, refs.heywood],
              exercises: [
                mc('Para Mudde e Rovira Kaltwasser, o populismo é caracterizado por:', ['Defender sempre a esquerda econômica', 'Dividir a sociedade entre povo puro e elite corrupta', 'Rejeitar eleições', 'Ser sinônimo de demagogia só na direita'], 1, 'Eles o descrevem como ideologia de núcleo fino que contrapõe um povo homogêneo a uma elite vista como corrupta; pode ser de esquerda ou de direita.'),
                mc('A encíclica Rerum Novarum (1891) é referência de qual corrente?', ['Anarquismo individualista', 'Democracia cristã', 'Libertarianismo', 'Ecologismo'], 1, 'A Rerum Novarum inaugurou a doutrina social da Igreja, base da democracia cristã.'),
                tf('O eixo esquerda-direita captura perfeitamente todas as posições políticas em qualquer país e época.', false, 'Falso. É uma simplificação útil, mas seus significados mudam com o contexto e várias pautas cortam o eixo.'),
                match('Associe a corrente à ideia central:', [['Republicanismo cívico', 'Liberdade como não dominação'], ['Ecologismo', 'Limites ecológicos e justiça entre gerações'], ['Feminismo', 'Crítica à exclusão das mulheres da vida pública e econômica']], 'Cada corrente tem tradição e conceitos próprios, que não se resumem a esquerda ou direita.'),
              ],
            }),
          ],
        },
        {
          slug: 'pol2-comparar',
          title: 'Como comparar ideologias com justiça intelectual',
          lessons: [
            lesson({
              slug: 'pol2-comparar-ideologias',
              title: 'Comparar ideologias: critérios, espantalhos e o melhor argumento',
              minutes: 13,
              objectives: ['Aplicar critérios explícitos para comparar correntes', 'Reconhecer falácias comuns (espantalho, associação, pureza)', 'Praticar a apresentação do melhor argumento de cada lado'],
              content: `
## Por que comparar com método

Comparar sem critérios vira disputa de torcida. Um método ajuda a entender **onde** as correntes realmente divergem.

### Perguntas-guia

1. **Natureza humana:** somos mais cooperativos, mais competitivos, moldados pelo meio?
2. **Liberdade e igualdade:** como se pesam? Que tipo de igualdade (de oportunidade, de resultado, perante a lei)?
3. **Papel do Estado:** que funções legítimas tem? Onde termina?
4. **Mercado e propriedade:** como organizar produção e distribuição?
5. **Mudança:** reforma gradual, ruptura, preservação?
6. **Comunidade:** qual a relevância de família, nação, religião e identidade?
7. **Evidências:** que fatos fariam essa corrente rever sua posição?

### O melhor argumento (steelmanning)

Em vez de atacar a versão mais fraca de uma ideia (**espantalho**), apresente a **versão mais forte**, aquela que um defensor inteligente reconheceria como sua. Um teste útil é o «teste de Turing ideológico» (Bryan Caplan): escreva a posição de modo que um defensor dela não consiga distingui-lo de um dos seus.

### Falácias frequentes

- **Espantalho:** atribuir ao oponente uma posição mais fraca ou extrema do que a dele.
- **Associação indevida:** desqualificar uma ideia por ser defendida por alguém antipático ou por ter sido usada por um regime.
- **Pureza ideal:** comparar o ideal de uma corrente com a prática da outra.
- **Generalização:** tratar toda uma corrente pelos erros de um grupo ou governo.
- **Falso dilema:** supor que só há duas posições.

### Ideias e partidos não são a mesma coisa

Partidos reúnem coalizões, interesses e circunstâncias; podem usar o nome de uma ideologia sem seguir sua teoria. Para avaliar uma ideia, leia seus textos e argumentos, não apenas os rótulos de quem a invoca.

### Onde as divergências são factuais e onde são de valor

Parte dos desacordos é sobre **fatos** (qual política reduz a pobreza?) e pode ser testada com evidências; outra parte é sobre **valores** (quanto vale a igualdade frente à liberdade?) e exige argumentação ética. Separar as duas ajuda a debater melhor.

### Neutralidade deste curso

Aqui nenhuma corrente é indicada como a melhor. O objetivo é que você consiga **explicar cada uma com fidelidade** e decida com autonomia.`,
              practice: 'Escolha duas correntes vistas no nível e escreva, em 8 a 10 linhas, a resposta de cada uma à pergunta: «qual deve ser o papel do Estado na educação?». Depois confira: um defensor de cada corrente reconheceria sua posição nessas linhas?',
              summary: 'Compare ideologias com critérios explícitos, apresentando a versão mais forte de cada uma e evitando espantalhos. Separe desacordos de fato (testáveis) e de valor. Partidos não equivalem a ideologias, e este curso não recomenda nenhuma corrente.',
              references: [refs.heywood, refs.bobbio],
              exercises: [
                mc('O que é um «espantalho» no debate?', ['Apresentar a versão mais forte do oponente', 'Atacar uma versão enfraquecida ou distorcida da posição do oponente', 'Citar fontes primárias', 'Concordar com todos'], 1, 'O espantalho substitui o argumento real do oponente por uma caricatura mais fácil de refutar.'),
                mc('Qual é o objetivo do «teste de Turing ideológico»?', ['Provar que uma corrente está errada', 'Escrever a posição de modo que um defensor dela a reconheça como sua', 'Descobrir o voto de alguém', 'Medir popularidade'], 1, 'O teste verifica se você entende a posição a ponto de ser indistinguível de um defensor sincero dela.'),
                tf('Partidos políticos sempre seguem fielmente a teoria da ideologia cujo nome usam.', false, 'Falso. Partidos reúnem coalizões e interesses, e podem divergir bastante da teoria que invocam.'),
                open('Escolha um desacordo político e separe nele o que é divergência de fato (testável com dados) do que é divergência de valor.', ['Identifica uma parte factual e como testá-la', 'Identifica uma parte valorativa', 'Explica por que a distinção ajuda o debate', 'Não indica quem tem razão'], 'Exemplo: ao discutir cotas em universidades, é factual perguntar quais efeitos elas têm sobre desempenho e acesso (testável com dados de instituições e pesquisas), enquanto é de valor decidir quanto peso dar à reparação histórica, ao mérito individual e à igualdade de oportunidades. Separar as duas partes mostra onde mais evidência ajuda e onde o debate é ético.', 'open_response'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-pol-n2-ideologias',
    title: 'Avaliação final — Ideologias e pensamentos políticos',
    passingScore: 0.7,
    questions: [
      mc('Qual autor formulou o princípio do dano como limite ao uso do poder sobre o indivíduo?', ['Burke', 'Marx', 'John Stuart Mill', 'Hobbes'], 2, 'Mill (Sobre a Liberdade, 1859) sustenta que o poder só deve ser usado contra a vontade de alguém para evitar dano a terceiros.'),
      mc('Qual é a atitude característica do conservadorismo, segundo Burke e Oakeshott?', ['Rejeitar toda mudança', 'Prudência e preferência por reformas graduais', 'Planejamento central completo', 'Abolir instituições'], 1, 'A posição clássica é a prudência: preservar o que funciona e mudar gradualmente, evitando rupturas totais.'),
      tf('Na teoria de Marx, o comunismo é o mesmo que os regimes de partido único do século XX.', false, 'Falso. Marx descreve uma sociedade sem classes e sem Estado; os regimes históricos são experiências distintas, discutidas por críticos e defensores.'),
      mc('Qual vertente busca justiça social por meio da democracia eleitoral e de um Estado de bem-estar?', ['Anarquismo', 'Social-democracia', 'Fascismo', 'Absolutismo'], 1, 'A social-democracia é reformista e atua dentro da democracia representativa, combinando mercado regulado e serviços universais.'),
      match('Associe o autor à obra ou ideia:', [['Kropotkin', 'Apoio Mútuo'], ['Nozick', 'Estado mínimo'], ['Anderson', 'Comunidades imaginadas']], 'Cada autor é uma referência de sua corrente: anarquismo cooperativista, libertarianismo e estudos sobre nacionalismo.'),
      tf('Dizer que a nação é uma comunidade imaginada significa que ela é falsa ou irreal.', false, 'Falso. Anderson quer dizer que seus membros nunca se conhecem todos, mas ainda assim se sentem parte do grupo; o sentimento é real.'),
      mc('Qual é a melhor prática ao comparar ideologias?', ['Apresentar a versão mais forte de cada uma', 'Escolher a mais fraca para refutar', 'Usar apenas rótulos de partidos', 'Atribuir aos oponentes as piores intenções'], 0, 'Apresentar o melhor argumento (steelmanning) permite compreender de fato onde as correntes divergem.'),
    ],
  },
};
