import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf, txt } from '../helpers';

const refs = {
  rosenberg: ref('Rosenberg, M. — Comunicação Não-Violenta (Ágora)'),
  minto: ref('Minto, B. — Pyramid Principle: Logic in Writing and Thinking (Pearson)'),
  stone: ref('Stone, D.; Heen, S. — Conversas Difíceis / Obrigado pelo Feedback (Sextante)'),
  duarte: ref('Duarte, N. — Slide:ology / Ressoar (Alta Books)'),
};

export const comunicacaoProfissional: Course = {
  slug: 'comunicacao-profissional',
  academy: 'communication',
  title: 'Comunicação profissional',
  description: 'Escreva e fale com clareza no trabalho: e-mails objetivos, escuta ativa, apresentações, feedback construtivo e entrevistas de emprego com o método STAR.',
  syllabus: 'Processo da comunicação e ruídos; escrita profissional e estrutura da pirâmide invertida; escuta ativa; apresentações orais; feedback e comunicação não violenta; entrevistas de emprego e método STAR.',
  objectives: [
    'Identificar barreiras de comunicação e reduzi-las',
    'Escrever e-mails e mensagens claros, objetivos e educados',
    'Praticar escuta ativa e fazer boas perguntas',
    'Estruturar e apresentar uma fala de 5 minutos',
    'Dar e receber feedback e responder a entrevistas com o método STAR',
  ],
  difficulty: 'beginner',
  order: 1,
  units: [
    {
      title: 'Comunicar com clareza',
      description: 'Princípios, escrita e escuta.',
      modules: [
        {
          slug: 'base-da-comunicacao',
          title: 'Base da comunicação',
          lessons: [
            lesson({
              slug: 'processo-de-comunicacao',
              title: 'O processo de comunicação e seus ruídos',
              minutes: 10,
              objectives: ['Descrever emissor, mensagem, canal, receptor e retorno', 'Identificar ruídos que distorcem a mensagem', 'Adaptar a mensagem ao público'],
              content: `
## Comunicar é ser compreendido

Comunicar não é apenas falar ou escrever: é **fazer a outra pessoa entender o que você quis dizer**. O modelo clássico tem cinco elementos:

- **Emissor:** quem origina a mensagem.
- **Mensagem:** o conteúdo (ideia, pedido, informação).
- **Canal:** por onde passa (conversa, e-mail, chat, reunião).
- **Receptor:** quem recebe e interpreta.
- **Retorno (*feedback*):** a resposta que mostra se foi entendido.

### Ruídos

**Ruído** é tudo que distorce a mensagem no caminho:

- **Físico:** barulho, conexão ruim, tela pequena.
- **Semântico:** jargões, siglas, palavras ambíguas.
- **Psicológico:** estresse, pressa, preconceitos, desinteresse.
- **Cultural:** diferenças de costumes, idioma, hierarquia.

### Adaptar ao público

A mesma informação muda conforme quem escuta. Para a diretoria: **conclusão, impacto e decisão necessária**. Para a equipe técnica: **detalhes e passos**. Para o cliente: **benefício e próximos passos** na linguagem dele.

### Confirmar o entendimento

Nunca presuma que foi entendido. Peça que a pessoa **repita com as próprias palavras**, pergunte "ficou algum ponto confuso?" ou resuma por escrito ao final: «Combinamos então que entrego a proposta na sexta, ok?». Esse pequeno retorno evita grande parte dos retrabalhos.`,
              practice: 'Pense em um mal-entendido recente no trabalho ou nos estudos. Identifique qual elemento do processo falhou (mensagem, canal, ruído, falta de retorno) e reescreva a mensagem original de forma que evitasse o problema.',
              summary: 'A comunicação envolve emissor, mensagem, canal, receptor e retorno. Ruídos físicos, semânticos, psicológicos e culturais distorcem a mensagem; adaptar ao público e confirmar o entendimento reduz erros.',
              references: [refs.minto],
              exercises: [
                mc('Usar siglas e jargões que o ouvinte não conhece é um exemplo de ruído:', ['Físico', 'Semântico', 'Cultural', 'Nenhum, jargão sempre ajuda'], 1, 'O ruído semântico ocorre quando as palavras escolhidas não têm o mesmo significado (ou nenhum) para o receptor.'),
                match('Associe cada elemento do processo ao seu papel:', [['Emissor', 'Quem origina a mensagem'], ['Canal', 'O meio pelo qual a mensagem circula'], ['Retorno', 'Resposta que indica se houve compreensão']], 'O retorno fecha o ciclo e confirma o entendimento.'),
                tf('Basta falar de forma clara; confirmar o entendimento do outro é desnecessário.', false, 'Falso. Confirmar o entendimento (pedindo que a pessoa repita ou resumindo por escrito) evita mal-entendidos e retrabalho.'),
              ],
            }),
            lesson({
              slug: 'escrita-profissional',
              title: 'Escrita profissional: e-mails e mensagens claros',
              minutes: 14,
              prerequisites: ['O processo de comunicação e seus ruídos'],
              objectives: ['Estruturar e-mails com assunto, abertura, pedido e prazo', 'Aplicar a pirâmide invertida', 'Revisar o texto para tirar excessos'],
              content: `
## Quem lê tem pouco tempo

No trabalho, a maioria das pessoas lê e-mails **rápido e no celular**. O objetivo é ser **entendido e atendido na primeira leitura**.

### Estrutura de um bom e-mail

1. **Assunto específico**: «Aprovação do orçamento 245 até sexta (12/04)» em vez de «Orçamento».
2. **Saudação adequada** ao nível de formalidade: «Olá, Marina,» ou «Prezado Sr. Alves,».
3. **A mensagem principal logo no começo** (pirâmide invertida): o que você precisa ou o que concluiu.
4. **Contexto mínimo necessário**, em parágrafos curtos ou listas.
5. **Ação e prazo claros**: quem deve fazer o quê até quando.
6. **Fechamento cordial e assinatura** com nome e contato.

### Pirâmide invertida

Na **pirâmide invertida**, a informação mais importante vem primeiro; detalhes e histórico vêm depois. Se o leitor parar após duas linhas, já recebeu o essencial.

### Clareza e tom

- Frases curtas (em média 15 a 20 palavras) e **voz ativa**: «Enviei o relatório» em vez de «O relatório foi enviado por mim».
- **Um assunto por e-mail**, ou numere os pedidos.
- Evite excesso de "gentilezas" que escondem o pedido e também a **rispidez** de mensagens sem cumprimento.
- **Revise** antes de enviar: nome do destinatário, anexos, números e datas. Releia imaginando o ponto de vista de quem recebe.
- Cuidado com **"responder a todos"** e com cópias desnecessárias.

### Exemplo

> **Assunto:** Preciso do seu OK no orçamento até sexta (12/04)  
> Olá, Marina, tudo bem? Preciso da sua aprovação do orçamento 245 (R$ 18.400) até sexta-feira, 12/04, para fechar o pedido com o fornecedor. O resumo e a planilha seguem em anexo. Se preferir, podemos alinhar em 10 minutos amanhã. Obrigado, Pedro`,
              practice: 'Reescreva um e-mail ou mensagem longa e confusa que você já enviou ou recebeu: dê um assunto específico, coloque o pedido na primeira frase, inclua prazo e corte tudo que não ajuda a decidir. Compare o tamanho antes e depois.',
              summary: 'E-mails eficazes têm assunto específico, a mensagem principal no início (pirâmide invertida), pedido e prazo explícitos, frases curtas em voz ativa e revisão antes do envio.',
              references: [refs.minto],
              exercises: [
                mc('Qual assunto de e-mail é mais eficaz?', ['Oi', 'Orçamento', 'Aprovação do orçamento 245 até sexta (12/04)', 'URGENTE!!!'], 2, 'O assunto específico informa o tema, a ação e o prazo, facilitando a priorização do leitor.'),
                tf('Na pirâmide invertida, a informação mais importante vem logo no começo do texto.', true, 'Verdadeiro. Assim, mesmo que o leitor pare cedo, já recebeu o essencial.'),
                mc('Qual frase está na voz ativa?', ['O relatório foi enviado por mim ontem', 'Enviei o relatório ontem', 'O envio do relatório foi realizado ontem', 'Ontem foi efetuado o envio do relatório'], 1, 'A voz ativa coloca o autor da ação como sujeito e torna a frase mais direta e curta.'),
                open('Reescreva em até 5 linhas: "Bom dia, tudo bem? Espero que sim. Gostaria de saber se é possível, quando você tiver um tempinho, dar uma olhada naquele documento que mandei, caso não seja incômodo. Obrigado."', ['O pedido aparece logo no início', 'Identifica qual documento e o que se espera', 'Inclui prazo ou data', 'Mantém tom cordial e curto'], 'Assunto: Revisão do contrato 87 até quarta (10/04). Olá, Carlos! Pode revisar o contrato 87 que enviei ontem e me devolver os comentários até quarta-feira, 10/04? Preciso dele assinado na quinta. Obrigado!'),
              ],
            }),
            lesson({
              slug: 'escuta-ativa',
              title: 'Escuta ativa e perguntas poderosas',
              minutes: 10,
              prerequisites: ['O processo de comunicação e seus ruídos'],
              objectives: ['Reconhecer o que caracteriza a escuta ativa', 'Usar paráfrase e perguntas abertas', 'Evitar obstáculos como interromper e julgar'],
              content: `
## Ouvir para compreender, não para responder

Muitas pessoas "ouvem" enquanto preparam a resposta. A **escuta ativa** é dar atenção plena ao que o outro diz, **verbal e não verbalmente**, para realmente compreender.

### Técnicas

- **Atenção plena:** guarde o celular, olhe para a pessoa (ou para a câmera/tela), evite interromper.
- **Paráfrase:** repita com suas palavras o que entendeu: «Então o principal problema é o prazo, não o custo, certo?».
- **Validação:** reconheça a emoção sem necessariamente concordar: «Imagino que isso tenha sido frustrante».
- **Perguntas abertas:** começam com *como, o que, por que, em que situação* e convidam a explicar: «O que aconteceu antes de o sistema cair?». **Perguntas fechadas** (sim/não) servem para confirmar detalhes.
- **Silêncio:** dê tempo; muita informação importante vem depois de uma pausa.
- **Resumo final:** feche com os pontos combinados.

### Obstáculos comuns

Interromper, completar a frase do outro, dar conselhos antes de entender, julgar, mudar de assunto para falar de si e distrair-se com o celular.

### Por que importa no trabalho

Quem escuta bem descobre a **necessidade real** do cliente, evita retrabalho, resolve conflitos mais cedo e constrói confiança — habilidades muito valorizadas em liderança, vendas e atendimento.`,
              practice: 'Em sua próxima conversa importante, pratique parafrasear ao menos duas vezes e fazer duas perguntas abertas antes de dar sua opinião. Depois anote o que você descobriu que não saberia se tivesse apenas respondido.',
              summary: 'Escuta ativa é atenção plena, paráfrase, validação, perguntas abertas e resumo. Interromper, julgar e aconselhar cedo demais atrapalham a compreensão.',
              references: [refs.stone, refs.rosenberg],
              exercises: [
                mc('Qual é um exemplo de pergunta aberta?', ['Você concorda?', 'O problema foi no prazo?', 'O que aconteceu antes de o sistema cair?', 'Resolveu?'], 2, 'Perguntas abertas começam com o quê, como ou por quê e convidam o outro a explicar com as próprias palavras.'),
                tf('Parafrasear significa repetir exatamente as mesmas palavras do interlocutor, sem alterar nada.', false, 'Falso. Parafrasear é dizer com as suas palavras o que você entendeu, para o outro confirmar ou corrigir.'),
                txt('Como se chama a técnica de repetir com suas palavras o que entendeu do que o outro disse? (uma palavra)', ['paráfrase', 'parafrase'], 'A paráfrase confirma a compreensão e mostra ao outro que ele foi ouvido.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Falar, dar retorno e se candidatar',
      description: 'Apresentações, feedback e entrevistas.',
      modules: [
        {
          slug: 'fala-feedback-entrevista',
          title: 'Fala, feedback e entrevistas',
          lessons: [
            lesson({
              slug: 'apresentacoes-orais',
              title: 'Apresentações orais claras e confiantes',
              minutes: 12,
              prerequisites: ['Escrita profissional: e-mails e mensagens claros'],
              objectives: ['Estruturar uma fala com abertura, desenvolvimento e fechamento', 'Usar slides como apoio, não como roteiro', 'Preparar-se para controlar o nervosismo'],
              content: `
## Uma ideia central, três pontos, um pedido

Boas apresentações **não tentam dizer tudo**. Elas comunicam **uma ideia central** que a plateia possa lembrar e agir sobre ela.

### Estrutura

1. **Abertura (10–15%)**: prenda a atenção com um dado, uma pergunta ou um caso curto; diga o que será abordado e por que importa para **eles**.
2. **Desenvolvimento (70–80%)**: no máximo **três pontos principais**, cada um com um exemplo ou dado.
3. **Fechamento (10–15%)**: resuma a ideia central e termine com uma **chamada à ação** clara («Preciso da aprovação do projeto piloto até sexta»).

### Slides

- **Um slide, uma ideia.** Título com a conclusão; imagem ou gráfico simples; poucas palavras.
- **Não leia o slide**: ele apoia, você explica.
- Letra grande e contraste alto.
- Tenha o essencial também sem slides (se o projetor falhar, a apresentação continua).

### Voz e corpo

Fale um pouco **mais devagar** do que parece natural, faça **pausas** após pontos importantes, varie a entonação, olhe para pessoas diferentes e mantenha postura aberta.

### Nervosismo

Nervosismo é normal e pode ser canalizado: **ensaie em voz alta** (de preferência cronometrando), conheça bem a **abertura**, respire fundo antes de começar, chegue cedo ao local e teste o equipamento. Prepare respostas para **as três perguntas mais prováveis**.`,
              practice: 'Prepare uma apresentação de 5 minutos sobre um tema que você domina: escreva a ideia central em uma frase, três pontos, a abertura e a chamada à ação. Ensaie em voz alta cronometrando e grave um áudio para ouvir depois.',
              summary: 'Uma apresentação eficaz tem uma ideia central, abertura marcante, até três pontos e fechamento com chamada à ação. Slides apoiam a fala, e ensaio em voz alta reduz o nervosismo.',
              references: [refs.duarte],
              exercises: [
                mc('Em uma apresentação, o que deve constar do fechamento?', ['Um novo assunto não relacionado', 'A ideia central e uma chamada à ação clara', 'Um pedido de desculpas pelo nervosismo', 'Todos os dados em uma tabela'], 1, 'O fechamento retoma a ideia principal e indica o que se espera da plateia.'),
                tf('Ler o texto do slide em voz alta é a melhor forma de apresentar.', false, 'Falso. O slide é apoio visual; ler o texto faz a plateia ler e ignorar você.'),
                mc('Quantos pontos principais é recomendável desenvolver em uma apresentação curta?', ['Até três', 'Pelo menos dez', 'Um por slide, sem limite', 'Nenhum, só perguntas'], 0, 'Poucos pontos facilitam a memorização e a compreensão do público.'),
              ],
            }),
            lesson({
              slug: 'feedback-e-cnv',
              title: 'Feedback construtivo e comunicação não violenta',
              minutes: 12,
              prerequisites: ['Escuta ativa e perguntas poderosas'],
              objectives: ['Estruturar um feedback com situação, comportamento e impacto', 'Aplicar os quatro componentes da CNV', 'Receber feedback sem se defender automaticamente'],
              content: `
## Falar sobre o que não está bom sem destruir a relação

Feedback é informação para ajudar alguém a melhorar ou manter o que funciona. Para ser útil, deve ser **específico, baseado em fatos observáveis, oportuno e focado no comportamento, não na pessoa**.

### Modelo SCI (Situação – Comportamento – Impacto)

- **Situação:** quando e onde.
- **Comportamento:** o que você viu ou ouviu, sem interpretações.
- **Impacto:** o efeito que teve em você, na equipe ou no resultado.

> «Na reunião de segunda (situação), você interrompeu a Ana três vezes (comportamento). Ela parou de apresentar as ideias e perdemos informações importantes (impacto).»

Compare com «você é grosseiro»: rótulo, vago e gera defesa. Feche perguntando a visão da outra pessoa e combinando o próximo passo. **Elogios** também merecem o formato: reforçam o que repetir.

### Comunicação Não Violenta (CNV)

Marshall Rosenberg propõe quatro componentes:

1. **Observação** (sem julgamento): «Quando vejo que o relatório chegou depois do prazo…»
2. **Sentimento:** «…fico preocupado…»
3. **Necessidade:** «…porque preciso de previsibilidade para fechar o mês…»
4. **Pedido** (claro e possível): «…você pode me avisar no dia anterior se houver risco de atraso?»

### Recebendo feedback

Escute até o fim, **agradeça**, pergunte exemplos, separe **o que é fato** do que é interpretação e **decida o que fará** depois. Defender-se automaticamente fecha a porta para aprender.`,
              practice: 'Pense em algo que você gostaria de dizer a um colega, chefe ou familiar. Escreva a mensagem no modelo SCI e também nos quatro passos da CNV. Compare as duas versões e escolha a que parece mais natural para você.',
              summary: 'Feedback eficaz é específico, observável e focado no comportamento (modelo SCI). A CNV propõe observação, sentimento, necessidade e pedido. Receber feedback exige escutar, agradecer e escolher o que fazer.',
              references: [refs.rosenberg, refs.stone],
              exercises: [
                mc('Qual frase é um feedback específico e focado no comportamento?', ['Você é desorganizado', 'Na reunião de segunda, o relatório chegou 2 horas depois do combinado e atrasou a decisão', 'Você nunca cumpre prazos', 'Seu trabalho é ruim'], 1, 'Descreve situação, comportamento observável e impacto, sem rótulos como "desorganizado" ou "nunca".'),
                match('Associe cada componente da CNV ao seu exemplo:', [['Observação', 'Quando vejo o relatório chegar depois do prazo'], ['Sentimento', 'Fico preocupado'], ['Pedido', 'Você pode me avisar com um dia de antecedência?']], 'A CNV começa por observar fatos, nomeia sentimentos e necessidades e termina com um pedido concreto.'),
                tf('Feedback eficaz foca em rotular a pessoa ("você é preguiçoso") para ela entender a gravidade.', false, 'Falso. Rótulos geram defesa; o feedback eficaz descreve comportamentos e seus impactos.'),
                open('Escreva um feedback no modelo SCI para um colega que respondeu a um cliente de forma ríspida.', ['Descreve a situação com data/contexto', 'Descreve o comportamento sem rótulo', 'Explicita o impacto', 'Termina com pergunta ou pedido'], 'Ontem, no chat com o cliente Souza (situação), você respondeu "já expliquei isso" duas vezes (comportamento). Ele reclamou com o gerente e pediu outro atendente (impacto). Como você viu a conversa? Podemos combinar um roteiro para dúvidas repetidas?'),
              ],
            }),
            lesson({
              slug: 'entrevista-metodo-star',
              title: 'Entrevistas de emprego e o método STAR',
              minutes: 14,
              prerequisites: ['Apresentações orais claras e confiantes'],
              objectives: ['Preparar-se para uma entrevista (empresa, vaga, perguntas)', 'Responder perguntas comportamentais com o método STAR', 'Fazer perguntas inteligentes ao entrevistador'],
              content: `
## Entrevista é uma conversa estruturada

O recrutador quer saber três coisas: **você consegue fazer o trabalho? Quer fazê-lo? Combina com a equipe e com a cultura?**

### Preparação

1. **Estude a vaga**: liste as exigências e relacione cada uma a uma experiência sua.
2. **Pesquise a empresa**: produtos, notícias recentes, valores, concorrentes.
3. **Prepare uma apresentação pessoal de 1 a 2 minutos** (presente → passado relevante → futuro/interesse na vaga).
4. **Escolha 4 ou 5 histórias** (conquista, conflito, erro e aprendizado, liderança, trabalho sob pressão).
5. **Confira logística**: horário, local ou link, documentos, roupa adequada ao ambiente, teste de áudio/vídeo em entrevistas online.

### Perguntas comportamentais e o método STAR

Perguntas como «Conte uma situação em que você lidou com um conflito» pedem **evidências do passado**. Use o **STAR**:

- **S — Situação:** contexto em uma ou duas frases.
- **T — Tarefa:** qual era seu papel ou desafio.
- **A — Ação:** o que **você** fez, passo a passo (use "eu", não só "nós").
- **R — Resultado:** o que aconteceu, preferencialmente com **números** e o que aprendeu.

### Perguntas difíceis

- **"Fale sobre seus pontos fracos"**: cite um ponto real e não essencial para a vaga, com o que você faz para melhorar.
- **"Por que saiu do emprego anterior?"**: foque no que busca, sem falar mal de ninguém.
- **Pretensão salarial**: pesquise a faixa de mercado e responda com uma faixa fundamentada.

### Perguntas para fazer

«Como é um dia típico na função?», «Como o sucesso é medido nos primeiros 90 dias?», «Quais os maiores desafios da equipe hoje?». Mostram interesse e ajudam você a decidir se a vaga é boa para você.

### Depois

Envie um **agradecimento curto** no mesmo dia e acompanhe o prazo informado.`,
              examples: `
**STAR:** «(S) No meu estágio, o sistema de pedidos ficou fora do ar na véspera de uma campanha. (T) Eu era responsável por avisar os clientes. (A) Montei uma lista priorizada dos 40 maiores clientes, liguei para cada um com o prazo estimado e atualizei a equipe a cada hora. (R) Nenhum pedido foi cancelado e o cliente mais importante elogiou a transparência. Aprendi a comunicar cedo, mesmo sem a solução pronta.»`,
              practice: 'Escreva duas histórias no formato STAR (uma conquista e um erro com aprendizado) com números sempre que possível. Em seguida grave-se contando cada uma em até 2 minutos e ouça o áudio.',
              summary: 'A preparação para a entrevista envolve estudar vaga e empresa, ensaiar a apresentação e ter histórias prontas. O método STAR (Situação, Tarefa, Ação, Resultado) organiza respostas comportamentais com evidências.',
              references: [refs.stone],
              exercises: [
                match('Associe cada letra do STAR ao seu significado:', [['S', 'Situação: o contexto'], ['T', 'Tarefa: seu papel ou desafio'], ['A', 'Ação: o que você fez'], ['R', 'Resultado: o que aconteceu e o aprendizado']], 'O STAR estrutura a história com contexto, desafio, ação pessoal e resultado.'),
                mc('Ao responder "Por que saiu do emprego anterior?", qual é a melhor abordagem?', ['Criticar o antigo chefe para justificar a saída', 'Focar no que busca de novo e nos aprendizados, sem falar mal de ninguém', 'Dizer que não lembra', 'Mudar de assunto'], 1, 'Falar mal de empregadores anteriores passa a imagem de pouca profissionalidade; foque em crescimento e no que busca.'),
                tf('No método STAR, a parte "Ação" deve destacar o que você fez, e não apenas o que a equipe fez.', true, 'Verdadeiro. O recrutador avalia a sua contribuição; use "eu" ao descrever suas ações.'),
                open('Escreva uma resposta STAR para: "Conte uma situação em que você precisou aprender algo rapidamente".', ['Situação contextualizada', 'Tarefa ou desafio claro', 'Ação específica do candidato', 'Resultado com dado e aprendizado'], '(S) Meu time adotou uma nova planilha de controle na semana de fechamento. (T) Eu precisava dominá-la em dois dias para treinar os colegas. (A) Assisti a tutoriais por 1 hora diária, refiz os exemplos e criei um guia de uma página. (R) Treinei 6 pessoas, reduzimos erros de lançamento em 30% e fechamos no prazo.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-comunicacao-profissional',
    title: 'Avaliação final — Comunicação profissional',
    passingScore: 0.7,
    questions: [
      mc('O que é um "ruído" na comunicação?', ['Somente barulho sonoro', 'Qualquer fator que distorce ou dificulta a compreensão da mensagem', 'Um canal de comunicação', 'A resposta do receptor'], 1, 'Ruído pode ser físico, semântico, psicológico ou cultural.'),
      mc('Na pirâmide invertida de um e-mail, o que vem primeiro?', ['Histórico completo', 'A informação ou pedido principal', 'Agradecimentos longos', 'Assinatura'], 1, 'A informação mais importante vem primeiro; detalhes vêm depois.'),
      tf('Perguntas abertas costumam gerar respostas mais ricas do que perguntas de sim ou não.', true, 'Verdadeiro. Perguntas abertas convidam o outro a explicar e trazem mais informação.'),
      mc('Qual descreve melhor um feedback construtivo?', ['Rótulos sobre a pessoa', 'Descrição de situação, comportamento observável e impacto', 'Críticas em público', 'Silêncio até a avaliação anual'], 1, 'O modelo SCI foca em fatos e impactos e evita rótulos.'),
      match('Associe cada componente da CNV:', [['Observação', 'Descrever o fato sem julgar'], ['Necessidade', 'O que é importante para você naquela situação'], ['Pedido', 'Ação concreta e possível que você solicita']], 'A CNV propõe observar, nomear sentimentos e necessidades e fazer pedidos claros.'),
      mc('No método STAR, a letra A significa:', ['Atitude', 'Ação', 'Análise', 'Avaliação'], 1, 'A significa Ação: o que você, pessoalmente, fez.'),
      tf('Em uma apresentação, o slide ideal contém todo o texto da fala para o público ler junto.', false, 'Falso. Slides devem ser apoio visual enxuto, com uma ideia por slide.'),
    ],
  },
};
