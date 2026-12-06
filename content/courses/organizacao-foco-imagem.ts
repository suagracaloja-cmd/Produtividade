import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  covey: ref('Covey, S. R. — Os 7 Hábitos das Pessoas Altamente Eficazes (matriz importante × urgente)'),
  allen: ref('Allen, D. — A Arte de Fazer Acontecer (captura e organização de tarefas)'),
  clear: ref('Clear, J. — Hábitos Atômicos (gatilhos e pequenos passos)'),
  newport: ref('Newport, C. — Trabalho Focado (atenção e trabalho profundo)'),
  gollwitzer: ref('Gollwitzer, P. M. (1999) — Implementation intentions: strong effects of simple plans. American Psychologist'),
};

export const organizacaoFocoImagem: Course = {
  slug: 'organizacao-foco-imagem',
  academy: 'personal-development',
  title: 'Organização, foco e imagem profissional',
  description: 'Aprenda a definir prioridades, planejar a semana com folga, proteger sua atenção, criar hábitos pequenos e cuidar da imagem profissional com baixo custo, sempre sem culpa e sem punição quando o plano muda.',
  syllabus: 'Clareza de prioridades (importante × urgente); planejamento semanal com blocos de tempo e folga; foco e gestão de atenção; hábitos em passos pequenos e retomada sem culpa; imagem pessoal e profissional econômica (apresentação, postura, perfil online). O curso é educacional e não oferece aconselhamento médico, psicológico ou financeiro.',
  objectives: [
    'Separar o que é importante do que é apenas urgente',
    'Montar uma semana realista com blocos de tempo e margem para imprevistos',
    'Reduzir distrações e proteger períodos de foco',
    'Criar hábitos em passos pequenos e retomar sem culpa depois de uma falha',
    'Cuidar da imagem profissional com orçamento enxuto',
  ],
  difficulty: 'beginner',
  order: 1,
  units: [
    {
      title: 'Organização e tempo',
      description: 'Prioridades, planejamento semanal e blocos de tempo.',
      modules: [
        {
          slug: 'prioridades-e-planejamento',
          title: 'Prioridades e planejamento',
          lessons: [
            lesson({
              slug: 'pd-prioridades-importante-urgente',
              title: 'Prioridades: importante × urgente',
              minutes: 12,
              objectives: ['Distinguir tarefas importantes de tarefas urgentes', 'Classificar tarefas nos quatro quadrantes', 'Escolher até três prioridades do dia'],
              content: `
## Por que priorizar

O tempo é limitado, e a lista de tarefas, quase nunca. Sem critério, o dia acaba guiado pelo que **grita mais alto** (mensagens, pedidos de última hora), e não pelo que **mais importa** para seus objetivos. Priorizar não é fazer tudo mais rápido: é **escolher o que fazer primeiro e o que não fazer agora**.

### Urgente × importante

- **Urgente:** exige atenção imediata, tem prazo curto ou alguém esperando.
- **Importante:** contribui para seus objetivos de médio e longo prazo (estudar, cuidar da saúde, avançar em um projeto, construir relações).

Combinando os dois eixos, surgem **quatro quadrantes** (matriz popularizada por Stephen Covey, a partir de ideias atribuídas a Eisenhower):

| | Urgente | Não urgente |
|---|---|---|
| **Importante** | 1. Fazer agora (prazos, crises) | 2. **Planejar** (estudo, preparação, saúde, relacionamentos) |
| **Não importante** | 3. Delegar, reduzir ou responder rápido (algumas interrupções) | 4. Eliminar ou limitar (distrações) |

O quadrante 2 é o mais valioso, e o mais fácil de adiar, porque **nada nele grita**. Reservar tempo para ele reduz, ao longo do tempo, as urgências do quadrante 1.

### Como usar no dia a dia

1. **Capture** tudo o que está na cabeça em uma lista única (papel ou app).
2. **Classifique** cada item por importância e urgência.
3. Escolha **até três prioridades** para o dia: as que, se feitas, deixariam o dia "ganho".
4. Coloque as prioridades em **horários concretos** na agenda (veremos na próxima aula).
5. O que sobrar vai para uma lista de "depois" — **sem culpa**: nem tudo cabe em um dia.

### Perguntas que ajudam

- Se eu só puder fazer uma coisa hoje, qual faz mais diferença?
- Isso é urgente para mim ou para outra pessoa? Quem decidiu o prazo?
- O que acontece se eu adiar? E se eu **não** fizer?`,
              practice: 'Liste todas as tarefas que estão na sua cabeça hoje (mínimo 10). Classifique-as nos quatro quadrantes e escolha até três prioridades. Anote o que vai para "depois" e o que pode ser eliminado.',
              summary: 'Urgente exige atenção imediata; importante serve aos seus objetivos. A matriz de quatro quadrantes ajuda a decidir. O quadrante "importante e não urgente" merece tempo reservado, e escolher até três prioridades por dia torna o plano realista.',
              references: [refs.covey, refs.allen],
              exercises: [
                mc('Estudar 30 minutos por dia para uma prova que será daqui a dois meses é, na matriz, uma tarefa:', ['Urgente e não importante', 'Importante e não urgente', 'Nem urgente nem importante', 'Urgente e importante'], 1, 'Contribui para um objetivo importante, mas não tem prazo imediato: é o quadrante de planejamento.'),
                tf('Responder uma mensagem de grupo só porque chegou notificação é sempre uma tarefa importante.', false, 'Falso. Ser urgente (chamar atenção) não torna uma tarefa importante para seus objetivos.'),
                match('Associe cada tarefa ao quadrante:', [['Entregar relatório com prazo hoje', 'Importante e urgente'], ['Planejar o mês e estudar inglês', 'Importante e não urgente'], ['Rolar redes sociais sem objetivo', 'Não importante e não urgente']], 'Classificar com critério mostra onde o tempo está sendo gasto.'),
                open('Descreva como você escolheria suas três prioridades de amanhã, citando pelo menos uma tarefa importante e não urgente.', ['Lista tarefas concretas', 'Distingue importante de urgente', 'Inclui uma tarefa do quadrante de planejamento', 'Explica o critério da escolha'], 'Amanhã: (1) entregar o relatório (urgente e importante); (2) estudar 40 minutos de inglês (importante, não urgente); (3) marcar a consulta médica. Escolhi pelo que mais impacta meus objetivos e deixei mensagens não críticas para um horário fixo à tarde.'),
              ],
            }),
            lesson({
              slug: 'pd-planejamento-semanal',
              title: 'Planejamento semanal com blocos de tempo e folga',
              minutes: 14,
              prerequisites: ['Prioridades: importante × urgente'],
              objectives: ['Montar uma semana com blocos de tempo realistas', 'Aplicar margem para imprevistos', 'Reorganizar o plano sem apagar o que já aconteceu'],
              content: `
## Da lista à agenda

Uma lista diz **o que** fazer; a agenda diz **quando**. Tarefas sem horário tendem a ser adiadas. O **bloco de tempo** (*time blocking*) reserva intervalos específicos para tarefas específicas.

### Passo a passo

1. **Fixe o que é fixo:** trabalho, aulas, deslocamento, refeições, sono, compromissos.
2. **Veja o tempo livre real** que sobra (muitas pessoas descobrem que é menos do que imaginavam).
3. **Coloque primeiro as prioridades da semana** em blocos de 25 a 90 minutos, preferindo os horários em que você rende mais.
4. **Agrupe tarefas pequenas** (mensagens, contas, recados) em um bloco único.
5. **Deixe folga:** reserve cerca de 20 a 30% do tempo sem compromisso para imprevistos e descanso.

### A falácia do planejamento

Pessoas costumam **subestimar** quanto tempo as tarefas levam. Uma regra prática: **multiplique sua estimativa por 1,5** em tarefas novas e acompanhe o tempo real por algumas semanas para calibrar.

### Quando o plano falha

Imprevistos acontecem e **não são fracasso**. O plano é um mapa, não uma sentença. Ao perceber que o dia saiu do trilho:

- Volte às **três prioridades** e veja o que ainda cabe.
- **Reagende** o que sobrou para outro bloco, em vez de apagar. O histórico do que você já fez continua valendo.
- Se o mesmo bloco falha toda semana, o problema geralmente é **o plano** (tempo subestimado, horário ruim), não a sua força de vontade.

### Revisão semanal (15 minutos)

Uma vez por semana, olhe para trás e para frente:

- O que deu certo? O que atrapalhou?
- O que preciso ajustar na próxima semana (horários, duração, quantidade)?
- Quais são as três prioridades da semana que vem?

Essa pequena revisão é o que mantém o sistema vivo.`,
              practice: 'Monte sua próxima semana: marque os compromissos fixos, defina três prioridades semanais, coloque-as em blocos de tempo e reserve pelo menos 20% do tempo livre sem compromisso. No fim da semana, faça a revisão de 15 minutos.',
              summary: 'Planejar é transformar prioridades em blocos de tempo concretos, com folga de 20 a 30% para imprevistos. Estimativas tendem a ser otimistas, então acompanhe o tempo real. Quando o plano falha, reagende sem culpa; a revisão semanal mantém o sistema ajustado à realidade.',
              references: [refs.allen, refs.covey],
              exercises: [
                mc('Qual é a melhor atitude quando um bloco do plano não pôde ser cumprido por um imprevisto?', ['Apagar a tarefa e esquecer', 'Reagendar a tarefa para outro bloco e manter o histórico', 'Acumular culpa e dobrar a carga no dia seguinte', 'Abandonar o planejamento semanal'], 1, 'Reagendar mantém o plano vivo e o histórico intacto; o imprevisto faz parte do processo.'),
                num('Você tem 20 horas livres na semana e quer reservar 25% como folga. Quantas horas ficam para blocos planejados? (só o número)', '15', 'A folga é 25% de 20 = 5 horas; sobram 20 − 5 = 15 horas.', 0),
                tf('Estimativas de tempo tendem a ser otimistas; por isso é útil acompanhar o tempo real e ajustar.', true, 'Verdadeiro. A falácia do planejamento leva a subestimar durações; medir ajuda a calibrar.'),
                open('Escreva três ajustes que você faria no seu planejamento se um mesmo bloco falhasse todas as semanas.', ['Considera que o problema pode estar no plano', 'Sugere mudar horário ou duração', 'Propõe reduzir a quantidade de tarefas', 'Evita culpa ou punição'], 'Se o bloco de estudo das 20h falha toda semana: (1) trocar para as 7h, quando tenho mais energia; (2) reduzir de 90 para 45 minutos; (3) tirar outra tarefa da semana. Em vez de me culpar, trato como um ajuste de plano.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Foco, hábitos e imagem',
      description: 'Atenção, hábitos pequenos e apresentação profissional.',
      modules: [
        {
          slug: 'foco-habitos-imagem',
          title: 'Foco, hábitos e imagem profissional',
          lessons: [
            lesson({
              slug: 'pd-foco-atencao',
              title: 'Foco e gestão da atenção',
              minutes: 12,
              prerequisites: ['Planejamento semanal com blocos de tempo e folga'],
              objectives: ['Identificar as principais fontes de distração', 'Aplicar a técnica de sessões de foco com pausas', 'Preparar o ambiente para trabalho concentrado'],
              content: `
## Atenção é um recurso limitado

Alternar entre tarefas e notificações tem um **custo de troca**: cada interrupção exige tempo e esforço para retomar o raciocínio. Por isso, proteger períodos de foco costuma render mais do que "fazer várias coisas ao mesmo tempo", que na prática é **alternar** rapidamente entre elas.

### Mapeie suas distrações

Por alguns dias, anote quando e por que você perde o foco:

- **Externas:** notificações, mensagens, barulho, pessoas.
- **Internas:** preocupações, tédio, vontade de checar algo.

Para distrações internas, um truque simples é manter um **bloco de notas ao lado**: anote o pensamento que surgiu ("preciso pagar a conta") e volte à tarefa. Você sai do assunto sem esquecê-lo.

### Prepare o ambiente

- Silencie notificações não essenciais e deixe o celular fora do alcance durante o bloco.
- Tenha à mão o material necessário (água, caderno, arquivos).
- Defina **uma tarefa clara** para o bloco: "escrever a seção 2", e não "trabalhar no projeto".

### Sessões de foco com pausas

Um método conhecido é o **Pomodoro**: 25 minutos de foco e 5 de pausa; a cada quatro ciclos, uma pausa maior. Não é regra: algumas pessoas preferem 50 por 10. O importante é **começar pequeno** e ajustar o tamanho à sua realidade.

Nas pausas, levante-se, alongue-se, beba água, olhe para longe. Evite trocar o foco por outra tela cheia de estímulos.

### Energia importa

Sono, alimentação, movimento e pausas influenciam a atenção. Use esse conhecimento de forma **prática e gentil**: observe em que horários você rende mais e coloque aí as tarefas difíceis. Este curso não substitui orientação de profissionais de saúde; se o cansaço ou a dificuldade de concentração forem persistentes, procure ajuda profissional.

### Sem culpa

Dias de pouco foco existem. Reduza o bloco, escolha a tarefa mais simples e recomece. Constância vale mais que perfeição.`,
              practice: 'Durante um dia, anote cada vez que perder o foco e o motivo. Depois, escolha duas mudanças no ambiente (por exemplo, celular em outro cômodo e notificações silenciadas) e teste dois blocos de 25 minutos. Registre o que mudou.',
              summary: 'A atenção é limitada e alternar entre tarefas tem custo. Mapeie distrações, prepare o ambiente, use blocos de foco com pausas (como o Pomodoro) e anote pensamentos intrusivos para voltar à tarefa. Respeite seus ritmos de energia e recomece sem culpa nos dias difíceis.',
              references: [refs.newport],
              exercises: [
                mc('Qual é uma boa forma de lidar com um pensamento intrusivo durante um bloco de foco?', ['Interromper tudo e resolver na hora', 'Anotar rapidamente e voltar à tarefa', 'Ignorar para sempre', 'Trocar de tarefa'], 1, 'Anotar liberta a mente do pensamento sem esquecê-lo e permite voltar ao foco.'),
                tf('Fazer várias tarefas ao mesmo tempo costuma ser, na prática, alternar rapidamente entre elas, com custo de troca.', true, 'Verdadeiro. Cada troca exige tempo e esforço para retomar o raciocínio.'),
                num('Em um ciclo Pomodoro clássico, quantos minutos de pausa curta há após cada sessão de foco? (só o número)', '5', 'O formato clássico usa 25 minutos de foco e 5 minutos de pausa curta.', 0),
                open('Descreva seu plano para um bloco de foco de 45 minutos amanhã: tarefa, ambiente e o que fará se se distrair.', ['Define uma tarefa clara', 'Prepara o ambiente', 'Prevê uma ação para distrações', 'Inclui pausa'], 'Tarefa: escrever o resumo do capítulo 3. Ambiente: celular em outro cômodo, notificações silenciadas e água na mesa. Se me distrair, anoto o pensamento no caderno e volto. Depois do bloco, pausa de 10 minutos para alongar.'),
              ],
            }),
            lesson({
              slug: 'pd-habitos-pequenos',
              title: 'Hábitos em passos pequenos e retomada sem culpa',
              minutes: 14,
              prerequisites: ['Foco e gestão da atenção'],
              objectives: ['Dividir um objetivo em um hábito mínimo', 'Usar gatilhos do tipo "quando X, então Y"', 'Retomar um hábito após uma falha sem culpa'],
              content: `
## Por que começar pequeno

Mudanças grandes e abruptas costumam falhar porque exigem muita motivação ao mesmo tempo. Um **hábito mínimo** — tão pequeno que fica difícil dizer "não" — reduz o atrito: ler uma página, fazer cinco minutos de exercício, estudar um flashcard. Com a prática, o hábito se firma e **cresce naturalmente**.

### Gatilhos ("quando... então...")

Pesquisas sobre **intenções de implementação** mostram que planos específicos ajudam a agir: em vez de "vou estudar mais", decida **quando, onde e o quê**:

> **Quando** eu terminar o café da manhã, **então** vou estudar 15 minutos de inglês na mesa da sala.

Ancore o novo hábito em algo que você **já faz** (acordar, almoçar, voltar do trabalho).

### Torne o hábito fácil e visível

- Deixe o material pronto (livro na mesa, tênis ao lado da cama).
- Remova obstáculos (aplicativos que distraem, tarefas sem preparo).
- Acompanhe de forma simples: um calendário com um "X" por dia feito.

### Quando você falha — e vai falhar

Falhar um dia **não apaga** o progresso. O erro mais comum é transformar uma falha em abandono ("já perdi, então desisto"). Alternativa:

- Pratique a regra de **não faltar dois dias seguidos**: se perdeu um, o foco é retomar no próximo, mesmo na versão mínima.
- Descubra **o motivo** (horário ruim? meta grande demais? cansaço?) e ajuste o plano.
- Trate o tropeço com a curiosidade que você teria com um amigo: **sem culpa e sem punição**.

### Medir o que importa

Celebre **constância**, não perfeição. Em uma semana, fazer o hábito 4 vezes já é um avanço real. Ajuste a meta apenas quando estiver confortável.

### Aviso

Este conteúdo é educacional. Se a dificuldade em manter rotinas vier acompanhada de sofrimento intenso, procure um profissional de saúde.`,
              practice: 'Escolha um hábito que você quer criar. Reduza-o à versão de 2 minutos, escreva o gatilho "quando... então..." com local e horário, e prepare o ambiente. Faça por 7 dias e registre; se falhar, anote o motivo e ajuste sem se punir.',
              summary: 'Hábitos se firmam em passos pequenos, ancorados em gatilhos específicos do tipo "quando X, então Y" e em ambientes que facilitam a ação. Falhas fazem parte: retome no dia seguinte, na versão mínima, descubra o motivo e ajuste o plano, sem culpa nem punição.',
              references: [refs.clear, refs.gollwitzer],
              exercises: [
                mc('Qual é o melhor formato de intenção para criar um hábito de estudo?', ['Vou estudar mais', 'Quando eu terminar o café, vou estudar 15 minutos na mesa da sala', 'Um dia eu começo', 'Preciso de mais motivação'], 1, 'Um plano com gatilho, local e duração torna a ação concreta e mais provável.'),
                tf('Perder um dia de hábito significa que todo o progresso anterior foi perdido.', false, 'Falso. Uma falha isolada não apaga o progresso; o essencial é retomar rapidamente, mesmo na versão mínima.'),
                match('Associe cada elemento ao seu papel:', [['Hábito mínimo', 'Versão tão pequena que fica fácil começar'], ['Gatilho', 'Ação já existente à qual o hábito se ancora'], ['Retomada', 'Voltar ao hábito no dia seguinte sem punição']], 'Pequenos passos, gatilhos claros e retomada gentil sustentam a constância.'),
                open('Escolha um hábito e descreva sua versão mínima, o gatilho e o que fará se perder um dia.', ['Define uma versão mínima concreta', 'Escreve um gatilho com contexto', 'Planeja a retomada', 'Não usa culpa ou punição'], 'Hábito: ler. Versão mínima: uma página. Gatilho: quando eu deitar, leio uma página. Se perder um dia, no seguinte leio de novo uma página e anoto o que atrapalhou (cansaço) para ajustar o horário.'),
              ],
            }),
            lesson({
              slug: 'pd-imagem-profissional-economica',
              title: 'Imagem profissional com baixo custo',
              minutes: 14,
              prerequisites: ['Hábitos em passos pequenos e retomada sem culpa'],
              objectives: ['Escolher uma apresentação adequada ao contexto sem gastar demais', 'Cuidar de postura e comunicação não verbal', 'Montar um perfil profissional online coerente'],
              content: `
## O que é imagem profissional

Imagem profissional é a **impressão que você causa** pela aparência, pela postura, pela forma de se comunicar e pela presença online. Ela não depende de marcas caras nem de padrões estéticos: depende de **adequação ao contexto, cuidado e coerência**. Ninguém precisa gastar muito para se apresentar bem.

### Aparência: adequação, limpeza e conforto

- **Pesquise o contexto** (empresa, cargo, evento) e ajuste: uma entrevista em um banco costuma pedir um traje diferente de uma startup. Na dúvida, prefira o **ligeiramente mais formal**.
- **Roupa limpa, passada e que sirva bem** vale mais que roupa cara. Um ajuste simples de costureira costuma custar pouco e melhora muito o caimento.
- Monte uma **cápsula básica**: poucas peças neutras que combinam entre si (camisas ou blusas lisas, calça ou saia social, um sapato confortável e limpo, um casaco ou blazer). Brechós, bazares e liquidações são boas fontes.
- **Cuidados básicos** de higiene e cabelo, unhas limpas, sapatos engraxados ou limpos: detalhes que passam sensação de cuidado.

### Postura e comunicação não verbal

- Postura ereta e relaxada, ombros abertos, **contato visual** natural.
- **Aperto de mão firme** (quando adequado ao contexto e à cultura), sorriso sincero, voz clara e ritmo calmo.
- Escutar com atenção: acenar, não interromper, anotar quando fizer sentido.
- Pontualidade: chegar com antecedência mostra respeito e reduz o nervosismo.

### Presença online

- Foto de perfil **nítida, com boa luz e fundo simples** (um celular na janela basta).
- Perfil profissional (como o LinkedIn) com **título claro, resumo curto, experiências e cursos reais**: nunca invente informações.
- Revise o que é público nas suas redes pessoais; recrutadores muitas vezes pesquisam candidatos.
- Use e-mail com nome profissional.

### Orçamento enxuto

Defina um valor mensal pequeno e priorize: **ajuste de uma peça-chave > sapato limpo > uma camisa neutra > acessórios**. Evite dívidas para comprar roupa; **um conjunto bem cuidado resolve** a maior parte das situações.

### Autenticidade

O objetivo é se sentir **confortável e confiante** sendo você, em um contexto profissional. Imagem não é disfarce.`,
              practice: 'Monte uma lista de 5 a 7 peças neutras que você já tem (ou pode conseguir em brechó) e combine duas roupas completas para uma entrevista. Atualize sua foto e o resumo do seu perfil profissional com informações reais, e peça a um amigo uma opinião honesta.',
              summary: 'A imagem profissional combina adequação ao contexto, cuidado, postura e presença online coerente, e não exige gastos altos. Priorize roupas limpas e bem ajustadas, comunicação não verbal atenta e um perfil profissional verdadeiro; mantenha um orçamento enxuto e evite dívidas por aparência.',
              references: [ref('Cuddy, A. — O Poder da Presença (postura e confiança)'), ref('SEBRAE — Dicas de comportamento profissional', 'https://www.sebrae.com.br')],
              exercises: [
                mc('Qual abordagem de imagem profissional é mais adequada a um orçamento limitado?', ['Comprar peças de marca para impressionar', 'Priorizar roupas limpas, bem ajustadas e adequadas ao contexto', 'Ignorar totalmente a apresentação', 'Fazer dívidas para renovar o guarda-roupa'], 1, 'Adequação e cuidado valem mais que preço; um ajuste simples melhora muito o caimento.'),
                tf('Inventar experiências no perfil profissional online ajuda a causar boa impressão e é recomendado.', false, 'Falso. Informações falsas prejudicam a credibilidade e podem gerar problemas; use apenas fatos verdadeiros.'),
                tf('Pesquisar o contexto da empresa antes de uma entrevista ajuda a escolher uma apresentação adequada.', true, 'Verdadeiro. A adequação depende do contexto: setor, cargo e cultura da empresa.'),
                open('Descreva como você montaria uma apresentação para uma entrevista gastando pouco, incluindo roupa, postura e perfil online.', ['Propõe peças acessíveis ou já existentes', 'Cita postura ou comunicação não verbal', 'Cita a revisão do perfil online com informações reais', 'Considera o contexto da empresa'], 'Pesquisaria o ambiente da empresa e escolheria uma camisa lisa e uma calça social que já tenho, bem passadas, com sapato limpo. Chegaria 15 minutos antes, com postura ereta e contato visual. Atualizaria a foto do perfil com luz natural e revisaria o resumo apenas com fatos reais.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-organizacao-foco-imagem',
    title: 'Avaliação final — Organização, foco e imagem profissional',
    passingScore: 0.7,
    questions: [
      mc('Qual tarefa pertence ao quadrante "importante e não urgente"?', ['Atender uma ligação aleatória', 'Planejar a semana e estudar para um objetivo de longo prazo', 'Navegar sem propósito', 'Apagar incêndios de última hora'], 1, 'Atividades de planejamento e desenvolvimento contribuem para objetivos, sem prazo imediato.'),
      tf('É recomendável reservar uma folga no planejamento para imprevistos.', true, 'Verdadeiro. Folga de 20 a 30% do tempo torna o plano mais realista e menos frustrante.'),
      num('Você tem 12 horas livres e reserva 25% como folga. Quantas horas ficam para blocos planejados? (só o número)', '9', 'A folga é 25% de 12 = 3 horas; sobram 12 − 3 = 9 horas.', 0),
      mc('Qual é a melhor forma de reagir ao perder um dia de hábito?', ['Desistir de vez', 'Se punir com o dobro de tarefas', 'Retomar no dia seguinte na versão mínima e ajustar o plano', 'Esperar a próxima segunda-feira para recomeçar'], 2, 'Retomada rápida e sem culpa evita que uma falha vire abandono.'),
      tf('Silenciar notificações e preparar o ambiente ajuda a proteger períodos de foco.', true, 'Verdadeiro. Reduzir interrupções diminui o custo de troca entre tarefas.'),
      mc('Qual é a prioridade ao montar uma imagem profissional com pouco dinheiro?', ['Roupas de marca', 'Peças limpas, bem ajustadas e adequadas ao contexto', 'Muitas peças novas', 'Acessórios caros'], 1, 'Adequação, limpeza e caimento causam melhor impressão do que preço ou marca.'),
      txt('Complete: o formato "quando X, então Y" é chamado de intenção de ___. (digite uma palavra)', ['implementação', 'implementacao'], 'Intenções de implementação são planos do tipo "quando X, então Y" que aumentam a chance de agir.'),
    ],
  },
};
