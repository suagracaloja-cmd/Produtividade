import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  chiavenato: ref('Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)'),
  kotler: ref('Kotler, P.; Keller, K. — Administração de Marketing (Pearson)'),
  sebrae: ref('Sebrae — Conteúdos gratuitos sobre gestão de pequenos negócios', 'https://www.sebrae.com.br'),
};

export const fundamentosAdministracao: Course = {
  slug: 'fundamentos-administracao',
  academy: 'corporate',
  title: 'Fundamentos de administração e como as empresas funcionam',
  description: 'Entenda como uma empresa funciona por dentro: áreas, processos, metas, números básicos e trabalho em equipe. Base para quem quer entrar ou crescer no ambiente corporativo.',
  syllabus: 'Tipos de empresa e partes interessadas; áreas funcionais; planejamento, metas e indicadores (SMART, KPI); processos e melhoria contínua (PDCA); noções de finanças (receita, custo, despesa, lucro, fluxo de caixa); reuniões, prioridades e trabalho em equipe.',
  objectives: [
    'Descrever o que uma empresa faz e quem são suas partes interessadas',
    'Reconhecer as principais áreas de uma organização e como se conectam',
    'Definir metas e indicadores claros',
    'Mapear e melhorar um processo com o ciclo PDCA',
    'Diferenciar receita, custo, despesa, lucro e fluxo de caixa',
  ],
  difficulty: 'beginner',
  order: 1,
  units: [
    {
      title: 'A empresa por dentro',
      description: 'O que é uma empresa, suas áreas e como definem objetivos.',
      modules: [
        {
          slug: 'empresa-e-areas',
          title: 'Empresa, áreas e metas',
          lessons: [
            lesson({
              slug: 'o-que-e-uma-empresa',
              title: 'O que é uma empresa e para quem ela trabalha',
              minutes: 10,
              objectives: ['Definir empresa e organização', 'Identificar partes interessadas (stakeholders)', 'Diferenciar missão, visão e valores'],
              content: `
## Organizações que transformam recursos em valor

Uma **empresa** é uma organização que combina **pessoas, capital, tecnologia e informação** para oferecer produtos ou serviços e, com isso, gerar valor para clientes e resultado para os donos. Nem toda organização é uma empresa: ONGs, órgãos públicos e associações também são organizações, mas seu objetivo principal não é o lucro.

### Quem é afetado por uma empresa

As **partes interessadas** (*stakeholders*) são todos que influenciam ou são influenciados pelo negócio:

- **Clientes:** compram e definem se o produto tem valor.
- **Colaboradores:** executam o trabalho.
- **Sócios e investidores:** aportam capital e esperam retorno.
- **Fornecedores:** entregam insumos e serviços.
- **Governo e sociedade:** cobram tributos, regulam e sofrem os impactos.

Uma empresa saudável equilibra esses interesses. Se só o lucro de curto prazo importa, clientes e equipe se afastam; se só se agrada o cliente sem controlar custos, a empresa quebra.

### Missão, visão e valores

- **Missão:** por que a empresa existe e o que faz hoje.
- **Visão:** onde quer chegar no futuro.
- **Valores:** princípios que orientam decisões e comportamentos.

Esses três textos só têm valor quando aparecem nas decisões do dia a dia: contratar, priorizar projetos, tratar uma reclamação.`,
              examples: `
**Padaria de bairro.** Missão: "oferecer pão fresco e atendimento acolhedor todos os dias". Partes interessadas: moradores (clientes), padeiros e balconistas (colaboradores), o dono (sócio), o moinho que vende farinha (fornecedor) e a prefeitura (tributos e alvará).`,
              practice: 'Escolha uma empresa que você conhece (pode ser onde trabalha ou uma marca que consome). Liste cinco partes interessadas e, para cada uma, o que ela espera da empresa. Depois indique um conflito possível entre duas dessas expectativas.',
              summary: 'Empresa é uma organização que gera valor para clientes e resultado para donos. Suas partes interessadas têm expectativas diferentes, e missão, visão e valores orientam as decisões.',
              references: [refs.chiavenato, refs.sebrae],
              exercises: [
                mc('Quem são os "stakeholders" de uma empresa?', ['Apenas os sócios', 'Somente os clientes', 'Todos que influenciam ou são influenciados pelo negócio', 'Apenas os funcionários'], 2, 'Stakeholders são as partes interessadas em sentido amplo: clientes, colaboradores, sócios, fornecedores, governo e sociedade.'),
                tf('Missão, visão e valores só precisam existir em um quadro na parede; não precisam influenciar decisões.', false, 'Falso. Esses textos só têm valor quando orientam decisões reais, como quem contratar e o que priorizar.'),
                match('Associe cada conceito à sua definição:', [['Missão', 'Por que a empresa existe e o que faz hoje'], ['Visão', 'Onde a empresa quer chegar no futuro'], ['Valores', 'Princípios que orientam decisões e comportamentos']], 'Missão olha para o presente, visão para o futuro e valores para o jeito de agir.'),
                open('Descreva uma situação em que os interesses de duas partes interessadas de uma empresa entram em conflito e como você equilibraria.', ['Identifica corretamente as duas partes interessadas', 'Explica o conflito de interesses com clareza', 'Propõe uma solução que considera ambos os lados', 'Justifica a escolha com um critério (ex.: sustentabilidade do negócio)'], 'Exemplo: clientes querem preço baixo e fornecedores querem preço alto. Uma saída é negociar contratos de longo prazo com volume garantido, reduzindo custo para a empresa sem espremer o fornecedor, e repassar parte do ganho ao cliente.'),
              ],
            }),
            lesson({
              slug: 'areas-funcionais',
              title: 'As áreas de uma empresa e como se conectam',
              minutes: 12,
              objectives: ['Descrever o papel de comercial, marketing, operações, financeiro, RH e TI', 'Explicar por que as áreas dependem umas das outras', 'Reconhecer o fluxo de um pedido entre áreas'],
              content: `
## Divisão do trabalho

Para funcionar, a empresa divide o trabalho em **áreas funcionais**. Os nomes mudam, mas as funções se repetem:

- **Comercial/Vendas:** conquista e atende clientes, negocia e fecha pedidos.
- **Marketing:** entende o mercado, constrói a marca e gera interesse (demanda).
- **Operações/Produção/Logística:** produz e entrega o que foi vendido.
- **Financeiro:** controla contas a pagar e a receber, caixa, orçamento e investimentos.
- **Recursos Humanos (RH):** recruta, desenvolve, remunera e cuida do clima organizacional.
- **Tecnologia da Informação (TI):** mantém sistemas, dados e segurança.
- **Jurídico/Compliance:** garante conformidade com leis e contratos.

### As áreas são interdependentes

Um pedido simples atravessa várias áreas: o **marketing** atrai o cliente, o **comercial** vende, o **financeiro** analisa crédito e emite a cobrança, as **operações** separam e enviam, a **TI** registra tudo no sistema e o **RH** garante que existam pessoas treinadas para cada etapa. Quando uma área ignora a outra surgem os famosos "silos": vendas promete um prazo que a logística não consegue cumprir.

### Estrutura organizacional

O **organograma** mostra a hierarquia e quem se reporta a quem. Empresas pequenas têm poucas camadas; grandes têm diretorias, gerências e coordenações. Entender o organograma ajuda a saber **a quem recorrer** e **quem decide** cada assunto.`,
              practice: 'Desenhe o caminho de um pedido (por exemplo, uma compra online) do momento em que o cliente clica em "comprar" até receber o produto, indicando que área age em cada etapa. Marque onde um atraso de uma área afeta outra.',
              summary: 'As áreas funcionais (comercial, marketing, operações, financeiro, RH, TI, jurídico) dividem o trabalho, mas dependem umas das outras. O organograma mostra hierarquia e ajuda a saber quem decide o quê.',
              references: [refs.chiavenato],
              exercises: [
                mc('Qual área é responsável principalmente por controlar contas a pagar, contas a receber e fluxo de caixa?', ['Marketing', 'Financeiro', 'Recursos Humanos', 'Logística'], 1, 'O financeiro cuida do dinheiro da empresa: contas a pagar e receber, caixa e orçamento.'),
                match('Associe cada área à sua função principal:', [['Marketing', 'Entender o mercado e gerar interesse pela marca'], ['RH', 'Recrutar, desenvolver e remunerar pessoas'], ['Operações', 'Produzir e entregar o que foi vendido']], 'Cada área tem uma função central, mas todas trabalham de forma conectada.'),
                tf('Quando vendas promete um prazo sem consultar a logística, o risco de descumprir o prazo aumenta.', true, 'Verdadeiro. Esse é o problema dos silos: falta de integração gera promessas que a operação não consegue entregar.'),
                txt('Como se chama o diagrama que mostra a hierarquia e quem se reporta a quem na empresa?', ['organograma'], 'O organograma representa a estrutura hierárquica da organização.'),
              ],
            }),
            lesson({
              slug: 'metas-e-indicadores',
              title: 'Metas SMART e indicadores (KPIs)',
              minutes: 14,
              prerequisites: ['O que é uma empresa e para quem ela trabalha'],
              objectives: ['Escrever uma meta no formato SMART', 'Diferenciar indicador de resultado e de processo', 'Calcular indicadores simples (taxa de conversão, ticket médio)'],
              content: `
## O que não se mede não se gerencia (bem)

Uma **meta** é um resultado que se quer atingir em um prazo. Um **indicador** (ou **KPI**, *Key Performance Indicator*) é o número usado para acompanhar se estamos chegando lá.

### Meta SMART

Uma boa meta é:

- **S**pecific (específica): diz exatamente o que se quer.
- **M**easurable (mensurável): tem número.
- **A**chievable (atingível): é desafiadora, mas possível.
- **R**elevant (relevante): conecta-se a um objetivo maior.
- **T**ime-bound (com prazo): tem data para acabar.

Ruim: «vender mais». Bom: «aumentar as vendas mensais de 200 para 240 unidades até 31 de março».

### Indicadores comuns

- **Taxa de conversão** = pedidos ÷ visitantes (ou propostas) × 100.
- **Ticket médio** = faturamento ÷ número de pedidos.
- **Taxa de cancelamento (churn)** = clientes perdidos ÷ clientes no início do período × 100.
- **Prazo médio de entrega** = soma dos prazos ÷ número de entregas.

### Resultado versus processo

Indicadores de **resultado** (faturamento, lucro) mostram o que já aconteceu. Indicadores de **processo** (número de visitas a clientes, tempo de resposta) mostram o que fazemos para chegar lá e permitem corrigir a rota **antes** de o resultado aparecer.

Cuidado: indicador mal escolhido gera comportamento ruim. Se só se mede "quantidade de chamados fechados", a equipe pode fechar rápido sem resolver de fato.`,
              examples: `
Uma loja online recebeu **5.000 visitas** e **150 pedidos**, faturando **R$ 15.000**. Taxa de conversão: 150 ÷ 5.000 = 3%. Ticket médio: 15.000 ÷ 150 = R$ 100.`,
              practice: 'Pegue uma meta pessoal ou profissional vaga (por exemplo, "melhorar meu inglês") e reescreva-a no formato SMART. Em seguida, defina um indicador de processo e um de resultado para acompanhá-la.',
              summary: 'Metas SMART são específicas, mensuráveis, atingíveis, relevantes e com prazo. Indicadores de resultado mostram o que aconteceu; os de processo mostram o que fazer para chegar lá.',
              references: [refs.chiavenato, refs.sebrae],
              exercises: [
                num('Uma loja teve 5.000 visitas e 150 pedidos. Qual a taxa de conversão em %? (digite só o número)', '3', 'Taxa de conversão = 150 ÷ 5.000 × 100 = 3%.', 0.01),
                num('A loja faturou R$ 15.000 com 150 pedidos. Qual o ticket médio em reais? (só o número)', '100', 'Ticket médio = faturamento ÷ número de pedidos = 15.000 ÷ 150 = 100.', 0.01),
                mc('Qual das metas abaixo está no formato SMART?', ['Vender mais neste ano', 'Aumentar as vendas de 200 para 240 unidades por mês até 31 de março', 'Ser a melhor loja da cidade', 'Melhorar o atendimento'], 1, 'Só a segunda é específica, mensurável e tem prazo. As demais são vagas e não permitem saber se foram atingidas.'),
                tf('Indicadores de processo permitem corrigir a rota antes de o resultado final aparecer.', true, 'Verdadeiro. Acompanhar o que se faz (visitas, tempo de resposta) antecipa problemas que o resultado só mostraria tarde demais.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Gestão no dia a dia',
      description: 'Processos, números básicos e trabalho em equipe.',
      modules: [
        {
          slug: 'processos-e-financas',
          title: 'Processos, finanças e equipes',
          lessons: [
            lesson({
              slug: 'processos-e-pdca',
              title: 'Processos e melhoria contínua com PDCA',
              minutes: 12,
              objectives: ['Definir processo e fluxograma', 'Aplicar as quatro etapas do PDCA', 'Identificar gargalos e desperdícios simples'],
              content: `
## Processo: o caminho que o trabalho percorre

Um **processo** é um conjunto de atividades ligadas que transformam uma entrada em uma saída de valor: um pedido de compra vira uma entrega, um currículo vira uma contratação. Documentar o processo, com um **fluxograma** (símbolos e setas que mostram as etapas e decisões), torna o trabalho **repetível**, treinável e melhorável.

### Gargalos e desperdícios

O **gargalo** é a etapa mais lenta; ela limita a capacidade de todo o processo. Melhorar uma etapa que não é o gargalo não aumenta a produção. Desperdícios comuns: esperas, retrabalho, movimentação desnecessária, aprovações redundantes e excesso de produção.

### Ciclo PDCA

O PDCA é um método simples e poderoso de melhoria contínua:

1. **Plan (planejar):** identifique o problema, meça a situação atual e defina meta e plano.
2. **Do (executar):** aplique o plano, de preferência em pequena escala (piloto).
3. **Check (verificar):** compare os resultados com a meta.
4. **Act (agir):** se funcionou, padronize; se não, ajuste e recomece o ciclo.

A força do PDCA está em **testar antes de generalizar** e em **medir** o efeito. É um ciclo: ao padronizar, já se enxerga a próxima melhoria.`,
              practice: 'Escolha um processo do seu trabalho ou da sua casa que costuma dar retrabalho (por exemplo, organização de documentos). Desenhe o fluxo atual, aponte o gargalo e descreva um PDCA completo para melhorá-lo, com meta numérica.',
              summary: 'Processos documentados ficam repetíveis e melhoráveis. O gargalo limita o conjunto. O PDCA (planejar, executar, verificar, agir) é o ciclo para melhorar continuamente com testes e medição.',
              references: [refs.chiavenato],
              exercises: [
                match('Associe cada etapa do PDCA ao que ela faz:', [['Plan', 'Definir problema, meta e plano'], ['Do', 'Aplicar o plano, de preferência em pequena escala'], ['Check', 'Comparar os resultados com a meta'], ['Act', 'Padronizar o que funcionou ou ajustar o plano']], 'O PDCA é um ciclo contínuo: planejar, executar, verificar e agir.'),
                mc('Em um processo com três etapas, a mais lenta é a etapa B. Qual ação tende a aumentar mais a capacidade total?', ['Acelerar a etapa A', 'Acelerar a etapa C', 'Aumentar a capacidade da etapa B (o gargalo)', 'Criar um relatório sobre o processo'], 2, 'A capacidade do processo é limitada pelo gargalo. Melhorar etapas que não são o gargalo não aumenta a produção total.'),
                tf('No PDCA, o ideal é aplicar a mudança imediatamente em toda a empresa, sem testar.', false, 'Falso. A etapa Do recomenda executar em pequena escala (piloto) para verificar o efeito antes de padronizar.'),
              ],
            }),
            lesson({
              slug: 'financas-basicas-empresa',
              title: 'Finanças básicas: receita, custo, despesa e lucro',
              minutes: 15,
              objectives: ['Diferenciar receita, custo, despesa e lucro', 'Calcular margem de lucro', 'Explicar a diferença entre lucro e caixa'],
              content: `
## Os números que mantêm a empresa viva

- **Receita:** dinheiro que a empresa ganha com as vendas.
- **Custos:** gastos diretamente ligados a produzir o que se vende (matéria-prima, mão de obra da produção, embalagem). Variam com o volume.
- **Despesas:** gastos para manter a empresa funcionando (aluguel, salários administrativos, internet, marketing).
- **Lucro** = receita − custos − despesas (antes de considerar tributos sobre o lucro, que dependem do regime da empresa).

### Margem

**Margem de lucro** = lucro ÷ receita × 100. Mostra quanto sobra de cada R$ 100 vendidos. Duas empresas com o mesmo lucro podem ter situações muito diferentes se uma precisou vender muito mais para chegar lá.

### Lucro não é caixa

**Fluxo de caixa** é a entrada e saída real de dinheiro ao longo do tempo. Uma empresa pode ter lucro no papel e ficar sem dinheiro: vendeu a prazo (receberá em 60 dias) mas precisa pagar fornecedores e salários em 30. Muitas empresas lucrativas quebram por **falta de caixa**.

### Ponto de equilíbrio

É o volume de vendas em que a receita cobre exatamente custos e despesas: lucro zero. Fórmula básica: despesas fixas ÷ margem de contribuição unitária (preço − custo variável por unidade).`,
              examples: `
Uma doceria vendeu R$ 10.000 no mês. Teve custos (ingredientes e embalagens) de R$ 4.000 e despesas (aluguel, luz, salário) de R$ 4.500. Lucro: 10.000 − 4.000 − 4.500 = R$ 1.500. Margem: 1.500 ÷ 10.000 = 15%.`,
              practice: 'Liste as receitas, custos e despesas de um pequeno negócio imaginário (ou do seu orçamento familiar como "empresa"). Calcule o lucro do mês e a margem. Depois simule: se uma venda grande for recebida só no mês seguinte, o caixa continua positivo?',
              summary: 'Lucro = receita − custos − despesas; a margem mostra o lucro por R$ 100 vendidos. Lucro não é caixa: o prazo de receber e pagar pode deixar uma empresa lucrativa sem dinheiro.',
              references: [refs.sebrae],
              exercises: [
                num('Receita de R$ 10.000, custos de R$ 4.000 e despesas de R$ 4.500. Qual é o lucro em reais? (só o número)', '1500', 'Lucro = 10.000 − 4.000 − 4.500 = 1.500.', 0.01),
                num('Com lucro de R$ 1.500 sobre receita de R$ 10.000, qual a margem de lucro em %? (só o número)', '15', 'Margem = 1.500 ÷ 10.000 × 100 = 15%.', 0.01),
                mc('Por que uma empresa lucrativa pode quebrar?', ['Porque o lucro nunca é real', 'Por falta de caixa: recebe depois do que precisa pagar', 'Porque lucro e receita são a mesma coisa', 'Porque o governo cobra tributo sobre o caixa'], 1, 'Lucro é diferente de caixa. Se as entradas chegam depois das saídas, a empresa pode não ter dinheiro para pagar as contas no vencimento.'),
                tf('Aluguel e salários administrativos são exemplos clássicos de despesas.', true, 'Verdadeiro. Despesas mantêm a empresa funcionando e não variam diretamente com cada unidade produzida.'),
              ],
            }),
            lesson({
              slug: 'equipes-e-reunioes',
              title: 'Trabalho em equipe, prioridades e reuniões que funcionam',
              minutes: 10,
              objectives: ['Distinguir urgente de importante', 'Conduzir uma reunião com pauta, decisões e responsáveis', 'Registrar encaminhamentos de forma objetiva'],
              content: `
## Trabalho em equipe é combinar expectativas

Equipes funcionam quando todos sabem **o que** deve ser entregue, **quem** é responsável, **até quando** e **como saber que está pronto**. A maioria dos conflitos no trabalho vem de expectativas implícitas, não de falta de boa vontade.

### Urgente e importante

A **Matriz de Eisenhower** separa tarefas em quatro quadrantes:

1. **Urgente e importante:** faça agora (crises, prazos).
2. **Importante, não urgente:** agende (planejamento, aprendizado, prevenção).
3. **Urgente, não importante:** delegue ou minimize (interrupções, alguns e-mails).
4. **Nem urgente nem importante:** elimine.

Quem vive só no quadrante 1 apaga incêndios o tempo todo; o quadrante 2 é onde está o crescimento.

### Reuniões

Uma reunião sem objetivo vira conversa longa. Boas práticas:

- **Pauta enviada antes**, com objetivo e tempo para cada item.
- **Só convidados necessários**.
- **Hora de começar e de terminar** respeitadas.
- No final, **registre decisões, responsáveis e prazos** (ata curta). Formato útil: *O quê — Quem — Até quando*.
- Se o assunto pode ser resolvido por mensagem, **não marque reunião**.`,
              practice: 'Pegue a sua lista de tarefas da semana e distribua nos quatro quadrantes da Matriz de Eisenhower. Escolha duas tarefas do quadrante 2 e agende horários na agenda ainda hoje.',
              summary: 'Equipes funcionam com expectativas claras: o quê, quem e quando. A Matriz de Eisenhower ajuda a priorizar e reuniões precisam de pauta, tempo definido e registro de responsáveis e prazos.',
              references: [refs.chiavenato],
              exercises: [
                mc('Na Matriz de Eisenhower, onde ficam tarefas importantes mas não urgentes, como planejamento e aprendizado?', ['Quadrante 1: fazer agora', 'Quadrante 2: agendar', 'Quadrante 3: delegar', 'Quadrante 4: eliminar'], 1, 'Tarefas importantes e não urgentes devem ser agendadas; é nelas que está o crescimento de longo prazo.'),
                tf('Ao final de uma reunião, é boa prática registrar decisões, responsáveis e prazos.', true, 'Verdadeiro. Sem registro, as decisões se perdem e ninguém sabe quem fará o quê até quando.'),
                open('Descreva como você conduziria uma reunião de 30 minutos para decidir o cronograma de um projeto com 5 pessoas.', ['Define o objetivo e envia pauta antes', 'Controla o tempo de cada item', 'Garante que todos possam opinar', 'Encerra registrando decisões, responsáveis e prazos'], 'Enviaria a pauta com o objetivo na véspera, abriria lembrando a decisão a tomar, daria 5 minutos por tópico, colheria opiniões de todos, decidiria e fecharia com uma ata curta no formato O quê — Quem — Até quando.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-fundamentos-administracao',
    title: 'Avaliação final — Fundamentos de administração',
    passingScore: 0.7,
    questions: [
      mc('Qual alternativa descreve melhor os stakeholders de uma empresa?', ['Somente os donos da empresa', 'Todos que influenciam ou são influenciados pelo negócio, como clientes, equipe, fornecedores e sociedade', 'Apenas os concorrentes', 'Somente quem trabalha no departamento financeiro'], 1, 'Stakeholders são as partes interessadas em sentido amplo, não apenas os sócios.'),
      mc('Uma meta bem formulada no padrão SMART é:', ['Aumentar as vendas', 'Reduzir o prazo médio de entrega de 5 para 3 dias até 30 de junho', 'Ser mais eficiente', 'Melhorar o clima'], 1, 'A segunda é específica, mensurável e tem prazo. As outras são vagas.'),
      num('Uma empresa teve 2.000 visitas ao site e 80 pedidos. Qual a taxa de conversão em %? (só o número)', '4', '80 ÷ 2.000 × 100 = 4%.', 0.01),
      num('Receita de R$ 20.000, custos de R$ 8.000 e despesas de R$ 7.000. Qual o lucro? (só o número)', '5000', '20.000 − 8.000 − 7.000 = 5.000.', 0.01),
      tf('Uma empresa com lucro positivo nunca pode ficar sem caixa.', false, 'Falso. Se recebe a prazo e paga antes, pode faltar caixa mesmo com lucro.'),
      match('Associe a área à função:', [['Comercial', 'Conquistar clientes e fechar vendas'], ['Financeiro', 'Controlar caixa, contas a pagar e receber'], ['TI', 'Manter sistemas, dados e segurança']], 'Cada área tem uma função distinta, mas as três dependem uma da outra no dia a dia.'),
      mc('O ciclo PDCA tem as etapas:', ['Pensar, Decidir, Comunicar, Agir', 'Planejar, Executar, Verificar, Agir', 'Prever, Delegar, Controlar, Avaliar', 'Priorizar, Dividir, Concluir, Arquivar'], 1, 'PDCA: Plan (planejar), Do (executar), Check (verificar), Act (agir).'),
    ],
  },
};
