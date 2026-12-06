-- GERADO por scripts/build-seed.ts a partir de content/. NÃO EDITE À MÃO.

begin;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('c70ab06d-3a8f-545d-a0ca-d1afb7c14889', 'corporate', 'Corporate Academy', 'Como empresas funcionam, ferramentas de escritório, comunicação e preparação para processos seletivos em empresas e multinacionais.', 'career', 'briefcase', 1, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('dd60dcc2-3764-5f2f-b0e4-53179135655d', 'backend', 'Backend Academy', 'Da lógica de programação ao desenvolvimento backend profissional: JavaScript, Node.js, bancos de dados, APIs, segurança e projetos reais.', 'career', 'server', 2, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('19ba3959-0b76-5e71-b533-48b8fc9b5065', 'english', 'English Academy', 'Inglês do iniciante ao avançado (níveis CEFR), com gramática, vocabulário, leitura, escrita, escuta e inglês para o trabalho.', 'career', 'language', 3, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('aaa86ae3-fffb-558f-86c7-46c8d9afa56e', 'communication', 'Communication Academy', 'Escrita profissional, oratória, escuta ativa, negociação e etiqueta: comunicação clara que abre portas no trabalho.', 'career', 'chatbubbles', 4, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('70052b87-916c-5187-99e7-4759cbe2605a', 'intellectual', 'Intellectual Academy', 'Repertório e pensamento crítico: economia, filosofia, história, sociologia e a habilidade de separar fatos, hipóteses, opiniões e argumentos.', 'knowledge', 'library', 5, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('63f16322-fb1c-55be-9080-edcce46f037b', 'politics', 'Political Science School', 'Ciência política do zero ao avançado, de forma apartidária e plural: instituições, ideologias, história e análise de evidências.', 'knowledge', 'business', 6, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('12545743-5696-5cca-baa0-5cb930a1216d', 'concurso', 'Concurso Academy', 'Preparação para concursos públicos: raciocínio lógico, português, direito, simulados, caderno de erros e revisão espaçada.', 'exam', 'ribbon', 7, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values ('56806fb9-e292-5f51-9dbd-1ae2a2e4e531', 'personal-development', 'Desenvolvimento Pessoal', 'Imagem pessoal, organização, foco e gestão do tempo, com sugestões econômicas e sem culpa nem punição.', 'personal', 'leaf', 8, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'dd60dcc2-3764-5f2f-b0e4-53179135655d', 'logica-programacao', 'Lógica de programação', 'Comece do absoluto zero: aprenda a pensar em algoritmos, usar variáveis, tomar decisões, repetir tarefas, criar funções e trabalhar com listas — a base de qualquer linguagem.', 'Algoritmos e teste de mesa; variáveis, tipos e operadores; estruturas condicionais; estruturas de repetição; funções e decomposição de problemas; listas, busca e noções de eficiência. Todas as ideias são ensinadas em pseudocódigo em português e preparam para a trilha de JavaScript.', array['Descrever soluções como algoritmos claros, finitos e sem ambiguidade','Usar variáveis, tipos de dados e operadores corretamente','Controlar o fluxo de um programa com condições e repetições','Dividir problemas em funções reutilizáveis','Manipular listas e executar testes de mesa para validar o raciocínio']::text[], 'beginner', null, 85, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('ad2c588b-3e33-5a93-819e-5342b6f872ed', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'Pensar como programador', 'Algoritmos, dados e fluxo de controle.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('88a76e49-302f-572e-b829-ba1460b3bd99', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'ad2c588b-3e33-5a93-819e-5342b6f872ed', 'Algoritmos e dados', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('9569daad-bb18-58fe-84d3-3210262277ae', '88a76e49-302f-572e-b829-ba1460b3bd99', 'o-que-e-algoritmo', 'O que é um algoritmo', array['Definir algoritmo e citar suas propriedades','Identificar entrada, processamento e saída','Executar um teste de mesa simples']::text[], '{}'::text[], '## Receita, instrução, solução

Um **algoritmo** é uma sequência finita e ordenada de passos que resolve um problema. Uma receita de bolo, o roteiro para trocar um pneu e o procedimento do caixa eletrônico são algoritmos. Programar é, antes de tudo, **descrever soluções com precisão suficiente para que uma máquina as execute** — e a máquina não adivinha nada.

### Propriedades essenciais

- **Finito:** termina depois de um número limitado de passos.
- **Não ambíguo:** cada passo tem um único significado. `Adicione um pouco de sal` não serve; `adicione 5 gramas de sal` serve.
- **Ordenado:** a sequência importa. Ligar o forno depois de assar o bolo não funciona.
- **Tem entrada e saída:** recebe dados, produz um resultado verificável.

### Entrada → processamento → saída

Quase todo programa segue esse esquema. Em uma calculadora de média: a **entrada** são as duas notas digitadas; o **processamento** é somar e dividir por dois; a **saída** é a média exibida na tela.

### Pseudocódigo

Antes de escrever em uma linguagem real, usamos **pseudocódigo**: uma notação em português, sem regras rígidas de sintaxe, para focar na lógica.

```
algoritmo "troco"
  leia preco, pago
  troco <- pago - preco
  escreva troco
```

### Teste de mesa

O **teste de mesa** é executar o algoritmo "no papel", passo a passo, anotando o valor de cada variável. Para `preco = 37,50` e `pago = 50,00`:

| Passo | preco | pago | troco |
|---|---|---|---|
| leia preco, pago | 37,50 | 50,00 | — |
| troco <- pago - preco | 37,50 | 50,00 | 12,50 |
| escreva troco | | | exibe 12,50 |

Quem domina o teste de mesa encontra erros de lógica **antes** de rodar o código — hábito que separa iniciantes de profissionais.', '**Algoritmo ambíguo vs. preciso.** `Misture os ingredientes até ficar bom` é ambíguo (o que é "bom"?). `Misture por 2 minutos` é preciso.

**Outros algoritmos do dia a dia:** sacar dinheiro (inserir cartão, digitar senha, escolher valor, retirar), fazer login (informar usuário e senha, validar, permitir ou negar).', 'Escolha uma tarefa que você faz todo dia (preparar café, ir ao trabalho). Escreva-a em passos numerados, de modo que uma pessoa que nunca fez essa tarefa consiga executá-la sem perguntar nada. Depois releia procurando palavras vagas ("um pouco", "logo", "depois") e troque por critérios mensuráveis.', 'Algoritmo é uma sequência finita, ordenada e não ambígua de passos com entrada e saída. O pseudocódigo ajuda a pensar na lógica e o teste de mesa valida o raciocínio antes de programar.', 12, 1, '[{"title":"Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)"},{"title":"Cormen, T. H. et al. — Algoritmos: Teoria e Prática (Elsevier)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a0cc7128-453f-5b94-ad9b-a7b059f51535', '9569daad-bb18-58fe-84d3-3210262277ae', 'multiple_choice', 'Qual das alternativas descreve uma propriedade essencial de um algoritmo?', '[{"id":"a","text":"Executar indefinidamente até ser interrompido"},{"id":"b","text":"Ser finito, terminando após um número limitado de passos"},{"id":"c","text":"Depender de uma linguagem de programação específica"},{"id":"d","text":"Ter passos ambíguos para dar flexibilidade"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a0cc7128-453f-5b94-ad9b-a7b059f51535', '{"correct":"b"}'::jsonb, 'Todo algoritmo precisa terminar (ser finito). Ele é independente de linguagem e deve ser não ambíguo; passos vagos impedem a execução correta.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f8b5b2e8-6aec-50a2-9711-61331bbf3570', '9569daad-bb18-58fe-84d3-3210262277ae', 'true_false', 'A instrução «adicione um pouco de sal» é adequada em um algoritmo.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f8b5b2e8-6aec-50a2-9711-61331bbf3570', '{"correct":false}'::jsonb, 'Falso. "Um pouco" não tem significado único; o algoritmo precisa de critérios objetivos, como uma quantidade medida.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('53e6388a-d75b-5d8b-8f65-600cdafc9a2b', '9569daad-bb18-58fe-84d3-3210262277ae', 'problem_solving', 'Um algoritmo calcula troco = pago − preço. Com preço 37,50 e valor pago 50,00, qual é o troco? (digite só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('53e6388a-d75b-5d8b-8f65-600cdafc9a2b', '{"accepted":["12.5"],"numeric":true,"tolerance":0.001}'::jsonb, 'Teste de mesa: 50,00 − 37,50 = 12,50.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c7c0e486-fb40-5352-bc8a-5e46f71f7f82', '9569daad-bb18-58fe-84d3-3210262277ae', 'matching', 'Associe cada elemento da calculadora de média ao papel que ele cumpre:', '{"left":[{"id":"1","text":"As duas notas digitadas pelo usuário"},{"id":"2","text":"Somar as notas e dividir por dois"},{"id":"3","text":"A mensagem \"Média: 7,5\" na tela"}],"right":[{"id":"b","text":"Processamento"},{"id":"c","text":"Saída"},{"id":"a","text":"Entrada"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c7c0e486-fb40-5352-bc8a-5e46f71f7f82', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Entrada é o que o programa recebe, processamento é a transformação e saída é o resultado entregue.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7d4cd84d-8679-5741-ab5d-386d26518673', '9569daad-bb18-58fe-84d3-3210262277ae', 'open_response', 'Escreva, em passos numerados e sem ambiguidade, um algoritmo para trocar uma lâmpada queimada de um soquete comum.', null, '["Os passos estão em ordem lógica","Inclui uma precaução de segurança (ex.: desligar o interruptor)","Não usa termos vagos como \"um pouco\" ou \"depois\"","Tem um ponto final claro (o algoritmo termina)"]'::jsonb, 2, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7d4cd84d-8679-5741-ab5d-386d26518673', '{"model_answer":"1. Desligue o interruptor. 2. Aguarde a lâmpada esfriar por 2 minutos. 3. Gire a lâmpada queimada no sentido anti-horário até soltar. 4. Gire a lâmpada nova no sentido horário até firmar. 5. Ligue o interruptor. 6. Se não acender, verifique o disjuntor; fim.","criteria":["Os passos estão em ordem lógica","Inclui uma precaução de segurança (ex.: desligar o interruptor)","Não usa termos vagos como \"um pouco\" ou \"depois\"","Tem um ponto final claro (o algoritmo termina)"]}'::jsonb, '1. Desligue o interruptor. 2. Aguarde a lâmpada esfriar por 2 minutos. 3. Gire a lâmpada queimada no sentido anti-horário até soltar. 4. Gire a lâmpada nova no sentido horário até firmar. 5. Ligue o interruptor. 6. Se não acender, verifique o disjuntor; fim.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('4fc1d50a-c836-5ac2-80c1-80a777dba9e1', '88a76e49-302f-572e-b829-ba1460b3bd99', 'variaveis-e-tipos', 'Variáveis, tipos de dados e operadores', array['Explicar o que é uma variável e como a atribuição funciona','Distinguir inteiro, real, texto e lógico','Usar operadores aritméticos, incluindo resto da divisão (mod)']::text[], array['O que é um algoritmo']::text[], '## Guardando informação com nome

Uma **variável** é um espaço na memória com um **nome** que guarda um valor que pode mudar durante a execução. Pense em uma caixa etiquetada: a etiqueta é o nome, o conteúdo é o valor.

A **atribuição** coloca um valor na caixa. Usaremos a seta `<-`:

```
idade <- 30
idade <- idade + 1   // agora idade vale 31
```

Leia sempre da direita para a esquerda: primeiro calcula-se o lado direito; depois o resultado é guardado na variável da esquerda.

### Tipos de dados

| Tipo | O que guarda | Exemplos |
|---|---|---|
| inteiro | números sem parte decimal | 0, 42, -7 |
| real | números com parte decimal | 3,14 ; 19,90 |
| texto | sequência de caracteres | "Olá", "10" |
| lógico | verdadeiro ou falso | verdadeiro |

O tipo importa: o texto "10" **não é** o número 10. Em muitas linguagens, somar os textos "10" e "20" resulta em "1020" (concatenação), e não em 30.

### Operadores aritméticos

`+`, `-`, `*`, `/` (divisão), `div` (quociente inteiro) e `mod` (resto da divisão). O `mod` é muito útil: `n mod 2 = 0` indica que n é par; `n mod 10` dá o último dígito.

### Nomes bons importam

Prefira nomes descritivos e consistentes: `salarioLiquido` comunica mais do que `x1`. Evite espaços e acentos em nomes de variáveis, pois a maioria das linguagens não os aceita.

### Troca de valores

Um clássico para treinar o teste de mesa:

```
a <- 5
b <- 3
a <- a + b   // a = 8
b <- a - b   // b = 5
a <- a - b   // a = 3
```

Ao final, os valores de `a` e `b` foram trocados sem usar uma terceira variável.', null, 'Pegue uma compra simples: três itens de R$ 12,50, R$ 8,90 e R$ 20,00. Declare uma variável para cada preço, uma para o total e outra para o total com 10% de desconto. Escreva as atribuições em pseudocódigo e faça o teste de mesa à mão.', 'Variáveis guardam valores nomeados; a atribuição calcula a direita e guarda na esquerda. Os tipos (inteiro, real, texto, lógico) determinam o que se pode fazer. mod devolve o resto da divisão e é muito útil.', 14, 2, '[{"title":"Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)"},{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f8dde88a-96a3-539f-98df-be8f8c34de09', '4fc1d50a-c836-5ac2-80c1-80a777dba9e1', 'multiple_choice', 'Qual tipo de dado é mais adequado para guardar o nome "Maria"?', '[{"id":"a","text":"Inteiro"},{"id":"b","text":"Real"},{"id":"c","text":"Lógico"},{"id":"d","text":"Texto"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f8dde88a-96a3-539f-98df-be8f8c34de09', '{"correct":"d"}'::jsonb, 'Sequências de caracteres são do tipo texto. Inteiro e real guardam números; lógico guarda verdadeiro/falso.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('18b82175-78ee-55ad-90fd-d755b1c7bc31', '4fc1d50a-c836-5ac2-80c1-80a777dba9e1', 'problem_solving', 'Dados x <- 10 e y <- 4, qual é o valor de x após executar x <- x mod y?', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('18b82175-78ee-55ad-90fd-d755b1c7bc31', '{"accepted":["2"],"numeric":true,"tolerance":0}'::jsonb, '10 dividido por 4 dá quociente 2 e resto 2; «mod» devolve o resto, então x passa a valer 2.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('17ee0893-7c48-52f0-b784-7bbe58adb9ac', '4fc1d50a-c836-5ac2-80c1-80a777dba9e1', 'true_false', 'Em muitas linguagens, somar os textos "10" e "20" resulta em "1020", e não em 30.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('17ee0893-7c48-52f0-b784-7bbe58adb9ac', '{"correct":true}'::jsonb, 'Verdadeiro. Para textos, «+» costuma concatenar. Por isso é importante converter o texto para número antes de calcular.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('285ad953-e7bb-51a2-ab85-751690d27295', '4fc1d50a-c836-5ac2-80c1-80a777dba9e1', 'problem_solving', 'Após a sequência a <- 5; b <- 3; a <- a + b; b <- a - b; a <- a - b, qual é o valor final de a?', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('285ad953-e7bb-51a2-ab85-751690d27295', '{"accepted":["3"],"numeric":true,"tolerance":0}'::jsonb, 'a=8 depois da soma; b = 8−3 = 5; a = 8−5 = 3. Os valores de a e b foram trocados.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('3f25f7a0-06a3-51c1-869d-fc5a10f625f7', '4fc1d50a-c836-5ac2-80c1-80a777dba9e1', 'multiple_choice', 'Qual é o melhor nome para uma variável que guarda o salário líquido de um funcionário?', '[{"id":"a","text":"x1"},{"id":"b","text":"a"},{"id":"c","text":"salarioLiquido"},{"id":"d","text":"salário líquido do funcionário"}]'::jsonb, null, 1, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('3f25f7a0-06a3-51c1-869d-fc5a10f625f7', '{"correct":"c"}'::jsonb, 'Nomes descritivos tornam o código legível. Espaços (e muitas vezes acentos) não são permitidos em nomes de variáveis.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('3d58f6ce-0ba5-5293-bcc9-00dc705121da', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'ad2c588b-3e33-5a93-819e-5342b6f872ed', 'Decisões e repetições', null, 2)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('7314d656-61de-5341-8d21-edb54e76ca2e', '3d58f6ce-0ba5-5293-bcc9-00dc705121da', 'decisoes-condicionais', 'Decisões: estruturas condicionais', array['Escrever decisões com se / senão / senão se','Combinar condições com e, ou, não','Identificar e testar casos limite']::text[], array['Variáveis, tipos de dados e operadores']::text[], '## Fazendo o programa escolher

Programas reais decidem o tempo todo: aprovar ou negar um login, aplicar ou não um desconto. A estrutura básica é o **se**:

```
se media >= 7 então
  escreva "Aprovado"
senão se media >= 5 então
  escreva "Recuperação"
senão
  escreva "Reprovado"
fim-se
```

As condições são avaliadas **de cima para baixo**, e apenas o primeiro bloco verdadeiro é executado.

### Operadores relacionais

`=` (igual), `≠` (diferente), `<`, `>`, `<=`, `>=`. Atenção: **comparar** (`x = 5`, pergunta) é diferente de **atribuir** (`x <- 5`, ordem).

### Operadores lógicos

- **e**: verdadeiro só se as duas condições forem verdadeiras.
- **ou**: verdadeiro se ao menos uma for verdadeira.
- **não**: inverte o valor.

| A | B | A e B | A ou B |
|---|---|---|---|
| verdadeiro | verdadeiro | verdadeiro | verdadeiro |
| verdadeiro | falso | falso | verdadeiro |
| falso | verdadeiro | falso | verdadeiro |
| falso | falso | falso | falso |

Use parênteses para deixar a intenção explícita: `(idade >= 18 e temDocumento) ou acompanhado`.

### Casos limite

A maioria dos erros mora nas bordas. Para a regra `aprovado se nota >= 7`, teste 6,9 (não), 7,0 (sim) e 7,1 (sim). Trocar `>=` por `>` muda o resultado exatamente em 7,0 — e é um erro clássico.

### Ordem das condições

Em cadeias de `senão se`, coloque primeiro as condições mais específicas. Se testarmos `nota >= 5` antes de `nota >= 7`, todo aluno com 9 cairia em "Recuperação".', null, 'Regra de uma bilheteria: ingresso custa R$ 40; estudantes e pessoas com 60 anos ou mais pagam metade; crianças de até 5 anos não pagam. Escreva a decisão em pseudocódigo e liste pelo menos cinco casos de teste (inclua 5, 6, 59 e 60 anos).', 'O `se` escolhe caminhos; condições são avaliadas em ordem. Operadores lógicos e/ou/não combinam condições. Teste sempre os casos limite e cuide da ordem das condições.', 15, 1, '[{"title":"Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b9fab130-70aa-590a-8c79-9eaeeea26db4', '7314d656-61de-5341-8d21-edb54e76ca2e', 'multiple_choice', 'Qual é o resultado da expressão não (verdadeiro e falso)?', '[{"id":"a","text":"Verdadeiro"},{"id":"b","text":"Falso"},{"id":"c","text":"Erro de sintaxe"},{"id":"d","text":"Depende dos valores de entrada"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b9fab130-70aa-590a-8c79-9eaeeea26db4', '{"correct":"a"}'::jsonb, '«verdadeiro e falso» é falso; «não falso» é verdadeiro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ed8e2a05-5e13-5b6f-8307-7207fc735e1b', '7314d656-61de-5341-8d21-edb54e76ca2e', 'problem_solving', 'Com nota <- 6,9 e a regra "se nota >= 7: Aprovado; senão se nota >= 5: Recuperação; senão: Reprovado", qual texto será escrito?', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ed8e2a05-5e13-5b6f-8307-7207fc735e1b', '{"accepted":["Recuperação","recuperacao"],"numeric":false,"tolerance":0}'::jsonb, '6,9 não é >= 7, então passa para a segunda condição; 6,9 >= 5 é verdadeiro, logo escreve "Recuperação".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f7b7b4ab-0582-5212-ace5-3b38258889a1', '7314d656-61de-5341-8d21-edb54e76ca2e', 'true_false', 'A expressão (5 > 3) ou (2 > 4) é verdadeira.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f7b7b4ab-0582-5212-ace5-3b38258889a1', '{"correct":true}'::jsonb, 'Com «ou», basta uma parte verdadeira. 5 > 3 é verdadeiro, então o resultado é verdadeiro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('78a9714e-3efa-54c5-8927-5851cfed936b', '7314d656-61de-5341-8d21-edb54e76ca2e', 'matching', 'Associe cada expressão ao seu resultado:', '{"left":[{"id":"1","text":"verdadeiro e falso"},{"id":"2","text":"verdadeiro ou falso"},{"id":"3","text":"não falso"},{"id":"4","text":"falso ou falso"}],"right":[{"id":"c","text":"verdadeiro"},{"id":"d","text":"falso"},{"id":"a","text":"falso"},{"id":"b","text":"verdadeiro"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('78a9714e-3efa-54c5-8927-5851cfed936b', '{"pairs":{"1":"a","2":"b","3":"c","4":"d"}}'::jsonb, '«e» exige as duas verdadeiras; «ou» exige ao menos uma; «não» inverte.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0ef80c36-518e-5498-9ecd-2610b2ebd678', '7314d656-61de-5341-8d21-edb54e76ca2e', 'case_study', 'Descreva em pseudocódigo a regra da bilheteria (ingresso R$ 40; estudantes e 60+ pagam metade; até 5 anos não pagam) e liste pelo menos 3 casos de teste, incluindo um caso limite.', null, '["A regra de gratuidade (até 5 anos) é avaliada antes ou de forma excludente com as demais","A meia-entrada usa ou para estudante e 60+","Há pelo menos 3 casos de teste","Inclui um caso limite (ex.: 5 e 6 anos, ou 59 e 60 anos)"]'::jsonb, 2, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0ef80c36-518e-5498-9ecd-2610b2ebd678', '{"model_answer":"se idade <= 5 então preco <- 0; senão se estudante ou idade >= 60 então preco <- 20; senão preco <- 40. Casos: 5 anos → 0; 6 anos → 40; 59 anos não estudante → 40; 60 anos → 20; 25 anos estudante → 20.","criteria":["A regra de gratuidade (até 5 anos) é avaliada antes ou de forma excludente com as demais","A meia-entrada usa ou para estudante e 60+","Há pelo menos 3 casos de teste","Inclui um caso limite (ex.: 5 e 6 anos, ou 59 e 60 anos)"]}'::jsonb, 'se idade <= 5 então preco <- 0; senão se estudante ou idade >= 60 então preco <- 20; senão preco <- 40. Casos: 5 anos → 0; 6 anos → 40; 59 anos não estudante → 40; 60 anos → 20; 25 anos estudante → 20.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('21d45853-680a-5284-8b35-a714f9744617', '3d58f6ce-0ba5-5293-bcc9-00dc705121da', 'repeticoes', 'Repetições: laços', array['Escolher entre «para» e «enquanto»','Usar contadores e acumuladores','Evitar laços infinitos']::text[], array['Decisões: estruturas condicionais']::text[], '## Repetir sem copiar e colar

Se precisar mostrar os números de 1 a 100, ninguém escreve 100 linhas. Usamos **laços**.

### Laço `para` (quantidade conhecida)

```
soma <- 0
para i de 1 até 5 faça
  soma <- soma + i
fim-para
escreva soma   // 15
```

A variável `i` é o **contador**; `soma` é um **acumulador**: começa em um valor neutro (0 para soma, 1 para produto) e vai acumulando resultados.

### Laço `enquanto` (condição de parada)

Quando não sabemos quantas repetições serão necessárias, usamos a condição:

```
i <- 1
enquanto i <= 10 faça
  escreva i
  i <- i + 3
fim-enquanto
```

A condição é testada **antes de cada volta**. Aqui serão escritos 1, 4, 7 e 10.

### Laço infinito

Acontece quando a condição nunca se torna falsa — normalmente porque esquecemos de atualizar a variável testada:

```
i <- 1
enquanto i <= 3 faça
  escreva i       // faltou i <- i + 1
fim-enquanto
```

### Padrões que você usará sempre

- **Contar** ocorrências: `cont <- cont + 1` dentro de um `se`.
- **Somar**: acumulador iniciado em 0.
- **Multiplicar** (fatorial): acumulador iniciado em 1. Para 5!: `fat <- 1; para i de 1 até 5: fat <- fat * i`, resultando em 120.
- **Repetir até validar**: pedir um dado até que seja válido.

### Teste de mesa de laços

Anote uma linha por volta. Em `soma de 1 a 5`, os valores de soma são 1, 3, 6, 10, 15. Esse registro mostra exatamente onde um erro aparece.', null, 'Escreva um laço que peça a idade ao usuário até receber um valor entre 0 e 120, mostrando "valor inválido" a cada erro. Qual laço você escolheu e por quê? Faça o teste de mesa com as entradas 150, -3 e 28.', '`para` repete uma quantidade conhecida; `enquanto` repete até a condição falhar. Contadores e acumuladores resolvem a maioria dos problemas. Cuide de atualizar a variável da condição para evitar laços infinitos.', 15, 2, '[{"title":"Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)"},{"title":"Cormen, T. H. et al. — Algoritmos: Teoria e Prática (Elsevier)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0decbb5a-b207-5388-90a2-e5e0919ae83e', '21d45853-680a-5284-8b35-a714f9744617', 'problem_solving', 'Qual é o valor final de soma em: soma <- 0; para i de 1 até 5: soma <- soma + i?', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0decbb5a-b207-5388-90a2-e5e0919ae83e', '{"accepted":["15"],"numeric":true,"tolerance":0}'::jsonb, 'O acumulador soma cada valor do contador: 1+2+3+4+5 = 15.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0ffdfa4f-fb05-5176-a9e1-b0a6a4b7d712', '21d45853-680a-5284-8b35-a714f9744617', 'problem_solving', 'Quantos números serão escritos por: i <- 1; enquanto i <= 10: escreva i; i <- i + 3?', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0ffdfa4f-fb05-5176-a9e1-b0a6a4b7d712', '{"accepted":["4"],"numeric":true,"tolerance":0}'::jsonb, 'São escritos 1, 4, 7 e 10; depois i vale 13 e a condição falha.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('021ac83c-1ced-56e6-9bf4-dc73072b1760', '21d45853-680a-5284-8b35-a714f9744617', 'multiple_choice', 'Qual é a causa do laço infinito em: i <- 1; enquanto i <= 3 faça escreva i?', '[{"id":"a","text":"O valor 3 é muito pequeno"},{"id":"b","text":"A variável i nunca é atualizada dentro do laço"},{"id":"c","text":"O laço «enquanto» não aceita números"},{"id":"d","text":"Falta uma condição «senão»"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('021ac83c-1ced-56e6-9bf4-dc73072b1760', '{"correct":"b"}'::jsonb, 'Sem alterar «i», a condição «i <= 3» permanece verdadeira para sempre.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('195fea3c-8865-53f6-9a5c-ffe884844721', '21d45853-680a-5284-8b35-a714f9744617', 'true_false', 'Um acumulador de soma deve ser inicializado (por exemplo, com 0) antes de o laço começar.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('195fea3c-8865-53f6-9a5c-ffe884844721', '{"correct":true}'::jsonb, 'Verdadeiro. Sem valor inicial, a primeira soma operaria sobre um valor indefinido.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2b89da01-35bf-5447-afad-8cc1c951c484', '21d45853-680a-5284-8b35-a714f9744617', 'problem_solving', 'Calcule o fatorial de 5 com fat <- 1; para i de 1 até 5: fat <- fat * i. Qual é o valor final de fat?', null, null, 1, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2b89da01-35bf-5447-afad-8cc1c951c484', '{"accepted":["120"],"numeric":true,"tolerance":0}'::jsonb, 'O acumulador de produto começa em 1 e multiplica 1×1×2×3×4×5 = 120.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('07435033-aa8e-549b-b4ad-44f3f738afac', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'Organizando soluções', 'Funções, listas e busca.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('5c4ec319-3b07-54fa-a360-f08cbdc93381', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', '07435033-aa8e-549b-b4ad-44f3f738afac', 'Funções e listas', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('5492a000-ef90-5d76-b743-5e24640902fd', '5c4ec319-3b07-54fa-a360-f08cbdc93381', 'funcoes-decomposicao', 'Funções e decomposição de problemas', array['Criar funções com parâmetros e retorno','Entender escopo local','Decompor um problema grande em partes menores']::text[], array['Repetições: laços']::text[], '## Dar nome a um pedaço de solução

Uma **função** é um bloco de instruções com nome que pode ser executado quantas vezes quisermos. Ela recebe **parâmetros** (entradas) e pode **retornar** um valor (saída).

```
funcao calcularDesconto(preco, percentual)
  retorne preco - (preco * percentual / 100)
fim-funcao

total <- calcularDesconto(200, 10)   // 180
```

A linha com `calcularDesconto(200, 10)` é a **chamada**. Os valores passados são os **argumentos**.

### Por que usar funções

- **Reuso:** escreva uma vez, use em vários lugares (princípio DRY: não se repita).
- **Legibilidade:** o nome explica a intenção.
- **Testabilidade:** pequenas funções são fáceis de testar sozinhas.
- **Manutenção:** corrigir em um lugar corrige tudo.

### Escopo

Variáveis criadas dentro de uma função existem **somente ali** (escopo local). Isso evita que partes diferentes do programa se atrapalhem. Funções "puras" dependem só dos parâmetros e não alteram nada fora delas — são as mais fáceis de entender.

### Decomposição

Problemas grandes ficam fáceis quando divididos. Um caixa de supermercado pode virar: `lerProduto`, `somarItem`, `calcularTotal`, `aplicarDesconto`, `calcularTroco`, `emitirCupom`. Cada função faz **uma coisa** e tem um nome que diz qual.

### Funções chamando funções

`dobro(dobro(3))`: primeiro calcula-se o interno, `dobro(3) = 6`, depois `dobro(6) = 12`. Entender a ordem de avaliação é essencial para ler código de terceiros.', null, 'Pegue o algoritmo do troco da primeira aula e transforme-o em duas funções: `calcularTroco(preco, pago)` e `formatarMoeda(valor)`. Escreva três chamadas de teste com resultados esperados.', 'Funções nomeiam, reutilizam e isolam lógica. Parâmetros entram, retorno sai e variáveis internas têm escopo local. Decompor problemas em funções pequenas torna a solução legível e testável.', 14, 1, '[{"title":"Forbellone, A. L. V.; Eberspächer, H. F. — Lógica de Programação: a construção de algoritmos e estruturas de dados (Pearson)"},{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6babdd09-7bcf-5272-ac37-c314bb14b8c1', '5492a000-ef90-5d76-b743-5e24640902fd', 'problem_solving', 'Dada funcao dobro(n): retorne n * 2, qual é o resultado de dobro(dobro(3))?', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6babdd09-7bcf-5272-ac37-c314bb14b8c1', '{"accepted":["12"],"numeric":true,"tolerance":0}'::jsonb, 'dobro(3) = 6 e dobro(6) = 12.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7e4d5f94-be1a-5a3f-9d2e-5a3553845341', '5492a000-ef90-5d76-b743-5e24640902fd', 'multiple_choice', 'Qual é um benefício direto de organizar o código em funções?', '[{"id":"a","text":"O programa roda sempre mais rápido"},{"id":"b","text":"Reutilização e isolamento da lógica"},{"id":"c","text":"Não é mais necessário testar"},{"id":"d","text":"Elimina a necessidade de variáveis"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7e4d5f94-be1a-5a3f-9d2e-5a3553845341', '{"correct":"b"}'::jsonb, 'Funções permitem reuso e isolamento, o que facilita manutenção e testes. Não garantem desempenho nem dispensam testes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('aa5f9de1-98ab-5600-b60f-89aaafb499d8', '5492a000-ef90-5d76-b743-5e24640902fd', 'true_false', 'Uma variável criada dentro de uma função normalmente existe apenas dentro dela (escopo local).', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('aa5f9de1-98ab-5600-b60f-89aaafb499d8', '{"correct":true}'::jsonb, 'Verdadeiro. O escopo local evita conflitos de nomes e efeitos colaterais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('4481f5e8-10a3-5e5b-b1b6-a4598700a585', '5492a000-ef90-5d76-b743-5e24640902fd', 'matching', 'Associe o termo à sua definição:', '{"left":[{"id":"1","text":"Parâmetro"},{"id":"2","text":"Retorno"},{"id":"3","text":"Chamada"},{"id":"4","text":"Escopo"}],"right":[{"id":"c","text":"Execução da função com argumentos"},{"id":"d","text":"Região onde uma variável é visível"},{"id":"a","text":"Entrada declarada pela função"},{"id":"b","text":"Valor devolvido a quem chamou"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('4481f5e8-10a3-5e5b-b1b6-a4598700a585', '{"pairs":{"1":"a","2":"b","3":"c","4":"d"}}'::jsonb, 'Parâmetro é a entrada declarada; retorno é a saída; chamada é a execução; escopo define onde o nome vale.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('785992d0-34c8-51fb-b790-c762d9de49b9', '5492a000-ef90-5d76-b743-5e24640902fd', 'case_study', 'Decomponha o sistema de um caixa de supermercado em, no mínimo, cinco funções. Para cada uma, indique parâmetros e o que retorna.', null, '["Lista ao menos cinco funções com nomes descritivos","Cada função tem uma responsabilidade única","Indica parâmetros e retorno de cada uma","As funções se conectam em um fluxo coerente (leitura → total → pagamento)"]'::jsonb, 2, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('785992d0-34c8-51fb-b790-c762d9de49b9', '{"model_answer":"lerProduto(codigo) → produto; somarItem(total, produto) → novo total; aplicarDesconto(total, percentual) → total com desconto; calcularTroco(total, pago) → troco; emitirCupom(itens, total, troco) → texto do cupom.","criteria":["Lista ao menos cinco funções com nomes descritivos","Cada função tem uma responsabilidade única","Indica parâmetros e retorno de cada uma","As funções se conectam em um fluxo coerente (leitura → total → pagamento)"]}'::jsonb, 'lerProduto(codigo) → produto; somarItem(total, produto) → novo total; aplicarDesconto(total, percentual) → total com desconto; calcularTroco(total, pago) → troco; emitirCupom(itens, total, troco) → texto do cupom.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('368ec352-7606-5f17-ac9d-32637d1446d9', '5c4ec319-3b07-54fa-a360-f08cbdc93381', 'listas-e-busca', 'Listas, busca e noção de eficiência', array['Ler e percorrer listas usando índices','Calcular soma, média e maior valor','Implementar busca linear e estimar o custo']::text[], array['Funções e decomposição de problemas']::text[], '## Muitos valores, um nome

Uma **lista** (ou array/vetor) guarda vários valores sob um único nome, acessados por **índice**. Na maioria das linguagens, **o primeiro índice é 0**.

```
notas <- [4, 9, 2, 7]
escreva notas[0]       // 4
escreva notas[3]       // 7
escreva tamanho(notas) // 4
```

Uma lista com 4 elementos tem índices de 0 a 3. Acessar o índice 4 é um erro clássico ("fora dos limites").

### Percorrendo

```
soma <- 0
para i de 0 até tamanho(notas) - 1 faça
  soma <- soma + notas[i]
fim-para
media <- soma / tamanho(notas)
```

### Maior valor

Comece assumindo que o primeiro é o maior e compare com os demais:

```
maior <- notas[0]
para i de 1 até tamanho(notas) - 1 faça
  se notas[i] > maior então maior <- notas[i]
fim-para
```

Para [4, 9, 2, 7]: maior = 4, depois 9, e o 2 e o 7 não alteram. Resultado: 9.

### Busca linear

Percorrer da esquerda para a direita até achar, devolvendo o índice, ou -1 se não achar:

```
funcao buscar(lista, alvo)
  para i de 0 até tamanho(lista) - 1 faça
    se lista[i] = alvo então retorne i
  fim-para
  retorne -1
fim-funcao
```

### Noção de eficiência

No pior caso, a busca linear examina **todos** os elementos: em uma lista com 1.000 itens, até 1.000 comparações. Dobrar a lista dobra o trabalho. Mais adiante você verá estratégias mais rápidas (como a busca binária em listas ordenadas), mas o raciocínio começa aqui: **contar quantas vezes o laço roda**.', null, 'Dada a lista de vendas diárias [120, 80, 150, 90, 200], escreva em pseudocódigo: (a) o total, (b) a média, (c) o maior valor e (d) em que posição (índice) ele está. Faça o teste de mesa completo.', 'Listas guardam vários valores acessados por índice iniciado em 0. Laços percorrem a lista para somar, achar o maior valor e buscar elementos. A busca linear custa até n comparações.', 15, 2, '[{"title":"Cormen, T. H. et al. — Algoritmos: Teoria e Prática (Elsevier)"},{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8d2ab6a4-69d8-5c05-be8a-c76d86dd96d9', '368ec352-7606-5f17-ac9d-32637d1446d9', 'problem_solving', 'Em notas <- [10, 20, 30, 40], com índices começando em 0, qual valor está em notas[2]?', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8d2ab6a4-69d8-5c05-be8a-c76d86dd96d9', '{"accepted":["30"],"numeric":true,"tolerance":0}'::jsonb, 'Índices: 0→10, 1→20, 2→30, 3→40.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d7194f06-c53c-5bb4-9d1a-ae499af6af5f', '368ec352-7606-5f17-ac9d-32637d1446d9', 'problem_solving', 'Qual é o maior valor da lista [4, 9, 2, 7]?', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d7194f06-c53c-5bb4-9d1a-ae499af6af5f', '{"accepted":["9"],"numeric":true,"tolerance":0}'::jsonb, 'Ao percorrer, o maior parte de 4, passa para 9 e não é superado por 2 nem por 7.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c325d219-6b9b-57b6-8fca-00c53dc81de8', '368ec352-7606-5f17-ac9d-32637d1446d9', 'multiple_choice', 'Uma busca linear em uma lista de 1.000 elementos, no pior caso, examina quantos elementos?', '[{"id":"a","text":"10"},{"id":"b","text":"500"},{"id":"c","text":"1.000"},{"id":"d","text":"1.000.000"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c325d219-6b9b-57b6-8fca-00c53dc81de8', '{"correct":"c"}'::jsonb, 'No pior caso o alvo é o último ou não existe, e todos os elementos são examinados.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6385fc22-f059-5966-8027-26f8e3a96f35', '368ec352-7606-5f17-ac9d-32637d1446d9', 'true_false', 'Em uma lista de 5 elementos com índices começando em 0, o último índice válido é 5.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6385fc22-f059-5966-8027-26f8e3a96f35', '{"correct":false}'::jsonb, 'Falso. Os índices vão de 0 a 4; o índice 5 está fora dos limites.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('38dfa889-98c2-5f9a-b9ef-325ff33eb528', '368ec352-7606-5f17-ac9d-32637d1446d9', 'problem_solving', 'Qual é a média da lista [4, 8, 6]?', null, null, 1, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('38dfa889-98c2-5f9a-b9ef-325ff33eb528', '{"accepted":["6"],"numeric":true,"tolerance":0}'::jsonb, 'Soma = 18; 18 / 3 = 6.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('4f89ceeb-7953-5d15-989c-f1634e973ce1', 'c2fb7db5-2791-5b82-a2e1-56d19547dd6d', 'logica-programacao-final', 'Avaliação final — Lógica de programação', 'Avaliação final de Lógica de programação', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual característica torna uma instrução inadequada para um algoritmo?","options_json":[{"id":"a","text":"Ser curta"},{"id":"b","text":"Ser ambígua"},{"id":"c","text":"Usar números"},{"id":"d","text":"Estar em português"}]},{"id":"q2","exercise_type":"problem_solving","question":"Com a <- 7 e b <- 2, qual é o valor de a mod b?","options_json":null},{"id":"q3","exercise_type":"true_false","question":"«se x = 5» compara a variável com 5, enquanto «x <- 5» atribui o valor 5 à variável.","options_json":null},{"id":"q4","exercise_type":"problem_solving","question":"Qual é o valor final de cont em: cont <- 0; para i de 1 até 10: se i mod 2 = 0 então cont <- cont + 1?","options_json":null},{"id":"q5","exercise_type":"multiple_choice","question":"Para repetir um bloco até o usuário digitar \"sair\", sem saber quantas vezes, qual laço é mais adequado?","options_json":[{"id":"a","text":"para, com contador fixo"},{"id":"b","text":"enquanto, com condição de parada"},{"id":"c","text":"Nenhum: é preciso copiar o bloco"},{"id":"d","text":"se / senão"}]},{"id":"q6","exercise_type":"problem_solving","question":"Qual é a soma dos elementos da lista [3, 5, 8]?","options_json":null},{"id":"q7","exercise_type":"matching","question":"Associe o tipo de dado a um exemplo de valor:","options_json":{"left":[{"id":"1","text":"inteiro"},{"id":"2","text":"real"},{"id":"3","text":"texto"},{"id":"4","text":"lógico"}],"right":[{"id":"c","text":"\"Olá\""},{"id":"d","text":"verdadeiro"},{"id":"a","text":"42"},{"id":"b","text":"3,14"}]}}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('4f89ceeb-7953-5d15-989c-f1634e973ce1', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Instruções ambíguas permitem interpretações diferentes e impedem a execução correta."},"q2":{"answer_key":{"accepted":["1"],"numeric":true,"tolerance":0},"explanation":"7 dividido por 2 dá 3 e resto 1."},"q3":{"answer_key":{"correct":true},"explanation":"Comparar e atribuir são operações diferentes."},"q4":{"answer_key":{"accepted":["5"],"numeric":true,"tolerance":0},"explanation":"Os pares de 1 a 10 são 2, 4, 6, 8 e 10: cinco ocorrências."},"q5":{"answer_key":{"correct":"b"},"explanation":"Quando a quantidade de repetições é desconhecida e depende de uma condição, usa-se «enquanto»."},"q6":{"answer_key":{"accepted":["16"],"numeric":true,"tolerance":0},"explanation":"Percorrendo a lista e acumulando: 3 + 5 + 8 = 16."},"q7":{"answer_key":{"pairs":{"1":"a","2":"b","3":"c","4":"d"}},"explanation":"Cada tipo guarda uma natureza de valor: inteiros, reais, sequências de caracteres e verdadeiro/falso."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('8585e9d7-d27b-5321-9255-ce7993f18a96', 'c70ab06d-3a8f-545d-a0ca-d1afb7c14889', 'fundamentos-administracao', 'Fundamentos de administração e como as empresas funcionam', 'Entenda como uma empresa funciona por dentro: áreas, processos, metas, números básicos e trabalho em equipe. Base para quem quer entrar ou crescer no ambiente corporativo.', 'Tipos de empresa e partes interessadas; áreas funcionais; planejamento, metas e indicadores (SMART, KPI); processos e melhoria contínua (PDCA); noções de finanças (receita, custo, despesa, lucro, fluxo de caixa); reuniões, prioridades e trabalho em equipe.', array['Descrever o que uma empresa faz e quem são suas partes interessadas','Reconhecer as principais áreas de uma organização e como se conectam','Definir metas e indicadores claros','Mapear e melhorar um processo com o ciclo PDCA','Diferenciar receita, custo, despesa, lucro e fluxo de caixa']::text[], 'beginner', null, 73, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('259c3760-ee3f-592c-8ec1-6eab6dbaf049', '8585e9d7-d27b-5321-9255-ce7993f18a96', 'A empresa por dentro', 'O que é uma empresa, suas áreas e como definem objetivos.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('e9a6ea50-e7b6-55ff-adce-4328342fccd4', '8585e9d7-d27b-5321-9255-ce7993f18a96', '259c3760-ee3f-592c-8ec1-6eab6dbaf049', 'Empresa, áreas e metas', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('79b788a0-f3c1-5f5a-818b-d7d2bfc88b66', 'e9a6ea50-e7b6-55ff-adce-4328342fccd4', 'o-que-e-uma-empresa', 'O que é uma empresa e para quem ela trabalha', array['Definir empresa e organização','Identificar partes interessadas (stakeholders)','Diferenciar missão, visão e valores']::text[], '{}'::text[], '## Organizações que transformam recursos em valor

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

Esses três textos só têm valor quando aparecem nas decisões do dia a dia: contratar, priorizar projetos, tratar uma reclamação.', '**Padaria de bairro.** Missão: "oferecer pão fresco e atendimento acolhedor todos os dias". Partes interessadas: moradores (clientes), padeiros e balconistas (colaboradores), o dono (sócio), o moinho que vende farinha (fornecedor) e a prefeitura (tributos e alvará).', 'Escolha uma empresa que você conhece (pode ser onde trabalha ou uma marca que consome). Liste cinco partes interessadas e, para cada uma, o que ela espera da empresa. Depois indique um conflito possível entre duas dessas expectativas.', 'Empresa é uma organização que gera valor para clientes e resultado para donos. Suas partes interessadas têm expectativas diferentes, e missão, visão e valores orientam as decisões.', 10, 1, '[{"title":"Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)"},{"title":"Sebrae — Conteúdos gratuitos sobre gestão de pequenos negócios","url":"https://www.sebrae.com.br"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b4d95390-e0e3-5140-a705-15cd7e1e62d3', '79b788a0-f3c1-5f5a-818b-d7d2bfc88b66', 'multiple_choice', 'Quem são os "stakeholders" de uma empresa?', '[{"id":"a","text":"Apenas os sócios"},{"id":"b","text":"Somente os clientes"},{"id":"c","text":"Todos que influenciam ou são influenciados pelo negócio"},{"id":"d","text":"Apenas os funcionários"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b4d95390-e0e3-5140-a705-15cd7e1e62d3', '{"correct":"c"}'::jsonb, 'Stakeholders são as partes interessadas em sentido amplo: clientes, colaboradores, sócios, fornecedores, governo e sociedade.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b5d4e860-7b2f-5342-90dc-6508bae00d48', '79b788a0-f3c1-5f5a-818b-d7d2bfc88b66', 'true_false', 'Missão, visão e valores só precisam existir em um quadro na parede; não precisam influenciar decisões.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b5d4e860-7b2f-5342-90dc-6508bae00d48', '{"correct":false}'::jsonb, 'Falso. Esses textos só têm valor quando orientam decisões reais, como quem contratar e o que priorizar.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0440bb02-4992-5fc6-b7a5-f7810a76a781', '79b788a0-f3c1-5f5a-818b-d7d2bfc88b66', 'matching', 'Associe cada conceito à sua definição:', '{"left":[{"id":"1","text":"Missão"},{"id":"2","text":"Visão"},{"id":"3","text":"Valores"}],"right":[{"id":"b","text":"Onde a empresa quer chegar no futuro"},{"id":"c","text":"Princípios que orientam decisões e comportamentos"},{"id":"a","text":"Por que a empresa existe e o que faz hoje"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0440bb02-4992-5fc6-b7a5-f7810a76a781', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Missão olha para o presente, visão para o futuro e valores para o jeito de agir.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('3549e183-b47b-5fc2-b5db-d5f5ef8b932e', '79b788a0-f3c1-5f5a-818b-d7d2bfc88b66', 'open_response', 'Descreva uma situação em que os interesses de duas partes interessadas de uma empresa entram em conflito e como você equilibraria.', null, '["Identifica corretamente as duas partes interessadas","Explica o conflito de interesses com clareza","Propõe uma solução que considera ambos os lados","Justifica a escolha com um critério (ex.: sustentabilidade do negócio)"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('3549e183-b47b-5fc2-b5db-d5f5ef8b932e', '{"model_answer":"Exemplo: clientes querem preço baixo e fornecedores querem preço alto. Uma saída é negociar contratos de longo prazo com volume garantido, reduzindo custo para a empresa sem espremer o fornecedor, e repassar parte do ganho ao cliente.","criteria":["Identifica corretamente as duas partes interessadas","Explica o conflito de interesses com clareza","Propõe uma solução que considera ambos os lados","Justifica a escolha com um critério (ex.: sustentabilidade do negócio)"]}'::jsonb, 'Exemplo: clientes querem preço baixo e fornecedores querem preço alto. Uma saída é negociar contratos de longo prazo com volume garantido, reduzindo custo para a empresa sem espremer o fornecedor, e repassar parte do ganho ao cliente.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('690cdc17-8d69-54b2-a8ee-1c4145d2de1d', 'e9a6ea50-e7b6-55ff-adce-4328342fccd4', 'areas-funcionais', 'As áreas de uma empresa e como se conectam', array['Descrever o papel de comercial, marketing, operações, financeiro, RH e TI','Explicar por que as áreas dependem umas das outras','Reconhecer o fluxo de um pedido entre áreas']::text[], '{}'::text[], '## Divisão do trabalho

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

O **organograma** mostra a hierarquia e quem se reporta a quem. Empresas pequenas têm poucas camadas; grandes têm diretorias, gerências e coordenações. Entender o organograma ajuda a saber **a quem recorrer** e **quem decide** cada assunto.', null, 'Desenhe o caminho de um pedido (por exemplo, uma compra online) do momento em que o cliente clica em "comprar" até receber o produto, indicando que área age em cada etapa. Marque onde um atraso de uma área afeta outra.', 'As áreas funcionais (comercial, marketing, operações, financeiro, RH, TI, jurídico) dividem o trabalho, mas dependem umas das outras. O organograma mostra hierarquia e ajuda a saber quem decide o quê.', 12, 2, '[{"title":"Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b26bd4d7-8986-50f3-8efd-59695c6ca8cc', '690cdc17-8d69-54b2-a8ee-1c4145d2de1d', 'multiple_choice', 'Qual área é responsável principalmente por controlar contas a pagar, contas a receber e fluxo de caixa?', '[{"id":"a","text":"Marketing"},{"id":"b","text":"Financeiro"},{"id":"c","text":"Recursos Humanos"},{"id":"d","text":"Logística"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b26bd4d7-8986-50f3-8efd-59695c6ca8cc', '{"correct":"b"}'::jsonb, 'O financeiro cuida do dinheiro da empresa: contas a pagar e receber, caixa e orçamento.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2a10a905-f198-5671-b2bb-5586336adf93', '690cdc17-8d69-54b2-a8ee-1c4145d2de1d', 'matching', 'Associe cada área à sua função principal:', '{"left":[{"id":"1","text":"Marketing"},{"id":"2","text":"RH"},{"id":"3","text":"Operações"}],"right":[{"id":"b","text":"Recrutar, desenvolver e remunerar pessoas"},{"id":"c","text":"Produzir e entregar o que foi vendido"},{"id":"a","text":"Entender o mercado e gerar interesse pela marca"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2a10a905-f198-5671-b2bb-5586336adf93', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cada área tem uma função central, mas todas trabalham de forma conectada.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d947ffb4-b9b8-5d23-a4f3-c39052c71b6c', '690cdc17-8d69-54b2-a8ee-1c4145d2de1d', 'true_false', 'Quando vendas promete um prazo sem consultar a logística, o risco de descumprir o prazo aumenta.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d947ffb4-b9b8-5d23-a4f3-c39052c71b6c', '{"correct":true}'::jsonb, 'Verdadeiro. Esse é o problema dos silos: falta de integração gera promessas que a operação não consegue entregar.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c3fb9f27-94ba-5292-9a02-516df81665cb', '690cdc17-8d69-54b2-a8ee-1c4145d2de1d', 'problem_solving', 'Como se chama o diagrama que mostra a hierarquia e quem se reporta a quem na empresa?', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c3fb9f27-94ba-5292-9a02-516df81665cb', '{"accepted":["organograma"],"numeric":false,"tolerance":0}'::jsonb, 'O organograma representa a estrutura hierárquica da organização.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('4480904e-264b-5184-84f8-e02c71ed7791', 'e9a6ea50-e7b6-55ff-adce-4328342fccd4', 'metas-e-indicadores', 'Metas SMART e indicadores (KPIs)', array['Escrever uma meta no formato SMART','Diferenciar indicador de resultado e de processo','Calcular indicadores simples (taxa de conversão, ticket médio)']::text[], array['O que é uma empresa e para quem ela trabalha']::text[], '## O que não se mede não se gerencia (bem)

Uma **meta** é um resultado que se quer atingir em um prazo. Um **indicador** (ou **KPI**, *Key Performance Indicator*) é o número usado para acompanhar se estamos chegando lá.

### Meta SMART

Uma boa meta é:

- **S**pecific (específica): diz exatamente o que se quer.
- **M**easurable (mensurável): tem número.
- **A**chievable (atingível): é desafiadora, mas possível.
- **R**elevant (relevante): conecta-se a um objetivo maior.
- **T**ime-bound (com prazo): tem data para acabar.

Ruim: `vender mais`. Bom: `aumentar as vendas mensais de 200 para 240 unidades até 31 de março`.

### Indicadores comuns

- **Taxa de conversão** = pedidos ÷ visitantes (ou propostas) × 100.
- **Ticket médio** = faturamento ÷ número de pedidos.
- **Taxa de cancelamento (churn)** = clientes perdidos ÷ clientes no início do período × 100.
- **Prazo médio de entrega** = soma dos prazos ÷ número de entregas.

### Resultado versus processo

Indicadores de **resultado** (faturamento, lucro) mostram o que já aconteceu. Indicadores de **processo** (número de visitas a clientes, tempo de resposta) mostram o que fazemos para chegar lá e permitem corrigir a rota **antes** de o resultado aparecer.

Cuidado: indicador mal escolhido gera comportamento ruim. Se só se mede "quantidade de chamados fechados", a equipe pode fechar rápido sem resolver de fato.', 'Uma loja online recebeu **5.000 visitas** e **150 pedidos**, faturando **R$ 15.000**. Taxa de conversão: 150 ÷ 5.000 = 3%. Ticket médio: 15.000 ÷ 150 = R$ 100.', 'Pegue uma meta pessoal ou profissional vaga (por exemplo, "melhorar meu inglês") e reescreva-a no formato SMART. Em seguida, defina um indicador de processo e um de resultado para acompanhá-la.', 'Metas SMART são específicas, mensuráveis, atingíveis, relevantes e com prazo. Indicadores de resultado mostram o que aconteceu; os de processo mostram o que fazer para chegar lá.', 14, 3, '[{"title":"Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)"},{"title":"Sebrae — Conteúdos gratuitos sobre gestão de pequenos negócios","url":"https://www.sebrae.com.br"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('22b83ebe-3500-50cc-bcad-4e9064c4e69c', '4480904e-264b-5184-84f8-e02c71ed7791', 'problem_solving', 'Uma loja teve 5.000 visitas e 150 pedidos. Qual a taxa de conversão em %? (digite só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('22b83ebe-3500-50cc-bcad-4e9064c4e69c', '{"accepted":["3"],"numeric":true,"tolerance":0.01}'::jsonb, 'Taxa de conversão = 150 ÷ 5.000 × 100 = 3%.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a72046c5-a9fa-5978-a667-802cbfe36b90', '4480904e-264b-5184-84f8-e02c71ed7791', 'problem_solving', 'A loja faturou R$ 15.000 com 150 pedidos. Qual o ticket médio em reais? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a72046c5-a9fa-5978-a667-802cbfe36b90', '{"accepted":["100"],"numeric":true,"tolerance":0.01}'::jsonb, 'Ticket médio = faturamento ÷ número de pedidos = 15.000 ÷ 150 = 100.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b1ae437c-725c-5372-9cbd-e95860ec2777', '4480904e-264b-5184-84f8-e02c71ed7791', 'multiple_choice', 'Qual das metas abaixo está no formato SMART?', '[{"id":"a","text":"Vender mais neste ano"},{"id":"b","text":"Aumentar as vendas de 200 para 240 unidades por mês até 31 de março"},{"id":"c","text":"Ser a melhor loja da cidade"},{"id":"d","text":"Melhorar o atendimento"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b1ae437c-725c-5372-9cbd-e95860ec2777', '{"correct":"b"}'::jsonb, 'Só a segunda é específica, mensurável e tem prazo. As demais são vagas e não permitem saber se foram atingidas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('832aac6e-7771-5f39-9aff-b553c74bacce', '4480904e-264b-5184-84f8-e02c71ed7791', 'true_false', 'Indicadores de processo permitem corrigir a rota antes de o resultado final aparecer.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('832aac6e-7771-5f39-9aff-b553c74bacce', '{"correct":true}'::jsonb, 'Verdadeiro. Acompanhar o que se faz (visitas, tempo de resposta) antecipa problemas que o resultado só mostraria tarde demais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('2dbbb527-71bd-5bc8-9aca-1897c0ea07e4', '8585e9d7-d27b-5321-9255-ce7993f18a96', 'Gestão no dia a dia', 'Processos, números básicos e trabalho em equipe.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('b8164111-fb76-54ed-af1f-ca72fec0457f', '8585e9d7-d27b-5321-9255-ce7993f18a96', '2dbbb527-71bd-5bc8-9aca-1897c0ea07e4', 'Processos, finanças e equipes', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('469677bc-ee9a-58c3-9493-dddc8bc7eeb6', 'b8164111-fb76-54ed-af1f-ca72fec0457f', 'processos-e-pdca', 'Processos e melhoria contínua com PDCA', array['Definir processo e fluxograma','Aplicar as quatro etapas do PDCA','Identificar gargalos e desperdícios simples']::text[], '{}'::text[], '## Processo: o caminho que o trabalho percorre

Um **processo** é um conjunto de atividades ligadas que transformam uma entrada em uma saída de valor: um pedido de compra vira uma entrega, um currículo vira uma contratação. Documentar o processo, com um **fluxograma** (símbolos e setas que mostram as etapas e decisões), torna o trabalho **repetível**, treinável e melhorável.

### Gargalos e desperdícios

O **gargalo** é a etapa mais lenta; ela limita a capacidade de todo o processo. Melhorar uma etapa que não é o gargalo não aumenta a produção. Desperdícios comuns: esperas, retrabalho, movimentação desnecessária, aprovações redundantes e excesso de produção.

### Ciclo PDCA

O PDCA é um método simples e poderoso de melhoria contínua:

1. **Plan (planejar):** identifique o problema, meça a situação atual e defina meta e plano.
2. **Do (executar):** aplique o plano, de preferência em pequena escala (piloto).
3. **Check (verificar):** compare os resultados com a meta.
4. **Act (agir):** se funcionou, padronize; se não, ajuste e recomece o ciclo.

A força do PDCA está em **testar antes de generalizar** e em **medir** o efeito. É um ciclo: ao padronizar, já se enxerga a próxima melhoria.', null, 'Escolha um processo do seu trabalho ou da sua casa que costuma dar retrabalho (por exemplo, organização de documentos). Desenhe o fluxo atual, aponte o gargalo e descreva um PDCA completo para melhorá-lo, com meta numérica.', 'Processos documentados ficam repetíveis e melhoráveis. O gargalo limita o conjunto. O PDCA (planejar, executar, verificar, agir) é o ciclo para melhorar continuamente com testes e medição.', 12, 1, '[{"title":"Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b057fec9-f35a-510d-851b-055e2965b974', '469677bc-ee9a-58c3-9493-dddc8bc7eeb6', 'matching', 'Associe cada etapa do PDCA ao que ela faz:', '{"left":[{"id":"1","text":"Plan"},{"id":"2","text":"Do"},{"id":"3","text":"Check"},{"id":"4","text":"Act"}],"right":[{"id":"c","text":"Comparar os resultados com a meta"},{"id":"d","text":"Padronizar o que funcionou ou ajustar o plano"},{"id":"a","text":"Definir problema, meta e plano"},{"id":"b","text":"Aplicar o plano, de preferência em pequena escala"}]}'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b057fec9-f35a-510d-851b-055e2965b974', '{"pairs":{"1":"a","2":"b","3":"c","4":"d"}}'::jsonb, 'O PDCA é um ciclo contínuo: planejar, executar, verificar e agir.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b6155f36-5fc3-5ad3-a674-6e8504567a29', '469677bc-ee9a-58c3-9493-dddc8bc7eeb6', 'multiple_choice', 'Em um processo com três etapas, a mais lenta é a etapa B. Qual ação tende a aumentar mais a capacidade total?', '[{"id":"a","text":"Acelerar a etapa A"},{"id":"b","text":"Acelerar a etapa C"},{"id":"c","text":"Aumentar a capacidade da etapa B (o gargalo)"},{"id":"d","text":"Criar um relatório sobre o processo"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b6155f36-5fc3-5ad3-a674-6e8504567a29', '{"correct":"c"}'::jsonb, 'A capacidade do processo é limitada pelo gargalo. Melhorar etapas que não são o gargalo não aumenta a produção total.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ba57ef62-6600-5929-933e-2b80dd0ce7f9', '469677bc-ee9a-58c3-9493-dddc8bc7eeb6', 'true_false', 'No PDCA, o ideal é aplicar a mudança imediatamente em toda a empresa, sem testar.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ba57ef62-6600-5929-933e-2b80dd0ce7f9', '{"correct":false}'::jsonb, 'Falso. A etapa Do recomenda executar em pequena escala (piloto) para verificar o efeito antes de padronizar.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('c1b75e80-2a48-5b9d-8f49-b6f9237a1731', 'b8164111-fb76-54ed-af1f-ca72fec0457f', 'financas-basicas-empresa', 'Finanças básicas: receita, custo, despesa e lucro', array['Diferenciar receita, custo, despesa e lucro','Calcular margem de lucro','Explicar a diferença entre lucro e caixa']::text[], '{}'::text[], '## Os números que mantêm a empresa viva

- **Receita:** dinheiro que a empresa ganha com as vendas.
- **Custos:** gastos diretamente ligados a produzir o que se vende (matéria-prima, mão de obra da produção, embalagem). Variam com o volume.
- **Despesas:** gastos para manter a empresa funcionando (aluguel, salários administrativos, internet, marketing).
- **Lucro** = receita − custos − despesas (antes de considerar tributos sobre o lucro, que dependem do regime da empresa).

### Margem

**Margem de lucro** = lucro ÷ receita × 100. Mostra quanto sobra de cada R$ 100 vendidos. Duas empresas com o mesmo lucro podem ter situações muito diferentes se uma precisou vender muito mais para chegar lá.

### Lucro não é caixa

**Fluxo de caixa** é a entrada e saída real de dinheiro ao longo do tempo. Uma empresa pode ter lucro no papel e ficar sem dinheiro: vendeu a prazo (receberá em 60 dias) mas precisa pagar fornecedores e salários em 30. Muitas empresas lucrativas quebram por **falta de caixa**.

### Ponto de equilíbrio

É o volume de vendas em que a receita cobre exatamente custos e despesas: lucro zero. Fórmula básica: despesas fixas ÷ margem de contribuição unitária (preço − custo variável por unidade).', 'Uma doceria vendeu R$ 10.000 no mês. Teve custos (ingredientes e embalagens) de R$ 4.000 e despesas (aluguel, luz, salário) de R$ 4.500. Lucro: 10.000 − 4.000 − 4.500 = R$ 1.500. Margem: 1.500 ÷ 10.000 = 15%.', 'Liste as receitas, custos e despesas de um pequeno negócio imaginário (ou do seu orçamento familiar como "empresa"). Calcule o lucro do mês e a margem. Depois simule: se uma venda grande for recebida só no mês seguinte, o caixa continua positivo?', 'Lucro = receita − custos − despesas; a margem mostra o lucro por R$ 100 vendidos. Lucro não é caixa: o prazo de receber e pagar pode deixar uma empresa lucrativa sem dinheiro.', 15, 2, '[{"title":"Sebrae — Conteúdos gratuitos sobre gestão de pequenos negócios","url":"https://www.sebrae.com.br"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('37e4b2d7-8c39-5867-8dd8-f38dedcb907d', 'c1b75e80-2a48-5b9d-8f49-b6f9237a1731', 'problem_solving', 'Receita de R$ 10.000, custos de R$ 4.000 e despesas de R$ 4.500. Qual é o lucro em reais? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('37e4b2d7-8c39-5867-8dd8-f38dedcb907d', '{"accepted":["1500"],"numeric":true,"tolerance":0.01}'::jsonb, 'Lucro = 10.000 − 4.000 − 4.500 = 1.500.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('dc29ad1b-f16d-5436-a9fd-c4296c95a683', 'c1b75e80-2a48-5b9d-8f49-b6f9237a1731', 'problem_solving', 'Com lucro de R$ 1.500 sobre receita de R$ 10.000, qual a margem de lucro em %? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('dc29ad1b-f16d-5436-a9fd-c4296c95a683', '{"accepted":["15"],"numeric":true,"tolerance":0.01}'::jsonb, 'Margem = 1.500 ÷ 10.000 × 100 = 15%.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ccf86173-c23c-5af0-bdb5-30fb500893a1', 'c1b75e80-2a48-5b9d-8f49-b6f9237a1731', 'multiple_choice', 'Por que uma empresa lucrativa pode quebrar?', '[{"id":"a","text":"Porque o lucro nunca é real"},{"id":"b","text":"Por falta de caixa: recebe depois do que precisa pagar"},{"id":"c","text":"Porque lucro e receita são a mesma coisa"},{"id":"d","text":"Porque o governo cobra tributo sobre o caixa"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ccf86173-c23c-5af0-bdb5-30fb500893a1', '{"correct":"b"}'::jsonb, 'Lucro é diferente de caixa. Se as entradas chegam depois das saídas, a empresa pode não ter dinheiro para pagar as contas no vencimento.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('96300b28-4255-53ae-9656-9a5f0e131b03', 'c1b75e80-2a48-5b9d-8f49-b6f9237a1731', 'true_false', 'Aluguel e salários administrativos são exemplos clássicos de despesas.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('96300b28-4255-53ae-9656-9a5f0e131b03', '{"correct":true}'::jsonb, 'Verdadeiro. Despesas mantêm a empresa funcionando e não variam diretamente com cada unidade produzida.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('bbe6def7-1b71-5764-aa4b-4e2223a29110', 'b8164111-fb76-54ed-af1f-ca72fec0457f', 'equipes-e-reunioes', 'Trabalho em equipe, prioridades e reuniões que funcionam', array['Distinguir urgente de importante','Conduzir uma reunião com pauta, decisões e responsáveis','Registrar encaminhamentos de forma objetiva']::text[], '{}'::text[], '## Trabalho em equipe é combinar expectativas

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
- Se o assunto pode ser resolvido por mensagem, **não marque reunião**.', null, 'Pegue a sua lista de tarefas da semana e distribua nos quatro quadrantes da Matriz de Eisenhower. Escolha duas tarefas do quadrante 2 e agende horários na agenda ainda hoje.', 'Equipes funcionam com expectativas claras: o quê, quem e quando. A Matriz de Eisenhower ajuda a priorizar e reuniões precisam de pauta, tempo definido e registro de responsáveis e prazos.', 10, 3, '[{"title":"Chiavenato, I. — Introdução à Teoria Geral da Administração (Atlas/Barueri: Manole)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('395af456-37bf-5eb6-a865-02b890560665', 'bbe6def7-1b71-5764-aa4b-4e2223a29110', 'multiple_choice', 'Na Matriz de Eisenhower, onde ficam tarefas importantes mas não urgentes, como planejamento e aprendizado?', '[{"id":"a","text":"Quadrante 1: fazer agora"},{"id":"b","text":"Quadrante 2: agendar"},{"id":"c","text":"Quadrante 3: delegar"},{"id":"d","text":"Quadrante 4: eliminar"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('395af456-37bf-5eb6-a865-02b890560665', '{"correct":"b"}'::jsonb, 'Tarefas importantes e não urgentes devem ser agendadas; é nelas que está o crescimento de longo prazo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('332a1eb8-3e85-5f3e-98ea-71d1918e28c7', 'bbe6def7-1b71-5764-aa4b-4e2223a29110', 'true_false', 'Ao final de uma reunião, é boa prática registrar decisões, responsáveis e prazos.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('332a1eb8-3e85-5f3e-98ea-71d1918e28c7', '{"correct":true}'::jsonb, 'Verdadeiro. Sem registro, as decisões se perdem e ninguém sabe quem fará o quê até quando.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d57ee3f8-53b1-59f7-8df1-bdc5cae888c5', 'bbe6def7-1b71-5764-aa4b-4e2223a29110', 'open_response', 'Descreva como você conduziria uma reunião de 30 minutos para decidir o cronograma de um projeto com 5 pessoas.', null, '["Define o objetivo e envia pauta antes","Controla o tempo de cada item","Garante que todos possam opinar","Encerra registrando decisões, responsáveis e prazos"]'::jsonb, 2, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d57ee3f8-53b1-59f7-8df1-bdc5cae888c5', '{"model_answer":"Enviaria a pauta com o objetivo na véspera, abriria lembrando a decisão a tomar, daria 5 minutos por tópico, colheria opiniões de todos, decidiria e fecharia com uma ata curta no formato O quê — Quem — Até quando.","criteria":["Define o objetivo e envia pauta antes","Controla o tempo de cada item","Garante que todos possam opinar","Encerra registrando decisões, responsáveis e prazos"]}'::jsonb, 'Enviaria a pauta com o objetivo na véspera, abriria lembrando a decisão a tomar, daria 5 minutos por tópico, colheria opiniões de todos, decidiria e fecharia com uma ata curta no formato O quê — Quem — Até quando.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('254b3c99-820d-5d64-8f58-dc6ff07622ce', '8585e9d7-d27b-5321-9255-ce7993f18a96', 'avaliacao-fundamentos-administracao', 'Avaliação final — Fundamentos de administração', 'Avaliação final de Fundamentos de administração e como as empresas funcionam', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual alternativa descreve melhor os stakeholders de uma empresa?","options_json":[{"id":"a","text":"Somente os donos da empresa"},{"id":"b","text":"Todos que influenciam ou são influenciados pelo negócio, como clientes, equipe, fornecedores e sociedade"},{"id":"c","text":"Apenas os concorrentes"},{"id":"d","text":"Somente quem trabalha no departamento financeiro"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Uma meta bem formulada no padrão SMART é:","options_json":[{"id":"a","text":"Aumentar as vendas"},{"id":"b","text":"Reduzir o prazo médio de entrega de 5 para 3 dias até 30 de junho"},{"id":"c","text":"Ser mais eficiente"},{"id":"d","text":"Melhorar o clima"}]},{"id":"q3","exercise_type":"problem_solving","question":"Uma empresa teve 2.000 visitas ao site e 80 pedidos. Qual a taxa de conversão em %? (só o número)","options_json":null},{"id":"q4","exercise_type":"problem_solving","question":"Receita de R$ 20.000, custos de R$ 8.000 e despesas de R$ 7.000. Qual o lucro? (só o número)","options_json":null},{"id":"q5","exercise_type":"true_false","question":"Uma empresa com lucro positivo nunca pode ficar sem caixa.","options_json":null},{"id":"q6","exercise_type":"matching","question":"Associe a área à função:","options_json":{"left":[{"id":"1","text":"Comercial"},{"id":"2","text":"Financeiro"},{"id":"3","text":"TI"}],"right":[{"id":"b","text":"Controlar caixa, contas a pagar e receber"},{"id":"c","text":"Manter sistemas, dados e segurança"},{"id":"a","text":"Conquistar clientes e fechar vendas"}]}},{"id":"q7","exercise_type":"multiple_choice","question":"O ciclo PDCA tem as etapas:","options_json":[{"id":"a","text":"Pensar, Decidir, Comunicar, Agir"},{"id":"b","text":"Planejar, Executar, Verificar, Agir"},{"id":"c","text":"Prever, Delegar, Controlar, Avaliar"},{"id":"d","text":"Priorizar, Dividir, Concluir, Arquivar"}]}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('254b3c99-820d-5d64-8f58-dc6ff07622ce', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Stakeholders são as partes interessadas em sentido amplo, não apenas os sócios."},"q2":{"answer_key":{"correct":"b"},"explanation":"A segunda é específica, mensurável e tem prazo. As outras são vagas."},"q3":{"answer_key":{"accepted":["4"],"numeric":true,"tolerance":0.01},"explanation":"80 ÷ 2.000 × 100 = 4%."},"q4":{"answer_key":{"accepted":["5000"],"numeric":true,"tolerance":0.01},"explanation":"20.000 − 8.000 − 7.000 = 5.000."},"q5":{"answer_key":{"correct":false},"explanation":"Falso. Se recebe a prazo e paga antes, pode faltar caixa mesmo com lucro."},"q6":{"answer_key":{"pairs":{"1":"a","2":"b","3":"c"}},"explanation":"Cada área tem uma função distinta, mas as três dependem uma da outra no dia a dia."},"q7":{"answer_key":{"correct":"b"},"explanation":"PDCA: Plan (planejar), Do (executar), Check (verificar), Act (agir)."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'c70ab06d-3a8f-545d-a0ca-d1afb7c14889', 'excel-para-o-trabalho', 'Excel para o trabalho', 'Planilhas do jeito que o mercado usa: referências, funções essenciais, lógica com SE, busca de dados, somas condicionais, tabelas dinâmicas e gráficos para relatórios claros.', 'Células, intervalos e referências relativas e absolutas; funções SOMA, MÉDIA, MÍNIMO, MÁXIMO, CONT.NÚM; função SE com E e OU; PROCV e PROCX; CONT.SE, SOMASE e SOMASES; tabelas dinâmicas; gráficos e boas práticas de apresentação. As fórmulas usam a sintaxe do Excel em português, com ponto e vírgula como separador.', array['Escrever fórmulas e entender referências relativas, absolutas e mistas','Usar as funções essenciais de resumo e contagem','Tomar decisões em planilhas com SE, E e OU','Buscar informações em tabelas com PROCV/PROCX','Resumir dados com tabelas dinâmicas e comunicá-los em gráficos']::text[], 'beginner', null, 79, 2, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('a81759fc-1967-556e-9da6-be29f93886be', '70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'Fundamentos de planilhas', 'Fórmulas, referências e funções básicas.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('0a09fe49-eeed-5eb1-b788-8a49fde43fc1', '70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'a81759fc-1967-556e-9da6-be29f93886be', 'Fórmulas e funções', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('ecf300a1-3e02-5eae-95c4-54e25bd6298b', '0a09fe49-eeed-5eb1-b788-8a49fde43fc1', 'excel-formulas-referencias', 'Fórmulas e referências de célula', array['Escrever fórmulas começando com o sinal de igual','Distinguir referência relativa, absoluta e mista','Copiar fórmulas sem quebrar os cálculos']::text[], '{}'::text[], '## A planilha é uma grade de células

Uma planilha é formada por **colunas** (A, B, C…) e **linhas** (1, 2, 3…). O cruzamento é uma **célula**, com endereço como **B3**. Um grupo de células é um **intervalo**: `B2:B10` vai da B2 até a B10.

### Fórmulas

Toda fórmula começa com o sinal de **igual**. Operadores: `+` soma, `-` subtração, `*` multiplicação, `/` divisão e `^` potência. O Excel respeita a precedência: primeiro potência, depois multiplicação e divisão, por fim soma e subtração; parênteses mudam a ordem.

```
=B2*C2          // multiplica quantidade por preço
=(B2+B3)/2      // média simples de duas células
```

O grande poder é que a fórmula **referencia células**: quando o valor de B2 muda, o resultado muda sozinho.

### Referências relativas, absolutas e mistas

- **Relativa** (B2): ao copiar a fórmula para baixo ou para o lado, a referência se ajusta.
- **Absoluta** (**$B$2**): o cifrão trava coluna e linha; não muda ao copiar.
- **Mista** (**B$2** ou **$B2**): trava só a linha ou só a coluna.

Exemplo clássico: calcular o preço com imposto em uma coluna, com a alíquota guardada em uma única célula, digamos **F1**. A fórmula de B2 deve ser `=B2*(1+$F$1)`: ao copiar para baixo, B2 vira B3, B4…, mas **$F$1** permanece. O atalho **F4** alterna entre os tipos de referência.', null, 'Crie uma planilha com 5 produtos, quantidade e preço. Em uma célula separada guarde um desconto de 10%. Calcule o total de cada linha com desconto usando referência absoluta e confira, copiando a fórmula para baixo, se todos os resultados estão corretos.', 'Fórmulas começam com `=` e usam endereços de célula. Referências relativas se ajustam ao copiar; absolutas ($B$2) ficam fixas; mistas travam só linha ou coluna.', 14, 1, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"},{"title":"Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('197ea73e-dc66-5b5b-a434-9519c31db549', 'ecf300a1-3e02-5eae-95c4-54e25bd6298b', 'multiple_choice', 'Para que a referência à alíquota na célula F1 NÃO mude ao copiar a fórmula para baixo, você deve escrevê-la como:', '[{"id":"a","text":"F1"},{"id":"b","text":"$F$1"},{"id":"c","text":"F$1:F1"},{"id":"d","text":"=F1"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('197ea73e-dc66-5b5b-a434-9519c31db549', '{"correct":"b"}'::jsonb, 'O cifrão antes da coluna e da linha ($F$1) trava a referência por completo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('192b1240-0459-5bdd-9bd3-0536ba473e42', 'ecf300a1-3e02-5eae-95c4-54e25bd6298b', 'problem_solving', 'Qual o resultado da fórmula «=2+3*4»? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('192b1240-0459-5bdd-9bd3-0536ba473e42', '{"accepted":["14"],"numeric":true,"tolerance":0}'::jsonb, 'Multiplicação antes da soma: 3*4 = 12; 12 + 2 = 14.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('df04958c-ceda-58ae-9022-c8f92a066243', 'ecf300a1-3e02-5eae-95c4-54e25bd6298b', 'problem_solving', 'Qual o resultado de «=(2+3)*4»? (só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('df04958c-ceda-58ae-9022-c8f92a066243', '{"accepted":["20"],"numeric":true,"tolerance":0}'::jsonb, 'Os parênteses forçam a soma primeiro: 5*4 = 20.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9a4447b9-5bbf-52c3-9713-98c44b771612', 'ecf300a1-3e02-5eae-95c4-54e25bd6298b', 'true_false', 'Toda fórmula no Excel começa com o sinal de igual.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9a4447b9-5bbf-52c3-9713-98c44b771612', '{"correct":true}'::jsonb, 'Verdadeiro. Sem o «=», o Excel trata o conteúdo como texto.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('805e9425-117f-53de-a817-4d6b1aa5a87b', '0a09fe49-eeed-5eb1-b788-8a49fde43fc1', 'excel-funcoes-essenciais', 'Funções essenciais: SOMA, MÉDIA, MÍNIMO, MÁXIMO e contagens', array['Usar SOMA, MÉDIA, MÍNIMO e MÁXIMO em intervalos','Contar células com CONT.NÚM, CONT.VALORES e CONT.SE','Evitar erros comuns com texto e células vazias']::text[], array['Fórmulas e referências de célula']::text[], '## Funções: fórmulas prontas

Uma **função** executa um cálculo padronizado. Ela tem um nome e argumentos entre parênteses, separados por **ponto e vírgula** no Excel em português.

```
=SOMA(B2:B10)
=MÉDIA(B2:B10)
=MÍNIMO(B2:B10)
=MÁXIMO(B2:B10)
=CONT.NÚM(B2:B10)
=CONT.VALORES(A2:A10)
=CONT.SE(C2:C10;"Pago")
```

- **SOMA** adiciona os números do intervalo.
- **MÉDIA** calcula a média aritmética. **Ignora** células vazias e texto; um zero digitado, porém, entra no cálculo.
- **MÍNIMO** e **MÁXIMO** retornam o menor e o maior valor.
- **CONT.NÚM** conta quantas células têm **números**; **CONT.VALORES** conta quantas **não estão vazias**.
- **CONT.SE** conta células que atendem a um critério.

### Boas práticas

- Selecione o intervalo inteiro, sem deixar linhas de fora quando novos dados chegarem; uma **Tabela** do Excel (Ctrl+T) expande automaticamente.
- Números "armazenados como texto" (com apóstrofo ou alinhados à esquerda) não somam: converta-os.
- Use o **AutoSoma** (Alt+=) para ganhar tempo.

### Erros frequentes

`#DIV/0!` aparece ao dividir por zero ou por célula vazia; `#NOME?` indica função ou nome escrito errado; `#REF!` indica referência que deixou de existir.', 'Notas na coluna B: 6, 8, 10. `=SOMA(B2:B4)` = 24; `=MÉDIA(B2:B4)` = 8; `=MÁXIMO(B2:B4)` = 10; `=MÍNIMO(B2:B4)` = 6.', 'Monte uma lista com 10 vendas (valor e status "Pago" ou "Pendente"). Calcule total, média, maior e menor venda e quantas estão pagas. Depois digite um número como texto em uma célula e observe o que acontece com a soma.', 'SOMA, MÉDIA, MÍNIMO e MÁXIMO resumem números; CONT.NÚM, CONT.VALORES e CONT.SE contam. Cuidado com números armazenados como texto e com erros como #DIV/0!.', 12, 2, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"},{"title":"Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0869ed43-afb0-5082-aec7-18fb45affd4e', '805e9425-117f-53de-a817-4d6b1aa5a87b', 'problem_solving', 'As células B2:B4 contêm 6, 8 e 10. Qual o resultado de «=MÉDIA(B2:B4)»? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0869ed43-afb0-5082-aec7-18fb45affd4e', '{"accepted":["8"],"numeric":true,"tolerance":0}'::jsonb, '(6 + 8 + 10) ÷ 3 = 8.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e690e90f-c466-591b-acaf-70103da36fff', '805e9425-117f-53de-a817-4d6b1aa5a87b', 'multiple_choice', 'Qual função conta quantas células de um intervalo têm exatamente o texto "Pago"?', '[{"id":"a","text":"SOMA"},{"id":"b","text":"CONT.NÚM"},{"id":"c","text":"CONT.SE"},{"id":"d","text":"MÁXIMO"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e690e90f-c466-591b-acaf-70103da36fff', '{"correct":"c"}'::jsonb, 'CONT.SE conta células que atendem a um critério, como «=CONT.SE(C2:C10;"Pago")».')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6894d6b4-6cf7-58b6-89c4-26eb65a13c2a', '805e9425-117f-53de-a817-4d6b1aa5a87b', 'matching', 'Associe o erro ao seu significado mais comum:', '{"left":[{"id":"1","text":"#DIV/0!"},{"id":"2","text":"#NOME?"},{"id":"3","text":"#REF!"}],"right":[{"id":"b","text":"Função ou nome escrito incorretamente"},{"id":"c","text":"Referência que deixou de existir"},{"id":"a","text":"Divisão por zero ou célula vazia"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6894d6b4-6cf7-58b6-89c4-26eb65a13c2a', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Reconhecer o erro ajuda a encontrar a causa rapidamente.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6ddd941d-b9d1-5bef-8094-0521166b18ca', '805e9425-117f-53de-a817-4d6b1aa5a87b', 'true_false', 'Um número armazenado como texto é somado normalmente por SOMA.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6ddd941d-b9d1-5bef-8094-0521166b18ca', '{"correct":false}'::jsonb, 'Falso. A função SOMA ignora texto; é preciso converter o valor para número.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('7fbb47c8-0ec3-5513-adc7-2c74d72ee3e4', '0a09fe49-eeed-5eb1-b788-8a49fde43fc1', 'excel-funcao-se', 'Decisões com SE, E e OU', array['Escrever um teste lógico com operadores de comparação','Montar SE simples e aninhado','Combinar condições com E e OU']::text[], array['Funções essenciais: SOMA, MÉDIA, MÍNIMO, MÁXIMO e contagens']::text[], '## Fazendo a planilha decidir

A função **SE** devolve um valor se um teste for verdadeiro e outro se for falso:

```
=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)
=SE(B2>=7;"Aprovado";"Reprovado")
```

Operadores de comparação: `=` igual, `<>` diferente, `>` maior, `<` menor, `>=` maior ou igual, `<=` menor ou igual. Textos vão entre aspas.

### Combinando condições

- **E** exige que **todas** as condições sejam verdadeiras.
- **OU** exige que **pelo menos uma** seja verdadeira.

```
=SE(E(B2>=7;C2>=75);"Aprovado";"Reprovado")     // nota E frequência
=SE(OU(D2="Gerente";D2="Diretor");"Sim";"Não")   // um cargo OU outro
```

### SE aninhado

Para mais de duas saídas, coloque um SE dentro de outro:

```
=SE(B2>=9;"Ótimo";SE(B2>=7;"Bom";"Precisa melhorar"))
```

O Excel testa em ordem: a **primeira condição verdadeira vence**, por isso ordene do mais restritivo para o menos. Mais de três níveis ficam difíceis de ler: considere **SES** (Excel 2019 ou posterior), ou uma tabela de consulta com PROCV.

### Dica

Escreva regras de negócio em uma célula de parâmetro (por exemplo, a média 7 em **$H$1**) em vez de repetir o número dentro de todas as fórmulas.', null, 'Crie uma planilha de alunos com nota e frequência. Use SE com E para indicar "Aprovado" (nota ≥ 7 e frequência ≥ 75%) e "Reprovado" nos demais casos. Depois acrescente uma faixa "Recuperação" para notas entre 5 e 6,9 usando SE aninhado.', 'SE retorna um valor para teste verdadeiro e outro para falso. E exige todas as condições, OU exige ao menos uma. SE aninhado trata várias faixas, testando do mais restritivo para o menos.', 14, 3, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"},{"title":"Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('38bf0ae1-99d5-55f8-971c-520d450fc396', '7fbb47c8-0ec3-5513-adc7-2c74d72ee3e4', 'problem_solving', 'Qual será o resultado de «=SE(8>=7;"Aprovado";"Reprovado")»?', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('38bf0ae1-99d5-55f8-971c-520d450fc396', '{"accepted":["Aprovado"],"numeric":false,"tolerance":0}'::jsonb, 'Como 8 é maior ou igual a 7, o teste é verdadeiro e a função retorna "Aprovado".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ffa5df52-0cd5-574f-8e9e-1eef2ab5243a', '7fbb47c8-0ec3-5513-adc7-2c74d72ee3e4', 'multiple_choice', 'Para aprovar apenas quem tem nota ≥ 7 E frequência ≥ 75, a fórmula correta do teste é:', '[{"id":"a","text":"OU(B2>=7;C2>=75)"},{"id":"b","text":"E(B2>=7;C2>=75)"},{"id":"c","text":"SOMA(B2>=7;C2>=75)"},{"id":"d","text":"SE(B2>=7;C2>=75)"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ffa5df52-0cd5-574f-8e9e-1eef2ab5243a', '{"correct":"b"}'::jsonb, 'E exige que as duas condições sejam verdadeiras ao mesmo tempo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ce22d5eb-efea-5918-abfe-29a02971cd04', '7fbb47c8-0ec3-5513-adc7-2c74d72ee3e4', 'true_false', 'Em um SE aninhado, o Excel testa as condições em ordem e usa a primeira que for verdadeira.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ce22d5eb-efea-5918-abfe-29a02971cd04', '{"correct":true}'::jsonb, 'Verdadeiro. Por isso a ordem dos testes importa: coloque a faixa mais restritiva primeiro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('635db82a-1fe2-5702-87b2-516552819377', '7fbb47c8-0ec3-5513-adc7-2c74d72ee3e4', 'open_response', 'Explique, com um exemplo, a diferença entre as funções E e OU em uma regra de aprovação de crédito.', null, '["Define corretamente E (todas as condições)","Define corretamente OU (ao menos uma)","Dá um exemplo concreto aplicável","Escreve ou descreve a fórmula SE usada"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('635db82a-1fe2-5702-87b2-516552819377', '{"model_answer":"E: aprovar se renda ≥ 3.000 E sem restrição no CPF — as duas condições precisam valer. OU: oferecer desconto se for cliente há mais de 2 anos OU tiver indicado alguém — basta uma. Ex.: =SE(E(B2>=3000;C2=\"Não\");\"Aprovado\";\"Negado\").","criteria":["Define corretamente E (todas as condições)","Define corretamente OU (ao menos uma)","Dá um exemplo concreto aplicável","Escreve ou descreve a fórmula SE usada"]}'::jsonb, 'E: aprovar se renda ≥ 3.000 E sem restrição no CPF — as duas condições precisam valer. OU: oferecer desconto se for cliente há mais de 2 anos OU tiver indicado alguém — basta uma. Ex.: =SE(E(B2>=3000;C2="Não");"Aprovado";"Negado").')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('e3d9442e-98cc-55ce-9eff-1ebab0b8313e', '70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'Análise de dados e relatórios', 'Busca, somas condicionais, tabelas dinâmicas e gráficos.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('a80a0f64-1447-51c0-be04-bc65bb019819', '70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'e3d9442e-98cc-55ce-9eff-1ebab0b8313e', 'Busca, resumo e apresentação', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('2698dcd5-eded-53de-a72e-0df32cc65184', 'a80a0f64-1447-51c0-be04-bc65bb019819', 'excel-procv-procx', 'Buscando dados com PROCV e PROCX', array['Explicar para que serve a busca em tabelas','Escrever PROCV com correspondência exata','Usar PROCX e entender suas vantagens']::text[], array['Decisões com SE, E e OU']::text[], '## Trazendo informação de outra tabela

É comum ter uma lista de pedidos com apenas o **código** do produto e uma tabela de produtos com código, nome e preço. Para trazer o preço para a lista de pedidos, usamos uma função de **busca**.

### PROCV

```
=PROCV(valor_procurado; tabela; coluna; correspondência)
=PROCV(A2; Produtos!$A$2:$C$100; 3; FALSO)
```

- **valor_procurado:** o código que está na lista de pedidos.
- **tabela:** onde procurar. O valor procurado **precisa estar na primeira coluna** do intervalo. Trave o intervalo com **$** para copiar a fórmula.
- **coluna:** número da coluna do intervalo a retornar (aqui, a 3ª).
- **FALSO** (ou 0) exige **correspondência exata**. Use sempre que procurar códigos; VERDADEIRO (aproximada) serve para faixas ordenadas, como tabelas de imposto.

Se o código não existir, retorna **#N/D**. Trate com **SEERRO**: `=SEERRO(PROCV(...);"Não encontrado")`.

### PROCX (Excel 365 e Excel 2021 em diante)

```
=PROCX(A2; Produtos!$A$2:$A$100; Produtos!$C$2:$C$100; "Não encontrado")
```

Vantagens: procura em **qualquer** coluna (inclusive para a esquerda), usa correspondência exata por padrão, aceita mensagem para "não encontrado" e **não quebra** se você inserir colunas na tabela.

### Cuidados

Códigos com espaços extras ou números armazenados como texto são a causa mais comum de #N/D. Use **ARRUMAR** para remover espaços.', null, 'Crie duas abas: "Produtos" (código, nome, preço) e "Pedidos" (código, quantidade). Traga nome e preço para a aba Pedidos com PROCV exato e calcule o total. Teste um código inexistente e trate o erro com SEERRO.', 'PROCV busca um valor na primeira coluna de uma tabela e retorna outra coluna; use FALSO para correspondência exata. PROCX é mais flexível e robusto. Trate #N/D com SEERRO.', 14, 1, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"},{"title":"Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('713fce3b-7c41-5f3a-be34-795b70d79bc6', '2698dcd5-eded-53de-a72e-0df32cc65184', 'multiple_choice', 'No PROCV, o que significa informar FALSO no último argumento?', '[{"id":"a","text":"Correspondência aproximada"},{"id":"b","text":"Correspondência exata"},{"id":"c","text":"Ordenar a tabela"},{"id":"d","text":"Ignorar erros"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('713fce3b-7c41-5f3a-be34-795b70d79bc6', '{"correct":"b"}'::jsonb, 'FALSO (ou 0) exige que o valor procurado seja exatamente igual ao encontrado na primeira coluna.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('65193aa2-0784-5c8e-bb98-dcab96ae88fc', '2698dcd5-eded-53de-a72e-0df32cc65184', 'true_false', 'No PROCV, o valor procurado deve estar na primeira coluna do intervalo da tabela.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('65193aa2-0784-5c8e-bb98-dcab96ae88fc', '{"correct":true}'::jsonb, 'Verdadeiro. O PROCV procura apenas na primeira coluna do intervalo e retorna dados das colunas à direita.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1496532c-c338-5ee5-9432-97d9498468d4', '2698dcd5-eded-53de-a72e-0df32cc65184', 'multiple_choice', 'Qual função trata o erro #N/D mostrando uma mensagem amigável?', '[{"id":"a","text":"SOMA"},{"id":"b","text":"SEERRO"},{"id":"c","text":"ARRUMAR"},{"id":"d","text":"CONT.SE"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1496532c-c338-5ee5-9432-97d9498468d4', '{"correct":"b"}'::jsonb, 'SEERRO retorna um valor alternativo quando a fórmula resulta em erro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('dd6c0f05-2258-5974-b2db-3717e320b2a9', '2698dcd5-eded-53de-a72e-0df32cc65184', 'matching', 'Associe cada argumento do PROCV ao seu papel:', '{"left":[{"id":"1","text":"valor_procurado"},{"id":"2","text":"tabela"},{"id":"3","text":"coluna"}],"right":[{"id":"b","text":"O intervalo em que se procura"},{"id":"c","text":"O número da coluna que será retornada"},{"id":"a","text":"O código que se quer encontrar"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('dd6c0f05-2258-5974-b2db-3717e320b2a9', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Entender os argumentos evita a maioria dos erros do PROCV.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('c0316d82-921e-55cd-a010-b579a54a7aa8', 'a80a0f64-1447-51c0-be04-bc65bb019819', 'excel-somase-tabelas-dinamicas', 'CONT.SE, SOMASE(S) e tabelas dinâmicas', array['Somar e contar com critérios','Criar uma tabela dinâmica para resumir dados','Escolher linhas, colunas, valores e filtros']::text[], array['Buscando dados com PROCV e PROCX']::text[], '## Resumos por critério

- **CONT.SE(intervalo; critério):** conta quantas células atendem ao critério.
- **SOMASE(intervalo_critério; critério; intervalo_soma):** soma valores onde o critério é verdadeiro.
- **SOMASES(intervalo_soma; intervalo1; critério1; intervalo2; critério2…):** vários critérios ao mesmo tempo.

```
=SOMASE(B2:B100;"Sul";D2:D100)
=SOMASES(D2:D100;B2:B100;"Sul";C2:C100;"Janeiro")
```

Critérios podem usar operadores entre aspas: `">1000"`, `"<>Cancelado"`.

## Tabelas dinâmicas

Uma **tabela dinâmica** resume milhares de linhas **sem fórmulas**, arrastando campos. Prepare os dados em formato de lista: **uma linha por registro, cabeçalho único em cada coluna e sem linhas ou colunas vazias**.

Passos: clique em qualquer célula dos dados → **Inserir → Tabela Dinâmica**. Monte com quatro áreas:

- **Linhas:** categorias que descem (produto, vendedor).
- **Colunas:** categorias que vão para o lado (mês).
- **Valores:** o que é calculado (soma de vendas, contagem de pedidos).
- **Filtros:** recortes gerais (ano, região).

Quando os dados mudam, clique em **Atualizar** — a tabela dinâmica **não se atualiza sozinha**. Para analisar por data, agrupe por mês ou ano.', null, 'Use uma lista de 30 vendas com data, região, vendedor e valor. Calcule com SOMASES o total da região Sul em janeiro. Depois crie uma tabela dinâmica com região nas linhas, mês nas colunas e soma de valor nos valores, e confira se o número de SOMASES bate com o da tabela dinâmica.', 'CONT.SE, SOMASE e SOMASES calculam por critério. Tabelas dinâmicas resumem listas arrastando campos para linhas, colunas, valores e filtros; é preciso atualizar quando os dados mudam.', 15, 2, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"},{"title":"Walkenbach, J. — Excel Fórmulas e Funções para Leigos (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bfb7b517-679e-5652-9f55-37a36d516826', 'c0316d82-921e-55cd-a010-b579a54a7aa8', 'multiple_choice', 'Qual função soma valores de uma coluna apenas onde outra coluna atende a um critério?', '[{"id":"a","text":"SOMA"},{"id":"b","text":"SOMASE"},{"id":"c","text":"MÉDIA"},{"id":"d","text":"CONT.VALORES"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bfb7b517-679e-5652-9f55-37a36d516826', '{"correct":"b"}'::jsonb, 'SOMASE soma o intervalo de soma onde o critério informado é verdadeiro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('05029882-47a4-5a70-9d59-bccf4400a771', 'c0316d82-921e-55cd-a010-b579a54a7aa8', 'true_false', 'Uma tabela dinâmica se atualiza automaticamente sempre que os dados originais mudam.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('05029882-47a4-5a70-9d59-bccf4400a771', '{"correct":false}'::jsonb, 'Falso. É necessário clicar em Atualizar (ou configurar a atualização ao abrir o arquivo).')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('65c69645-6893-59bd-9fc7-109c628c458d', 'c0316d82-921e-55cd-a010-b579a54a7aa8', 'matching', 'Associe a área da tabela dinâmica ao seu uso:', '{"left":[{"id":"1","text":"Linhas"},{"id":"2","text":"Valores"},{"id":"3","text":"Filtros"}],"right":[{"id":"b","text":"O cálculo feito, como soma ou contagem"},{"id":"c","text":"Recortes gerais, como ano ou região"},{"id":"a","text":"Categorias exibidas para baixo"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('65c69645-6893-59bd-9fc7-109c628c458d', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Linhas e colunas definem o layout; valores definem o cálculo; filtros restringem o conjunto.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1dfed0e2-6074-55a2-bab6-479777eacb95', 'c0316d82-921e-55cd-a010-b579a54a7aa8', 'multiple_choice', 'Qual preparação dos dados é recomendada antes de criar uma tabela dinâmica?', '[{"id":"a","text":"Mesclar células nos cabeçalhos"},{"id":"b","text":"Uma linha por registro, cabeçalhos únicos e sem linhas em branco"},{"id":"c","text":"Deixar linhas vazias entre os grupos"},{"id":"d","text":"Colocar totais no meio dos dados"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1dfed0e2-6074-55a2-bab6-479777eacb95', '{"correct":"b"}'::jsonb, 'Dados em formato de lista (uma linha por registro, cabeçalho único e sem vazios) são a base para o bom funcionamento da tabela dinâmica.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('89eba211-7a70-5f91-98c5-de5f0a06a76c', 'a80a0f64-1447-51c0-be04-bc65bb019819', 'excel-graficos-relatorios', 'Gráficos e relatórios claros', array['Escolher o tipo de gráfico adequado à pergunta','Aplicar boas práticas de clareza','Evitar distorções visuais']::text[], array['CONT.SE, SOMASE(S) e tabelas dinâmicas']::text[], '## Um gráfico responde a uma pergunta

Antes de clicar em "Inserir gráfico", pergunte: **o que eu quero que a pessoa perceba?** Escolha o tipo pela pergunta:

- **Evolução no tempo:** gráfico de **linhas** (ou colunas, se poucos períodos).
- **Comparação entre categorias:** **colunas** ou **barras** (barras horizontais para nomes longos).
- **Participação em um todo:** **pizza** só com poucas fatias (até cerca de cinco) que somam 100%; caso contrário, prefira barras ordenadas.
- **Relação entre duas variáveis numéricas:** **dispersão**.

### Boas práticas

1. **Título que diga a conclusão**: `Vendas cresceram 12% no 2º trimestre` comunica mais que `Vendas`.
2. **Ordene** as categorias (do maior para o menor, salvo quando há ordem natural, como meses).
3. **Remova excessos**: grade pesada, efeitos 3D e cores sem função.
4. **Rotule eixos e unidades**; coloque rótulos de dados quando poucos.
5. **Eixo das colunas começa em zero**; cortar o eixo exagera diferenças e engana quem lê.
6. **Cores com propósito**: destaque o que importa em uma cor e deixe o resto em cinza.

### Do número ao relatório

Um bom relatório tem: **resumo no topo** (as 2–3 conclusões), gráficos de apoio e a tabela detalhada abaixo ou em outra aba. Quem lê tem pouco tempo; ajude-o a decidir.', null, 'Pegue os dados da tabela dinâmica da lição anterior e crie um gráfico de colunas com título que expresse a conclusão. Em seguida, refaça o gráfico com o eixo cortado em um valor alto e compare a impressão que cada versão passa.', 'Escolha o gráfico pela pergunta: linhas para evolução, colunas/barras para comparação, pizza só para poucas partes de um todo. Títulos que dizem a conclusão, eixo a partir de zero e poucos elementos visuais evitam distorções.', 10, 3, '[{"title":"Suporte da Microsoft — Treinamento do Excel","url":"https://support.microsoft.com/pt-br/excel"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('18e5694f-e9fa-53d2-bb16-c2c572dc1e2b', '89eba211-7a70-5f91-98c5-de5f0a06a76c', 'multiple_choice', 'Qual gráfico é mais adequado para mostrar a evolução das vendas ao longo de 12 meses?', '[{"id":"a","text":"Pizza"},{"id":"b","text":"Linhas"},{"id":"c","text":"Dispersão"},{"id":"d","text":"Radar"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('18e5694f-e9fa-53d2-bb16-c2c572dc1e2b', '{"correct":"b"}'::jsonb, 'Gráficos de linhas mostram tendência ao longo do tempo com clareza.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('361b6346-d677-512d-9806-f42bd87281bd', '89eba211-7a70-5f91-98c5-de5f0a06a76c', 'true_false', 'Cortar o eixo vertical de um gráfico de colunas para não começar em zero pode exagerar as diferenças e enganar o leitor.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('361b6346-d677-512d-9806-f42bd87281bd', '{"correct":true}'::jsonb, 'Verdadeiro. Colunas representam magnitude pelo comprimento; cortar o eixo distorce a comparação.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('3e36d554-ce5e-524b-be40-6d0be62e2d02', '89eba211-7a70-5f91-98c5-de5f0a06a76c', 'multiple_choice', 'Qual título de gráfico comunica melhor?', '[{"id":"a","text":"Vendas"},{"id":"b","text":"Gráfico 1"},{"id":"c","text":"Vendas cresceram 12% no 2º trimestre"},{"id":"d","text":"Dados de vendas por período"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('3e36d554-ce5e-524b-be40-6d0be62e2d02', '{"correct":"c"}'::jsonb, 'Títulos que dizem a conclusão ajudam o leitor a entender rapidamente a mensagem do gráfico.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2bdf74c7-f32d-5670-945a-42fc952f2abd', '89eba211-7a70-5f91-98c5-de5f0a06a76c', 'open_response', 'Você precisa mostrar a diretoria o percentual de vendas por 9 regiões. Que gráfico escolheria e por quê?', null, '["Rejeita pizza para muitas fatias","Sugere barras ordenadas","Justifica pela facilidade de comparar","Menciona rótulos claros"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2bdf74c7-f32d-5670-945a-42fc952f2abd', '{"model_answer":"Barras horizontais ordenadas do maior para o menor, com rótulos de percentual: comparar 9 fatias de pizza é difícil, enquanto barras alinhadas permitem comparar tamanhos com precisão.","criteria":["Rejeita pizza para muitas fatias","Sugere barras ordenadas","Justifica pela facilidade de comparar","Menciona rótulos claros"]}'::jsonb, 'Barras horizontais ordenadas do maior para o menor, com rótulos de percentual: comparar 9 fatias de pizza é difícil, enquanto barras alinhadas permitem comparar tamanhos com precisão.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('e8c6a728-b792-52e5-8b8c-6b287aa2baf4', '70d2ac5a-5bd5-5678-a8f7-8ef8a0ffbdea', 'avaliacao-excel-trabalho', 'Avaliação final — Excel para o trabalho', 'Avaliação final de Excel para o trabalho', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual é a referência absoluta da célula B2?","options_json":[{"id":"a","text":"B2"},{"id":"b","text":"$B$2"},{"id":"c","text":"B$2:B2"},{"id":"d","text":"=B2"}]},{"id":"q2","exercise_type":"problem_solving","question":"Qual o resultado de «=10-2*3»? (só o número)","options_json":null},{"id":"q3","exercise_type":"multiple_choice","question":"Qual função conta quantas células contêm números em um intervalo?","options_json":[{"id":"a","text":"CONT.NÚM"},{"id":"b","text":"SOMA"},{"id":"c","text":"MÉDIA"},{"id":"d","text":"PROCV"}]},{"id":"q4","exercise_type":"problem_solving","question":"Qual função você usa para mostrar uma mensagem quando uma fórmula resulta em erro? (digite o nome da função)","options_json":null},{"id":"q5","exercise_type":"multiple_choice","question":"Qual fórmula indica \"Aprovado\" para nota maior ou igual a 7 e \"Reprovado\" no contrário (nota em B2)?","options_json":[{"id":"a","text":"=SE(B2>=7;\"Aprovado\";\"Reprovado\")"},{"id":"b","text":"=SOMA(B2;7)"},{"id":"c","text":"=PROCV(B2;7;\"Aprovado\")"},{"id":"d","text":"=CONT.SE(B2;7)"}]},{"id":"q6","exercise_type":"true_false","question":"No PROCV com correspondência exata, o último argumento é FALSO (ou 0).","options_json":null},{"id":"q7","exercise_type":"multiple_choice","question":"Qual a melhor escolha para mostrar a participação de 3 categorias em um todo?","options_json":[{"id":"a","text":"Gráfico de pizza"},{"id":"b","text":"Gráfico de dispersão"},{"id":"c","text":"Tabela com 50 colunas"},{"id":"d","text":"Gráfico 3D com sombras"}]}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('e8c6a728-b792-52e5-8b8c-6b287aa2baf4', '{"q1":{"answer_key":{"correct":"b"},"explanation":"$B$2 trava coluna e linha; ela não muda ao copiar a fórmula."},"q2":{"answer_key":{"accepted":["4"],"numeric":true,"tolerance":0},"explanation":"Multiplicação antes da subtração: 2*3 = 6; 10 − 6 = 4."},"q3":{"answer_key":{"correct":"a"},"explanation":"CONT.NÚM conta células com valores numéricos."},"q4":{"answer_key":{"accepted":["SEERRO"],"numeric":false,"tolerance":0},"explanation":"SEERRO retorna um valor alternativo caso a fórmula resulte em erro."},"q5":{"answer_key":{"correct":"a"},"explanation":"SE avalia o teste lógico e devolve o valor correspondente."},"q6":{"answer_key":{"correct":true},"explanation":"Verdadeiro. FALSO exige correspondência exata do valor procurado."},"q7":{"answer_key":{"correct":"a"},"explanation":"Para poucas categorias que somam 100%, a pizza é adequada; evite excesso de fatias e efeitos 3D."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('19c7fef2-071b-5602-b48a-324eae86a483', 'aaa86ae3-fffb-558f-86c7-46c8d9afa56e', 'comunicacao-profissional', 'Comunicação profissional', 'Escreva e fale com clareza no trabalho: e-mails objetivos, escuta ativa, apresentações, feedback construtivo e entrevistas de emprego com o método STAR.', 'Processo da comunicação e ruídos; escrita profissional e estrutura da pirâmide invertida; escuta ativa; apresentações orais; feedback e comunicação não violenta; entrevistas de emprego e método STAR.', array['Identificar barreiras de comunicação e reduzi-las','Escrever e-mails e mensagens claros, objetivos e educados','Praticar escuta ativa e fazer boas perguntas','Estruturar e apresentar uma fala de 5 minutos','Dar e receber feedback e responder a entrevistas com o método STAR']::text[], 'beginner', null, 72, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('1bd915e4-e6ca-5f4d-b4ef-31eed58b8fd4', '19c7fef2-071b-5602-b48a-324eae86a483', 'Comunicar com clareza', 'Princípios, escrita e escuta.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('1d1556d2-7617-5637-acb2-9d3795f0c428', '19c7fef2-071b-5602-b48a-324eae86a483', '1bd915e4-e6ca-5f4d-b4ef-31eed58b8fd4', 'Base da comunicação', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('e8ce5fdd-5b51-5d1e-b03d-7b8fd9e4945e', '1d1556d2-7617-5637-acb2-9d3795f0c428', 'processo-de-comunicacao', 'O processo de comunicação e seus ruídos', array['Descrever emissor, mensagem, canal, receptor e retorno','Identificar ruídos que distorcem a mensagem','Adaptar a mensagem ao público']::text[], '{}'::text[], '## Comunicar é ser compreendido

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

Nunca presuma que foi entendido. Peça que a pessoa **repita com as próprias palavras**, pergunte "ficou algum ponto confuso?" ou resuma por escrito ao final: `Combinamos então que entrego a proposta na sexta, ok?`. Esse pequeno retorno evita grande parte dos retrabalhos.', null, 'Pense em um mal-entendido recente no trabalho ou nos estudos. Identifique qual elemento do processo falhou (mensagem, canal, ruído, falta de retorno) e reescreva a mensagem original de forma que evitasse o problema.', 'A comunicação envolve emissor, mensagem, canal, receptor e retorno. Ruídos físicos, semânticos, psicológicos e culturais distorcem a mensagem; adaptar ao público e confirmar o entendimento reduz erros.', 10, 1, '[{"title":"Minto, B. — Pyramid Principle: Logic in Writing and Thinking (Pearson)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('94fd3c6a-d4eb-5eac-ac9d-510cc1ec421d', 'e8ce5fdd-5b51-5d1e-b03d-7b8fd9e4945e', 'multiple_choice', 'Usar siglas e jargões que o ouvinte não conhece é um exemplo de ruído:', '[{"id":"a","text":"Físico"},{"id":"b","text":"Semântico"},{"id":"c","text":"Cultural"},{"id":"d","text":"Nenhum, jargão sempre ajuda"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('94fd3c6a-d4eb-5eac-ac9d-510cc1ec421d', '{"correct":"b"}'::jsonb, 'O ruído semântico ocorre quando as palavras escolhidas não têm o mesmo significado (ou nenhum) para o receptor.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7e3a90b9-d1f8-57e5-8215-5f1e09be03da', 'e8ce5fdd-5b51-5d1e-b03d-7b8fd9e4945e', 'matching', 'Associe cada elemento do processo ao seu papel:', '{"left":[{"id":"1","text":"Emissor"},{"id":"2","text":"Canal"},{"id":"3","text":"Retorno"}],"right":[{"id":"b","text":"O meio pelo qual a mensagem circula"},{"id":"c","text":"Resposta que indica se houve compreensão"},{"id":"a","text":"Quem origina a mensagem"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7e3a90b9-d1f8-57e5-8215-5f1e09be03da', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'O retorno fecha o ciclo e confirma o entendimento.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6a703a4b-40c0-5009-b9e4-44753ebbecb4', 'e8ce5fdd-5b51-5d1e-b03d-7b8fd9e4945e', 'true_false', 'Basta falar de forma clara; confirmar o entendimento do outro é desnecessário.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6a703a4b-40c0-5009-b9e4-44753ebbecb4', '{"correct":false}'::jsonb, 'Falso. Confirmar o entendimento (pedindo que a pessoa repita ou resumindo por escrito) evita mal-entendidos e retrabalho.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('a426d232-fdfe-5234-914b-daad051d5c7d', '1d1556d2-7617-5637-acb2-9d3795f0c428', 'escrita-profissional', 'Escrita profissional: e-mails e mensagens claros', array['Estruturar e-mails com assunto, abertura, pedido e prazo','Aplicar a pirâmide invertida','Revisar o texto para tirar excessos']::text[], array['O processo de comunicação e seus ruídos']::text[], '## Quem lê tem pouco tempo

No trabalho, a maioria das pessoas lê e-mails **rápido e no celular**. O objetivo é ser **entendido e atendido na primeira leitura**.

### Estrutura de um bom e-mail

1. **Assunto específico**: `Aprovação do orçamento 245 até sexta (12/04)` em vez de `Orçamento`.
2. **Saudação adequada** ao nível de formalidade: `Olá, Marina,` ou `Prezado Sr. Alves,`.
3. **A mensagem principal logo no começo** (pirâmide invertida): o que você precisa ou o que concluiu.
4. **Contexto mínimo necessário**, em parágrafos curtos ou listas.
5. **Ação e prazo claros**: quem deve fazer o quê até quando.
6. **Fechamento cordial e assinatura** com nome e contato.

### Pirâmide invertida

Na **pirâmide invertida**, a informação mais importante vem primeiro; detalhes e histórico vêm depois. Se o leitor parar após duas linhas, já recebeu o essencial.

### Clareza e tom

- Frases curtas (em média 15 a 20 palavras) e **voz ativa**: `Enviei o relatório` em vez de `O relatório foi enviado por mim`.
- **Um assunto por e-mail**, ou numere os pedidos.
- Evite excesso de "gentilezas" que escondem o pedido e também a **rispidez** de mensagens sem cumprimento.
- **Revise** antes de enviar: nome do destinatário, anexos, números e datas. Releia imaginando o ponto de vista de quem recebe.
- Cuidado com **"responder a todos"** e com cópias desnecessárias.

### Exemplo

> **Assunto:** Preciso do seu OK no orçamento até sexta (12/04)  
> Olá, Marina, tudo bem? Preciso da sua aprovação do orçamento 245 (R$ 18.400) até sexta-feira, 12/04, para fechar o pedido com o fornecedor. O resumo e a planilha seguem em anexo. Se preferir, podemos alinhar em 10 minutos amanhã. Obrigado, Pedro', null, 'Reescreva um e-mail ou mensagem longa e confusa que você já enviou ou recebeu: dê um assunto específico, coloque o pedido na primeira frase, inclua prazo e corte tudo que não ajuda a decidir. Compare o tamanho antes e depois.', 'E-mails eficazes têm assunto específico, a mensagem principal no início (pirâmide invertida), pedido e prazo explícitos, frases curtas em voz ativa e revisão antes do envio.', 14, 2, '[{"title":"Minto, B. — Pyramid Principle: Logic in Writing and Thinking (Pearson)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('4b399e67-fe77-5f64-acf1-f769d6725ddd', 'a426d232-fdfe-5234-914b-daad051d5c7d', 'multiple_choice', 'Qual assunto de e-mail é mais eficaz?', '[{"id":"a","text":"Oi"},{"id":"b","text":"Orçamento"},{"id":"c","text":"Aprovação do orçamento 245 até sexta (12/04)"},{"id":"d","text":"URGENTE!!!"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('4b399e67-fe77-5f64-acf1-f769d6725ddd', '{"correct":"c"}'::jsonb, 'O assunto específico informa o tema, a ação e o prazo, facilitando a priorização do leitor.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6954a242-efcb-5551-b4d7-beb74aa5b917', 'a426d232-fdfe-5234-914b-daad051d5c7d', 'true_false', 'Na pirâmide invertida, a informação mais importante vem logo no começo do texto.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6954a242-efcb-5551-b4d7-beb74aa5b917', '{"correct":true}'::jsonb, 'Verdadeiro. Assim, mesmo que o leitor pare cedo, já recebeu o essencial.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('80368b78-1307-5dbb-9bdc-e5cd0e708e91', 'a426d232-fdfe-5234-914b-daad051d5c7d', 'multiple_choice', 'Qual frase está na voz ativa?', '[{"id":"a","text":"O relatório foi enviado por mim ontem"},{"id":"b","text":"Enviei o relatório ontem"},{"id":"c","text":"O envio do relatório foi realizado ontem"},{"id":"d","text":"Ontem foi efetuado o envio do relatório"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('80368b78-1307-5dbb-9bdc-e5cd0e708e91', '{"correct":"b"}'::jsonb, 'A voz ativa coloca o autor da ação como sujeito e torna a frase mais direta e curta.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('425ede7a-05af-57c7-b2ab-3d08fd0d3df2', 'a426d232-fdfe-5234-914b-daad051d5c7d', 'open_response', 'Reescreva em até 5 linhas: "Bom dia, tudo bem? Espero que sim. Gostaria de saber se é possível, quando você tiver um tempinho, dar uma olhada naquele documento que mandei, caso não seja incômodo. Obrigado."', null, '["O pedido aparece logo no início","Identifica qual documento e o que se espera","Inclui prazo ou data","Mantém tom cordial e curto"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('425ede7a-05af-57c7-b2ab-3d08fd0d3df2', '{"model_answer":"Assunto: Revisão do contrato 87 até quarta (10/04). Olá, Carlos! Pode revisar o contrato 87 que enviei ontem e me devolver os comentários até quarta-feira, 10/04? Preciso dele assinado na quinta. Obrigado!","criteria":["O pedido aparece logo no início","Identifica qual documento e o que se espera","Inclui prazo ou data","Mantém tom cordial e curto"]}'::jsonb, 'Assunto: Revisão do contrato 87 até quarta (10/04). Olá, Carlos! Pode revisar o contrato 87 que enviei ontem e me devolver os comentários até quarta-feira, 10/04? Preciso dele assinado na quinta. Obrigado!')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('db0615bf-6e91-5131-9220-ecc93bce45b0', '1d1556d2-7617-5637-acb2-9d3795f0c428', 'escuta-ativa', 'Escuta ativa e perguntas poderosas', array['Reconhecer o que caracteriza a escuta ativa','Usar paráfrase e perguntas abertas','Evitar obstáculos como interromper e julgar']::text[], array['O processo de comunicação e seus ruídos']::text[], '## Ouvir para compreender, não para responder

Muitas pessoas "ouvem" enquanto preparam a resposta. A **escuta ativa** é dar atenção plena ao que o outro diz, **verbal e não verbalmente**, para realmente compreender.

### Técnicas

- **Atenção plena:** guarde o celular, olhe para a pessoa (ou para a câmera/tela), evite interromper.
- **Paráfrase:** repita com suas palavras o que entendeu: `Então o principal problema é o prazo, não o custo, certo?`.
- **Validação:** reconheça a emoção sem necessariamente concordar: `Imagino que isso tenha sido frustrante`.
- **Perguntas abertas:** começam com *como, o que, por que, em que situação* e convidam a explicar: `O que aconteceu antes de o sistema cair?`. **Perguntas fechadas** (sim/não) servem para confirmar detalhes.
- **Silêncio:** dê tempo; muita informação importante vem depois de uma pausa.
- **Resumo final:** feche com os pontos combinados.

### Obstáculos comuns

Interromper, completar a frase do outro, dar conselhos antes de entender, julgar, mudar de assunto para falar de si e distrair-se com o celular.

### Por que importa no trabalho

Quem escuta bem descobre a **necessidade real** do cliente, evita retrabalho, resolve conflitos mais cedo e constrói confiança — habilidades muito valorizadas em liderança, vendas e atendimento.', null, 'Em sua próxima conversa importante, pratique parafrasear ao menos duas vezes e fazer duas perguntas abertas antes de dar sua opinião. Depois anote o que você descobriu que não saberia se tivesse apenas respondido.', 'Escuta ativa é atenção plena, paráfrase, validação, perguntas abertas e resumo. Interromper, julgar e aconselhar cedo demais atrapalham a compreensão.', 10, 3, '[{"title":"Stone, D.; Heen, S. — Conversas Difíceis / Obrigado pelo Feedback (Sextante)"},{"title":"Rosenberg, M. — Comunicação Não-Violenta (Ágora)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1dc7dbc1-acd6-5373-8b2b-674ed49cd0f7', 'db0615bf-6e91-5131-9220-ecc93bce45b0', 'multiple_choice', 'Qual é um exemplo de pergunta aberta?', '[{"id":"a","text":"Você concorda?"},{"id":"b","text":"O problema foi no prazo?"},{"id":"c","text":"O que aconteceu antes de o sistema cair?"},{"id":"d","text":"Resolveu?"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1dc7dbc1-acd6-5373-8b2b-674ed49cd0f7', '{"correct":"c"}'::jsonb, 'Perguntas abertas começam com o quê, como ou por quê e convidam o outro a explicar com as próprias palavras.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2a8fcf53-60dc-559d-8147-dbfa34c309e7', 'db0615bf-6e91-5131-9220-ecc93bce45b0', 'true_false', 'Parafrasear significa repetir exatamente as mesmas palavras do interlocutor, sem alterar nada.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2a8fcf53-60dc-559d-8147-dbfa34c309e7', '{"correct":false}'::jsonb, 'Falso. Parafrasear é dizer com as suas palavras o que você entendeu, para o outro confirmar ou corrigir.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ca4869b1-b022-5f5b-9b88-e340253bf281', 'db0615bf-6e91-5131-9220-ecc93bce45b0', 'problem_solving', 'Como se chama a técnica de repetir com suas palavras o que entendeu do que o outro disse? (uma palavra)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ca4869b1-b022-5f5b-9b88-e340253bf281', '{"accepted":["paráfrase","parafrase"],"numeric":false,"tolerance":0}'::jsonb, 'A paráfrase confirma a compreensão e mostra ao outro que ele foi ouvido.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('7c53fc9c-7840-59ec-9fe0-fb7292e9b02f', '19c7fef2-071b-5602-b48a-324eae86a483', 'Falar, dar retorno e se candidatar', 'Apresentações, feedback e entrevistas.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('7fcacc85-6750-55bf-b9c6-2c84a09e4e4a', '19c7fef2-071b-5602-b48a-324eae86a483', '7c53fc9c-7840-59ec-9fe0-fb7292e9b02f', 'Fala, feedback e entrevistas', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('a9206511-7d39-5535-981b-45cf6e3126dd', '7fcacc85-6750-55bf-b9c6-2c84a09e4e4a', 'apresentacoes-orais', 'Apresentações orais claras e confiantes', array['Estruturar uma fala com abertura, desenvolvimento e fechamento','Usar slides como apoio, não como roteiro','Preparar-se para controlar o nervosismo']::text[], array['Escrita profissional: e-mails e mensagens claros']::text[], '## Uma ideia central, três pontos, um pedido

Boas apresentações **não tentam dizer tudo**. Elas comunicam **uma ideia central** que a plateia possa lembrar e agir sobre ela.

### Estrutura

1. **Abertura (10–15%)**: prenda a atenção com um dado, uma pergunta ou um caso curto; diga o que será abordado e por que importa para **eles**.
2. **Desenvolvimento (70–80%)**: no máximo **três pontos principais**, cada um com um exemplo ou dado.
3. **Fechamento (10–15%)**: resuma a ideia central e termine com uma **chamada à ação** clara (`Preciso da aprovação do projeto piloto até sexta`).

### Slides

- **Um slide, uma ideia.** Título com a conclusão; imagem ou gráfico simples; poucas palavras.
- **Não leia o slide**: ele apoia, você explica.
- Letra grande e contraste alto.
- Tenha o essencial também sem slides (se o projetor falhar, a apresentação continua).

### Voz e corpo

Fale um pouco **mais devagar** do que parece natural, faça **pausas** após pontos importantes, varie a entonação, olhe para pessoas diferentes e mantenha postura aberta.

### Nervosismo

Nervosismo é normal e pode ser canalizado: **ensaie em voz alta** (de preferência cronometrando), conheça bem a **abertura**, respire fundo antes de começar, chegue cedo ao local e teste o equipamento. Prepare respostas para **as três perguntas mais prováveis**.', null, 'Prepare uma apresentação de 5 minutos sobre um tema que você domina: escreva a ideia central em uma frase, três pontos, a abertura e a chamada à ação. Ensaie em voz alta cronometrando e grave um áudio para ouvir depois.', 'Uma apresentação eficaz tem uma ideia central, abertura marcante, até três pontos e fechamento com chamada à ação. Slides apoiam a fala, e ensaio em voz alta reduz o nervosismo.', 12, 1, '[{"title":"Duarte, N. — Slide:ology / Ressoar (Alta Books)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c89b0336-d3c4-57e1-8b9c-092f321ef41c', 'a9206511-7d39-5535-981b-45cf6e3126dd', 'multiple_choice', 'Em uma apresentação, o que deve constar do fechamento?', '[{"id":"a","text":"Um novo assunto não relacionado"},{"id":"b","text":"A ideia central e uma chamada à ação clara"},{"id":"c","text":"Um pedido de desculpas pelo nervosismo"},{"id":"d","text":"Todos os dados em uma tabela"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c89b0336-d3c4-57e1-8b9c-092f321ef41c', '{"correct":"b"}'::jsonb, 'O fechamento retoma a ideia principal e indica o que se espera da plateia.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('67223545-3acd-5a04-bd49-6a71a39c6b77', 'a9206511-7d39-5535-981b-45cf6e3126dd', 'true_false', 'Ler o texto do slide em voz alta é a melhor forma de apresentar.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('67223545-3acd-5a04-bd49-6a71a39c6b77', '{"correct":false}'::jsonb, 'Falso. O slide é apoio visual; ler o texto faz a plateia ler e ignorar você.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('990a22ca-4da4-5fc0-b86c-f35e3deba6e4', 'a9206511-7d39-5535-981b-45cf6e3126dd', 'multiple_choice', 'Quantos pontos principais é recomendável desenvolver em uma apresentação curta?', '[{"id":"a","text":"Até três"},{"id":"b","text":"Pelo menos dez"},{"id":"c","text":"Um por slide, sem limite"},{"id":"d","text":"Nenhum, só perguntas"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('990a22ca-4da4-5fc0-b86c-f35e3deba6e4', '{"correct":"a"}'::jsonb, 'Poucos pontos facilitam a memorização e a compreensão do público.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('ad3f9eba-8e52-537a-a97e-8b507b34b1d2', '7fcacc85-6750-55bf-b9c6-2c84a09e4e4a', 'feedback-e-cnv', 'Feedback construtivo e comunicação não violenta', array['Estruturar um feedback com situação, comportamento e impacto','Aplicar os quatro componentes da CNV','Receber feedback sem se defender automaticamente']::text[], array['Escuta ativa e perguntas poderosas']::text[], '## Falar sobre o que não está bom sem destruir a relação

Feedback é informação para ajudar alguém a melhorar ou manter o que funciona. Para ser útil, deve ser **específico, baseado em fatos observáveis, oportuno e focado no comportamento, não na pessoa**.

### Modelo SCI (Situação – Comportamento – Impacto)

- **Situação:** quando e onde.
- **Comportamento:** o que você viu ou ouviu, sem interpretações.
- **Impacto:** o efeito que teve em você, na equipe ou no resultado.

> `Na reunião de segunda (situação), você interrompeu a Ana três vezes (comportamento). Ela parou de apresentar as ideias e perdemos informações importantes (impacto).`

Compare com `você é grosseiro`: rótulo, vago e gera defesa. Feche perguntando a visão da outra pessoa e combinando o próximo passo. **Elogios** também merecem o formato: reforçam o que repetir.

### Comunicação Não Violenta (CNV)

Marshall Rosenberg propõe quatro componentes:

1. **Observação** (sem julgamento): `Quando vejo que o relatório chegou depois do prazo…`
2. **Sentimento:** `…fico preocupado…`
3. **Necessidade:** `…porque preciso de previsibilidade para fechar o mês…`
4. **Pedido** (claro e possível): `…você pode me avisar no dia anterior se houver risco de atraso?`

### Recebendo feedback

Escute até o fim, **agradeça**, pergunte exemplos, separe **o que é fato** do que é interpretação e **decida o que fará** depois. Defender-se automaticamente fecha a porta para aprender.', null, 'Pense em algo que você gostaria de dizer a um colega, chefe ou familiar. Escreva a mensagem no modelo SCI e também nos quatro passos da CNV. Compare as duas versões e escolha a que parece mais natural para você.', 'Feedback eficaz é específico, observável e focado no comportamento (modelo SCI). A CNV propõe observação, sentimento, necessidade e pedido. Receber feedback exige escutar, agradecer e escolher o que fazer.', 12, 2, '[{"title":"Rosenberg, M. — Comunicação Não-Violenta (Ágora)"},{"title":"Stone, D.; Heen, S. — Conversas Difíceis / Obrigado pelo Feedback (Sextante)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('371a11a4-d957-515a-94ab-967f5bfae225', 'ad3f9eba-8e52-537a-a97e-8b507b34b1d2', 'multiple_choice', 'Qual frase é um feedback específico e focado no comportamento?', '[{"id":"a","text":"Você é desorganizado"},{"id":"b","text":"Na reunião de segunda, o relatório chegou 2 horas depois do combinado e atrasou a decisão"},{"id":"c","text":"Você nunca cumpre prazos"},{"id":"d","text":"Seu trabalho é ruim"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('371a11a4-d957-515a-94ab-967f5bfae225', '{"correct":"b"}'::jsonb, 'Descreve situação, comportamento observável e impacto, sem rótulos como "desorganizado" ou "nunca".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6d6591c9-f373-51f2-862b-61d5de55db60', 'ad3f9eba-8e52-537a-a97e-8b507b34b1d2', 'matching', 'Associe cada componente da CNV ao seu exemplo:', '{"left":[{"id":"1","text":"Observação"},{"id":"2","text":"Sentimento"},{"id":"3","text":"Pedido"}],"right":[{"id":"b","text":"Fico preocupado"},{"id":"c","text":"Você pode me avisar com um dia de antecedência?"},{"id":"a","text":"Quando vejo o relatório chegar depois do prazo"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6d6591c9-f373-51f2-862b-61d5de55db60', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'A CNV começa por observar fatos, nomeia sentimentos e necessidades e termina com um pedido concreto.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bf788219-3f76-5ee0-8a95-3d02f2d8542f', 'ad3f9eba-8e52-537a-a97e-8b507b34b1d2', 'true_false', 'Feedback eficaz foca em rotular a pessoa ("você é preguiçoso") para ela entender a gravidade.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bf788219-3f76-5ee0-8a95-3d02f2d8542f', '{"correct":false}'::jsonb, 'Falso. Rótulos geram defesa; o feedback eficaz descreve comportamentos e seus impactos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e967bf88-e746-59f2-9e04-ff6a2606d838', 'ad3f9eba-8e52-537a-a97e-8b507b34b1d2', 'open_response', 'Escreva um feedback no modelo SCI para um colega que respondeu a um cliente de forma ríspida.', null, '["Descreve a situação com data/contexto","Descreve o comportamento sem rótulo","Explicita o impacto","Termina com pergunta ou pedido"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e967bf88-e746-59f2-9e04-ff6a2606d838', '{"model_answer":"Ontem, no chat com o cliente Souza (situação), você respondeu \"já expliquei isso\" duas vezes (comportamento). Ele reclamou com o gerente e pediu outro atendente (impacto). Como você viu a conversa? Podemos combinar um roteiro para dúvidas repetidas?","criteria":["Descreve a situação com data/contexto","Descreve o comportamento sem rótulo","Explicita o impacto","Termina com pergunta ou pedido"]}'::jsonb, 'Ontem, no chat com o cliente Souza (situação), você respondeu "já expliquei isso" duas vezes (comportamento). Ele reclamou com o gerente e pediu outro atendente (impacto). Como você viu a conversa? Podemos combinar um roteiro para dúvidas repetidas?')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('bba053e3-e6cb-5403-9447-541c1a83567b', '7fcacc85-6750-55bf-b9c6-2c84a09e4e4a', 'entrevista-metodo-star', 'Entrevistas de emprego e o método STAR', array['Preparar-se para uma entrevista (empresa, vaga, perguntas)','Responder perguntas comportamentais com o método STAR','Fazer perguntas inteligentes ao entrevistador']::text[], array['Apresentações orais claras e confiantes']::text[], '## Entrevista é uma conversa estruturada

O recrutador quer saber três coisas: **você consegue fazer o trabalho? Quer fazê-lo? Combina com a equipe e com a cultura?**

### Preparação

1. **Estude a vaga**: liste as exigências e relacione cada uma a uma experiência sua.
2. **Pesquise a empresa**: produtos, notícias recentes, valores, concorrentes.
3. **Prepare uma apresentação pessoal de 1 a 2 minutos** (presente → passado relevante → futuro/interesse na vaga).
4. **Escolha 4 ou 5 histórias** (conquista, conflito, erro e aprendizado, liderança, trabalho sob pressão).
5. **Confira logística**: horário, local ou link, documentos, roupa adequada ao ambiente, teste de áudio/vídeo em entrevistas online.

### Perguntas comportamentais e o método STAR

Perguntas como `Conte uma situação em que você lidou com um conflito` pedem **evidências do passado**. Use o **STAR**:

- **S — Situação:** contexto em uma ou duas frases.
- **T — Tarefa:** qual era seu papel ou desafio.
- **A — Ação:** o que **você** fez, passo a passo (use "eu", não só "nós").
- **R — Resultado:** o que aconteceu, preferencialmente com **números** e o que aprendeu.

### Perguntas difíceis

- **"Fale sobre seus pontos fracos"**: cite um ponto real e não essencial para a vaga, com o que você faz para melhorar.
- **"Por que saiu do emprego anterior?"**: foque no que busca, sem falar mal de ninguém.
- **Pretensão salarial**: pesquise a faixa de mercado e responda com uma faixa fundamentada.

### Perguntas para fazer

`Como é um dia típico na função?`, `Como o sucesso é medido nos primeiros 90 dias?`, `Quais os maiores desafios da equipe hoje?`. Mostram interesse e ajudam você a decidir se a vaga é boa para você.

### Depois

Envie um **agradecimento curto** no mesmo dia e acompanhe o prazo informado.', '**STAR:** `(S) No meu estágio, o sistema de pedidos ficou fora do ar na véspera de uma campanha. (T) Eu era responsável por avisar os clientes. (A) Montei uma lista priorizada dos 40 maiores clientes, liguei para cada um com o prazo estimado e atualizei a equipe a cada hora. (R) Nenhum pedido foi cancelado e o cliente mais importante elogiou a transparência. Aprendi a comunicar cedo, mesmo sem a solução pronta.`', 'Escreva duas histórias no formato STAR (uma conquista e um erro com aprendizado) com números sempre que possível. Em seguida grave-se contando cada uma em até 2 minutos e ouça o áudio.', 'A preparação para a entrevista envolve estudar vaga e empresa, ensaiar a apresentação e ter histórias prontas. O método STAR (Situação, Tarefa, Ação, Resultado) organiza respostas comportamentais com evidências.', 14, 3, '[{"title":"Stone, D.; Heen, S. — Conversas Difíceis / Obrigado pelo Feedback (Sextante)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('013537e4-d0d4-55e0-9214-5eaf85842f4b', 'bba053e3-e6cb-5403-9447-541c1a83567b', 'matching', 'Associe cada letra do STAR ao seu significado:', '{"left":[{"id":"1","text":"S"},{"id":"2","text":"T"},{"id":"3","text":"A"},{"id":"4","text":"R"}],"right":[{"id":"c","text":"Ação: o que você fez"},{"id":"d","text":"Resultado: o que aconteceu e o aprendizado"},{"id":"a","text":"Situação: o contexto"},{"id":"b","text":"Tarefa: seu papel ou desafio"}]}'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('013537e4-d0d4-55e0-9214-5eaf85842f4b', '{"pairs":{"1":"a","2":"b","3":"c","4":"d"}}'::jsonb, 'O STAR estrutura a história com contexto, desafio, ação pessoal e resultado.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6afd67a5-89bd-5875-bff8-6f3ca046ce53', 'bba053e3-e6cb-5403-9447-541c1a83567b', 'multiple_choice', 'Ao responder "Por que saiu do emprego anterior?", qual é a melhor abordagem?', '[{"id":"a","text":"Criticar o antigo chefe para justificar a saída"},{"id":"b","text":"Focar no que busca de novo e nos aprendizados, sem falar mal de ninguém"},{"id":"c","text":"Dizer que não lembra"},{"id":"d","text":"Mudar de assunto"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6afd67a5-89bd-5875-bff8-6f3ca046ce53', '{"correct":"b"}'::jsonb, 'Falar mal de empregadores anteriores passa a imagem de pouca profissionalidade; foque em crescimento e no que busca.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9cbe8da4-efb8-575c-a594-d81e67372663', 'bba053e3-e6cb-5403-9447-541c1a83567b', 'true_false', 'No método STAR, a parte "Ação" deve destacar o que você fez, e não apenas o que a equipe fez.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9cbe8da4-efb8-575c-a594-d81e67372663', '{"correct":true}'::jsonb, 'Verdadeiro. O recrutador avalia a sua contribuição; use "eu" ao descrever suas ações.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('717a907f-f15b-5f2d-9297-c4c590d05600', 'bba053e3-e6cb-5403-9447-541c1a83567b', 'open_response', 'Escreva uma resposta STAR para: "Conte uma situação em que você precisou aprender algo rapidamente".', null, '["Situação contextualizada","Tarefa ou desafio claro","Ação específica do candidato","Resultado com dado e aprendizado"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('717a907f-f15b-5f2d-9297-c4c590d05600', '{"model_answer":"(S) Meu time adotou uma nova planilha de controle na semana de fechamento. (T) Eu precisava dominá-la em dois dias para treinar os colegas. (A) Assisti a tutoriais por 1 hora diária, refiz os exemplos e criei um guia de uma página. (R) Treinei 6 pessoas, reduzimos erros de lançamento em 30% e fechamos no prazo.","criteria":["Situação contextualizada","Tarefa ou desafio claro","Ação específica do candidato","Resultado com dado e aprendizado"]}'::jsonb, '(S) Meu time adotou uma nova planilha de controle na semana de fechamento. (T) Eu precisava dominá-la em dois dias para treinar os colegas. (A) Assisti a tutoriais por 1 hora diária, refiz os exemplos e criei um guia de uma página. (R) Treinei 6 pessoas, reduzimos erros de lançamento em 30% e fechamos no prazo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('b22c10b6-63ff-512e-bffd-f8a10c37c203', '19c7fef2-071b-5602-b48a-324eae86a483', 'avaliacao-comunicacao-profissional', 'Avaliação final — Comunicação profissional', 'Avaliação final de Comunicação profissional', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"O que é um \"ruído\" na comunicação?","options_json":[{"id":"a","text":"Somente barulho sonoro"},{"id":"b","text":"Qualquer fator que distorce ou dificulta a compreensão da mensagem"},{"id":"c","text":"Um canal de comunicação"},{"id":"d","text":"A resposta do receptor"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Na pirâmide invertida de um e-mail, o que vem primeiro?","options_json":[{"id":"a","text":"Histórico completo"},{"id":"b","text":"A informação ou pedido principal"},{"id":"c","text":"Agradecimentos longos"},{"id":"d","text":"Assinatura"}]},{"id":"q3","exercise_type":"true_false","question":"Perguntas abertas costumam gerar respostas mais ricas do que perguntas de sim ou não.","options_json":null},{"id":"q4","exercise_type":"multiple_choice","question":"Qual descreve melhor um feedback construtivo?","options_json":[{"id":"a","text":"Rótulos sobre a pessoa"},{"id":"b","text":"Descrição de situação, comportamento observável e impacto"},{"id":"c","text":"Críticas em público"},{"id":"d","text":"Silêncio até a avaliação anual"}]},{"id":"q5","exercise_type":"matching","question":"Associe cada componente da CNV:","options_json":{"left":[{"id":"1","text":"Observação"},{"id":"2","text":"Necessidade"},{"id":"3","text":"Pedido"}],"right":[{"id":"b","text":"O que é importante para você naquela situação"},{"id":"c","text":"Ação concreta e possível que você solicita"},{"id":"a","text":"Descrever o fato sem julgar"}]}},{"id":"q6","exercise_type":"multiple_choice","question":"No método STAR, a letra A significa:","options_json":[{"id":"a","text":"Atitude"},{"id":"b","text":"Ação"},{"id":"c","text":"Análise"},{"id":"d","text":"Avaliação"}]},{"id":"q7","exercise_type":"true_false","question":"Em uma apresentação, o slide ideal contém todo o texto da fala para o público ler junto.","options_json":null}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('b22c10b6-63ff-512e-bffd-f8a10c37c203', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Ruído pode ser físico, semântico, psicológico ou cultural."},"q2":{"answer_key":{"correct":"b"},"explanation":"A informação mais importante vem primeiro; detalhes vêm depois."},"q3":{"answer_key":{"correct":true},"explanation":"Verdadeiro. Perguntas abertas convidam o outro a explicar e trazem mais informação."},"q4":{"answer_key":{"correct":"b"},"explanation":"O modelo SCI foca em fatos e impactos e evita rótulos."},"q5":{"answer_key":{"pairs":{"1":"a","2":"b","3":"c"}},"explanation":"A CNV propõe observar, nomear sentimentos e necessidades e fazer pedidos claros."},"q6":{"answer_key":{"correct":"b"},"explanation":"A significa Ação: o que você, pessoalmente, fez."},"q7":{"answer_key":{"correct":false},"explanation":"Falso. Slides devem ser apoio visual enxuto, com uma ideia por slide."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('121a9c0e-5aeb-525d-b5ce-4c07ef887f31', 'dd60dcc2-3764-5f2f-b0e4-53179135655d', 'javascript-fundamentos', 'JavaScript do zero ao backend', 'Aprenda a linguagem mais usada da web: variáveis, tipos, decisões, laços, funções, arrays, objetos, JSON, assincronismo com async/await e tratamento de erros — com foco no uso em servidores Node.js.', 'Variáveis (let/const) e tipos; operadores, igualdade estrita e coerção; condicionais e laços; funções e escopo; arrays e métodos funcionais (map, filter, reduce); objetos, desestruturação e JSON; Promises, async/await e fetch; erros, módulos e boas práticas.', array['Declarar variáveis e reconhecer os tipos de dados do JavaScript','Controlar o fluxo com condicionais e laços','Criar funções e entender escopo','Transformar dados com arrays e objetos','Escrever código assíncrono com Promises e async/await e tratar erros']::text[], 'beginner', null, 86, 2, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('2ae268c2-befc-5125-ad1a-29fe5d13786e', '121a9c0e-5aeb-525d-b5ce-4c07ef887f31', 'A linguagem', 'Dados, decisões, repetição e funções.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('5d9c6701-1fdd-5d04-8d27-e45b3b413991', '121a9c0e-5aeb-525d-b5ce-4c07ef887f31', '2ae268c2-befc-5125-ad1a-29fe5d13786e', 'Base da linguagem', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('f619bf34-7b36-56c3-8399-08168f2fd4cd', '5d9c6701-1fdd-5d04-8d27-e45b3b413991', 'js-variaveis-e-tipos', 'Variáveis, tipos e operadores em JavaScript', array['Declarar variáveis com const e let','Identificar os tipos primitivos e usar typeof','Entender coerção e preferir === a ==']::text[], array['Lógica de programação']::text[], '## Declarando variáveis

Em JavaScript moderno usamos **const** para valores que não serão reatribuídos e **let** quando for preciso reatribuir. Evite **var** (escopo confuso).

```
const nome = "Ana";
let idade = 30;
idade = idade + 1;       // ok
// nome = "Bia";          // erro: const não pode ser reatribuída
```

Nomes usam **camelCase** (precoTotal). Comece com letra, _ ou $.

### Tipos primitivos

- **number**: inteiros e decimais (ponto, não vírgula): `3.14`. Existe também **NaN** (não é número) e **Infinity**.
- **string**: texto, entre aspas simples, duplas ou crase.
- **boolean**: `true` ou `false`.
- **undefined**: variável declarada sem valor.
- **null**: ausência intencional de valor.
- **bigint** e **symbol**: usos mais avançados.

Use **typeof** para consultar: `typeof 42` é "number". Curiosidade histórica: `typeof null` devolve "object" — um erro antigo da linguagem mantido por compatibilidade.

### Template strings

As crases permitem inserir expressões: ``Olá, ${nome}! Você tem ${idade} anos.``.

### Coerção e igualdade

JavaScript converte tipos automaticamente em algumas operações: `"5" + 3` resulta em "53" (concatenação), mas `"5" - 3` resulta em 2. Para evitar surpresas, use **===** (igualdade estrita, sem coerção) em vez de **==**: `5 === "5"` é false.

### Números de ponto flutuante

`0.1 + 0.2` resulta em 0.30000000000000004, porque números decimais são representados em binário. Para dinheiro, trabalhe com **centavos inteiros** ou use bibliotecas apropriadas.', null, 'No console do navegador ou no Node.js, declare variáveis com const e let, teste typeof com 5 tipos de valores diferentes e compare `5 == "5"` com `5 === "5"`. Anote o que surpreendeu.', 'Use const por padrão e let quando precisar reatribuir. Os tipos primitivos incluem number, string, boolean, undefined e null. Prefira === a == para evitar coerção, e cuidado com decimais em ponto flutuante.', 14, 1, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"The Modern JavaScript Tutorial","url":"https://javascript.info"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6f2cf5e5-232b-5f59-b95d-10bb6b841255', 'f619bf34-7b36-56c3-8399-08168f2fd4cd', 'problem_solving', 'Qual o resultado de «typeof "42"»? (digite o texto retornado, sem aspas)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6f2cf5e5-232b-5f59-b95d-10bb6b841255', '{"accepted":["string"],"numeric":false,"tolerance":0}'::jsonb, 'O valor "42" está entre aspas e é, portanto, uma string.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('21e778e7-e132-5112-8aab-5d20472f1e50', 'f619bf34-7b36-56c3-8399-08168f2fd4cd', 'multiple_choice', 'Qual o resultado de «"5" + 3» em JavaScript?', '[{"id":"a","text":"8"},{"id":"b","text":"\"53\""},{"id":"c","text":"NaN"},{"id":"d","text":"Erro"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('21e778e7-e132-5112-8aab-5d20472f1e50', '{"correct":"b"}'::jsonb, 'O operador + com uma string faz concatenação: "5" + 3 resulta em "53".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('31bcf217-36ad-5a3c-af5f-f177ec1698cb', 'f619bf34-7b36-56c3-8399-08168f2fd4cd', 'true_false', '«5 === "5"» retorna true.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('31bcf217-36ad-5a3c-af5f-f177ec1698cb', '{"correct":false}'::jsonb, 'Falso. A igualdade estrita compara valor e tipo; number e string são tipos diferentes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ae3a44ce-e6ff-5bfa-afc8-b8ba6a97756c', 'f619bf34-7b36-56c3-8399-08168f2fd4cd', 'problem_solving', 'Qual o resultado de «"5" - 3»? (só o número)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ae3a44ce-e6ff-5bfa-afc8-b8ba6a97756c', '{"accepted":["2"],"numeric":true,"tolerance":0}'::jsonb, 'O operador - converte "5" em número, então 5 − 3 = 2.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('4e03ca45-2402-50c7-93ad-4f0c4bacfd9d', '5d9c6701-1fdd-5d04-8d27-e45b3b413991', 'js-condicionais-e-lacos', 'Condicionais e laços de repetição', array['Escrever if, else if e else','Usar for, while e for...of','Reconhecer valores truthy e falsy']::text[], array['Variáveis, tipos e operadores em JavaScript']::text[], '## Decidindo

```
const nota = 7.5;
if (nota >= 7) {
  console.log("Aprovado");
} else if (nota >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
```

Operadores lógicos: `&&` (e), `||` (ou), `!` (não). O operador ternário é uma forma curta: `const status = nota >= 7 ? "Aprovado" : "Reprovado";`.

### Truthy e falsy

Em testes, alguns valores são tratados como **falsos (falsy)**: `false`, `0`, `""` (string vazia), `null`, `undefined` e `NaN`. Todo o resto é **verdadeiro (truthy)**, inclusive `"0"`, `[]` e `{}`.

### Repetindo

```
for (let i = 0; i < 3; i++) {
  console.log(i);            // 0, 1, 2
}

let n = 3;
while (n > 0) {
  console.log(n);            // 3, 2, 1
  n--;
}

const frutas = ["maçã", "uva"];
for (const fruta of frutas) {
  console.log(fruta);
}
```

O **for** é ideal quando se conhece o número de repetições; o **while** quando se repete até uma condição mudar; o **for...of** percorre elementos de uma lista. Use **break** para sair do laço e **continue** para pular uma volta.

### Cuidados

Laços infinitos acontecem quando a condição nunca fica falsa (esquecer o `n--`). Sempre confirme que algo dentro do laço muda a condição.', null, 'Escreva um programa que percorra os números de 1 a 20 e imprima "Fizz" para múltiplos de 3, "Buzz" para múltiplos de 5, "FizzBuzz" para ambos e o próprio número nos demais casos.', 'Condições usam if/else e operadores lógicos; valores como 0, "", null, undefined e NaN são falsy. Laços for, while e for...of repetem blocos, e é preciso garantir que a condição de parada seja alcançada.', 14, 2, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"Haverbeke, M. — Eloquent JavaScript (gratuito online)","url":"https://eloquentjavascript.net"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a6751e59-ce35-5124-86eb-6d37fb703fd5', '4e03ca45-2402-50c7-93ad-4f0c4bacfd9d', 'problem_solving', 'Quantas vezes «console.log» é executado em: for (let i = 0; i < 5; i++) { console.log(i); } ? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a6751e59-ce35-5124-86eb-6d37fb703fd5', '{"accepted":["5"],"numeric":true,"tolerance":0}'::jsonb, 'O laço executa para i = 0, 1, 2, 3 e 4: cinco vezes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('57877521-2e53-5fe5-832a-c8b592370d07', '4e03ca45-2402-50c7-93ad-4f0c4bacfd9d', 'multiple_choice', 'Qual dos valores abaixo é truthy?', '[{"id":"a","text":"0"},{"id":"b","text":"\"\""},{"id":"c","text":"\"0\""},{"id":"d","text":"null"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('57877521-2e53-5fe5-832a-c8b592370d07', '{"correct":"c"}'::jsonb, 'A string "0" não é vazia, portanto é truthy. Os demais valores são falsy.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0fd1f10c-411e-5d93-a4cb-8d5d21936adf', '4e03ca45-2402-50c7-93ad-4f0c4bacfd9d', 'true_false', '«const status = nota >= 7 ? "Aprovado" : "Reprovado";» usa o operador ternário.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0fd1f10c-411e-5d93-a4cb-8d5d21936adf', '{"correct":true}'::jsonb, 'Verdadeiro. O ternário avalia a condição e devolve o valor da esquerda ou da direita dos dois pontos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9a0a3fe2-1fce-5656-9588-fdf303f3d5a2', '4e03ca45-2402-50c7-93ad-4f0c4bacfd9d', 'problem_solving', 'Qual o valor de x ao final? let x = 0; for (let i = 1; i <= 4; i++) { x += i; }  (só o número)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9a0a3fe2-1fce-5656-9588-fdf303f3d5a2', '{"accepted":["10"],"numeric":true,"tolerance":0}'::jsonb, 'x acumula 1 + 2 + 3 + 4 = 10.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('271d47a6-52e2-5f58-8c31-bbd9c59b227b', '5d9c6701-1fdd-5d04-8d27-e45b3b413991', 'js-funcoes-e-escopo', 'Funções, parâmetros e escopo', array['Declarar funções tradicionais e arrow functions','Usar parâmetros, valores padrão e retorno','Entender escopo de bloco e função']::text[], array['Condicionais e laços de repetição']::text[], '## Reutilizando lógica

Funções agrupam um comportamento que podemos chamar várias vezes.

```
function somar(a, b) {
  return a + b;
}

const dobrar = (n) => n * 2;          // arrow function
const saudar = (nome = "visitante") => `Olá, ${nome}!`;

somar(2, 3);          // 5
dobrar(4);            // 8
saudar();             // "Olá, visitante!"
```

- **Parâmetros** são os nomes na declaração; **argumentos** são os valores passados na chamada.
- **return** devolve um valor e encerra a função. Sem return, devolve **undefined**.
- **Valores padrão** (nome = "visitante") valem quando o argumento é omitido.

### Escopo

**Escopo** é onde uma variável existe. Variáveis declaradas com **let** e **const** vivem no **bloco** em que foram criadas (entre chaves); as de dentro de uma função não existem fora dela.

```
function teste() {
  const segredo = 42;
}
// console.log(segredo);   // erro: segredo não está definido aqui
```

### Funções como valores

Em JavaScript, funções são valores: podem ser guardadas em variáveis, passadas como argumentos e devolvidas por outras funções. Isso é a base de métodos como map e filter (próxima lição).

### Boas práticas

Dê nomes que expliquem o que a função faz (**calcularFrete**, não **fazer1**), mantenha cada função com **uma responsabilidade** e evite alterar variáveis externas dentro dela (funções "puras" são mais fáceis de testar).', null, 'Crie uma função calcularMedia que receba um array de notas e devolva a média, e uma função situacao que receba a média e devolva "Aprovado" ou "Reprovado". Teste com 3 conjuntos de notas.', 'Funções encapsulam lógica reutilizável com parâmetros e retorno. Arrow functions têm sintaxe curta. let e const têm escopo de bloco; funções são valores e podem ser passadas como argumentos.', 14, 3, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"The Modern JavaScript Tutorial","url":"https://javascript.info"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ead224f0-030c-543c-b1a7-ab2712f8c9c9', '271d47a6-52e2-5f58-8c31-bbd9c59b227b', 'problem_solving', 'Qual o resultado de somar(2, 3), sendo function somar(a, b) { return a + b; } ? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ead224f0-030c-543c-b1a7-ab2712f8c9c9', '{"accepted":["5"],"numeric":true,"tolerance":0}'::jsonb, 'A função retorna 2 + 3 = 5.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d39036b6-b290-5b48-b51f-ce301d37ceed', '271d47a6-52e2-5f58-8c31-bbd9c59b227b', 'multiple_choice', 'O que uma função sem instrução return devolve?', '[{"id":"a","text":"0"},{"id":"b","text":"null"},{"id":"c","text":"undefined"},{"id":"d","text":"Uma string vazia"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d39036b6-b290-5b48-b51f-ce301d37ceed', '{"correct":"c"}'::jsonb, 'Sem return explícito, a função devolve undefined.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8025d6da-826d-5115-ba75-33d6622c9da1', '271d47a6-52e2-5f58-8c31-bbd9c59b227b', 'true_false', 'Uma variável declarada com const dentro de uma função pode ser usada fora dela.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8025d6da-826d-5115-ba75-33d6622c9da1', '{"correct":false}'::jsonb, 'Falso. O escopo de const e let é o bloco/função em que foram declaradas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9d53c69b-dd20-5f2b-a05b-99489dd41c92', '271d47a6-52e2-5f58-8c31-bbd9c59b227b', 'problem_solving', 'Qual palavra-chave devolve um valor de uma função e a encerra? (digite uma palavra)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9d53c69b-dd20-5f2b-a05b-99489dd41c92', '{"accepted":["return"],"numeric":false,"tolerance":0}'::jsonb, 'return devolve o valor e termina a execução da função.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('fd7523e5-1733-59cd-8c8c-253958fa4aec', '121a9c0e-5aeb-525d-b5ce-4c07ef887f31', 'Dados, assincronismo e erros', 'Arrays, objetos, JSON, Promises e tratamento de falhas.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('ec97c28e-f248-5b7b-b730-f533231cf15e', '121a9c0e-5aeb-525d-b5ce-4c07ef887f31', 'fd7523e5-1733-59cd-8c8c-253958fa4aec', 'Dados e código assíncrono', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'ec97c28e-f248-5b7b-b730-f533231cf15e', 'js-arrays-e-objetos', 'Arrays, objetos e JSON', array['Manipular arrays com push, map, filter, find e reduce','Criar e acessar objetos, usar desestruturação e spread','Converter entre objeto e JSON']::text[], array['Funções, parâmetros e escopo']::text[], '## Listas e registros

Um **array** é uma lista ordenada; um **objeto** agrupa propriedades nomeadas.

```
const precos = [10, 20, 30];
precos.push(40);                 // adiciona no fim
precos.length;                   // 4

const pessoa = { nome: "Ana", idade: 30, ativa: true };
pessoa.nome;                     // "Ana"
pessoa["idade"];                 // 30
```

### Métodos funcionais

Recebem uma função e **não alteram** o array original (retornam um novo):

```
const nums = [1, 2, 3, 4, 5, 6];
nums.map((n) => n * 2);               // [2, 4, 6, 8, 10, 12]
nums.filter((n) => n % 2 === 0);      // [2, 4, 6]
nums.find((n) => n > 3);              // 4 (primeiro que atende)
nums.reduce((soma, n) => soma + n, 0); // 21
```

- **map** transforma cada elemento.
- **filter** mantém os que passam no teste.
- **find** devolve o primeiro que passa (ou undefined).
- **reduce** acumula todos em um único valor.

### Desestruturação e spread

```
const { nome, idade } = pessoa;          // extrai propriedades
const [primeiro, segundo] = precos;      // extrai posições
const copia = { ...pessoa, idade: 31 };  // copia e altera
const todos = [...precos, 50];           // copia e adiciona
```

### JSON

**JSON** é o formato de texto usado para trocar dados entre sistemas:

```
const texto = JSON.stringify({ id: 1, titulo: "Estudar" });
// ''{"id":1,"titulo":"Estudar"}''
const objeto = JSON.parse(texto);
```

JSON só aceita texto com aspas duplas nas chaves e **não** guarda funções nem undefined. Sempre valide dados que chegam de fora antes de confiar neles.', null, 'Dada uma lista de pedidos [{id, cliente, valor}], use filter para pegar os acima de R$ 100, map para obter só os valores e reduce para somar o total. Depois converta o resultado em JSON e de volta para objeto.', 'Arrays e objetos organizam dados. map, filter, find e reduce transformam listas sem alterar o original. Desestruturação e spread simplificam cópias, e JSON converte objetos em texto para troca de dados.', 16, 1, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"Haverbeke, M. — Eloquent JavaScript (gratuito online)","url":"https://eloquentjavascript.net"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bf5afdd9-7df2-53bd-8abb-1cc1aaab5c0f', '7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'multiple_choice', 'O que [1, 2, 3].map((n) => n * 2) retorna?', '[{"id":"a","text":"[1, 2, 3]"},{"id":"b","text":"[2, 4, 6]"},{"id":"c","text":"12"},{"id":"d","text":"[6]"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bf5afdd9-7df2-53bd-8abb-1cc1aaab5c0f', '{"correct":"b"}'::jsonb, 'map aplica a função a cada elemento e retorna um novo array: [2, 4, 6].')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('4d0aa6ed-3ad3-5d35-b571-fcbeb8fe3b34', '7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'problem_solving', 'Qual o resultado de [1, 2, 3, 4].reduce((soma, n) => soma + n, 0)? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('4d0aa6ed-3ad3-5d35-b571-fcbeb8fe3b34', '{"accepted":["10"],"numeric":true,"tolerance":0}'::jsonb, 'reduce acumula a soma: 0 + 1 + 2 + 3 + 4 = 10.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('35be8837-96ef-529d-8263-3459aafce6c3', '7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'problem_solving', 'Quantos elementos tem [1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0)? (só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('35be8837-96ef-529d-8263-3459aafce6c3', '{"accepted":["3"],"numeric":true,"tolerance":0}'::jsonb, 'Os pares são 2, 4 e 6: três elementos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('fadb3c14-bddf-5b06-82a9-027702fcb32d', '7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'matching', 'Associe o método ao que ele faz:', '{"left":[{"id":"1","text":"map"},{"id":"2","text":"filter"},{"id":"3","text":"reduce"}],"right":[{"id":"b","text":"Mantém apenas os que passam no teste"},{"id":"c","text":"Acumula todos em um único valor"},{"id":"a","text":"Transforma cada elemento"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('fadb3c14-bddf-5b06-82a9-027702fcb32d', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Esses três métodos cobrem a maior parte das transformações de listas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b306d800-8019-52dd-a853-2b6c83590fdc', '7f057282-a04c-5112-bbb1-bf3b46a6e40d', 'true_false', 'JSON.parse converte uma string JSON em objeto JavaScript.', null, null, 1, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b306d800-8019-52dd-a853-2b6c83590fdc', '{"correct":true}'::jsonb, 'Verdadeiro. JSON.stringify faz o caminho inverso, convertendo objeto em string.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('8c828aff-f538-5bcf-af65-3f04a4596197', 'ec97c28e-f248-5b7b-b730-f533231cf15e', 'js-assincrono-async-await', 'Código assíncrono: Promises e async/await', array['Explicar por que operações lentas são assíncronas','Usar Promises e async/await','Fazer uma requisição HTTP com fetch']::text[], array['Arrays, objetos e JSON']::text[], '## Esperar sem travar

Operações como ler arquivo, consultar banco ou chamar uma API demoram. Se o programa **esperasse parado**, tudo travaria. JavaScript usa código **assíncrono**: inicia a operação, continua trabalhando e é avisado quando termina. Em servidores Node.js, isso permite atender muitos clientes ao mesmo tempo com uma única thread principal.

### Promise

Uma **Promise** representa um resultado futuro. Tem três estados: **pending** (pendente), **fulfilled** (cumprida, com valor) ou **rejected** (rejeitada, com erro).

```
fetch("https://api.exemplo.com/tarefas")
  .then((resposta) => resposta.json())
  .then((dados) => console.log(dados))
  .catch((erro) => console.error(erro));
```

### async/await

A sintaxe **async/await** deixa o código assíncrono parecido com o sequencial:

```
async function buscarTarefas() {
  try {
    const resposta = await fetch("https://api.exemplo.com/tarefas");
    if (!resposta.ok) {
      throw new Error("Falha ao buscar: " + resposta.status);
    }
    return await resposta.json();
  } catch (erro) {
    console.error(erro.message);
    return [];
  }
}
```

- Uma função **async** sempre devolve uma Promise.
- **await** só pode ser usado dentro de função async (e em módulos, no nível superior) e pausa **a função**, não o programa.
- O **fetch só rejeita em falha de rede**: respostas 404 ou 500 **não** lançam erro; verifique **resposta.ok** (ou o status).

### Várias operações juntas

**Promise.all([p1, p2])** espera todas e falha se uma falhar; é muito mais rápida do que fazer awaits em sequência para tarefas independentes.', null, 'Escreva uma função async que faça duas requisições independentes com Promise.all (por exemplo, usuários e tarefas de uma API pública de testes), verifique resposta.ok e trate erros com try/catch, retornando um objeto com os dois resultados.', 'Operações lentas são assíncronas. Promises representam resultados futuros e async/await torna o código legível. O fetch só rejeita em falha de rede: verifique resposta.ok. Promise.all roda tarefas independentes em paralelo.', 16, 2, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"The Modern JavaScript Tutorial","url":"https://javascript.info"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d30e0a49-f9e7-5e40-8265-a89afeea09ff', '8c828aff-f538-5bcf-af65-3f04a4596197', 'multiple_choice', 'O que uma função declarada com async sempre devolve?', '[{"id":"a","text":"undefined"},{"id":"b","text":"Uma Promise"},{"id":"c","text":"Um array"},{"id":"d","text":"Um número"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d30e0a49-f9e7-5e40-8265-a89afeea09ff', '{"correct":"b"}'::jsonb, 'Funções async sempre retornam uma Promise, mesmo que você retorne um valor simples.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('febb3f2d-1878-563b-9125-03f0a5dfdae7', '8c828aff-f538-5bcf-af65-3f04a4596197', 'true_false', 'Uma resposta HTTP 404 faz o fetch rejeitar automaticamente a Promise.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('febb3f2d-1878-563b-9125-03f0a5dfdae7', '{"correct":false}'::jsonb, 'Falso. O fetch só rejeita em falhas de rede; é preciso verificar resposta.ok ou o status.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('93d35d44-7ace-5dd2-9678-2df47475d1d3', '8c828aff-f538-5bcf-af65-3f04a4596197', 'multiple_choice', 'Para executar duas requisições independentes ao mesmo tempo e esperar ambas, o mais adequado é:', '[{"id":"a","text":"Usar await em sequência"},{"id":"b","text":"Promise.all"},{"id":"c","text":"Um laço while"},{"id":"d","text":"setTimeout"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('93d35d44-7ace-5dd2-9678-2df47475d1d3', '{"correct":"b"}'::jsonb, 'Promise.all inicia as operações juntas e espera todas, reduzindo o tempo total.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('23a1ce40-0859-5ccc-bc20-3a69190dd643', '8c828aff-f538-5bcf-af65-3f04a4596197', 'matching', 'Associe o estado da Promise ao significado:', '{"left":[{"id":"1","text":"pending"},{"id":"2","text":"fulfilled"},{"id":"3","text":"rejected"}],"right":[{"id":"b","text":"Concluída com um valor"},{"id":"c","text":"Concluída com um erro"},{"id":"a","text":"Ainda aguardando o resultado"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('23a1ce40-0859-5ccc-bc20-3a69190dd643', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Uma Promise sai de pending para fulfilled ou rejected e não muda mais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('bb4ac2c9-4a1a-58c8-8cfa-34c60307380d', 'ec97c28e-f248-5b7b-b730-f533231cf15e', 'js-erros-e-modulos', 'Tratamento de erros, módulos e boas práticas', array['Usar try/catch/finally e lançar erros com throw','Organizar código em módulos com import e export','Aplicar boas práticas básicas de qualidade']::text[], array['Código assíncrono: Promises e async/await']::text[], '## Erros acontecem

Dados inválidos, falhas de rede e bugs são inevitáveis. O bom código **antecipa** e **trata** os erros.

```
function dividir(a, b) {
  if (b === 0) {
    throw new Error("Divisão por zero não é permitida");
  }
  return a / b;
}

try {
  console.log(dividir(10, 0));
} catch (erro) {
  console.error("Erro:", erro.message);
} finally {
  console.log("Isso sempre executa");
}
```

- **throw** lança um erro; use **Error** para ter mensagem e pilha de chamadas.
- **try/catch** captura erros lançados dentro do bloco.
- **finally** executa sempre, útil para liberar recursos.
- **Não engula erros**: um catch vazio esconde problemas. Registre (log) ou responda adequadamente.
- Em servidores, **nunca** devolva a pilha de erro ao cliente: ela expõe detalhes internos.

### Módulos

Divida o código em arquivos com responsabilidades claras e conecte com **import/export** (módulos ES):

```
// calculos.js
export function media(notas) {
  return notas.reduce((s, n) => s + n, 0) / notas.length;
}

// app.js
import { media } from "./calculos.js";
console.log(media([6, 8, 10]));   // 8
```

### Boas práticas

- Nomes claros e funções pequenas.
- **const** por padrão; evite variáveis globais.
- **Validar entradas** (tipos, intervalos, formatos) na fronteira do sistema.
- **Testes automatizados** para o comportamento importante (por exemplo, com Jest ou o test runner do Node).
- **Segredos** (chaves, senhas) em variáveis de ambiente, nunca no código nem no Git.
- Use um **linter** e um **formatador** para manter o padrão.', null, 'Crie um módulo validacao.js com funções que validem e-mail e idade, lançando Error com mensagens claras. Importe-as em outro arquivo, teste entradas válidas e inválidas com try/catch e escreva 4 testes simples.', 'Use throw para sinalizar erros e try/catch/finally para tratá-los, sem engolir problemas nem expor detalhes internos. Módulos com import/export organizam o código; validar entradas, testar e guardar segredos fora do código são boas práticas essenciais.', 12, 3, '[{"title":"MDN Web Docs — Guia de JavaScript","url":"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"},{"title":"The Modern JavaScript Tutorial","url":"https://javascript.info"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('fb9a1d8e-6f3b-507d-8920-d9b545d9a639', 'bb4ac2c9-4a1a-58c8-8cfa-34c60307380d', 'multiple_choice', 'Qual bloco SEMPRE é executado, haja erro ou não?', '[{"id":"a","text":"try"},{"id":"b","text":"catch"},{"id":"c","text":"finally"},{"id":"d","text":"throw"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('fb9a1d8e-6f3b-507d-8920-d9b545d9a639', '{"correct":"c"}'::jsonb, 'O bloco finally executa independentemente de ter ocorrido erro, sendo útil para liberar recursos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8d5f06d6-1f69-501d-889f-0bff8575fa20', 'bb4ac2c9-4a1a-58c8-8cfa-34c60307380d', 'true_false', 'Deixar um bloco catch vazio é uma boa prática, pois evita que o programa pare.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8d5f06d6-1f69-501d-889f-0bff8575fa20', '{"correct":false}'::jsonb, 'Falso. Um catch vazio esconde problemas; registre o erro ou trate-o de forma adequada.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6b686dfc-6dd3-5375-834e-48b76a1e441b', 'bb4ac2c9-4a1a-58c8-8cfa-34c60307380d', 'multiple_choice', 'Onde devem ficar chaves de API e senhas de uma aplicação?', '[{"id":"a","text":"Direto no código-fonte versionado"},{"id":"b","text":"Em variáveis de ambiente fora do repositório"},{"id":"c","text":"Em comentários"},{"id":"d","text":"No front-end"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6b686dfc-6dd3-5375-834e-48b76a1e441b', '{"correct":"b"}'::jsonb, 'Segredos não devem ser versionados nem expostos; variáveis de ambiente ou cofres de segredos são o caminho.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9daf7495-288f-51b4-8fcb-9f85c77051e4', 'bb4ac2c9-4a1a-58c8-8cfa-34c60307380d', 'open_response', 'Explique por que um servidor não deve devolver ao cliente a pilha completa de erros (stack trace) e o que fazer no lugar.', null, '["Explica o risco de expor detalhes internos","Propõe resposta genérica ao cliente","Propõe registrar o erro detalhado no servidor","Menciona um identificador de correlação ou status adequado"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9daf7495-288f-51b4-8fcb-9f85c77051e4', '{"model_answer":"A pilha revela caminhos, bibliotecas e lógica interna que ajudam atacantes. O servidor deve responder com status adequado (por exemplo 500) e uma mensagem genérica, com um identificador do erro, registrando o detalhe completo apenas em logs internos.","criteria":["Explica o risco de expor detalhes internos","Propõe resposta genérica ao cliente","Propõe registrar o erro detalhado no servidor","Menciona um identificador de correlação ou status adequado"]}'::jsonb, 'A pilha revela caminhos, bibliotecas e lógica interna que ajudam atacantes. O servidor deve responder com status adequado (por exemplo 500) e uma mensagem genérica, com um identificador do erro, registrando o detalhe completo apenas em logs internos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('7b554a01-c408-51da-ae79-69b58c227136', '121a9c0e-5aeb-525d-b5ce-4c07ef887f31', 'avaliacao-javascript-fundamentos', 'Avaliação final — JavaScript', 'Avaliação final de JavaScript do zero ao backend', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual palavra-chave declara uma constante?","options_json":[{"id":"a","text":"let"},{"id":"b","text":"var"},{"id":"c","text":"const"},{"id":"d","text":"def"}]},{"id":"q2","exercise_type":"problem_solving","question":"Qual o resultado de «typeof true»? (digite o texto retornado, sem aspas)","options_json":null},{"id":"q3","exercise_type":"multiple_choice","question":"O que «\"5\" + 3» resulta?","options_json":[{"id":"a","text":"8"},{"id":"b","text":"\"53\""},{"id":"c","text":"NaN"},{"id":"d","text":"Erro"}]},{"id":"q4","exercise_type":"problem_solving","question":"Quantos elementos tem [10, 20, 30].map((n) => n / 10)? (só o número)","options_json":null},{"id":"q5","exercise_type":"problem_solving","question":"Qual o resultado de [2, 4, 6].reduce((a, b) => a + b, 0)? (só o número)","options_json":null},{"id":"q6","exercise_type":"true_false","question":"Com async/await, o código assíncrono pode ser escrito de forma parecida com o código sequencial.","options_json":null},{"id":"q7","exercise_type":"multiple_choice","question":"Qual a melhor forma de lidar com uma resposta HTTP 500 usando fetch?","options_json":[{"id":"a","text":"Ignorar; fetch já lança erro"},{"id":"b","text":"Verificar resposta.ok e tratar o erro"},{"id":"c","text":"Reiniciar o servidor"},{"id":"d","text":"Converter para JSON sem verificar"}]}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('7b554a01-c408-51da-ae79-69b58c227136', '{"q1":{"answer_key":{"correct":"c"},"explanation":"const declara uma variável que não pode ser reatribuída."},"q2":{"answer_key":{"accepted":["boolean"],"numeric":false,"tolerance":0},"explanation":"true é um valor booleano."},"q3":{"answer_key":{"correct":"b"},"explanation":"Com string, o + concatena."},"q4":{"answer_key":{"accepted":["3"],"numeric":true,"tolerance":0},"explanation":"O map devolve um novo array com o mesmo tamanho do original."},"q5":{"answer_key":{"accepted":["12"],"numeric":true,"tolerance":0},"explanation":"A soma acumulada é 2 + 4 + 6, que resulta em 12."},"q6":{"answer_key":{"correct":true},"explanation":"Verdadeiro. await pausa a função até a Promise ser resolvida."},"q7":{"answer_key":{"correct":"b"},"explanation":"O fetch não rejeita em respostas 4xx/5xx; verifique resposta.ok."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('f64983af-b7be-5ddf-b487-52c80db6d2c5', 'dd60dcc2-3764-5f2f-b0e4-53179135655d', 'backend-fundamentos', 'Fundamentos de backend e APIs', 'Entenda como a web funciona por trás das telas: HTTP, APIs REST, bancos de dados SQL, modelagem, autenticação e segurança, e construa sua primeira API com Node.js.', 'Cliente-servidor, URLs, métodos e códigos de status HTTP; design de APIs REST; SQL (SELECT, INSERT, UPDATE, DELETE, JOIN, GROUP BY); modelagem relacional e normalização; autenticação, autorização, hash de senhas, injeção de SQL e princípio do menor privilégio; primeira API em Node.js com validação e testes.', array['Explicar o ciclo requisição-resposta e usar métodos e status HTTP corretamente','Projetar endpoints REST claros e seguros','Consultar e modificar dados com SQL e relacionar tabelas','Modelar um domínio simples com chaves primárias e estrangeiras','Aplicar práticas básicas de autenticação e proteção contra ataques comuns']::text[], 'beginner', null, 94, 3, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('9df8d4a8-a991-5e8a-a2cf-5d79c5c87844', 'f64983af-b7be-5ddf-b487-52c80db6d2c5', 'Web, HTTP e APIs', 'Como cliente e servidor conversam.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('edfcb272-2d5e-50f9-a7a3-e21683aaebcb', 'f64983af-b7be-5ddf-b487-52c80db6d2c5', '9df8d4a8-a991-5e8a-a2cf-5d79c5c87844', 'HTTP e REST', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('09fb71f0-91cb-538c-a29c-bbce93bcf574', 'edfcb272-2d5e-50f9-a7a3-e21683aaebcb', 'web-e-http', 'Como a web funciona: cliente, servidor e HTTP', array['Descrever o ciclo requisição-resposta','Reconhecer partes de uma URL e cabeçalhos','Associar métodos e códigos de status HTTP']::text[], array['Lógica de programação']::text[], '## Cliente e servidor

Quando você abre um aplicativo, o **cliente** (navegador ou app) envia uma **requisição** a um **servidor**, que processa e devolve uma **resposta**. O protocolo usado é o **HTTP** (e sua versão segura, **HTTPS**, que cifra a comunicação).

### Anatomia de uma requisição

- **Método:** o que se quer fazer.
- **URL:** o endereço do recurso: `https://api.exemplo.com/v1/tarefas?status=aberta` → protocolo, domínio, caminho e parâmetros de consulta.
- **Cabeçalhos (headers):** metadados, como `Content-Type: application/json` e `Authorization`.
- **Corpo (body):** dados enviados (em POST, PUT, PATCH), geralmente em JSON.

### Métodos principais

| Método | Uso típico |
|---|---|
| GET | Ler dados (não altera nada) |
| POST | Criar um recurso |
| PUT | Substituir um recurso por completo |
| PATCH | Alterar parte de um recurso |
| DELETE | Remover um recurso |

### Códigos de status

Agrupados por centena:

- **2xx — sucesso:** 200 OK; 201 Created; 204 No Content.
- **3xx — redirecionamento:** 301, 302.
- **4xx — erro do cliente:** 400 Bad Request (requisição inválida); 401 Unauthorized (não autenticado); 403 Forbidden (autenticado, sem permissão); 404 Not Found; 409 Conflict; 422 Unprocessable Content (dados inválidos); 429 Too Many Requests (limite de uso).
- **5xx — erro do servidor:** 500 Internal Server Error; 503 Service Unavailable.

### Sem estado (stateless)

HTTP é **stateless**: cada requisição é independente; o servidor não "lembra" de você. Por isso as identidades vão em cada requisição (por exemplo, um token no cabeçalho Authorization) ou em cookies.', null, 'Abra as ferramentas de desenvolvedor do navegador (aba Rede/Network), acesse um site e observe uma requisição: método, URL, status e cabeçalhos. Depois, com o comando curl ou uma ferramenta como Insomnia/Postman, faça um GET em uma API pública e leia o JSON retornado.', 'HTTP organiza a conversa cliente-servidor em requisições (método, URL, cabeçalhos, corpo) e respostas com código de status. 2xx é sucesso, 4xx erro do cliente, 5xx erro do servidor. HTTP é stateless.', 14, 1, '[{"title":"MDN Web Docs — HTTP","url":"https://developer.mozilla.org/pt-BR/docs/Web/HTTP"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('143a06d6-17e0-5486-96cd-5e12ed779fbc', '09fb71f0-91cb-538c-a29c-bbce93bcf574', 'multiple_choice', 'Qual código de status indica que o recurso solicitado não foi encontrado?', '[{"id":"a","text":"200"},{"id":"b","text":"401"},{"id":"c","text":"404"},{"id":"d","text":"500"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('143a06d6-17e0-5486-96cd-5e12ed779fbc', '{"correct":"c"}'::jsonb, '404 Not Found indica que o servidor não encontrou o recurso solicitado.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d3f02ddb-2646-536f-aff9-f9b3e9cfb1ad', '09fb71f0-91cb-538c-a29c-bbce93bcf574', 'matching', 'Associe o método HTTP ao uso típico:', '{"left":[{"id":"1","text":"GET"},{"id":"2","text":"POST"},{"id":"3","text":"DELETE"}],"right":[{"id":"b","text":"Criar um recurso"},{"id":"c","text":"Remover um recurso"},{"id":"a","text":"Ler dados"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d3f02ddb-2646-536f-aff9-f9b3e9cfb1ad', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'GET lê, POST cria e DELETE remove recursos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('eb136e77-99f9-5c4a-967a-3b31b30c7792', '09fb71f0-91cb-538c-a29c-bbce93bcf574', 'multiple_choice', 'Qual a diferença entre 401 e 403?', '[{"id":"a","text":"Nenhuma"},{"id":"b","text":"401 = não autenticado; 403 = autenticado, mas sem permissão"},{"id":"c","text":"401 = erro do servidor; 403 = erro do cliente"},{"id":"d","text":"401 = recurso removido; 403 = redirecionamento"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('eb136e77-99f9-5c4a-967a-3b31b30c7792', '{"correct":"b"}'::jsonb, '401 indica falta de autenticação válida; 403 indica que o usuário é conhecido, mas não pode acessar o recurso.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e15e7505-aea8-50a0-ac88-5eedc0fc857d', '09fb71f0-91cb-538c-a29c-bbce93bcf574', 'true_false', 'HTTP é um protocolo stateless: o servidor não guarda memória das requisições anteriores por padrão.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e15e7505-aea8-50a0-ac88-5eedc0fc857d', '{"correct":true}'::jsonb, 'Verdadeiro. Cada requisição é independente; identidade e contexto precisam ir em cada chamada (token, cookie).')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('ffa46bc0-880d-58c7-bd2a-3687989f9faf', 'edfcb272-2d5e-50f9-a7a3-e21683aaebcb', 'apis-rest', 'Projetando APIs REST', array['Modelar recursos e URLs de uma API REST','Usar métodos e status adequados','Aplicar paginação, validação e versionamento']::text[], array['Como a web funciona: cliente, servidor e HTTP']::text[], '## REST: recursos e verbos

**REST** é um estilo arquitetural que modela o sistema como **recursos** (substantivos) identificados por URLs e manipulados com os **métodos HTTP**. Uma API REST costuma trocar **JSON**.

### URLs

Use **substantivos no plural** e hierarquia:

- `GET /tarefas` → lista tarefas.
- `GET /tarefas/42` → detalhe da tarefa 42.
- `POST /tarefas` → cria tarefa (responde **201** com a tarefa criada).
- `PATCH /tarefas/42` → altera parte.
- `DELETE /tarefas/42` → remove (responde **204**).
- `GET /usuarios/7/tarefas` → tarefas do usuário 7.

Evite verbos na URL (`/criarTarefa`): o verbo é o método.

### Idempotência e segurança

Um método é **idempotente** se repetir a chamada produz o mesmo estado final. **GET**, **PUT** e **DELETE** são idempotentes; **POST** em geral não é (duas chamadas criam dois recursos). GET é também **seguro** (não altera o servidor). Isso importa para **retentativas** em caso de falha de rede.

### Boas práticas

- **Validar a entrada** e devolver **400/422** com mensagem clara.
- **Paginação**: nunca devolva listas ilimitadas. Ex.: `GET /tarefas?limite=20&pagina=2` ou cursor.
- **Filtros e ordenação** por parâmetros de consulta.
- **Versionamento** (`/v1/…`) para evoluir sem quebrar clientes.
- **Erros padronizados**: corpo com código e mensagem.
- **Nunca confie no cliente**: autenticação e autorização acontecem **no servidor** em toda requisição.
- **HTTPS** sempre e **limite de requisições** (rate limiting) contra abuso.', '**Resposta de criação:**

```
POST /v1/tarefas
{ "titulo": "Estudar SQL", "prazo": "2027-02-10" }

→ 201 Created
{ "id": 42, "titulo": "Estudar SQL", "prazo": "2027-02-10", "concluida": false }
```', 'Desenhe no papel uma API para uma biblioteca (livros, autores, empréstimos): liste as URLs, os métodos e os status esperados para listar livros, emprestar um livro e devolver um livro. Indique quais endpoints são idempotentes.', 'APIs REST expõem recursos com URLs no plural e usam os métodos HTTP como verbos. GET, PUT e DELETE são idempotentes; POST não. Validação, paginação, versionamento, HTTPS e autorização no servidor são práticas essenciais.', 14, 2, '[{"title":"MDN Web Docs — HTTP","url":"https://developer.mozilla.org/pt-BR/docs/Web/HTTP"},{"title":"Fielding, R. — Architectural Styles and the Design of Network-based Software Architectures (REST), tese de doutorado"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f82497ef-cd80-5d01-92f4-124fc2f6a89c', 'ffa46bc0-880d-58c7-bd2a-3687989f9faf', 'multiple_choice', 'Qual é o melhor endpoint REST para listar as tarefas do usuário 7?', '[{"id":"a","text":"/getTarefasDoUsuario?id=7"},{"id":"b","text":"GET /usuarios/7/tarefas"},{"id":"c","text":"POST /listarTarefas/7"},{"id":"d","text":"/usuarios/tarefas/buscar/7"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f82497ef-cd80-5d01-92f4-124fc2f6a89c', '{"correct":"b"}'::jsonb, 'Recursos aparecem como substantivos em hierarquia, e o verbo é o método HTTP.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('4d57e7eb-5def-596f-8dbe-ce3544426897', 'ffa46bc0-880d-58c7-bd2a-3687989f9faf', 'multiple_choice', 'Qual status é o mais adequado para uma criação bem-sucedida com POST?', '[{"id":"a","text":"200"},{"id":"b","text":"201"},{"id":"c","text":"204"},{"id":"d","text":"301"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('4d57e7eb-5def-596f-8dbe-ce3544426897', '{"correct":"b"}'::jsonb, '201 Created indica que o recurso foi criado, normalmente devolvendo-o no corpo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('5cb9112f-2738-5ba4-ad34-a1b6d8193e4f', 'ffa46bc0-880d-58c7-bd2a-3687989f9faf', 'true_false', 'POST é um método idempotente: chamar duas vezes produz sempre o mesmo estado final.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('5cb9112f-2738-5ba4-ad34-a1b6d8193e4f', '{"correct":false}'::jsonb, 'Falso. POST normalmente cria um novo recurso a cada chamada; PUT e DELETE são idempotentes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('73c11c56-deaf-5b85-b31c-e7919d521d70', 'ffa46bc0-880d-58c7-bd2a-3687989f9faf', 'true_false', 'A autorização pode ficar apenas no aplicativo cliente, pois o servidor confia nele.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('73c11c56-deaf-5b85-b31c-e7919d521d70', '{"correct":false}'::jsonb, 'Falso. Nunca confie no cliente: o servidor deve verificar autenticação e permissão em toda requisição.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('c9f243ff-1e3a-53db-aef7-58747716d3af', 'f64983af-b7be-5ddf-b487-52c80db6d2c5', 'Dados e segurança', 'SQL, modelagem, autenticação e primeira API.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('abc731a3-4916-5ab5-9a4b-253e7a8396b5', 'f64983af-b7be-5ddf-b487-52c80db6d2c5', 'c9f243ff-1e3a-53db-aef7-58747716d3af', 'Bancos de dados, segurança e primeira API', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('626bd8ec-7f7b-5d45-912d-0894243a7af9', 'abc731a3-4916-5ab5-9a4b-253e7a8396b5', 'sql-basico', 'SQL essencial: consultar e modificar dados', array['Escrever SELECT com WHERE, ORDER BY e LIMIT','Inserir, atualizar e remover registros com segurança','Combinar tabelas com JOIN e resumir com GROUP BY']::text[], array['Projetando APIs REST']::text[], '## Bancos relacionais

Um **banco de dados relacional** guarda dados em **tabelas** (linhas = registros, colunas = campos). Cada tabela tem uma **chave primária** (PK) que identifica cada linha. **SQL** é a linguagem para consultá-lo; os exemplos usam sintaxe compatível com PostgreSQL.

### Consultar: SELECT

```
SELECT id, titulo FROM tarefas
WHERE concluida = false
ORDER BY prazo ASC
LIMIT 10;
```

- **SELECT** escolhe as colunas (evite `*` em código de produção).
- **WHERE** filtra linhas (operadores: =, <>, <, >, LIKE, IN, IS NULL, AND, OR).
- **ORDER BY** ordena; **LIMIT** restringe a quantidade.

### Modificar dados

```
INSERT INTO tarefas (titulo, prazo) VALUES (''Estudar SQL'', ''2027-02-10'');
UPDATE tarefas SET concluida = true WHERE id = 42;
DELETE FROM tarefas WHERE id = 42;
```

**Cuidado máximo:** UPDATE e DELETE **sem WHERE** afetam **todas** as linhas. Teste primeiro com SELECT usando o mesmo WHERE e, em produção, use transações.

### Juntar tabelas: JOIN

Dados relacionados ficam em tabelas diferentes, ligados por **chave estrangeira** (FK).

```
SELECT t.titulo, u.nome
FROM tarefas t
JOIN usuarios u ON u.id = t.usuario_id;
```

O **INNER JOIN** (padrão de JOIN) traz só linhas que casam nas duas tabelas; o **LEFT JOIN** mantém todas as da esquerda, mesmo sem correspondência (colunas da direita vêm NULL).

### Agregar: GROUP BY

```
SELECT usuario_id, COUNT(*) AS total
FROM tarefas
GROUP BY usuario_id
HAVING COUNT(*) > 5;
```

Funções: **COUNT**, **SUM**, **AVG**, **MIN**, **MAX**. **WHERE** filtra linhas antes de agrupar; **HAVING** filtra grupos depois.', 'Tabela **pedidos** (id, cliente, valor): (1, Ana, 100), (2, Bia, 250), (3, Ana, 50), (4, Caio, 80).

`SELECT cliente, SUM(valor) FROM pedidos GROUP BY cliente` → Ana 150, Bia 250, Caio 80.', 'Crie (por exemplo, em um banco SQLite ou PostgreSQL local) as tabelas usuarios e tarefas. Insira dados, liste as tarefas abertas por prazo, junte com o nome do usuário e conte tarefas por usuário. Treine um UPDATE: primeiro escreva o SELECT com o WHERE e só depois transforme em UPDATE.', 'SQL consulta com SELECT/WHERE/ORDER BY/LIMIT e modifica com INSERT, UPDATE e DELETE (sempre com WHERE). JOIN combina tabelas por chaves estrangeiras e GROUP BY com funções agregadas resume dados.', 18, 1, '[{"title":"PostgreSQL — Documentação oficial (tutorial de SQL)","url":"https://www.postgresql.org/docs/current/tutorial.html"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a94bc040-f5f4-5050-8dc8-8ec128aba8f7', '626bd8ec-7f7b-5d45-912d-0894243a7af9', 'problem_solving', 'Na tabela pedidos (1, Ana, 100), (2, Bia, 250), (3, Ana, 50), (4, Caio, 80), qual o resultado de SELECT SUM(valor) FROM pedidos WHERE cliente = ''Ana''? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a94bc040-f5f4-5050-8dc8-8ec128aba8f7', '{"accepted":["150"],"numeric":true,"tolerance":0}'::jsonb, 'Os pedidos da Ana somam 100 + 50 = 150.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('322aded9-371f-514e-9a3a-2077933937d4', '626bd8ec-7f7b-5d45-912d-0894243a7af9', 'multiple_choice', 'O que acontece ao executar DELETE FROM tarefas; (sem WHERE)?', '[{"id":"a","text":"Nada"},{"id":"b","text":"Remove todas as linhas da tabela"},{"id":"c","text":"Remove apenas a primeira linha"},{"id":"d","text":"Gera erro obrigatoriamente"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('322aded9-371f-514e-9a3a-2077933937d4', '{"correct":"b"}'::jsonb, 'Sem WHERE, o DELETE alcança todas as linhas. Sempre escreva e teste o filtro antes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8909445b-25bc-51fd-bdd1-8aeafc7b5fc5', '626bd8ec-7f7b-5d45-912d-0894243a7af9', 'matching', 'Associe o conceito à definição:', '{"left":[{"id":"1","text":"Chave primária"},{"id":"2","text":"Chave estrangeira"},{"id":"3","text":"JOIN"}],"right":[{"id":"b","text":"Referencia a chave primária de outra tabela"},{"id":"c","text":"Combina linhas de tabelas relacionadas"},{"id":"a","text":"Identifica cada linha da tabela"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8909445b-25bc-51fd-bdd1-8aeafc7b5fc5', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Chaves primárias e estrangeiras criam os relacionamentos que o JOIN percorre.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('156c3248-0cec-50d8-a7e3-c7bdbaf815b9', '626bd8ec-7f7b-5d45-912d-0894243a7af9', 'multiple_choice', 'Qual cláusula filtra GRUPOS depois do agrupamento?', '[{"id":"a","text":"WHERE"},{"id":"b","text":"HAVING"},{"id":"c","text":"ORDER BY"},{"id":"d","text":"LIMIT"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('156c3248-0cec-50d8-a7e3-c7bdbaf815b9', '{"correct":"b"}'::jsonb, 'WHERE filtra linhas antes de agrupar; HAVING filtra os grupos resultantes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('7d3ae386-db97-59ae-ac70-7023badacf4a', 'abc731a3-4916-5ab5-9a4b-253e7a8396b5', 'modelagem-relacional', 'Modelagem relacional e normalização básica', array['Identificar entidades e relacionamentos 1:N e N:N','Criar tabelas com chaves e restrições','Explicar por que normalizar']::text[], array['SQL essencial: consultar e modificar dados']::text[], '## Do problema às tabelas

Modelar é decidir **quais coisas** o sistema guarda (entidades), **quais características** cada uma tem (atributos) e **como se relacionam**.

Exemplo: uma escola. Entidades: **aluno**, **curso**, **matrícula**.

### Relacionamentos

- **1:N (um para muitos):** um curso tem muitas aulas; cada aula pertence a um curso. A tabela do lado "N" guarda a **chave estrangeira**: `aulas.curso_id`.
- **N:N (muitos para muitos):** um aluno faz vários cursos e um curso tem vários alunos. Cria-se uma **tabela associativa** (matrículas) com as chaves dos dois lados.

```
CREATE TABLE alunos (
  id          bigint generated always as identity primary key,
  nome        text not null,
  email       text not null unique
);
CREATE TABLE cursos (
  id     bigint generated always as identity primary key,
  titulo text not null
);
CREATE TABLE matriculas (
  aluno_id bigint not null references alunos (id) on delete cascade,
  curso_id bigint not null references cursos (id),
  criada_em timestamptz not null default now(),
  primary key (aluno_id, curso_id)
);
```

### Restrições

**NOT NULL**, **UNIQUE**, **CHECK** e **FOREIGN KEY** fazem o **banco** garantir a integridade, em vez de confiar só no código da aplicação.

### Normalização (em termos simples)

- **1ª forma normal:** cada campo guarda **um** valor (nada de lista "SQL, JS" dentro de uma coluna).
- **2ª e 3ª formas:** cada informação **mora em um lugar só**; o nome do curso fica na tabela de cursos, não repetido em cada matrícula.

O objetivo é evitar **redundância e inconsistência**: se o nome do curso muda, atualiza-se uma linha só. Em cenários de leitura muito pesada pode-se desnormalizar de propósito, mas isso é exceção consciente.

### Índices

Um **índice** acelera buscas em colunas muito filtradas ou usadas em joins, ao custo de espaço e de escrita mais lenta. Crie índices guiados por consultas reais.', null, 'Modele um sistema de biblioteca (livros, autores, usuários, empréstimos). Defina as tabelas, as chaves primárias e estrangeiras e diga qual relacionamento é N:N. Escreva os CREATE TABLE e liste três restrições (NOT NULL, UNIQUE, CHECK) que garantiriam dados corretos.', 'Modelagem identifica entidades e relacionamentos. 1:N usa chave estrangeira no lado N; N:N usa tabela associativa. Restrições mantêm a integridade no banco e a normalização evita redundância; índices aceleram consultas.', 14, 2, '[{"title":"PostgreSQL — Documentação oficial (tutorial de SQL)","url":"https://www.postgresql.org/docs/current/tutorial.html"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('adb2f1e4-ed4f-5be1-8fed-766791cf1cf3', '7d3ae386-db97-59ae-ac70-7023badacf4a', 'multiple_choice', 'Como se implementa um relacionamento N:N (alunos e cursos) em um banco relacional?', '[{"id":"a","text":"Colocando uma lista de cursos dentro da tabela de alunos"},{"id":"b","text":"Com uma tabela associativa contendo as chaves dos dois lados"},{"id":"c","text":"Repetindo o aluno em cada linha de curso sem chave"},{"id":"d","text":"Não é possível"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('adb2f1e4-ed4f-5be1-8fed-766791cf1cf3', '{"correct":"b"}'::jsonb, 'A tabela associativa (como matrículas) guarda as chaves estrangeiras dos dois lados.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c56354ea-926f-57f7-9ddd-744660e8396c', '7d3ae386-db97-59ae-ac70-7023badacf4a', 'true_false', 'Guardar vários valores em uma única coluna, como "SQL, JS, Python", respeita a primeira forma normal.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c56354ea-926f-57f7-9ddd-744660e8396c', '{"correct":false}'::jsonb, 'Falso. A 1ª forma normal exige um único valor por campo; listas devem virar linhas em outra tabela.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('416bb580-0808-5d4c-852c-abc93c6f24f9', '7d3ae386-db97-59ae-ac70-7023badacf4a', 'multiple_choice', 'Qual restrição garante que dois usuários não terão o mesmo e-mail?', '[{"id":"a","text":"NOT NULL"},{"id":"b","text":"UNIQUE"},{"id":"c","text":"CHECK"},{"id":"d","text":"DEFAULT"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('416bb580-0808-5d4c-852c-abc93c6f24f9', '{"correct":"b"}'::jsonb, 'UNIQUE impede valores repetidos na coluna.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bcdb47d4-f5d3-5bee-acd1-b63904b1a4ba', '7d3ae386-db97-59ae-ac70-7023badacf4a', 'problem_solving', 'Em um relacionamento 1:N, onde fica a chave estrangeira: no lado "1" ou no lado "N"? (digite 1 ou N)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bcdb47d4-f5d3-5bee-acd1-b63904b1a4ba', '{"accepted":["n"],"numeric":false,"tolerance":0}'::jsonb, 'A chave estrangeira fica no lado N, apontando para a chave primária do lado 1.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('c554fc76-6077-5573-955f-1d47864701d8', 'abc731a3-4916-5ab5-9a4b-253e7a8396b5', 'autenticacao-e-seguranca', 'Autenticação, autorização e segurança básica', array['Diferenciar autenticação e autorização','Armazenar senhas com hash e tratar tokens corretamente','Evitar injeção de SQL e proteger segredos']::text[], array['Projetando APIs REST','SQL essencial: consultar e modificar dados']::text[], '## Quem é você e o que pode fazer?

- **Autenticação**: provar quem você é (login com senha, código, passkey).
- **Autorização**: decidir o que você pode fazer depois de identificado (só o dono edita a própria tarefa).

Confundir as duas é fonte de grandes vulnerabilidades.

### Senhas

- **Nunca** guarde senha em texto puro. Armazene um **hash** com algoritmo próprio para senhas (**Argon2**, **bcrypt** ou **scrypt**), com **salt** único por usuário e custo ajustável. Hashes rápidos como MD5 ou SHA-1 **não servem**.
- Exija tamanho mínimo e permita senhas longas; ofereça **autenticação em dois fatores** quando possível.
- Limite tentativas de login (rate limiting) e responda de forma genérica ("e-mail ou senha incorretos").

### Tokens e sessões

Após o login, o servidor entrega um **token** (por exemplo, **JWT**) ou cria uma **sessão**. Um JWT é **assinado**, não **criptografado**: qualquer um pode **ler** o conteúdo; apenas o servidor pode garantir que não foi alterado. Portanto: não coloque dados sensíveis no JWT, use **expiração curta**, valide a **assinatura e a expiração** em toda requisição e guarde o token em local adequado ao cliente.

### Autorização no servidor

Toda rota deve verificar **quem é o usuário e se pode acessar aquele recurso**. Erro comum: `GET /pedidos/123` devolve o pedido de **qualquer** usuário apenas porque o id existe (falha conhecida como **BOLA/IDOR**). Aplique o **princípio do menor privilégio**: cada conta e cada serviço recebe apenas as permissões necessárias. Em bancos como o PostgreSQL, políticas de linha (**Row Level Security**) fazem o próprio banco filtrar o que cada usuário enxerga.

### Injeção de SQL

Ocorre quando entradas do usuário são **concatenadas** em um comando SQL:

```
// ERRADO: vulnerável
const sql = "SELECT * FROM usuarios WHERE email = ''" + email + "''";
// CERTO: consulta parametrizada
const sql = "SELECT * FROM usuarios WHERE email = $1";
await db.query(sql, [email]);
```

Parâmetros separam **código** de **dados**. Valide também o formato das entradas.

### Segredos e configuração

- **Chaves e senhas fora do código** (variáveis de ambiente ou cofre de segredos); nunca no Git.
- **HTTPS** em todo lugar e **cabeçalhos de segurança**.
- Mensagens de erro genéricas para o cliente; detalhes só nos **logs**.
- **Atualize dependências** e rode auditorias (por exemplo, npm audit).
- Revise a lista **OWASP Top 10** para conhecer os riscos mais comuns.', null, 'Pegue uma rota imaginária `GET /pedidos/:id`. Escreva em pseudocódigo as verificações que o servidor faz: o usuário está autenticado? O pedido pertence a ele? O que responder se não pertencer? Depois reescreva uma consulta SQL concatenada para uma versão parametrizada.', 'Autenticação prova identidade; autorização decide permissões e deve ser feita no servidor em toda requisição. Senhas usam hashes próprios (Argon2/bcrypt) com salt; JWT é assinado, não secreto; consultas parametrizadas evitam injeção de SQL; segredos ficam fora do código.', 16, 3, '[{"title":"OWASP — Top 10 (riscos de segurança em aplicações web)","url":"https://owasp.org/www-project-top-ten/"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1b99df85-6c89-5b76-8bc1-d79d7387b197', 'c554fc76-6077-5573-955f-1d47864701d8', 'multiple_choice', 'Qual é a forma correta de armazenar senhas?', '[{"id":"a","text":"Texto puro"},{"id":"b","text":"MD5 simples"},{"id":"c","text":"Hash com Argon2 ou bcrypt, com salt"},{"id":"d","text":"Criptografia reversível com chave no código"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1b99df85-6c89-5b76-8bc1-d79d7387b197', '{"correct":"c"}'::jsonb, 'Senhas devem ser armazenadas com funções de hash próprias para senhas e salt único; hashes rápidos como MD5 são inadequados.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b32e3948-d344-58ba-951a-e5f603174211', 'c554fc76-6077-5573-955f-1d47864701d8', 'multiple_choice', 'O que evita a injeção de SQL?', '[{"id":"a","text":"Concatenar a entrada do usuário no comando"},{"id":"b","text":"Consultas parametrizadas"},{"id":"c","text":"Esconder as mensagens de erro apenas"},{"id":"d","text":"Usar GET em vez de POST"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b32e3948-d344-58ba-951a-e5f603174211', '{"correct":"b"}'::jsonb, 'Parâmetros mantêm os dados separados do código SQL, impedindo que a entrada altere o comando.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7dbe7a65-c36c-56e9-b970-54de89c2440e', 'c554fc76-6077-5573-955f-1d47864701d8', 'true_false', 'Um JWT é criptografado, então ninguém consegue ler seu conteúdo.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7dbe7a65-c36c-56e9-b970-54de89c2440e', '{"correct":false}'::jsonb, 'Falso. Um JWT comum é apenas assinado; seu conteúdo pode ser lido. Não coloque dados sensíveis nele.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('dd8af36a-7434-51aa-ba6f-bc1115ff7b9d', 'c554fc76-6077-5573-955f-1d47864701d8', 'matching', 'Associe o conceito ao significado:', '{"left":[{"id":"1","text":"Autenticação"},{"id":"2","text":"Autorização"},{"id":"3","text":"Menor privilégio"}],"right":[{"id":"b","text":"Definir o que você pode acessar ou fazer"},{"id":"c","text":"Dar somente as permissões estritamente necessárias"},{"id":"a","text":"Provar quem você é"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('dd8af36a-7434-51aa-ba6f-bc1115ff7b9d', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Autenticar identifica; autorizar limita; menor privilégio reduz o dano em caso de falha.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('dc74a752-4e73-5b82-8aa3-b220534168cc', 'c554fc76-6077-5573-955f-1d47864701d8', 'open_response', 'Uma rota GET /pedidos/123 devolve o pedido de qualquer usuário autenticado. Explique o problema e como corrigi-lo.', null, '["Identifica a falha de autorização (IDOR/BOLA)","Explica que o servidor deve verificar a posse do recurso","Propõe filtro por usuário ou política no banco","Indica resposta adequada (403 ou 404)"]'::jsonb, 2, 5)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('dc74a752-4e73-5b82-8aa3-b220534168cc', '{"model_answer":"É uma falha de autorização (IDOR/BOLA): ter um id válido não dá direito ao recurso. O servidor deve filtrar por usuário (WHERE usuario_id = usuário autenticado) ou usar políticas de linha no banco, respondendo 404 ou 403 quando o pedido não for do usuário.","criteria":["Identifica a falha de autorização (IDOR/BOLA)","Explica que o servidor deve verificar a posse do recurso","Propõe filtro por usuário ou política no banco","Indica resposta adequada (403 ou 404)"]}'::jsonb, 'É uma falha de autorização (IDOR/BOLA): ter um id válido não dá direito ao recurso. O servidor deve filtrar por usuário (WHERE usuario_id = usuário autenticado) ou usar políticas de linha no banco, respondendo 404 ou 403 quando o pedido não for do usuário.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('64375cf5-9e75-57e9-9807-e99a49716109', 'abc731a3-4916-5ab5-9a4b-253e7a8396b5', 'primeira-api-node', 'Sua primeira API com Node.js', array['Criar um servidor HTTP com rotas em Node.js','Validar entradas e devolver status corretos','Planejar testes e configuração por ambiente']::text[], array['Autenticação, autorização e segurança básica','JavaScript do zero ao backend']::text[], '## Do conceito ao código

Node.js executa JavaScript fora do navegador. Com o framework **Express** (muito popular) uma API simples fica assim:

```
import express from "express";

const app = express();
app.use(express.json());              // lê corpo JSON

const tarefas = [];                   // em memória, só para aprender
let proximoId = 1;

app.get("/v1/tarefas", (req, res) => {
  res.json(tarefas);
});

app.post("/v1/tarefas", (req, res) => {
  const { titulo } = req.body ?? {};
  if (typeof titulo !== "string" || titulo.trim().length < 3) {
    return res.status(422).json({ erro: "titulo deve ter ao menos 3 caracteres" });
  }
  const tarefa = { id: proximoId++, titulo: titulo.trim(), concluida: false };
  tarefas.push(tarefa);
  res.status(201).json(tarefa);
});

app.get("/v1/tarefas/:id", (req, res) => {
  const tarefa = tarefas.find((t) => t.id === Number(req.params.id));
  if (!tarefa) return res.status(404).json({ erro: "não encontrada" });
  res.json(tarefa);
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, () => console.log("API na porta " + porta));
```

### O que observar

- **Rotas** ligam método + caminho a uma função (req, res).
- **Validação** logo no início, com status **422/400** e mensagem clara.
- **Status corretos**: 201 na criação, 404 quando não existe.
- **Configuração por ambiente**: porta, URL do banco e chaves em **process.env**.
- Dados em memória somem ao reiniciar: o próximo passo é trocar o array por um banco com **consultas parametrizadas**.

### Testando

Teste com **curl** ou Insomnia, e depois escreva **testes automatizados** (por exemplo, com o test runner do Node e a biblioteca supertest) que verifiquem: lista vazia no início; POST válido retorna 201; POST com título curto retorna 422; GET de id inexistente retorna 404.

### Rumo à produção

**Autenticação** nas rotas, **limite de requisições**, **logs estruturados**, tratamento centralizado de erros, **CORS** restrito às origens necessárias, **HTTPS** e implantação em um serviço com variáveis de ambiente seguras.', null, 'Implemente e rode a API acima. Adicione PATCH /v1/tarefas/:id para marcar como concluída e DELETE devolvendo 204. Escreva 4 testes automatizados cobrindo sucesso e erro. Depois substitua o array por uma tabela em um banco SQL usando consultas parametrizadas.', 'Uma API em Node.js define rotas que recebem requisições, validam entradas e devolvem respostas com status adequados. Configuração fica em variáveis de ambiente; testes automatizados e, depois, autenticação, banco de dados e limites de uso levam a API à produção.', 18, 4, '[{"title":"Node.js — Documentação oficial","url":"https://nodejs.org/docs/latest/api/"},{"title":"MDN Web Docs — HTTP","url":"https://developer.mozilla.org/pt-BR/docs/Web/HTTP"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a15a6b3d-9d9b-5e09-b1d5-33427db34ba6', '64375cf5-9e75-57e9-9807-e99a49716109', 'multiple_choice', 'Que status HTTP a rota POST /v1/tarefas deve devolver quando o título é inválido (muito curto)?', '[{"id":"a","text":"200"},{"id":"b","text":"201"},{"id":"c","text":"422 ou 400"},{"id":"d","text":"500"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a15a6b3d-9d9b-5e09-b1d5-33427db34ba6', '{"correct":"c"}'::jsonb, 'Entradas inválidas são erro do cliente: 422 (ou 400) com mensagem explicando o problema.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0e74ea49-c182-57c3-aed1-9809673a86cb', '64375cf5-9e75-57e9-9807-e99a49716109', 'true_false', 'É correto escrever a porta e as senhas diretamente no código da API e commitá-las no repositório.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0e74ea49-c182-57c3-aed1-9809673a86cb', '{"correct":false}'::jsonb, 'Falso. Configurações e segredos devem vir de variáveis de ambiente, fora do código versionado.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8df16612-13a5-59ec-80f7-22c2ec95659d', '64375cf5-9e75-57e9-9807-e99a49716109', 'problem_solving', 'Qual objeto do Node.js guarda as variáveis de ambiente? (digite process.env ou apenas env)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8df16612-13a5-59ec-80f7-22c2ec95659d', '{"accepted":["process.env","env"],"numeric":false,"tolerance":0}'::jsonb, 'process.env expõe as variáveis de ambiente do processo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f7965501-b44d-5b52-8417-0f3df1e1e1cf', '64375cf5-9e75-57e9-9807-e99a49716109', 'open_response', 'Liste 4 testes automatizados que você escreveria para a API de tarefas, indicando entrada e saída esperada.', null, '["Testa listagem inicial vazia","Testa criação válida com 201","Testa validação inválida com 422","Testa recurso inexistente com 404"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f7965501-b44d-5b52-8417-0f3df1e1e1cf', '{"model_answer":"1) GET /v1/tarefas no início → 200 e []; 2) POST com título \"Estudar\" → 201 com id e concluida=false; 3) POST com título \"ab\" → 422 e mensagem de erro; 4) GET /v1/tarefas/999 → 404.","criteria":["Testa listagem inicial vazia","Testa criação válida com 201","Testa validação inválida com 422","Testa recurso inexistente com 404"]}'::jsonb, '1) GET /v1/tarefas no início → 200 e []; 2) POST com título "Estudar" → 201 com id e concluida=false; 3) POST com título "ab" → 422 e mensagem de erro; 4) GET /v1/tarefas/999 → 404.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('c89f8781-83ea-5a9d-9c57-e9d5fad828b2', 'f64983af-b7be-5ddf-b487-52c80db6d2c5', 'avaliacao-backend-fundamentos', 'Avaliação final — Fundamentos de backend', 'Avaliação final de Fundamentos de backend e APIs', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual código de status indica criação bem-sucedida de um recurso?","options_json":[{"id":"a","text":"200"},{"id":"b","text":"201"},{"id":"c","text":"301"},{"id":"d","text":"404"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Qual o método HTTP mais adequado para ler dados sem alterá-los?","options_json":[{"id":"a","text":"GET"},{"id":"b","text":"POST"},{"id":"c","text":"PUT"},{"id":"d","text":"DELETE"}]},{"id":"q3","exercise_type":"true_false","question":"Em APIs REST, o ideal é usar verbos nas URLs, como /criarTarefa.","options_json":null},{"id":"q4","exercise_type":"multiple_choice","question":"Qual comando SQL altera registros já existentes?","options_json":[{"id":"a","text":"SELECT"},{"id":"b","text":"INSERT"},{"id":"c","text":"UPDATE"},{"id":"d","text":"JOIN"}]},{"id":"q5","exercise_type":"problem_solving","question":"Na tabela vendas (valor): 10, 20, 30, quanto resulta SELECT SUM(valor) FROM vendas? (só o número)","options_json":null},{"id":"q6","exercise_type":"multiple_choice","question":"Como armazenar senhas corretamente?","options_json":[{"id":"a","text":"Em texto puro"},{"id":"b","text":"Com hash Argon2 ou bcrypt e salt"},{"id":"c","text":"Com Base64"},{"id":"d","text":"Com SHA-1 sem salt"}]},{"id":"q7","exercise_type":"multiple_choice","question":"Qual prática previne a injeção de SQL?","options_json":[{"id":"a","text":"Consultas parametrizadas"},{"id":"b","text":"Concatenar entradas"},{"id":"c","text":"Desativar HTTPS"},{"id":"d","text":"Usar nomes de colunas longos"}]},{"id":"q8","exercise_type":"true_false","question":"A autorização deve ser verificada no servidor a cada requisição.","options_json":null}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('c89f8781-83ea-5a9d-9c57-e9d5fad828b2', '{"q1":{"answer_key":{"correct":"b"},"explanation":"201 Created indica que o recurso foi criado."},"q2":{"answer_key":{"correct":"a"},"explanation":"GET é usado para leitura e não deve alterar o estado do servidor."},"q3":{"answer_key":{"correct":false},"explanation":"Falso. A URL identifica o recurso; o verbo é o método HTTP."},"q4":{"answer_key":{"correct":"c"},"explanation":"UPDATE modifica linhas existentes; use sempre com WHERE."},"q5":{"answer_key":{"accepted":["60"],"numeric":true,"tolerance":0},"explanation":"A soma de 10 + 20 + 30 é 60."},"q6":{"answer_key":{"correct":"b"},"explanation":"Hashes próprios para senhas, com salt, dificultam ataques; Base64 é só codificação."},"q7":{"answer_key":{"correct":"a"},"explanation":"Parâmetros separam código e dados."},"q8":{"answer_key":{"correct":true},"explanation":"Verdadeiro. Não se deve confiar no cliente para decidir o que cada usuário pode acessar."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('243a4144-2808-5453-a645-41664bc87eee', '19ba3959-0b76-5e71-b533-48b8fc9b5065', 'english-a1', 'English A1 — primeiros passos', 'Comece o inglês do zero (nível A1 do CEFR): cumprimentos, verbo to be, artigos e plural, números e horas, presente simples, there is/there are e can. Explicações em português e prática em inglês.', 'Cumprimentos e apresentação pessoal; verbo to be (afirmativa, negativa, interrogativa); artigos a/an/the e plural dos substantivos; números, dias, meses e horas; presente simples e advérbios de frequência; there is/there are e preposições de lugar; can/can''t para habilidades e pedidos.', array['Cumprimentar, apresentar-se e fazer perguntas pessoais básicas','Usar o verbo to be e os artigos corretamente','Falar sobre números, horas, datas e rotina','Descrever lugares e objetos com there is/there are e preposições','Expressar habilidades e fazer pedidos simples com can']::text[], 'beginner', 'A1', 68, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('ea30efc1-e904-5b24-9115-4e6423e226b4', '243a4144-2808-5453-a645-41664bc87eee', 'Apresentando-se', 'Cumprimentos, verbo to be, artigos e plural.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('9031bbf9-892b-513b-afb3-1f05dcaf8b0c', '243a4144-2808-5453-a645-41664bc87eee', 'ea30efc1-e904-5b24-9115-4e6423e226b4', 'Apresentações e o verbo to be', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('a18f2605-174c-51ce-8e00-700fb81d6b6f', '9031bbf9-892b-513b-afb3-1f05dcaf8b0c', 'a1-greetings-verb-to-be', 'Greetings e o verbo to be', array['Cumprimentar e despedir-se em inglês','Conjugar o verbo to be no presente','Fazer perguntas e respostas curtas com to be']::text[], '{}'::text[], '## Cumprimentos

- **Hello / Hi** — olá. **Good morning** (até o meio-dia), **Good afternoon**, **Good evening** (ao chegar à noite). **Good night** é despedida antes de dormir.
- **How are you?** — Como vai? Respostas: **I''m fine, thanks. And you?**, **I''m good**, **Not bad**.
- **Nice to meet you.** — Prazer em conhecê-lo(a).
- **Goodbye / Bye / See you later.** — Tchau / Até mais.

### Apresentando-se

```
Hello! My name is Carla. I am from Brazil. I am a student.
What is your name? Where are you from?
```

### Verbo to be (ser/estar)

| Pronome | Afirmativa | Forma curta | Negativa |
|---|---|---|---|
| I | I am | I''m | I am not (I''m not) |
| You | You are | You''re | You are not (aren''t) |
| He / She / It | is | He''s / She''s / It''s | is not (isn''t) |
| We | We are | We''re | are not (aren''t) |
| They | They are | They''re | are not (aren''t) |

**Perguntas:** inverta o verbo e o pronome: **Are you a teacher?** — **Yes, I am.** / **No, I''m not.**

**Pronomes:** I (eu), you (você/vocês), he (ele), she (ela), it (coisa/animal), we (nós), they (eles/elas). Em inglês o **pronome é obrigatório**: diz-se `She is a doctor`, nunca apenas `Is a doctor`.

### Dica

Em inglês, **to be** serve para **ser** e **estar**, mas também para dizer **idade** (`I am 25`, e não `I have 25`) e para sensações como fome (`I am hungry`).', null, 'Escreva um pequeno texto de 5 frases apresentando você: nome, país, profissão, idade e uma pergunta para o leitor. Depois grave-se lendo em voz alta, atento à forma curta (I''m, he''s).', 'Cumprimentos como Hello, Good morning e Nice to meet you iniciam a conversa. O verbo to be (am, is, are) é usado com pronomes obrigatórios, inverte-se para perguntas e também indica idade e sensações.', 14, 1, '[{"title":"Murphy, R. — Essential Grammar in Use (Cambridge University Press)"},{"title":"BBC Learning English","url":"https://www.bbc.co.uk/learningenglish"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a0a8bf91-f85c-5430-b91a-d933cb7315cc', 'a18f2605-174c-51ce-8e00-700fb81d6b6f', 'multiple_choice', 'Complete: "She ___ a doctor."', '[{"id":"a","text":"am"},{"id":"b","text":"is"},{"id":"c","text":"are"},{"id":"d","text":"be"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a0a8bf91-f85c-5430-b91a-d933cb7315cc', '{"correct":"b"}'::jsonb, 'Com he, she e it usa-se is: She is a doctor.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e8423639-c725-5a80-9386-628fc80866b5', 'a18f2605-174c-51ce-8e00-700fb81d6b6f', 'multiple_choice', 'Qual é a pergunta correta?', '[{"id":"a","text":"You are a student?"},{"id":"b","text":"Are you a student?"},{"id":"c","text":"Do you are a student?"},{"id":"d","text":"Is you a student?"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e8423639-c725-5a80-9386-628fc80866b5', '{"correct":"b"}'::jsonb, 'Nas perguntas com to be, invertemos o verbo e o sujeito: Are you a student?')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c9190246-3895-5a47-a9f6-4adbe66c3837', 'a18f2605-174c-51ce-8e00-700fb81d6b6f', 'matching', 'Associe cada pronome à forma correta de to be:', '{"left":[{"id":"1","text":"I"},{"id":"2","text":"He"},{"id":"3","text":"They"}],"right":[{"id":"b","text":"is"},{"id":"c","text":"are"},{"id":"a","text":"am"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c9190246-3895-5a47-a9f6-4adbe66c3837', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'I am, he is, they are: cada pronome usa uma forma específica.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('58c6e77f-30bc-5add-8cf9-5469424430ff', 'a18f2605-174c-51ce-8e00-700fb81d6b6f', 'true_false', 'Em inglês, para dizer a idade usa-se o verbo to be: "I am 25".', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('58c6e77f-30bc-5add-8cf9-5469424430ff', '{"correct":true}'::jsonb, 'Verdadeiro. Diferentemente do português ("tenho 25 anos"), o inglês usa to be para idade.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('fdba49c3-5f4c-5966-9a73-dee7a9ccfe63', '9031bbf9-892b-513b-afb3-1f05dcaf8b0c', 'a1-articles-plurals', 'Artigos (a, an, the) e plural dos substantivos', array['Escolher entre a, an e the','Formar o plural regular e alguns irregulares','Usar this, that, these e those']::text[], array['Greetings e o verbo to be']::text[], '## Artigos

- **a** e **an** são artigos **indefinidos** (um/uma). Usa-se **an** antes de **som** de vogal: *an apple, an hour* (o h é mudo), *an umbrella*; **a** antes de som de consoante: *a book, a university* (som de "you"), *a house*.
- **the** é o artigo **definido** (o/a/os/as) e vale para singular e plural: *the book, the books*. Usa-se quando falamos de algo específico ou já mencionado: *I have a dog. The dog is brown.*
- Muitas vezes **não se usa artigo** com plural de sentido geral: *I like dogs.*

### Plural dos substantivos

- Regra geral: acrescenta-se **-s**: *book → books*.
- Terminados em **-s, -sh, -ch, -x, -z**: acrescenta-se **-es**: *bus → buses, box → boxes*.
- Consoante + **y**: troca-se por **-ies**: *city → cities*.
- Alguns **irregulares**: *man → men, woman → women, child → children, person → people, foot → feet*.

### This, that, these, those

| | Perto | Longe |
|---|---|---|
| Singular | this (este/esta) | that (aquele/aquela) |
| Plural | these | those |

*This is my phone. Those are my keys.*

### Contáveis e incontáveis (primeiro contato)

Palavras como *water, rice, money* são **incontáveis** (sem plural, sem a/an): dizemos *some water*, não *a water*.', null, 'Olhe ao seu redor e escreva 10 frases usando this/that/these/those com objetos que você vê, flexionando corretamente o plural e escolhendo a/an/the.', 'Use an antes de som de vogal e a antes de som de consoante; the é o artigo definido. O plural regular usa -s, -es ou -ies, com irregulares como men e children. This/these indicam o que está perto; that/those o que está longe.', 12, 2, '[{"title":"Murphy, R. — Essential Grammar in Use (Cambridge University Press)"},{"title":"Cambridge Dictionary — Grammar","url":"https://dictionary.cambridge.org/grammar/british-grammar/"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('9affea52-5b86-5f27-9c1e-0404f940a92c', 'fdba49c3-5f4c-5966-9a73-dee7a9ccfe63', 'multiple_choice', 'Escolha o artigo correto: "I have ___ umbrella."', '[{"id":"a","text":"a"},{"id":"b","text":"an"},{"id":"c","text":"the"},{"id":"d","text":"any"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('9affea52-5b86-5f27-9c1e-0404f940a92c', '{"correct":"b"}'::jsonb, 'Umbrella começa com som de vogal: an umbrella.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('275d0503-2ef7-5476-b390-f5b436023777', 'fdba49c3-5f4c-5966-9a73-dee7a9ccfe63', 'problem_solving', 'Qual é o plural de "child"? (digite a palavra)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('275d0503-2ef7-5476-b390-f5b436023777', '{"accepted":["children"],"numeric":false,"tolerance":0}'::jsonb, 'Child tem plural irregular: children.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('564ed3ef-63da-5a63-a4dc-9c4ffcdce24c', 'fdba49c3-5f4c-5966-9a73-dee7a9ccfe63', 'problem_solving', 'Qual é o plural de "city"? (digite a palavra)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('564ed3ef-63da-5a63-a4dc-9c4ffcdce24c', '{"accepted":["cities"],"numeric":false,"tolerance":0}'::jsonb, 'Consoante + y → troca-se y por -ies: cities.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('5e0b489f-e648-56c3-985c-1d7b5bd571c9', 'fdba49c3-5f4c-5966-9a73-dee7a9ccfe63', 'multiple_choice', 'Complete: "___ are my keys." (as chaves estão longe)', '[{"id":"a","text":"This"},{"id":"b","text":"That"},{"id":"c","text":"These"},{"id":"d","text":"Those"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('5e0b489f-e648-56c3-985c-1d7b5bd571c9', '{"correct":"d"}'::jsonb, 'Plural e longe: those. Para plural e perto usa-se these.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('b2cc4b50-04b0-5603-8ca2-c380be845bed', '243a4144-2808-5453-a645-41664bc87eee', 'Rotina e lugares', 'Números, horas, presente simples, there is/are e can.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('78e3ba82-d5d2-5a53-9d38-0859d23e8492', '243a4144-2808-5453-a645-41664bc87eee', 'b2cc4b50-04b0-5603-8ca2-c380be845bed', 'Rotina, lugares e habilidades', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('8eb6ee6b-12aa-5277-aaa3-1300b08bc7dd', '78e3ba82-d5d2-5a53-9d38-0859d23e8492', 'a1-numbers-time-days', 'Números, dias, meses e horas', array['Contar de 0 a 100 e falar preços','Dizer dias da semana e meses','Perguntar e dizer as horas']::text[], array['Greetings e o verbo to be']::text[], '## Números

0 zero, 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten, 11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.

Dezenas: 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred. Combina-se com hífen: *twenty-one, forty-five*. Atenção à pronúncia: **thirteen** (acento no final) × **thirty** (acento no início).

**Preços:** *It''s ten dollars.* / *How much is it?* (Quanto custa?)

### Dias da semana (com letra maiúscula)

Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Usa-se **on**: *on Monday*.

### Meses

January, February, March, April, May, June, July, August, September, October, November, December. Usa-se **in**: *in March*.

### Horas

- **What time is it?** — Que horas são?
- *It''s seven o''clock.* (7:00) / *It''s half past seven* ou *seven thirty* (7:30) / *It''s a quarter past seven* (7:15) / *It''s a quarter to eight* (7:45).
- Para horário do dia: **at**: *I wake up at six.*
- **a.m.** = manhã (0h–11h59); **p.m.** = tarde/noite.

### Resumo de preposições de tempo

**at** + hora (at 8:00), **on** + dia (on Friday), **in** + mês/ano (in May, in 2027).', null, 'Escreva por extenso (em inglês) seu telefone, sua idade, a data de hoje e três horários do seu dia. Treine falar em voz alta: What time is it? It''s ...', 'Os números de 0 a 100 formam-se com regras simples (twenty-one). Dias e meses levam maiúscula; use at com horas, on com dias e in com meses e anos. A pergunta What time is it? tem várias respostas naturais, como half past e a quarter to.', 12, 1, '[{"title":"Murphy, R. — Essential Grammar in Use (Cambridge University Press)"},{"title":"BBC Learning English","url":"https://www.bbc.co.uk/learningenglish"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('069e64ba-75f2-5950-b701-a647b997d58b', '8eb6ee6b-12aa-5277-aaa3-1300b08bc7dd', 'multiple_choice', 'Qual preposição usamos com dias da semana? "I have class ___ Monday."', '[{"id":"a","text":"at"},{"id":"b","text":"on"},{"id":"c","text":"in"},{"id":"d","text":"to"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('069e64ba-75f2-5950-b701-a647b997d58b', '{"correct":"b"}'::jsonb, 'Dias da semana usam on: on Monday.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b4d45aa1-8af9-585b-b064-447cdc45e5b8', '8eb6ee6b-12aa-5277-aaa3-1300b08bc7dd', 'problem_solving', 'Como se escreve o número 15 em inglês? (digite a palavra)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b4d45aa1-8af9-585b-b064-447cdc45e5b8', '{"accepted":["fifteen"],"numeric":false,"tolerance":0}'::jsonb, '15 = fifteen. Cuidado para não confundir com fifty (50).')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a06c706b-0e95-59ef-976d-ab6e0f148ba4', '8eb6ee6b-12aa-5277-aaa3-1300b08bc7dd', 'multiple_choice', '"It''s a quarter past seven" significa:', '[{"id":"a","text":"7:15"},{"id":"b","text":"7:45"},{"id":"c","text":"7:30"},{"id":"d","text":"6:45"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a06c706b-0e95-59ef-976d-ab6e0f148ba4', '{"correct":"a"}'::jsonb, 'A quarter past seven = sete e quinze (7:15).')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('83611954-222f-52d5-96c8-330ca13aafde', '8eb6ee6b-12aa-5277-aaa3-1300b08bc7dd', 'true_false', 'Em inglês, os dias da semana e os meses são escritos com letra maiúscula.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('83611954-222f-52d5-96c8-330ca13aafde', '{"correct":true}'::jsonb, 'Verdadeiro. Monday, Tuesday, January, May... sempre com inicial maiúscula.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('1c189894-a788-5dde-8f3d-803a08f14fb0', '78e3ba82-d5d2-5a53-9d38-0859d23e8492', 'a1-present-simple', 'Presente simples e rotina', array['Formar o presente simples com o -s da 3ª pessoa','Fazer negativas e perguntas com do/does','Usar advérbios de frequência']::text[], array['Números, dias, meses e horas']::text[], '## Presente simples: hábitos e fatos

Usamos o **presente simples** para **rotinas, hábitos e verdades gerais**: *I work in São Paulo. The sun rises in the east.*

### Afirmativa

Verbo no infinitivo (sem to), e na **3ª pessoa do singular (he/she/it)** acrescenta-se **-s**:

*I work. You work. He works. She works. We work. They work.*

Regras: **-es** após -s, -sh, -ch, -x, -o: *watch → watches, go → goes*; consoante + y → **-ies**: *study → studies*. Irregular: *have → has*.

### Negativa e pergunta: do / does

- **Negativa:** *I do not (don''t) work.* / *She does not (doesn''t) work.*
- **Pergunta:** *Do you work here?* / *Does she work here?*
- **Respostas curtas:** *Yes, I do.* / *No, she doesn''t.*

⚠️ Com **does/doesn''t**, o verbo principal **volta ao infinitivo**: *She doesn''t work* (e não *works*); *Does he study?* (e não *studies*).

### Perguntas com palavras interrogativas

*What do you do? Where does he work? What time do you wake up? Why do they study English?*

### Advérbios de frequência

**always** (100%), **usually**, **often**, **sometimes**, **rarely**, **never** (0%). Vêm **antes do verbo principal** e **depois do verbo to be**: *I always drink coffee. She is never late.*

### Exemplo de rotina

*I wake up at 6:30. I have breakfast at 7:00. I usually take the bus to work. I never work on Sundays.*', null, 'Escreva 8 frases sobre a sua rotina (usando at, on, in e advérbios de frequência). Depois transforme 3 delas em frases negativas e 3 em perguntas.', 'O presente simples descreve rotinas: infinitivo, com -s na 3ª pessoa. Negativas e perguntas usam do/does, e o verbo volta ao infinitivo. Advérbios de frequência vêm antes do verbo principal e depois do to be.', 16, 2, '[{"title":"Murphy, R. — Essential Grammar in Use (Cambridge University Press)"},{"title":"Cambridge Dictionary — Grammar","url":"https://dictionary.cambridge.org/grammar/british-grammar/"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('a872fe70-8e31-526b-943f-a91f3d3d8dd3', '1c189894-a788-5dde-8f3d-803a08f14fb0', 'multiple_choice', 'Complete: "She ___ to school by bus."', '[{"id":"a","text":"go"},{"id":"b","text":"goes"},{"id":"c","text":"going"},{"id":"d","text":"is go"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('a872fe70-8e31-526b-943f-a91f3d3d8dd3', '{"correct":"b"}'::jsonb, 'Com she, o verbo recebe -es após o: She goes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b74bce98-9076-528d-83a4-c7dd66614391', '1c189894-a788-5dde-8f3d-803a08f14fb0', 'multiple_choice', 'Qual a frase correta?', '[{"id":"a","text":"She doesn''t works here."},{"id":"b","text":"She doesn''t work here."},{"id":"c","text":"She not work here."},{"id":"d","text":"She don''t work here."}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b74bce98-9076-528d-83a4-c7dd66614391', '{"correct":"b"}'::jsonb, 'Depois de doesn''t, o verbo fica no infinitivo: She doesn''t work here.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f737af7a-84bf-5ab3-9e5f-e692d93a583d', '1c189894-a788-5dde-8f3d-803a08f14fb0', 'multiple_choice', 'Qual a posição correta do advérbio? ', '[{"id":"a","text":"I drink always coffee."},{"id":"b","text":"I always drink coffee."},{"id":"c","text":"Always I drink coffee."},{"id":"d","text":"I drink coffee always (no sentido habitual)"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f737af7a-84bf-5ab3-9e5f-e692d93a583d', '{"correct":"b"}'::jsonb, 'Advérbios de frequência vêm antes do verbo principal: I always drink coffee.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b1777327-b64f-5494-a79d-c1bf9fea0c86', '1c189894-a788-5dde-8f3d-803a08f14fb0', 'open_response', 'Escreva 4 frases sobre a rotina de um dia de semana seu usando pelo menos dois advérbios de frequência e uma negativa.', null, '["Usa o presente simples corretamente","Usa pelo menos dois advérbios de frequência na posição correta","Contém uma frase negativa com don''t ou doesn''t","Usa preposições de tempo (at, on, in) adequadas"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b1777327-b64f-5494-a79d-c1bf9fea0c86', '{"model_answer":"I wake up at 6:30. I usually take the bus to work. I always have lunch at 12:00. I don''t work on Saturdays.","criteria":["Usa o presente simples corretamente","Usa pelo menos dois advérbios de frequência na posição correta","Contém uma frase negativa com don''t ou doesn''t","Usa preposições de tempo (at, on, in) adequadas"]}'::jsonb, 'I wake up at 6:30. I usually take the bus to work. I always have lunch at 12:00. I don''t work on Saturdays.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('c26c93f8-8be3-5ba0-89ac-1c334376ba15', '78e3ba82-d5d2-5a53-9d38-0859d23e8492', 'a1-there-is-can', 'There is/There are, preposições de lugar e can', array['Usar there is e there are para descrever lugares','Usar in, on, under, next to e between','Expressar habilidades e pedidos com can']::text[], array['Artigos (a, an, the) e plural dos substantivos']::text[], '## There is / There are

Servem para dizer que algo **existe** em algum lugar: **there is** (singular e incontável), **there are** (plural).

- *There is a park near my house.*
- *There are two bedrooms in the apartment.*
- Negativa: *There isn''t a bank here. There aren''t any shops.*
- Pergunta: *Is there a bakery near here? Are there any restaurants?* — **Yes, there is. / No, there aren''t.**

Use **some** em frases afirmativas e **any** em negativas e perguntas: *There are some books. There aren''t any chairs.*

### Preposições de lugar

**in** (dentro), **on** (sobre/em cima de, em contato), **under** (embaixo de), **next to** (ao lado de), **between** (entre dois), **in front of** (na frente de), **behind** (atrás de), **near** (perto de).

*The keys are on the table. The cat is under the chair. The bank is next to the pharmacy.*

## Can

**Can** indica **habilidade** e **pedido/permissão**. É um verbo modal: não leva -s na 3ª pessoa nem do/does.

- *I can swim. She can speak English.*
- Negativa: **can''t** (cannot): *He can''t drive.*
- Pergunta: *Can you help me? Can I open the window?* — **Yes, I can. / No, I can''t.**
- Depois de can, o verbo fica no infinitivo sem to: *can play*, *can''t go*.

### Pedidos educados

*Can I have a coffee, please?* / *Can you repeat that, please?* — a palavra **please** suaviza o pedido.', null, 'Descreva seu quarto ou a sua rua com 6 frases usando there is/there are e preposições de lugar. Depois escreva 4 coisas que você pode e 2 que você não pode fazer, usando can e can''t.', 'There is e there are indicam existência; use some em afirmativas e any em negativas e perguntas. As preposições de lugar (in, on, under, next to, between) localizam objetos. Can expressa habilidade e pedido, sem -s e sem do/does.', 14, 3, '[{"title":"Murphy, R. — Essential Grammar in Use (Cambridge University Press)"},{"title":"Cambridge Dictionary — Grammar","url":"https://dictionary.cambridge.org/grammar/british-grammar/"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('5e33d852-a00c-5a2f-bbf3-541d6f700f91', 'c26c93f8-8be3-5ba0-89ac-1c334376ba15', 'multiple_choice', 'Complete: "___ two chairs in the room."', '[{"id":"a","text":"There is"},{"id":"b","text":"There are"},{"id":"c","text":"It is"},{"id":"d","text":"They is"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('5e33d852-a00c-5a2f-bbf3-541d6f700f91', '{"correct":"b"}'::jsonb, 'Com plural usa-se there are: There are two chairs.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('88799331-4ce7-508f-997e-7aa6c58db5e8', 'c26c93f8-8be3-5ba0-89ac-1c334376ba15', 'multiple_choice', 'Complete: "The cat is ___ the table." (embaixo)', '[{"id":"a","text":"on"},{"id":"b","text":"in"},{"id":"c","text":"under"},{"id":"d","text":"between"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('88799331-4ce7-508f-997e-7aa6c58db5e8', '{"correct":"c"}'::jsonb, 'Under significa embaixo de.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f6cc2105-0c78-5a92-bbc4-f372f5fe575d', 'c26c93f8-8be3-5ba0-89ac-1c334376ba15', 'multiple_choice', 'Qual frase está correta?', '[{"id":"a","text":"She cans swim."},{"id":"b","text":"She can swims."},{"id":"c","text":"She can swim."},{"id":"d","text":"She does can swim."}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f6cc2105-0c78-5a92-bbc4-f372f5fe575d', '{"correct":"c"}'::jsonb, 'Can não leva -s e é seguido do verbo no infinitivo sem to: She can swim.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('51b0b415-a77d-5aa9-a0d8-88744caf5249', 'c26c93f8-8be3-5ba0-89ac-1c334376ba15', 'true_false', 'A resposta curta para "Is there a bank near here?" pode ser "Yes, there is."', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('51b0b415-a77d-5aa9-a0d8-88744caf5249', '{"correct":true}'::jsonb, 'Verdadeiro. A resposta curta repete there + is.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('b260811b-3767-58b1-ac67-96b6a9a1aa01', '243a4144-2808-5453-a645-41664bc87eee', 'avaliacao-english-a1', 'Avaliação final — English A1', 'Avaliação final de English A1 — primeiros passos', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Complete: \"I ___ from Brazil.\"","options_json":[{"id":"a","text":"is"},{"id":"b","text":"am"},{"id":"c","text":"are"},{"id":"d","text":"be"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Complete: \"He ___ English every day.\"","options_json":[{"id":"a","text":"study"},{"id":"b","text":"studies"},{"id":"c","text":"studys"},{"id":"d","text":"studying"}]},{"id":"q3","exercise_type":"problem_solving","question":"Qual é o plural de \"box\"? (digite a palavra)","options_json":null},{"id":"q4","exercise_type":"multiple_choice","question":"Complete: \"I have class ___ Friday.\"","options_json":[{"id":"a","text":"at"},{"id":"b","text":"on"},{"id":"c","text":"in"},{"id":"d","text":"to"}]},{"id":"q5","exercise_type":"multiple_choice","question":"Qual frase é a negativa correta?","options_json":[{"id":"a","text":"She doesn''t like coffee."},{"id":"b","text":"She not likes coffee."},{"id":"c","text":"She don''t likes coffee."},{"id":"d","text":"She doesn''t likes coffee."}]},{"id":"q6","exercise_type":"multiple_choice","question":"Complete: \"___ a supermarket near here.\"","options_json":[{"id":"a","text":"There are"},{"id":"b","text":"There is"},{"id":"c","text":"They are"},{"id":"d","text":"Is there"}]},{"id":"q7","exercise_type":"true_false","question":"\"Can\" leva -s na terceira pessoa do singular: \"She cans swim\".","options_json":null},{"id":"q8","exercise_type":"matching","question":"Associe a pergunta à resposta curta:","options_json":{"left":[{"id":"1","text":"Are you a student?"},{"id":"2","text":"Does she work here?"},{"id":"3","text":"Can you swim?"}],"right":[{"id":"b","text":"No, she doesn''t."},{"id":"c","text":"Yes, I can."},{"id":"a","text":"Yes, I am."}]}}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('b260811b-3767-58b1-ac67-96b6a9a1aa01', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Com I, usa-se am: I am from Brazil."},"q2":{"answer_key":{"correct":"b"},"explanation":"Consoante + y vira -ies na 3ª pessoa: studies."},"q3":{"answer_key":{"accepted":["boxes"],"numeric":false,"tolerance":0},"explanation":"Palavras terminadas em x levam -es: boxes."},"q4":{"answer_key":{"correct":"b"},"explanation":"Dias da semana usam on."},"q5":{"answer_key":{"correct":"a"},"explanation":"Com doesn''t o verbo fica no infinitivo: She doesn''t like coffee."},"q6":{"answer_key":{"correct":"b"},"explanation":"Singular: There is a supermarket near here."},"q7":{"answer_key":{"correct":false},"explanation":"Falso. Can é verbo modal e não muda: She can swim."},"q8":{"answer_key":{"pairs":{"1":"a","2":"b","3":"c"}},"explanation":"A resposta curta repete o verbo auxiliar usado na pergunta."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('d082f7e8-aa41-56b3-8e9b-a7256c06f184', '63f16322-fb1c-55be-9080-edcce46f037b', 'ciencia-politica-fundamentos', 'Fundamentos de ciência política', 'Uma introdução plural e apartidária: o que é política, Estado, regimes e sistemas de governo, separação de poderes, eleições, panorama das ideologias e como analisar informações políticas com evidências.', 'Conceitos de poder e política; Estado, formas de Estado e de governo; regimes políticos e sistemas de governo; separação dos poderes e Constituição; sistemas eleitorais e partidos; panorama descritivo das principais ideologias e suas críticas; análise crítica de fatos, argumentos e fontes. O curso não recomenda partidos, candidatos ou ideologias.', array['Distinguir fatos, valores, hipóteses e argumentos em debates políticos','Explicar Estado, regime e sistema de governo com exemplos','Descrever a separação de poderes e a estrutura política brasileira','Compreender como funcionam os sistemas eleitorais','Apresentar o melhor argumento de diferentes correntes de pensamento, com fontes']::text[], 'beginner', null, 86, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('67f1a2cc-3fb7-5be4-9592-384432e76293', 'd082f7e8-aa41-56b3-8e9b-a7256c06f184', 'Conceitos e instituições', 'Poder, Estado, regimes, poderes e eleições.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('af2251fd-9907-5a9e-a76f-dda06dd20388', 'd082f7e8-aa41-56b3-8e9b-a7256c06f184', '67f1a2cc-3fb7-5be4-9592-384432e76293', 'Poder, Estado e regimes', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('7b2458a7-0168-58aa-ab0b-7afab44cd3ee', 'af2251fd-9907-5a9e-a76f-dda06dd20388', 'pol-o-que-e-politica', 'O que é política e o que estuda a ciência política', array['Definir política e poder','Distinguir afirmações de fato, de valor e hipóteses','Reconhecer o compromisso de pluralismo do curso']::text[], '{}'::text[], '## Política vai além de eleições

**Política** é a atividade de tomar e executar **decisões coletivas** sobre como organizar a vida em sociedade: quem decide, como se decide, quem ganha e quem perde o quê. Ela existe em governos, mas também em associações, empresas, escolas e famílias.

### Poder, autoridade e legitimidade

- **Poder:** capacidade de fazer com que outros ajam de determinada forma.
- **Autoridade:** poder reconhecido como **legítimo**.
- **Legitimidade:** aceitação de que o poder é justo ou apropriado. Max Weber descreveu três fontes: **tradicional** (costume), **carismática** (qualidades de um líder) e **racional-legal** (regras e leis impessoais), a base dos Estados modernos.

### O que a ciência política faz

Estuda **instituições** (parlamentos, tribunais, partidos), **comportamentos** (voto, participação), **ideias** e **políticas públicas**, buscando descrever, comparar e explicar. Usa **evidências**: dados, documentos, experimentos, estudos de caso e comparações entre países.

### Fatos, valores e hipóteses

Para analisar o debate político, separe três tipos de afirmação:

- **Afirmação de fato (empírica):** pode ser verificada com evidência. `A inflação de 2023 foi X%` (conferível em fonte oficial).
- **Afirmação de valor (normativa):** diz como as coisas **deveriam** ser. `O Estado deve garantir saúde gratuita` é um juízo de valor, que se discute com argumentos sobre justiça, liberdade e prioridades, não só com dados.
- **Hipótese causal:** propõe relação de causa e efeito. `Mais policiamento reduz crimes` pode ser testada, mas exige cuidado para não confundir correlação com causa.

Muitas discussões azedam porque as pessoas discordam de **valores** e fingem que discordam de **fatos** (ou vice-versa).

### Compromisso deste curso

Este curso é **apartidário e plural**: apresenta correntes de pensamento e seus melhores argumentos e críticas, indica fontes e **não recomenda candidatos, partidos ou ideologias**. A conclusão é sua.', null, 'Escolha uma frase política que você ouviu recentemente. Classifique-a como fato, valor ou hipótese causal. Se for fato, aponte uma fonte primária que poderia verificá-la; se for valor, escreva um argumento a favor e um contra.', 'Política é a tomada de decisões coletivas. Poder legítimo é autoridade. A ciência política usa evidências para descrever e explicar. Separar fatos, valores e hipóteses causais melhora o debate; o curso é plural e não recomenda partidos ou ideologias.', 12, 1, '[{"title":"Bobbio, N.; Matteucci, N.; Pasquino, G. — Dicionário de Política (Editora UnB)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('67f1cc4a-5378-5260-b815-1c76a45fa4c0', '7b2458a7-0168-58aa-ab0b-7afab44cd3ee', 'multiple_choice', 'Qual afirmação é um juízo de valor (normativo)?', '[{"id":"a","text":"A taxa de desemprego foi de 8% no trimestre"},{"id":"b","text":"O governo deve priorizar a educação básica"},{"id":"c","text":"O Senado tem 81 integrantes"},{"id":"d","text":"A inflação caiu em março"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('67f1cc4a-5378-5260-b815-1c76a45fa4c0', '{"correct":"b"}'::jsonb, 'Dizer o que "deve" ser feito é um juízo de valor, não uma afirmação que se resolve apenas com dados.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d0c7b07b-29a7-5850-b369-33a20bcbdda5', '7b2458a7-0168-58aa-ab0b-7afab44cd3ee', 'matching', 'Associe o conceito à definição:', '{"left":[{"id":"1","text":"Poder"},{"id":"2","text":"Legitimidade"},{"id":"3","text":"Hipótese causal"}],"right":[{"id":"b","text":"Aceitação de que o poder é justo ou apropriado"},{"id":"c","text":"Proposta de relação de causa e efeito"},{"id":"a","text":"Capacidade de fazer com que outros ajam de certa forma"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d0c7b07b-29a7-5850-b369-33a20bcbdda5', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Os três conceitos aparecem em quase toda análise política.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b2ff26ae-8639-5195-8b19-b7d4217f2972', '7b2458a7-0168-58aa-ab0b-7afab44cd3ee', 'true_false', 'A ciência política só se interessa por eleições e partidos.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b2ff26ae-8639-5195-8b19-b7d4217f2972', '{"correct":false}'::jsonb, 'Falso. Estuda também instituições, comportamento, ideias e políticas públicas, entre outros temas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('891fd368-3293-5df7-8a2a-3a902c1d036f', '7b2458a7-0168-58aa-ab0b-7afab44cd3ee', 'open_response', 'Dê um exemplo de debate em que as pessoas discordam de valores, mas parecem discordar de fatos. Explique a diferença.', null, '["Identifica um tema concreto","Separa a discordância de valores da discordância factual","Mostra como evidências ajudam com os fatos","Reconhece que valores exigem argumentação ética"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('891fd368-3293-5df7-8a2a-3a902c1d036f', '{"model_answer":"Em debates sobre impostos, duas pessoas podem concordar que a arrecadação aumentou (fato), mas discordar se o Estado deve redistribuir mais ou menos (valor). Dados resolvem o primeiro ponto; o segundo depende de prioridades como igualdade, liberdade e eficiência.","criteria":["Identifica um tema concreto","Separa a discordância de valores da discordância factual","Mostra como evidências ajudam com os fatos","Reconhece que valores exigem argumentação ética"]}'::jsonb, 'Em debates sobre impostos, duas pessoas podem concordar que a arrecadação aumentou (fato), mas discordar se o Estado deve redistribuir mais ou menos (valor). Dados resolvem o primeiro ponto; o segundo depende de prioridades como igualdade, liberdade e eficiência.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('d3a40a46-1b18-581f-b43c-e21eff1289c9', 'af2251fd-9907-5a9e-a76f-dda06dd20388', 'pol-estado-regimes-sistemas', 'Estado, regimes políticos e sistemas de governo', array['Listar os elementos do Estado','Diferenciar forma de Estado, forma de governo, regime e sistema de governo','Comparar presidencialismo e parlamentarismo']::text[], array['O que é política e o que estuda a ciência política']::text[], '## Estado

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

Nenhum sistema é "o certo": cada um tem pontos fortes e fragilidades discutidos por cientistas políticos, como a rigidez dos mandatos no presidencialismo e a necessidade de coalizões estáveis no parlamentarismo.', null, 'Escolha três países (por exemplo, Brasil, Alemanha e França). Preencha uma tabela com forma de Estado, forma de governo, sistema de governo e quem é o chefe de Estado e o chefe de governo. Consulte fontes oficiais ou enciclopédias confiáveis.', 'O Estado tem território, povo e soberania. Distinga forma de Estado (unitário/federal), forma de governo (república/monarquia), regime (democracia, autoritarismo, totalitarismo) e sistema de governo (presidencialismo, parlamentarismo, semipresidencialismo).', 16, 2, '[{"title":"Bobbio, N.; Matteucci, N.; Pasquino, G. — Dicionário de Política (Editora UnB)"},{"title":"Dahl, R. — Poliarquia: Participação e Oposição (Edusp)"},{"title":"Constituição da República Federativa do Brasil de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('4753198a-338d-5749-ac2f-ef121e5b0dd3', 'd3a40a46-1b18-581f-b43c-e21eff1289c9', 'multiple_choice', 'Qual dos itens NÃO é um elemento clássico do Estado?', '[{"id":"a","text":"Território"},{"id":"b","text":"Povo"},{"id":"c","text":"Soberania"},{"id":"d","text":"Partido político majoritário"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('4753198a-338d-5749-ac2f-ef121e5b0dd3', '{"correct":"d"}'::jsonb, 'Território, povo e soberania são os elementos clássicos; partidos não são elemento definidor do Estado.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('34122711-7c1c-5c76-bcc4-346b09df3d2d', 'd3a40a46-1b18-581f-b43c-e21eff1289c9', 'matching', 'Associe cada conceito à pergunta que ele responde:', '{"left":[{"id":"1","text":"Forma de Estado"},{"id":"2","text":"Forma de governo"},{"id":"3","text":"Sistema de governo"}],"right":[{"id":"b","text":"República ou monarquia?"},{"id":"c","text":"Como se relacionam Executivo e Legislativo?"},{"id":"a","text":"Como o poder se distribui no território?"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('34122711-7c1c-5c76-bcc4-346b09df3d2d', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Forma de Estado, forma de governo, regime e sistema de governo respondem a perguntas diferentes.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ac2d0c03-4b4a-5d03-8c49-8bcdb17eb446', 'd3a40a46-1b18-581f-b43c-e21eff1289c9', 'true_false', 'No presidencialismo, em geral, chefe de Estado e chefe de governo são a mesma pessoa.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ac2d0c03-4b4a-5d03-8c49-8bcdb17eb446', '{"correct":true}'::jsonb, 'Verdadeiro. No presidencialismo, o presidente acumula as duas funções.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1688413e-206d-584c-bc7a-ef35c85763bc', 'd3a40a46-1b18-581f-b43c-e21eff1289c9', 'multiple_choice', 'Qual característica é típica do parlamentarismo?', '[{"id":"a","text":"O chefe de governo tem mandato fixo e independe do parlamento"},{"id":"b","text":"O chefe de governo depende da confiança do parlamento e pode cair com voto de desconfiança"},{"id":"c","text":"Não existe Poder Legislativo"},{"id":"d","text":"Os juízes escolhem o primeiro-ministro"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1688413e-206d-584c-bc7a-ef35c85763bc', '{"correct":"b"}'::jsonb, 'No parlamentarismo, o governo responde ao parlamento e pode ser destituído por perda de confiança.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('fca6ec48-7748-56a7-8c23-84c3e79b7bf0', 'af2251fd-9907-5a9e-a76f-dda06dd20388', 'pol-poderes-constituicao', 'Separação dos poderes e Constituição', array['Explicar a separação dos poderes e os freios e contrapesos','Descrever o que é uma Constituição e os direitos fundamentais','Identificar a estrutura dos poderes no Brasil']::text[], array['Estado, regimes políticos e sistemas de governo']::text[], '## Dividir para limitar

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

Significa que **governantes também estão submetidos às leis**. Informações sobre normas e decisões estão disponíveis em fontes primárias (Planalto, Congresso, tribunais).', null, 'Pesquise um caso real em que um poder limitou outro (um veto derrubado, uma lei declarada inconstitucional, uma CPI). Descreva em 5 linhas qual poder agiu, qual instrumento usou e qual foi o resultado, citando a fonte primária.', 'A separação de poderes distribui as funções de executar, legislar e julgar, e os freios e contrapesos fazem cada poder limitar os outros. A Constituição é a lei fundamental que organiza o Estado e garante direitos; no Brasil, a CF/88 define uma República Federativa e um Estado Democrático de Direito.', 14, 3, '[{"title":"Montesquieu — Do Espírito das Leis (1748)"},{"title":"Constituição da República Federativa do Brasil de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d7084e4f-dd57-53ac-a067-5bfb365261b4', 'fca6ec48-7748-56a7-8c23-84c3e79b7bf0', 'matching', 'Associe cada poder à sua função principal:', '{"left":[{"id":"1","text":"Executivo"},{"id":"2","text":"Legislativo"},{"id":"3","text":"Judiciário"}],"right":[{"id":"b","text":"Elaborar leis e fiscalizar o Executivo"},{"id":"c","text":"Aplicar a lei a casos concretos e resolver conflitos"},{"id":"a","text":"Administrar e executar as leis"}]}'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d7084e4f-dd57-53ac-a067-5bfb365261b4', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cada poder exerce uma função típica, ainda que haja funções atípicas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('55bd628a-6dc9-579a-b51b-7f67cc015fd0', 'fca6ec48-7748-56a7-8c23-84c3e79b7bf0', 'multiple_choice', 'Qual exemplo ilustra "freios e contrapesos"?', '[{"id":"a","text":"O presidente poder vetar um projeto de lei e o Congresso poder derrubar o veto"},{"id":"b","text":"Um único órgão fazer, executar e julgar as leis"},{"id":"c","text":"Os poderes nunca interagirem"},{"id":"d","text":"O Judiciário nomear o Legislativo"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('55bd628a-6dc9-579a-b51b-7f67cc015fd0', '{"correct":"a"}'::jsonb, 'O veto e a derrubada do veto mostram dois poderes controlando-se mutuamente.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('d3e2fde0-745a-51f9-8fb9-3d39cf677a9e', 'fca6ec48-7748-56a7-8c23-84c3e79b7bf0', 'true_false', 'Pela Constituição de 1988, os poderes da União são independentes e harmônicos entre si.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('d3e2fde0-745a-51f9-8fb9-3d39cf677a9e', '{"correct":true}'::jsonb, 'Verdadeiro. O art. 2º estabelece que o Legislativo, o Executivo e o Judiciário são independentes e harmônicos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('31280ece-7b5e-589f-a4e9-4c0c093c6988', 'fca6ec48-7748-56a7-8c23-84c3e79b7bf0', 'problem_solving', 'Quantos senadores cada unidade da federação elege no Brasil? (só o número)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('31280ece-7b5e-589f-a4e9-4c0c093c6988', '{"accepted":["3","três","tres"],"numeric":false,"tolerance":0}'::jsonb, 'Cada estado e o Distrito Federal elegem três senadores, totalizando 81.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('9cf6570a-bda8-5811-a5bd-b0c29c1be339', 'af2251fd-9907-5a9e-a76f-dda06dd20388', 'pol-eleicoes-partidos', 'Eleições, sistemas eleitorais e partidos', array['Diferenciar sistema majoritário e proporcional','Descrever o sistema eleitoral brasileiro em linhas gerais','Explicar o papel dos partidos']::text[], array['Separação dos poderes e Constituição']::text[], '## Transformando votos em representantes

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

Dados de candidatos, prestação de contas e resultados estão em fontes oficiais, como o portal do TSE. Para decidir o voto, compare **propostas, histórico e fontes diversas**; este curso não indica candidatos nem partidos.', null, 'Pesquise no portal do TSE o resultado de uma eleição municipal da sua cidade. Identifique quem foi eleito, quantos votos válidos houve e se houve segundo turno. Calcule o percentual do candidato vencedor sobre os votos válidos.', 'Sistemas majoritários elegem quem tem mais votos; os proporcionais distribuem cadeiras conforme a proporção de votos. O Brasil usa majoritário para chefes do Executivo e senadores e proporcional para o Legislativo, exceto o Senado. Partidos organizam a competição; fontes oficiais como o TSE são essenciais para se informar.', 14, 4, '[{"title":"Tribunal Superior Eleitoral — Eleições e sistema eleitoral","url":"https://www.tse.jus.br"},{"title":"Constituição da República Federativa do Brasil de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('3212bd1c-8210-5160-b613-3f17be5df225', '9cf6570a-bda8-5811-a5bd-b0c29c1be339', 'matching', 'Associe o cargo ao sistema eleitoral predominante no Brasil:', '{"left":[{"id":"1","text":"Presidente da República"},{"id":"2","text":"Deputado federal"},{"id":"3","text":"Senador"}],"right":[{"id":"b","text":"Proporcional"},{"id":"c","text":"Majoritário"},{"id":"a","text":"Majoritário, com possibilidade de segundo turno"}]}'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('3212bd1c-8210-5160-b613-3f17be5df225', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cargos do Executivo e de senador são majoritários; deputados e vereadores, proporcionais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8a012cfd-367d-5baf-b568-cde35a0b9aea', '9cf6570a-bda8-5811-a5bd-b0c29c1be339', 'multiple_choice', 'O que caracteriza o sistema proporcional?', '[{"id":"a","text":"Vence apenas quem tem mais votos individualmente"},{"id":"b","text":"As cadeiras são distribuídas conforme a proporção de votos dos partidos"},{"id":"c","text":"Só existem dois partidos"},{"id":"d","text":"Os mandatos são vitalícios"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8a012cfd-367d-5baf-b568-cde35a0b9aea', '{"correct":"b"}'::jsonb, 'No sistema proporcional, a distribuição das cadeiras reflete a proporção de votos recebidos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('25627505-f63c-533c-b4a9-6a11928ab672', '9cf6570a-bda8-5811-a5bd-b0c29c1be339', 'true_false', 'No Brasil, o voto é obrigatório para jovens de 16 e 17 anos.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('25627505-f63c-533c-b4a9-6a11928ab672', '{"correct":false}'::jsonb, 'Falso. Aos 16 e 17 anos o voto é facultativo, assim como para maiores de 70 anos e analfabetos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('11e50537-94db-5969-98af-0d27d8dc666c', '9cf6570a-bda8-5811-a5bd-b0c29c1be339', 'open_response', 'Cite uma vantagem e uma limitação do sistema majoritário e do proporcional.', null, '["Aponta ao menos uma vantagem do majoritário","Aponta ao menos uma limitação do majoritário","Aponta ao menos uma vantagem do proporcional","Aponta ao menos uma limitação do proporcional"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('11e50537-94db-5969-98af-0d27d8dc666c', '{"model_answer":"Majoritário: tende a produzir resultados claros e governos mais definidos, mas deixa sem representação quem votou nos derrotados. Proporcional: reflete melhor a diversidade de votos, mas pode fragmentar o Legislativo em muitos partidos e dificultar a formação de maiorias.","criteria":["Aponta ao menos uma vantagem do majoritário","Aponta ao menos uma limitação do majoritário","Aponta ao menos uma vantagem do proporcional","Aponta ao menos uma limitação do proporcional"]}'::jsonb, 'Majoritário: tende a produzir resultados claros e governos mais definidos, mas deixa sem representação quem votou nos derrotados. Proporcional: reflete melhor a diversidade de votos, mas pode fragmentar o Legislativo em muitos partidos e dificultar a formação de maiorias.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('abe51b14-e651-59ee-b724-719324530682', 'd082f7e8-aa41-56b3-8e9b-a7256c06f184', 'Ideias e análise', 'Panorama das ideologias e análise crítica.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('e3909e52-49f5-50e4-8d68-337909d5b94d', 'd082f7e8-aa41-56b3-8e9b-a7256c06f184', 'abe51b14-e651-59ee-b724-719324530682', 'Ideologias e pensamento crítico', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('13192120-1241-5513-bf5d-f2e9082efd08', 'e3909e52-49f5-50e4-8d68-337909d5b94d', 'pol-panorama-ideologias', 'Panorama plural das principais ideologias', array['Descrever as ideias centrais de diferentes correntes políticas','Apresentar críticas feitas a cada corrente','Reconhecer os limites do eixo esquerda-direita']::text[], array['O que é política e o que estuda a ciência política']::text[], '## Uma advertência inicial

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

Para cada corrente, pergunte: qual **problema** ela quer resolver? Qual **valor** prioriza? Que **evidências** a favorecem ou contrariam? Quais **trade-offs** envolve? Tente expor **o melhor argumento de cada uma** antes de criticá-la.', null, 'Escolha um tema concreto (por exemplo, política de moradia, imposto sobre grandes fortunas ou regulação de plataformas digitais). Escreva em 3 a 4 linhas o melhor argumento que cada uma de três correntes diferentes daria, sem ironia, e depois um dado que você precisaria conferir para avaliá-los.', 'Liberalismo, conservadorismo, socialismo e social-democracia, anarquismo, nacionalismo e movimentos contemporâneos priorizam valores diferentes e recebem críticas diferentes. O eixo esquerda-direita simplifica e varia; discuta propostas e evidências, e exponha o melhor argumento de cada corrente.', 16, 1, '[{"title":"Heywood, A. — Political Ideologies: An Introduction (Palgrave)"},{"title":"Bobbio, N.; Matteucci, N.; Pasquino, G. — Dicionário de Política (Editora UnB)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('eef55e5d-4715-5d72-89ce-b3be7fdb8ccc', '13192120-1241-5513-bf5d-f2e9082efd08', 'matching', 'Associe a corrente à ênfase central descrita por seus defensores:', '{"left":[{"id":"1","text":"Liberalismo clássico"},{"id":"2","text":"Conservadorismo"},{"id":"3","text":"Social-democracia"}],"right":[{"id":"b","text":"Tradição, instituições e mudança gradual"},{"id":"c","text":"Democracia e mercado com Estado de bem-estar para reduzir desigualdades"},{"id":"a","text":"Liberdade individual e limites ao poder do Estado"}]}'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('eef55e5d-4715-5d72-89ce-b3be7fdb8ccc', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cada corrente tem prioridades de valor diferentes; descrevê-las fielmente é o primeiro passo para debater com respeito.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0be4c732-6eb3-5397-8686-ee64313ac18e', '13192120-1241-5513-bf5d-f2e9082efd08', 'true_false', 'O eixo esquerda-direita descreve perfeitamente todas as posições políticas e tem o mesmo significado em todos os países e épocas.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0be4c732-6eb3-5397-8686-ee64313ac18e', '{"correct":false}'::jsonb, 'Falso. Ele é útil mas simplifica, e seu significado muda conforme o país e o momento histórico.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('45d3634a-f60a-5a5d-a0a2-6b5ec723fa85', '13192120-1241-5513-bf5d-f2e9082efd08', 'multiple_choice', 'Qual atitude é recomendada ao estudar uma ideologia?', '[{"id":"a","text":"Aprender apenas as críticas de seus adversários"},{"id":"b","text":"Expor o melhor argumento da corrente e também as críticas que ela recebe"},{"id":"c","text":"Ignorar fontes primárias"},{"id":"d","text":"Rotular quem pensa diferente"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('45d3634a-f60a-5a5d-a0a2-6b5ec723fa85', '{"correct":"b"}'::jsonb, 'O estudo plural combina o melhor argumento de cada corrente com as críticas e as evidências.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2a7710a0-1fcf-5146-bf20-83ebca954e6b', '13192120-1241-5513-bf5d-f2e9082efd08', 'open_response', 'Escolha uma política pública e apresente o melhor argumento de duas correntes diferentes sobre ela, sem caricaturar nenhuma.', null, '["Escolhe uma política pública concreta","Apresenta o argumento de duas correntes com fidelidade","Evita ironia e rótulos","Indica um dado ou evidência para verificar"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2a7710a0-1fcf-5146-bf20-83ebca954e6b', '{"model_answer":"Tema: política de cotas em universidades. Argumento de uma corrente igualitária: reduzem desigualdades históricas e ampliam o acesso. Argumento de uma corrente liberal-meritocrática: o critério ideal deve ser individual, e há alternativas, como ampliar a qualidade do ensino básico. Para avaliar: dados sobre desempenho e permanência dos cotistas e sobre o acesso antes e depois.","criteria":["Escolhe uma política pública concreta","Apresenta o argumento de duas correntes com fidelidade","Evita ironia e rótulos","Indica um dado ou evidência para verificar"]}'::jsonb, 'Tema: política de cotas em universidades. Argumento de uma corrente igualitária: reduzem desigualdades históricas e ampliam o acesso. Argumento de uma corrente liberal-meritocrática: o critério ideal deve ser individual, e há alternativas, como ampliar a qualidade do ensino básico. Para avaliar: dados sobre desempenho e permanência dos cotistas e sobre o acesso antes e depois.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('85eb2c72-3532-5dac-9703-dd44607ed3c7', 'e3909e52-49f5-50e4-8d68-337909d5b94d', 'pol-analise-critica-evidencias', 'Analisando informações políticas com evidências', array['Distinguir correlação e causalidade','Avaliar a qualidade de uma fonte','Reconhecer vieses e falácias comuns no debate político']::text[], array['Panorama plural das principais ideologias']::text[], '## Pensar antes de compartilhar

Notícias, vídeos e publicações políticas misturam **fato, opinião e emoção**. Algumas ferramentas ajudam a analisar com calma.

### 1. Qual é a fonte?

- **Primária:** o documento, dado ou fala original (texto da lei, resultado oficial do TSE, série do IBGE, discurso na íntegra).
- **Secundária:** quem interpreta ou resume (reportagens, análises).
- Pergunte: quem produziu? Com que **método**? Há **conflito de interesse**? A informação aparece em **fontes independentes**? Qual é a **data**? (Estatísticas antigas podem estar desatualizadas.)

### 2. Correlação não é causalidade

Duas coisas variarem juntas não prova que uma causa a outra: pode haver **terceiro fator**, **coincidência** ou **causalidade reversa**. Para sustentar causalidade, estudos buscam **comparações cuidadosas**, **grupos de controle** e experimentos naturais.

### 3. Atenção aos números

- **Absoluto × relativo:** `dobrou` de 1 para 2 casos não é o mesmo que de 1.000 para 2.000.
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
6. Antes de compartilhar, pergunte: "isso é verdadeiro e útil?".', null, 'Escolha uma notícia política recente. Encontre a fonte primária (dado, texto ou documento). Responda: quem produziu a informação? A matéria representa fielmente a fonte? Há outra leitura possível? Se houver gráfico, observe a escala do eixo.', 'Analisar informações políticas exige identificar a fonte (primária ou secundária), separar correlação de causalidade, cuidar de números e escalas e reconhecer vieses e falácias. Checar em fontes diversas e estar aberto a mudar de ideia são hábitos essenciais.', 14, 2, '[{"title":"Bobbio, N.; Matteucci, N.; Pasquino, G. — Dicionário de Política (Editora UnB)"},{"title":"Heywood, A. — Political Ideologies: An Introduction (Palgrave)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8bba7575-515a-5b81-9a98-248611b3c205', '85eb2c72-3532-5dac-9703-dd44607ed3c7', 'multiple_choice', 'Qual é um exemplo de fonte primária?', '[{"id":"a","text":"Um post que resume o conteúdo de uma lei"},{"id":"b","text":"O texto oficial da lei publicado no Diário Oficial"},{"id":"c","text":"Um vídeo de opinião sobre a lei"},{"id":"d","text":"Um comentário em rede social"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8bba7575-515a-5b81-9a98-248611b3c205', '{"correct":"b"}'::jsonb, 'A fonte primária é o documento original; os demais interpretam ou comentam.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('541e93e9-979f-5194-8884-eb60e64400cd', '85eb2c72-3532-5dac-9703-dd44607ed3c7', 'matching', 'Associe a falácia ao seu significado:', '{"left":[{"id":"1","text":"Ad hominem"},{"id":"2","text":"Espantalho"},{"id":"3","text":"Falso dilema"}],"right":[{"id":"b","text":"Distorcer o argumento do outro para derrotá-lo mais fácil"},{"id":"c","text":"Apresentar apenas duas opções quando existem mais"},{"id":"a","text":"Atacar a pessoa e não o argumento"}]}'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('541e93e9-979f-5194-8884-eb60e64400cd', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Reconhecer falácias ajuda a manter o debate focado em argumentos e evidências.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0d8ba5bd-4e5f-5f36-a09a-4895bec481ae', '85eb2c72-3532-5dac-9703-dd44607ed3c7', 'true_false', 'Se duas variáveis variam juntas, uma necessariamente causa a outra.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0d8ba5bd-4e5f-5f36-a09a-4895bec481ae', '{"correct":false}'::jsonb, 'Falso. Pode haver um terceiro fator, coincidência ou causalidade reversa; correlação não prova causa.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('576b2b30-fcbe-5f1f-a47e-d067161673c6', '85eb2c72-3532-5dac-9703-dd44607ed3c7', 'multiple_choice', 'Qual é o problema de um gráfico de colunas com eixo vertical cortado?', '[{"id":"a","text":"Nenhum, é sempre recomendável"},{"id":"b","text":"Pode exagerar diferenças e induzir a erro"},{"id":"c","text":"Impede a leitura dos dados"},{"id":"d","text":"Só funciona com dados negativos"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('576b2b30-fcbe-5f1f-a47e-d067161673c6', '{"correct":"b"}'::jsonb, 'Colunas representam magnitude pelo comprimento; cortar o eixo distorce a comparação.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('254945f5-832a-5c8b-a44c-fe3dcd448e97', 'd082f7e8-aa41-56b3-8e9b-a7256c06f184', 'avaliacao-ciencia-politica-fundamentos', 'Avaliação final — Fundamentos de ciência política', 'Avaliação final de Fundamentos de ciência política', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual afirmação é empírica (de fato) e pode ser verificada com dados?","options_json":[{"id":"a","text":"O governo deve reduzir impostos"},{"id":"b","text":"A taxa de desemprego no 3º trimestre foi X%, segundo o IBGE"},{"id":"c","text":"Todos merecem moradia"},{"id":"d","text":"A política é suja"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Qual dos itens descreve a forma de governo?","options_json":[{"id":"a","text":"Unitário ou federal"},{"id":"b","text":"República ou monarquia"},{"id":"c","text":"Democracia ou autoritarismo"},{"id":"d","text":"Majoritário ou proporcional"}]},{"id":"q3","exercise_type":"true_false","question":"No parlamentarismo, o chefe de governo depende da confiança do parlamento.","options_json":null},{"id":"q4","exercise_type":"multiple_choice","question":"O que representa o sistema de \"freios e contrapesos\"?","options_json":[{"id":"a","text":"Cada poder limita e controla os demais"},{"id":"b","text":"Um poder domina os outros"},{"id":"c","text":"Os poderes não podem interagir"},{"id":"d","text":"Apenas o Judiciário limita os outros"}]},{"id":"q5","exercise_type":"matching","question":"Associe o cargo ao tipo de sistema eleitoral predominante:","options_json":{"left":[{"id":"1","text":"Governador"},{"id":"2","text":"Vereador"},{"id":"3","text":"Prefeito"}],"right":[{"id":"b","text":"Proporcional"},{"id":"c","text":"Majoritário"},{"id":"a","text":"Majoritário"}]}},{"id":"q6","exercise_type":"true_false","question":"O eixo esquerda-direita captura perfeitamente todas as posições e tem o mesmo significado em qualquer país.","options_json":null},{"id":"q7","exercise_type":"multiple_choice","question":"Qual atitude é mais adequada ao avaliar uma notícia política?","options_json":[{"id":"a","text":"Compartilhar rapidamente se concordar"},{"id":"b","text":"Checar a fonte primária e comparar fontes diversas"},{"id":"c","text":"Confiar apenas no título"},{"id":"d","text":"Ignorar a data"}]}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('254945f5-832a-5c8b-a44c-fe3dcd448e97', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Afirmações de fato podem ser verificadas em fontes e dados; as demais expressam valores ou opiniões."},"q2":{"answer_key":{"correct":"b"},"explanation":"República e monarquia são formas de governo; unitário/federal são formas de Estado."},"q3":{"answer_key":{"correct":true},"explanation":"Verdadeiro. O governo pode cair por voto de desconfiança."},"q4":{"answer_key":{"correct":"a"},"explanation":"Freios e contrapesos distribuem controles recíprocos entre os poderes."},"q5":{"answer_key":{"pairs":{"1":"a","2":"b","3":"c"}},"explanation":"Cargos executivos são majoritários; cargos legislativos municipais e estaduais, proporcionais."},"q6":{"answer_key":{"correct":false},"explanation":"Falso. É uma simplificação cujo significado varia com o contexto."},"q7":{"answer_key":{"correct":"b"},"explanation":"Checar fontes primárias e múltiplas fontes reduz o risco de desinformação."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('1243d833-ca85-5015-a6eb-1d17282cdafd', '70052b87-916c-5187-99e7-4759cbe2605a', 'economia-fundamentos', 'Fundamentos de economia', 'Entenda escassez, preços, oferta e demanda, inflação, juros, PIB e câmbio com exemplos do dia a dia e do Brasil, para ler o noticiário econômico e decidir melhor sobre dinheiro.', 'Escassez e custo de oportunidade; oferta, demanda e equilíbrio de mercado; inflação e poder de compra; juros simples e compostos e política monetária; PIB, emprego e crescimento; comércio internacional e câmbio. Aborda correntes econômicas de forma descritiva, sem recomendações de investimento.', array['Explicar escassez, escolha e custo de oportunidade','Analisar mudanças de preço com oferta e demanda','Interpretar inflação e calcular perda de poder de compra','Calcular juros simples e compostos','Ler indicadores como PIB, desemprego e câmbio e entender suas limitações']::text[], 'beginner', null, 72, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('e6246911-88a6-5765-9841-43d69d28b05c', '1243d833-ca85-5015-a6eb-1d17282cdafd', 'Microeconomia: escolhas e mercados', 'Escassez, oferta, demanda e preços.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('d1318d68-ea87-5dd5-949d-c1f38d67eaac', '1243d833-ca85-5015-a6eb-1d17282cdafd', 'e6246911-88a6-5765-9841-43d69d28b05c', 'Escolhas e mercados', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('d7444930-f812-5e0b-8eba-5abcb923efd0', 'd1318d68-ea87-5dd5-949d-c1f38d67eaac', 'eco-escassez-custo-oportunidade', 'Escassez, escolha e custo de oportunidade', array['Definir escassez e explicar por que obriga a escolher','Calcular o custo de oportunidade de uma decisão','Aplicar o raciocínio marginal']::text[], '{}'::text[], '## O problema econômico fundamental

**Economia** estuda como pessoas, empresas e governos **escolhem** como usar recursos **escassos** (tempo, dinheiro, trabalho, terra, capital) para satisfazer desejos que são, em princípio, ilimitados. Como não dá para ter tudo, **toda escolha implica abrir mão de algo**.

### Custo de oportunidade

É o **valor da melhor alternativa que deixamos de lado** ao escolher. Se você tem 3 horas livres e escolhe assistir a uma série em vez de estudar para uma prova, o custo de oportunidade é o que você deixou de ganhar com o estudo (mais preparo, possivelmente uma nota melhor). Custos de oportunidade não aparecem em notas fiscais, mas pesam nas decisões.

**Exemplo:** fazer faculdade custa mensalidade **e** os salários que se deixa de receber, se o tempo de estudo impede um trabalho em tempo integral. Esse salário não recebido faz parte do custo.

### Pensar na margem

Muitas decisões são **graduais**: `mais uma hora de estudo`, `mais uma unidade produzida`. O **raciocínio marginal** compara o **benefício adicional** com o **custo adicional**. Vale a pena fazer mais um enquanto o benefício marginal for maior que o custo marginal.

### Incentivos

Pessoas respondem a **incentivos**: se o preço da energia sobe, o consumo tende a cair; se um bônus depende de metas, o comportamento muda. Bons desenhos de política pública e de gestão consideram incentivos e **efeitos colaterais** (inclusive involuntários).

### Trocas voluntárias geram valor

Quando as duas partes escolhem livremente trocar, em geral ambas esperam sair ganhando. Isso ajuda a explicar a **especialização** e o comércio — mas também há situações (poluição, informação desigual, poder de mercado) em que mercados falham e a discussão sobre regras e intervenção é legítima e plural.

### Duas perguntas da economia

- **Positiva:** *o que é?* (afirmações verificáveis: `o desemprego subiu 1 ponto`).
- **Normativa:** *o que deveria ser?* (juízos de valor: `o salário mínimo deve subir`).

Distinguir as duas é fundamental para um debate honesto.', null, 'Pense em uma decisão importante que você tomou ou vai tomar (por exemplo, comprar algo caro, trocar de emprego, fazer um curso). Liste as alternativas, identifique a melhor alternativa descartada e descreva o custo de oportunidade em dinheiro, tempo e outros benefícios.', 'Escassez obriga a escolher, e todo escolher tem um custo de oportunidade: o valor da melhor alternativa deixada de lado. O raciocínio marginal compara custos e benefícios adicionais, e pessoas respondem a incentivos. Distinga afirmações positivas e normativas.', 12, 1, '[{"title":"Mankiw, N. G. — Introdução à Economia (Cengage)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('edeed275-60d7-55cd-ba53-badb097a6971', 'd7444930-f812-5e0b-8eba-5abcb923efd0', 'multiple_choice', 'O que é custo de oportunidade?', '[{"id":"a","text":"O valor em dinheiro gasto em uma compra"},{"id":"b","text":"O valor da melhor alternativa à qual se renuncia ao fazer uma escolha"},{"id":"c","text":"O custo de produzir uma unidade extra"},{"id":"d","text":"Um imposto sobre oportunidades"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('edeed275-60d7-55cd-ba53-badb097a6971', '{"correct":"b"}'::jsonb, 'O custo de oportunidade inclui tudo a que se renuncia na melhor alternativa descartada, mesmo sem desembolso.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f93f4c81-ef1b-5b3b-b2c6-d1c609e0ec04', 'd7444930-f812-5e0b-8eba-5abcb923efd0', 'true_false', '«O salário mínimo deve subir» é uma afirmação normativa (juízo de valor).', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f93f4c81-ef1b-5b3b-b2c6-d1c609e0ec04', '{"correct":true}'::jsonb, 'Verdadeiro. Ela expressa o que deveria ser, não uma constatação verificável.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('92ddd34b-e070-572c-8b71-12a1835379bc', 'd7444930-f812-5e0b-8eba-5abcb923efd0', 'matching', 'Associe cada tipo de afirmação ao exemplo:', '{"left":[{"id":"1","text":"Positiva"},{"id":"2","text":"Normativa"},{"id":"3","text":"Marginal"}],"right":[{"id":"b","text":"O governo deve aumentar os investimentos em educação"},{"id":"c","text":"Vale produzir mais uma unidade se a receita adicional for maior que o custo adicional"},{"id":"a","text":"A taxa de desemprego subiu 1 ponto percentual"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('92ddd34b-e070-572c-8b71-12a1835379bc', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Afirmações positivas descrevem fatos; as normativas expressam valores; o raciocínio marginal compara variações adicionais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('dfeb124e-7c1a-5e5c-b02c-6b262d39519b', 'd7444930-f812-5e0b-8eba-5abcb923efd0', 'open_response', 'Descreva o custo de oportunidade de passar um sábado inteiro trabalhando como freelancer em vez de descansar e estudar.', null, '["Identifica a melhor alternativa descartada","Considera ganhos e perdas não monetários","Compara com o benefício obtido","Conclui com uma decisão fundamentada"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('dfeb124e-7c1a-5e5c-b02c-6b262d39519b', '{"model_answer":"Ao trabalhar o sábado, abro mão de descanso e de 6 horas de estudo (a melhor alternativa descartada). O custo de oportunidade inclui menor preparo para a prova e cansaço. Se o ganho de R$ 300 superar esse valor para mim, compensa; se não, descarto.","criteria":["Identifica a melhor alternativa descartada","Considera ganhos e perdas não monetários","Compara com o benefício obtido","Conclui com uma decisão fundamentada"]}'::jsonb, 'Ao trabalhar o sábado, abro mão de descanso e de 6 horas de estudo (a melhor alternativa descartada). O custo de oportunidade inclui menor preparo para a prova e cansaço. Se o ganho de R$ 300 superar esse valor para mim, compensa; se não, descarto.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('2474e09d-b7ae-5d5c-9386-8487a046c67c', 'd1318d68-ea87-5dd5-949d-c1f38d67eaac', 'eco-oferta-demanda', 'Oferta, demanda e preços', array['Explicar a lei da demanda e da oferta','Determinar o preço e a quantidade de equilíbrio','Prever o efeito de choques de demanda e oferta']::text[], array['Escassez, escolha e custo de oportunidade']::text[], '## Mercados e preços

Um **mercado** reúne compradores e vendedores de um bem. O **preço** funciona como sinal: informa a escassez relativa e incentiva decisões de consumo e produção.

### Demanda

A **demanda** mostra quanto os consumidores querem comprar a cada preço. **Lei da demanda:** *mantidos constantes outros fatores*, quanto **maior** o preço, **menor** a quantidade demandada (curva decrescente).

A **curva** desloca-se (a demanda aumenta ou diminui) quando mudam: **renda**, **preços de bens relacionados** (substitutos e complementares), **gostos**, **expectativas** e **número de compradores**. Mudança no preço do próprio bem causa **movimento ao longo da curva**, não deslocamento.

### Oferta

A **oferta** mostra quanto os produtores querem vender a cada preço. **Lei da oferta:** quanto **maior** o preço, **maior** a quantidade ofertada (curva crescente). Desloca-se com **custos de produção**, **tecnologia**, **impostos e subsídios**, **expectativas** e **número de vendedores**.

### Equilíbrio

O **preço de equilíbrio** é aquele em que a quantidade demandada **iguala** a ofertada. Se o preço está **acima** dele, sobra produto (excesso de oferta) e há pressão para o preço cair; se está **abaixo**, falta produto (excesso de demanda) e o preço tende a subir.

### Choques

- **Aumento de demanda** (curva desloca para a direita): preço e quantidade de equilíbrio **sobem**.
- **Queda de oferta** (ex.: geada que reduz a safra de café): a curva desloca para a esquerda; o preço **sobe** e a quantidade **cai**.
- **Aumento de oferta** (nova tecnologia): preço **cai**, quantidade **sobe**.

### Elasticidade

A **elasticidade-preço da demanda** mede quanto a quantidade reage a uma mudança de preço. Bens com **substitutos** próximos e que não são essenciais tendem a ser mais **elásticos**; bens essenciais, como remédios de uso contínuo, tendem a ser mais **inelásticos**. Importa para empresas (aumentar o preço aumenta a receita?) e para a política tributária.

### Limites do modelo

Mercados reais têm **informação imperfeita**, **poder de mercado**, **externalidades** (custos ou benefícios para terceiros) e regras. O modelo é um ponto de partida, não uma resposta final.', null, 'Escolha um bem (café, passagem de ônibus, aluguel). Descreva um evento real ou hipotético que desloque a demanda ou a oferta e explique, passo a passo, o efeito sobre preço e quantidade, desenhando o gráfico à mão.', 'A lei da demanda diz que preço maior reduz a quantidade demandada; a lei da oferta, que preço maior aumenta a quantidade ofertada. O equilíbrio iguala as quantidades. Choques deslocam as curvas e alteram preço e quantidade; a elasticidade mostra a sensibilidade ao preço.', 16, 2, '[{"title":"Mankiw, N. G. — Introdução à Economia (Cengage)"},{"title":"Vasconcellos, M. A. S. — Economia: Micro e Macro (Atlas)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f2b4dde8-e579-516f-ac89-02fe209f6252', '2474e09d-b7ae-5d5c-9386-8487a046c67c', 'multiple_choice', 'Uma geada reduz a safra de café. O que tende a ocorrer no mercado de café?', '[{"id":"a","text":"Preço cai e quantidade sobe"},{"id":"b","text":"Preço sobe e quantidade cai"},{"id":"c","text":"Nada muda"},{"id":"d","text":"Preço e quantidade sobem"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f2b4dde8-e579-516f-ac89-02fe209f6252', '{"correct":"b"}'::jsonb, 'A oferta diminui (curva à esquerda): o preço de equilíbrio sobe e a quantidade transacionada cai.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('0ce304b4-180c-5148-bb4c-05119218e6e1', '2474e09d-b7ae-5d5c-9386-8487a046c67c', 'true_false', 'Um aumento do preço do próprio bem desloca a curva de demanda para a esquerda.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('0ce304b4-180c-5148-bb4c-05119218e6e1', '{"correct":false}'::jsonb, 'Falso. Mudança no preço do próprio bem causa movimento ao longo da curva, não deslocamento dela.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e7cd7677-fd2e-59fc-9bd4-73c32612af8e', '2474e09d-b7ae-5d5c-9386-8487a046c67c', 'matching', 'Associe o efeito ao choque:', '{"left":[{"id":"1","text":"Aumento de demanda"},{"id":"2","text":"Aumento de oferta"},{"id":"3","text":"Queda de oferta"}],"right":[{"id":"b","text":"Preço cai e quantidade sobe"},{"id":"c","text":"Preço sobe e quantidade cai"},{"id":"a","text":"Preço e quantidade de equilíbrio sobem"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e7cd7677-fd2e-59fc-9bd4-73c32612af8e', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cada deslocamento de curva produz um efeito previsível no equilíbrio.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('09398cce-f13f-573a-bb1f-777d22bf00ef', '2474e09d-b7ae-5d5c-9386-8487a046c67c', 'multiple_choice', 'Se o preço está acima do equilíbrio, tende a haver:', '[{"id":"a","text":"Excesso de demanda e preços subindo"},{"id":"b","text":"Excesso de oferta e pressão para preços caírem"},{"id":"c","text":"Equilíbrio estável"},{"id":"d","text":"Falta de produtos"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('09398cce-f13f-573a-bb1f-777d22bf00ef', '{"correct":"b"}'::jsonb, 'Acima do equilíbrio, a quantidade ofertada supera a demandada; sobram produtos e o preço tende a cair.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('e1eea798-4ab9-52b0-a807-11a99bcc948b', '1243d833-ca85-5015-a6eb-1d17282cdafd', 'Macroeconomia: economia como um todo', 'Inflação, juros, PIB e câmbio.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('69defcac-1aaa-58e0-b3ff-ff49de6581ae', '1243d833-ca85-5015-a6eb-1d17282cdafd', 'e1eea798-4ab9-52b0-a807-11a99bcc948b', 'Inflação, juros, PIB e câmbio', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('b9541dd4-a2e2-5b50-9670-0d451670cf7d', '69defcac-1aaa-58e0-b3ff-ff49de6581ae', 'eco-inflacao', 'Inflação e poder de compra', array['Definir inflação e explicar como é medida','Calcular perda de poder de compra','Citar causas comuns da inflação']::text[], array['Oferta, demanda e preços']::text[], '## Preços que sobem em geral

**Inflação** é o aumento **generalizado e contínuo** do nível de preços. Quando a inflação é positiva, o mesmo dinheiro **compra menos** com o tempo: perde **poder de compra**. **Deflação** é a queda generalizada dos preços.

### Como se mede

Institutos calculam **índices de preços** a partir do custo de uma **cesta de bens e serviços** típica de consumo. No Brasil, o índice oficial é o **IPCA**, calculado pelo **IBGE**. A variação percentual do índice entre dois períodos é a inflação do período.

### O poder de compra

Se a inflação do ano é 5%, um item que custava R$ 100 passa a custar **R$ 105** (em média). Para manter o poder de compra, o salário precisa ao menos acompanhar essa variação. A **renda real** é a renda nominal corrigida pela inflação. Quem tem dinheiro parado "perde" para a inflação.

### Causas comuns (debatidas)

- **Demanda aquecida:** o consumo cresce mais que a capacidade de produção (inflação de demanda).
- **Custos:** alta de petróleo, energia, câmbio ou salários repassada aos preços (inflação de custos).
- **Expectativas:** se todos esperam preços mais altos, reajustam preços e salários antes, alimentando o processo.
- **Choques de oferta:** quebras de safra, problemas logísticos.
- **Excesso de emissão de moeda** e crises fiscais severas podem levar a inflações altas.

Economistas de diferentes escolas **discutem o peso de cada causa** e quais políticas são mais adequadas.

### Quem controla

No Brasil, o **Conselho Monetário Nacional (CMN)** define a **meta de inflação** e o **Banco Central** usa instrumentos de política monetária, principalmente a **taxa Selic**, para tentar cumpri-la. Consulte os números atuais no site do Banco Central.

### Por que inflação alta preocupa

Reduz o poder de compra, atinge mais quem tem renda fixa e menos acesso a proteção, **dificulta o planejamento** e distorce decisões. Inflação muito baixa ou deflação prolongada também pode ser problemática, pois adia consumo e investimento.', 'Um salário de R$ 3.000 e inflação de 4% no ano: para manter o poder de compra, o salário deveria passar a R$ 3.120 (3.000 × 1,04). Se o reajuste for só de 2%, o salário real **caiu** cerca de 2%.', 'Consulte no site do IBGE a variação do IPCA acumulada em 12 meses. Calcule quanto um item que custava R$ 200 há um ano deveria custar hoje se subisse exatamente igual ao IPCA, e compare com o seu reajuste salarial (se tiver).', 'Inflação é o aumento generalizado e contínuo dos preços e reduz o poder de compra. No Brasil, o IPCA (IBGE) é o índice oficial; a meta é definida pelo CMN e o Banco Central usa a Selic para persegui-la. As causas são debatidas por economistas de diferentes escolas.', 14, 1, '[{"title":"IBGE — Índices de preços e contas nacionais","url":"https://www.ibge.gov.br"},{"title":"Banco Central do Brasil — Educação financeira e política monetária","url":"https://www.bcb.gov.br"},{"title":"Mankiw, N. G. — Introdução à Economia (Cengage)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('200661de-5d2d-5201-b2a4-d8be77f0864a', 'b9541dd4-a2e2-5b50-9670-0d451670cf7d', 'problem_solving', 'Um produto custava R$ 200 e subiu 5%. Quanto custa agora, em reais? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('200661de-5d2d-5201-b2a4-d8be77f0864a', '{"accepted":["210"],"numeric":true,"tolerance":0.01}'::jsonb, 'Aumento de 5% equivale a multiplicar por 1,05: 200 × 1,05 = 210 reais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2612d208-4073-500c-bfb6-4d4ce69c0d39', 'b9541dd4-a2e2-5b50-9670-0d451670cf7d', 'multiple_choice', 'Qual órgão calcula o IPCA, índice oficial de inflação no Brasil?', '[{"id":"a","text":"Banco Central"},{"id":"b","text":"IBGE"},{"id":"c","text":"Receita Federal"},{"id":"d","text":"TSE"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2612d208-4073-500c-bfb6-4d4ce69c0d39', '{"correct":"b"}'::jsonb, 'O IBGE calcula o IPCA; o Banco Central persegue a meta de inflação.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('66c2607a-2dc6-5b61-bfcd-fe9bf6973351', 'b9541dd4-a2e2-5b50-9670-0d451670cf7d', 'true_false', 'Se o salário sobe 2% e a inflação é de 5%, o poder de compra aumenta.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('66c2607a-2dc6-5b61-bfcd-fe9bf6973351', '{"correct":false}'::jsonb, 'Falso. O salário real cai porque os preços sobem mais que o salário.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6f19f647-92d8-5a27-9030-6f327e89412c', 'b9541dd4-a2e2-5b50-9670-0d451670cf7d', 'multiple_choice', 'Qual instrumento principal o Banco Central usa para buscar a meta de inflação?', '[{"id":"a","text":"A taxa Selic"},{"id":"b","text":"A tabela do imposto de renda"},{"id":"c","text":"O preço do dólar fixado por lei"},{"id":"d","text":"A cotação das ações"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6f19f647-92d8-5a27-9030-6f327e89412c', '{"correct":"a"}'::jsonb, 'A taxa básica de juros (Selic) influencia o consumo, o crédito e as expectativas de inflação.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('4959d18e-9b3e-541c-97a0-418e2d745ac0', '69defcac-1aaa-58e0-b3ff-ff49de6581ae', 'eco-juros-selic', 'Juros simples, compostos e a taxa Selic', array['Calcular juros simples e compostos','Entender como a Selic influencia a economia','Perceber os efeitos dos juros em dívidas e poupança']::text[], array['Inflação e poder de compra']::text[], '## O preço do dinheiro no tempo

**Juros** são o preço pago por usar dinheiro de terceiros (ou o ganho por emprestar). Dinheiro hoje vale mais que dinheiro amanhã porque pode ser usado, rende e há risco e inflação.

### Juros simples

Calculados **sempre sobre o capital inicial**: `J = C × i × n` e `M = C + J`, em que C é o capital, i a taxa por período e n o número de períodos.

R$ 1.000 a 10% ao mês por 3 meses: J = 1.000 × 0,10 × 3 = R$ 300; M = R$ 1.300.

### Juros compostos

Os juros de cada período **incorporam-se ao capital** e rendem juros nos períodos seguintes ("juros sobre juros"): `M = C × (1 + i)^n`.

R$ 1.000 a 10% ao mês por 3 meses: M = 1.000 × 1,1³ = 1.000 × 1,331 = **R$ 1.331** (e não R$ 1.300). Quanto maior o prazo e a taxa, maior a diferença.

### Efeito nas dívidas

Juros compostos explicam por que **dívidas caras** (cartão rotativo, cheque especial) crescem rapidamente e por que investir cedo ajuda: o tempo é aliado de quem poupa e adversário de quem se endivida em taxas altas. Sempre compare **taxas na mesma unidade de tempo** (ao mês × ao ano; 1% ao mês corresponde a cerca de 12,68% ao ano, não 12%).

### A taxa Selic

A **Selic** é a **taxa básica de juros** da economia brasileira. É definida pelo **Comitê de Política Monetária (Copom)** do Banco Central, que se reúne periodicamente. Ao elevar a Selic, o crédito encarece, o consumo e o investimento tendem a esfriar e a inflação desacelera; ao reduzi-la, ocorre o oposto. O efeito não é imediato e depende de outros fatores, e há debate sobre o nível adequado e os custos de cada decisão (por exemplo, para o crescimento e para o custo da dívida pública).

### Taxa real

A **taxa real** de juros desconta a inflação: de forma aproximada, taxa real ≈ taxa nominal − inflação. Um investimento que rende 8% ao ano com inflação de 5% ao ano tem rendimento real próximo de 3%.

### Cuidado

Este curso é educacional e **não recomenda produtos financeiros**. Antes de decidir, compare custos, riscos e liquidez e consulte fontes confiáveis.', null, 'Calcule, em uma planilha, o saldo de R$ 2.000 a 2% ao mês por 12 meses nos regimes simples e composto. Em seguida simule uma dívida de R$ 1.000 a 12% ao mês por 6 meses e compare quanto foi pago de juros.', 'Juros simples incidem só sobre o capital; os compostos incidem também sobre os juros acumulados (M = C × (1 + i)^n). A Selic, definida pelo Copom, influencia crédito, consumo e inflação. Taxas devem ser comparadas na mesma unidade de tempo e a taxa real desconta a inflação.', 16, 2, '[{"title":"Banco Central do Brasil — Educação financeira e política monetária","url":"https://www.bcb.gov.br"},{"title":"Mankiw, N. G. — Introdução à Economia (Cengage)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7e00fd08-67e0-5af4-846c-54c897c41fa5', '4959d18e-9b3e-541c-97a0-418e2d745ac0', 'problem_solving', 'R$ 1.000 a 10% ao mês em juros SIMPLES por 3 meses. Qual o montante final em reais? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7e00fd08-67e0-5af4-846c-54c897c41fa5', '{"accepted":["1300"],"numeric":true,"tolerance":0.01}'::jsonb, 'J = 1.000 × 0,10 × 3 = 300; M = 1.300.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('421a464e-a9ad-5b6b-be64-470c86bb33a7', '4959d18e-9b3e-541c-97a0-418e2d745ac0', 'problem_solving', 'R$ 1.000 a 10% ao mês em juros COMPOSTOS por 2 meses. Qual o montante final em reais? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('421a464e-a9ad-5b6b-be64-470c86bb33a7', '{"accepted":["1210"],"numeric":true,"tolerance":0.01}'::jsonb, 'M = 1.000 × 1,1² = 1.000 × 1,21 = 1.210.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f2a8c611-b933-529a-beb3-95420e3f704f', '4959d18e-9b3e-541c-97a0-418e2d745ac0', 'true_false', 'Quem define a taxa Selic é o Copom, do Banco Central.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f2a8c611-b933-529a-beb3-95420e3f704f', '{"correct":true}'::jsonb, 'Verdadeiro. O Comitê de Política Monetária decide a meta da taxa Selic.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7332ff2b-b895-5009-81ef-ca93604e8a1f', '4959d18e-9b3e-541c-97a0-418e2d745ac0', 'multiple_choice', 'Um investimento rende 8% ao ano e a inflação é de 5% ao ano. O rendimento real é aproximadamente:', '[{"id":"a","text":"13%"},{"id":"b","text":"3%"},{"id":"c","text":"40%"},{"id":"d","text":"0%"}]'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7332ff2b-b895-5009-81ef-ca93604e8a1f', '{"correct":"b"}'::jsonb, 'A taxa real aproximada é a nominal menos a inflação: 8% − 5% = 3%.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('078d6676-ddb3-544b-9a60-caa6243f4913', '69defcac-1aaa-58e0-b3ff-ff49de6581ae', 'eco-pib-emprego-cambio', 'PIB, emprego e câmbio', array['Definir PIB e seus componentes','Interpretar taxas de desemprego e crescimento','Explicar o efeito da variação cambial']::text[], array['Juros simples, compostos e a taxa Selic']::text[], '## PIB

O **Produto Interno Bruto (PIB)** é o **valor de mercado dos bens e serviços finais produzidos dentro de um país em um período**. Pela ótica da despesa:

`PIB = C + I + G + (X − M)`

- **C** consumo das famílias; **I** investimento (empresas e construção); **G** gastos do governo; **X − M** exportações menos importações.

No Brasil, o IBGE calcula o PIB trimestralmente. O **crescimento real** do PIB desconta a inflação. O **PIB per capita** (PIB ÷ população) dá uma ideia da renda média, mas **não mostra a distribuição**: a média pode subir enquanto a desigualdade também sobe.

### Limites do PIB

Não mede bem **trabalho doméstico não pago**, **economia informal**, **qualidade de vida**, **degradação ambiental** nem **distribuição de renda**. Por isso é usado junto com outros indicadores, como o **IDH**, o **índice de Gini** (desigualdade) e a taxa de pobreza.

### Emprego e desemprego

A **taxa de desocupação** é a parcela da **força de trabalho** que procura emprego e não encontra. Quem não trabalha e **não procura** (estudantes, aposentados, desalentados) fica fora da força de trabalho. Há ainda a **informalidade** e a **subocupação**, que a taxa de desocupação sozinha não mostra.

### Câmbio

A **taxa de câmbio** é o preço de uma moeda em termos de outra (por exemplo, quantos reais custa um dólar). Quando o real **se desvaloriza** (o dólar sobe), importados e insumos importados encarecem, o que pode pressionar a inflação; exportadores recebem mais reais por dólar vendido. Quando o real **se valoriza**, importar fica mais barato e exportar fica menos vantajoso. O câmbio responde a **juros, fluxo de comércio, fluxo de capitais, expectativas e conjuntura internacional**.

### Comércio internacional

A teoria das **vantagens comparativas** (David Ricardo) sugere que os países ganham ao se especializar no que produzem com menor custo de oportunidade e comerciar. O debate real discute **ganhos e perdas** entre setores e regiões, a proteção de indústrias e as regras do comércio.

### Lendo o noticiário

Ao ver `PIB cresceu 1%`, pergunte: **em qual período? Em relação a quê** (ao trimestre anterior ou ao mesmo período do ano passado)? **Real ou nominal?** E quem se beneficiou?', null, 'Acesse o site do IBGE e encontre a última divulgação do PIB trimestral e a taxa de desocupação. Escreva em 5 linhas o que cada número informa e o que ele não mostra.', 'O PIB mede o valor dos bens e serviços finais produzidos em um país (C + I + G + X − M), mas não captura distribuição de renda nem bem-estar. A taxa de desocupação exige atenção à força de trabalho e à informalidade. A variação cambial afeta preços, comércio e inflação.', 14, 3, '[{"title":"IBGE — Índices de preços e contas nacionais","url":"https://www.ibge.gov.br"},{"title":"Mankiw, N. G. — Introdução à Economia (Cengage)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('f1a7b001-9ca2-55cd-bd56-77bff15c6193', '078d6676-ddb3-544b-9a60-caa6243f4913', 'problem_solving', 'Em uma economia, C = 700, I = 200, G = 300, X = 150 e M = 100. Qual o PIB? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('f1a7b001-9ca2-55cd-bd56-77bff15c6193', '{"accepted":["1250"],"numeric":true,"tolerance":0}'::jsonb, 'PIB = C + I + G + (X − M) = 700 + 200 + 300 + 50 = 1.250.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c82b8c1c-cff6-57c7-8b87-958dbe996c15', '078d6676-ddb3-544b-9a60-caa6243f4913', 'multiple_choice', 'Se o dólar sobe frente ao real, o que tende a ocorrer?', '[{"id":"a","text":"Produtos importados ficam mais baratos"},{"id":"b","text":"Importados e insumos importados encarecem, pressionando preços"},{"id":"c","text":"Nada muda"},{"id":"d","text":"O PIB cai por lei"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c82b8c1c-cff6-57c7-8b87-958dbe996c15', '{"correct":"b"}'::jsonb, 'Com o real mais fraco, o custo em reais do que é importado aumenta, o que pode pressionar a inflação.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6ac0d168-0eec-5484-8b0e-523e367b216f', '078d6676-ddb3-544b-9a60-caa6243f4913', 'true_false', 'O PIB per capita mostra como a renda está distribuída entre as pessoas.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6ac0d168-0eec-5484-8b0e-523e367b216f', '{"correct":false}'::jsonb, 'Falso. É uma média: não mostra a distribuição, que se mede por outros indicadores, como o índice de Gini.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c72d0872-3c5a-5a6a-90f9-80fe5da6161a', '078d6676-ddb3-544b-9a60-caa6243f4913', 'matching', 'Associe o indicador ao que ele mede:', '{"left":[{"id":"1","text":"PIB"},{"id":"2","text":"Índice de Gini"},{"id":"3","text":"Taxa de desocupação"}],"right":[{"id":"b","text":"Desigualdade de renda"},{"id":"c","text":"Parcela da força de trabalho sem ocupação que procura emprego"},{"id":"a","text":"Valor dos bens e serviços finais produzidos"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c72d0872-3c5a-5a6a-90f9-80fe5da6161a', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Cada indicador responde a uma pergunta diferente e nenhum sozinho conta toda a história.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('d724b202-e122-5862-a95a-082b7e46278f', '1243d833-ca85-5015-a6eb-1d17282cdafd', 'avaliacao-economia-fundamentos', 'Avaliação final — Fundamentos de economia', 'Avaliação final de Fundamentos de economia', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"O custo de oportunidade de uma escolha é:","options_json":[{"id":"a","text":"Apenas o valor pago"},{"id":"b","text":"O valor da melhor alternativa à qual se renuncia"},{"id":"c","text":"O custo de produção"},{"id":"d","text":"Um tributo"}]},{"id":"q2","exercise_type":"multiple_choice","question":"Se a demanda por um bem aumenta e a oferta não muda, o preço de equilíbrio tende a:","options_json":[{"id":"a","text":"Subir"},{"id":"b","text":"Cair"},{"id":"c","text":"Ficar igual"},{"id":"d","text":"Chegar a zero"}]},{"id":"q3","exercise_type":"problem_solving","question":"Com inflação de 10%, um item de R$ 50 passa a custar quanto, em reais? (só o número)","options_json":null},{"id":"q4","exercise_type":"problem_solving","question":"R$ 1.000 a 10% ao mês em juros compostos por 2 meses. Qual o montante final? (só o número)","options_json":null},{"id":"q5","exercise_type":"true_false","question":"A taxa Selic é decidida pelo Copom, do Banco Central.","options_json":null},{"id":"q6","exercise_type":"multiple_choice","question":"Qual a fórmula do PIB pela ótica da despesa?","options_json":[{"id":"a","text":"C + I + G + (X − M)"},{"id":"b","text":"C − I − G"},{"id":"c","text":"X + M"},{"id":"d","text":"I + G − C"}]},{"id":"q7","exercise_type":"true_false","question":"Uma alta do dólar tende a encarecer produtos e insumos importados.","options_json":null}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('d724b202-e122-5862-a95a-082b7e46278f', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Corresponde ao que se deixa de ganhar na melhor alternativa descartada."},"q2":{"answer_key":{"correct":"a"},"explanation":"Mais demanda com a mesma oferta pressiona o preço para cima."},"q3":{"answer_key":{"accepted":["55"],"numeric":true,"tolerance":0.01},"explanation":"Inflação de 10% equivale a multiplicar por 1,10: 50 × 1,10 = 55 reais."},"q4":{"answer_key":{"accepted":["1210"],"numeric":true,"tolerance":0.01},"explanation":"1.000 × 1,1² = 1.210."},"q5":{"answer_key":{"correct":true},"explanation":"Verdadeiro. O Copom define a meta da taxa Selic."},"q6":{"answer_key":{"correct":"a"},"explanation":"PIB = consumo + investimento + gastos do governo + exportações líquidas."},"q7":{"answer_key":{"correct":true},"explanation":"Verdadeiro. Em reais, o custo do que é importado sobe."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('9e026a5a-5a15-5c52-b49c-20d7d7585416', '12545743-5696-5cca-baa0-5cb930a1216d', 'raciocinio-logico', 'Raciocínio lógico para concursos', 'Domine o raciocínio lógico cobrado em concursos: proposições, conectivos, tabelas-verdade, equivalências, argumentos, quantificadores e problemas com porcentagem, razão e regra de três.', 'Proposições simples e compostas; conectivos e negações; tabelas-verdade; equivalências (contrapositiva, De Morgan); argumentos e validade; quantificadores (todo, algum, nenhum); razão, proporção, porcentagem e regra de três. Exercícios de autoria própria, no estilo de bancas, sem reprodução de provas oficiais.', array['Identificar proposições e construir tabelas-verdade','Negar proposições compostas e usar equivalências','Avaliar a validade de argumentos','Negar proposições com quantificadores','Resolver problemas de porcentagem, razão, proporção e regra de três']::text[], 'intermediate', null, 72, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('7ffad628-d048-57a8-898d-68b5457ee1ff', '9e026a5a-5a15-5c52-b49c-20d7d7585416', 'Lógica proposicional', 'Proposições, conectivos, tabelas-verdade e equivalências.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('08e88d27-8f52-596e-9df1-c3d22e4be2b0', '9e026a5a-5a15-5c52-b49c-20d7d7585416', '7ffad628-d048-57a8-898d-68b5457ee1ff', 'Proposições e conectivos', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('28861bb5-be9d-50a3-9e86-e754f56dc78b', '08e88d27-8f52-596e-9df1-c3d22e4be2b0', 'rl-proposicoes-conectivos', 'Proposições e conectivos lógicos', array['Reconhecer o que é uma proposição','Conhecer os conectivos e (∧), ou (∨), não (¬), se...então (→) e se e somente se (↔)','Construir tabelas-verdade']::text[], '{}'::text[], '## Proposição

**Proposição** é uma sentença declarativa que pode ser classificada como **verdadeira (V)** ou **falsa (F)**, mas não ambas. Exemplos: `8 é par` (V); `Brasília fica na Bahia` (F).

**Não são proposições:** perguntas (`Que horas são?`), ordens (`Estude!`), exclamações e sentenças abertas como `x + 2 = 5` (depende de x), que não têm valor lógico definido.

Representamos proposições por letras: **p, q, r**.

### Conectivos

| Conectivo | Símbolo | Leitura | Quando é verdadeira |
|---|---|---|---|
| Negação | ¬p | não p | p é falsa |
| Conjunção | p ∧ q | p e q | as **duas** são verdadeiras |
| Disjunção | p ∨ q | p ou q | **pelo menos uma** é verdadeira |
| Condicional | p → q | se p, então q | **falsa só quando p é V e q é F** |
| Bicondicional | p ↔ q | p se e somente se q | p e q têm o **mesmo valor** |

### Tabela-verdade

Lista todas as combinações possíveis de valores. Com **n** proposições simples, há **2ⁿ** linhas.

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

### Pontos que mais caem

- **Condicional:** se p é falsa, `p → q` é **verdadeira** (nada se afirma). Exemplo: `Se eu ganhar na loteria, dou a volta ao mundo` só é falsa se eu ganhar e não der a volta.
- **Ou inclusivo:** `p ∨ q` é verdadeira também quando as duas são verdadeiras. O **ou exclusivo** (⊻) é verdadeiro quando **só uma** é.
- **Tautologia** é sempre verdadeira; **contradição** é sempre falsa; **contingência** pode ser V ou F.', null, 'Construa a tabela-verdade de (p ∧ ¬q) → r (8 linhas). Depois classifique-a como tautologia, contradição ou contingência.', 'Proposições são sentenças que podem ser V ou F. Os conectivos ∧, ∨, →, ↔ e ¬ têm tabelas-verdade fixas; a condicional só é falsa quando o antecedente é V e o consequente é F. Com n proposições a tabela tem 2^n linhas.', 14, 1, '[{"title":"Alencar Filho, E. — Iniciação à Lógica Matemática (Nobel)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('93a1e90a-d8bb-521f-8b44-36ff213f2bdf', '28861bb5-be9d-50a3-9e86-e754f56dc78b', 'multiple_choice', 'Qual das sentenças abaixo é uma proposição?', '[{"id":"a","text":"Que horas são?"},{"id":"b","text":"Estude para a prova!"},{"id":"c","text":"12 é um número ímpar"},{"id":"d","text":"x + 3 = 10"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('93a1e90a-d8bb-521f-8b44-36ff213f2bdf', '{"correct":"c"}'::jsonb, '«12 é um número ímpar» é declarativa e falsa. As demais são pergunta, ordem e sentença aberta.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('62166d43-14a1-556a-8eb7-c92ff611a8a5', '28861bb5-be9d-50a3-9e86-e754f56dc78b', 'multiple_choice', 'A condicional p → q é FALSA somente quando:', '[{"id":"a","text":"p é F e q é F"},{"id":"b","text":"p é V e q é F"},{"id":"c","text":"p é F e q é V"},{"id":"d","text":"p é V e q é V"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('62166d43-14a1-556a-8eb7-c92ff611a8a5', '{"correct":"b"}'::jsonb, 'A condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('35397533-e9ed-55dc-8b46-d18f19ccc81f', '28861bb5-be9d-50a3-9e86-e754f56dc78b', 'problem_solving', 'Quantas linhas tem a tabela-verdade de uma proposição composta com 3 proposições simples? (só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('35397533-e9ed-55dc-8b46-d18f19ccc81f', '{"accepted":["8"],"numeric":true,"tolerance":0}'::jsonb, 'O número de linhas é 2³ = 8.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('7a4e9fdb-ae46-56f0-82e0-0076bedcd34a', '28861bb5-be9d-50a3-9e86-e754f56dc78b', 'true_false', 'A disjunção p ∨ q é falsa apenas quando p e q são ambas falsas.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('7a4e9fdb-ae46-56f0-82e0-0076bedcd34a', '{"correct":true}'::jsonb, 'Verdadeiro. Com o "ou" inclusivo, basta uma ser verdadeira para a disjunção ser verdadeira.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('6757a200-b66b-5af6-ab7d-2ae36d7252cf', '08e88d27-8f52-596e-9df1-c3d22e4be2b0', 'rl-equivalencias-negacoes', 'Negações e equivalências lógicas', array['Negar conjunções, disjunções e condicionais','Aplicar as leis de De Morgan','Usar a equivalência contrapositiva']::text[], array['Proposições e conectivos lógicos']::text[], '## Negar corretamente

Negar uma proposição é afirmar o contrário. Atenção: a negação de `O carro é azul` **não** é `O carro é vermelho`, e sim `O carro **não** é azul`.

### Leis de De Morgan

- **¬(p ∧ q) ≡ ¬p ∨ ¬q** — negar `e` troca por `ou` e nega cada parte.
- **¬(p ∨ q) ≡ ¬p ∧ ¬q** — negar `ou` troca por `e` e nega cada parte.

Exemplo: negar `Estudo **e** trabalho` → `**Não** estudo **ou não** trabalho`.

### Negação da condicional

**¬(p → q) ≡ p ∧ ¬q** — a condicional é falsa quando o antecedente é V e o consequente é F; logo, sua negação é "p e não q".

Exemplo: negar `Se chove, então a rua molha` → `Chove **e** a rua **não** molha`.

### Equivalências da condicional

- **p → q ≡ ¬q → ¬p** (contrapositiva). `Se estudo, passo` equivale a `Se não passo, então não estudei`.
- **p → q ≡ ¬p ∨ q**. `Se estudo, passo` equivale a `Não estudo ou passo`.

Cuidado com as armadilhas: a **recíproca** (q → p) e a **inversa** (¬p → ¬q) **não** são equivalentes à condicional original.

### Equivalências úteis

- **Dupla negação:** ¬(¬p) ≡ p.
- **p ↔ q ≡ (p → q) ∧ (q → p).**
- **Distributiva:** p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r).

### Dica de prova

Para checar uma equivalência, monte a **tabela-verdade** das duas proposições e compare as colunas finais: se forem iguais em todas as linhas, são equivalentes.', null, 'Escreva a negação e a contrapositiva de `Se um candidato é aprovado, então ele estudou`. Depois monte as tabelas para provar que a condicional e sua contrapositiva são equivalentes.', 'A negação de `p e q` é `não p ou não q`, e a de `p ou q` é `não p e não q` (De Morgan). A negação de `se p, então q` é `p e não q`. A contrapositiva (¬q → ¬p) e a forma ¬p ∨ q são equivalentes à condicional; recíproca e inversa não são.', 16, 2, '[{"title":"Alencar Filho, E. — Iniciação à Lógica Matemática (Nobel)"},{"title":"Copi, I. M. — Introdução à Lógica (Mestre Jou)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bdb722f4-e7ff-5b81-9fd5-94079c397914', '6757a200-b66b-5af6-ab7d-2ae36d7252cf', 'multiple_choice', 'A negação de «Maria estuda e João trabalha» é:', '[{"id":"a","text":"Maria não estuda e João não trabalha"},{"id":"b","text":"Maria não estuda ou João não trabalha"},{"id":"c","text":"Maria estuda ou João trabalha"},{"id":"d","text":"Maria estuda e João não trabalha"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bdb722f4-e7ff-5b81-9fd5-94079c397914', '{"correct":"b"}'::jsonb, 'Pela lei de De Morgan, a negação de "p e q" é "não p ou não q".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('259e9c42-1a13-5332-9e06-3797969c2e1f', '6757a200-b66b-5af6-ab7d-2ae36d7252cf', 'multiple_choice', 'A negação de «Se chove, então a rua molha» é:', '[{"id":"a","text":"Se não chove, então a rua não molha"},{"id":"b","text":"Chove e a rua não molha"},{"id":"c","text":"Não chove e a rua molha"},{"id":"d","text":"Se a rua molha, então chove"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('259e9c42-1a13-5332-9e06-3797969c2e1f', '{"correct":"b"}'::jsonb, 'A negação da condicional é "p e não q": chove e a rua não molha.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('51d7451d-2440-5b34-91af-61e49a1323d8', '6757a200-b66b-5af6-ab7d-2ae36d7252cf', 'multiple_choice', 'Qual proposição é equivalente a «Se estudo, passo»?', '[{"id":"a","text":"Se passo, estudei"},{"id":"b","text":"Se não estudo, não passo"},{"id":"c","text":"Se não passo, então não estudei"},{"id":"d","text":"Estudo e não passo"}]'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('51d7451d-2440-5b34-91af-61e49a1323d8', '{"correct":"c"}'::jsonb, 'A contrapositiva (¬q → ¬p) é equivalente à condicional original.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ff295d97-719e-5c7a-8659-60cf2fd6de00', '6757a200-b66b-5af6-ab7d-2ae36d7252cf', 'true_false', 'A recíproca de uma condicional é logicamente equivalente a ela.', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ff295d97-719e-5c7a-8659-60cf2fd6de00', '{"correct":false}'::jsonb, 'Falso. A recíproca (q → p) pode ter valor lógico diferente da condicional original (p → q).')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('cc97bc32-9c3f-5444-9992-a1e6c7ee7c5f', '9e026a5a-5a15-5c52-b49c-20d7d7585416', 'Argumentos, quantificadores e números', 'Validade de argumentos, todo/algum/nenhum e matemática aplicada.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('1e713127-ecfa-5e4b-a63f-d7cc91146755', '9e026a5a-5a15-5c52-b49c-20d7d7585416', 'cc97bc32-9c3f-5444-9992-a1e6c7ee7c5f', 'Argumentos, quantificadores e problemas numéricos', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('57158402-0fe0-52cc-b0ba-4f0700e0512b', '1e713127-ecfa-5e4b-a63f-d7cc91146755', 'rl-argumentos', 'Argumentos e validade', array['Definir argumento, premissa e conclusão','Distinguir argumento válido de verdadeiro','Reconhecer formas clássicas e falácias']::text[], array['Negações e equivalências lógicas']::text[], '## Premissas e conclusão

Um **argumento** é um conjunto de proposições (as **premissas**) que se oferece como fundamento de outra (a **conclusão**).

### Validade

Um argumento é **válido** quando, **supondo as premissas verdadeiras, é impossível a conclusão ser falsa**. Validade é uma questão de **forma**, não de o conteúdo ser real. Um argumento pode ter premissas falsas e ser válido:

> Todos os gatos voam. Tom é um gato. Logo, Tom voa. (**válido**, mas com premissa falsa)

Um argumento é **sólido** quando é válido **e** tem premissas verdadeiras.

### Formas válidas clássicas

- **Modus ponens:** p → q; p; logo q. (Se chove, a rua molha; chove; logo a rua molha.)
- **Modus tollens:** p → q; ¬q; logo ¬p. (Se chove, a rua molha; a rua não molhou; logo não choveu.)
- **Silogismo hipotético:** p → q; q → r; logo p → r.
- **Silogismo disjuntivo:** p ∨ q; ¬p; logo q.

### Falácias formais comuns

- **Afirmação do consequente:** p → q; q; logo p. **Inválido**: a rua pode molhar por outro motivo.
- **Negação do antecedente:** p → q; ¬p; logo ¬q. **Inválido**.

### Como testar a validade

Método da **tabela-verdade:** liste as linhas em que **todas as premissas são V**; se em **alguma** dessas linhas a conclusão for F, o argumento é **inválido**. Outro método: tentar **supor a conclusão falsa e as premissas verdadeiras**; se chegar a contradição, é válido.

### Em concursos

As questões costumam trazer premissas e pedir **qual conclusão decorre delas**. Atenção ao **estilo**: use o que está **dado**, não conhecimentos externos.', null, 'Construa um argumento válido e um inválido usando condicionais (modus ponens e afirmação do consequente). Em cada caso, explique por que a conclusão decorre ou não decorre das premissas.', 'Um argumento é válido quando premissas verdadeiras tornam impossível uma conclusão falsa. Modus ponens, modus tollens, silogismo hipotético e disjuntivo são válidos; afirmar o consequente e negar o antecedente são falácias. Validade é questão de forma, não de conteúdo.', 14, 1, '[{"title":"Copi, I. M. — Introdução à Lógica (Mestre Jou)"},{"title":"Alencar Filho, E. — Iniciação à Lógica Matemática (Nobel)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6dd948a6-dad5-5ea6-b889-9a046725065a', '57158402-0fe0-52cc-b0ba-4f0700e0512b', 'multiple_choice', 'Qual forma é um argumento válido?', '[{"id":"a","text":"p → q; q; logo p"},{"id":"b","text":"p → q; p; logo q"},{"id":"c","text":"p → q; ¬p; logo ¬q"},{"id":"d","text":"p ∨ q; p; logo ¬q"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6dd948a6-dad5-5ea6-b889-9a046725065a', '{"correct":"b"}'::jsonb, 'Modus ponens: de "se p, então q" e "p", conclui-se q.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('b2a28340-34bb-5c75-904c-7c053165b9d8', '57158402-0fe0-52cc-b0ba-4f0700e0512b', 'multiple_choice', 'Se a rua não molhou e sabemos que "se chove, a rua molha", o que podemos concluir?', '[{"id":"a","text":"Choveu"},{"id":"b","text":"Não choveu"},{"id":"c","text":"Nada"},{"id":"d","text":"A rua é impermeável"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('b2a28340-34bb-5c75-904c-7c053165b9d8', '{"correct":"b"}'::jsonb, 'Modus tollens: de p → q e ¬q, conclui-se ¬p.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('343d4f78-9b60-503c-afc6-4c7143658a1e', '57158402-0fe0-52cc-b0ba-4f0700e0512b', 'true_false', 'Um argumento com premissas falsas nunca pode ser válido.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('343d4f78-9b60-503c-afc6-4c7143658a1e', '{"correct":false}'::jsonb, 'Falso. Validade depende da forma: se as premissas fossem verdadeiras, a conclusão teria de ser verdadeira.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('290b7cd1-dcd8-57cc-82ba-6531ecc5e225', '57158402-0fe0-52cc-b0ba-4f0700e0512b', 'matching', 'Associe a forma ao nome:', '{"left":[{"id":"1","text":"p → q; p; logo q"},{"id":"2","text":"p → q; ¬q; logo ¬p"},{"id":"3","text":"p → q; q → r; logo p → r"}],"right":[{"id":"b","text":"Modus tollens"},{"id":"c","text":"Silogismo hipotético"},{"id":"a","text":"Modus ponens"}]}'::jsonb, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('290b7cd1-dcd8-57cc-82ba-6531ecc5e225', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Conhecer as formas clássicas agiliza a análise de argumentos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('fc7e14b6-b58e-50b1-8252-b0800ecc5613', '1e713127-ecfa-5e4b-a63f-d7cc91146755', 'rl-quantificadores', 'Quantificadores: todo, algum e nenhum', array['Interpretar proposições com todo, algum e nenhum','Negar proposições quantificadas','Representar com diagramas']::text[], array['Argumentos e validade']::text[], '## Quantificadores

- **Universal (todo):** `Todo A é B`.
- **Existencial (algum):** `Algum A é B` (significa **ao menos um**; pode haver mais).
- **Nenhum:** `Nenhum A é B`.

### Negações (muito cobradas)

| Proposição | Negação |
|---|---|
| Todo A é B | **Algum A não é B** |
| Algum A é B | **Nenhum A é B** |
| Nenhum A é B | **Algum A é B** |
| Algum A não é B | **Todo A é B** |

Exemplo: negar `Todos os alunos foram aprovados` → `**Pelo menos um** aluno **não** foi aprovado`. Não é `Nenhum aluno foi aprovado`!

### Diagramas de Venn

- **Todo A é B:** o círculo de A está **dentro** do de B.
- **Algum A é B:** os círculos se **interceptam**.
- **Nenhum A é B:** os círculos são **separados**.

### Cuidados de interpretação

- `Algum A é B` **não** significa que `algum A não é B` (embora possa ser verdade); só garante que existe pelo menos um que é B.
- `Todo A é B` **não** implica `todo B é A`.
- Em concursos, preste atenção a palavras como **pelo menos**, **no máximo**, **exatamente** e **somente**.', null, 'Escreva as negações de cinco frases com todo, algum e nenhum sobre temas do seu dia a dia. Depois desenhe os diagramas das frases originais e das negações.', 'A negação de "todo A é B" é "algum A não é B", e a de "algum A é B" é "nenhum A é B". Diagramas de Venn ajudam a visualizar as relações; cuidado com "todo A é B" não implicar "todo B é A".', 12, 2, '[{"title":"Alencar Filho, E. — Iniciação à Lógica Matemática (Nobel)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('95f37ec2-8abf-592b-90be-f8d10199b340', 'fc7e14b6-b58e-50b1-8252-b0800ecc5613', 'multiple_choice', 'A negação de «Todos os alunos foram aprovados» é:', '[{"id":"a","text":"Nenhum aluno foi aprovado"},{"id":"b","text":"Pelo menos um aluno não foi aprovado"},{"id":"c","text":"Todos foram reprovados"},{"id":"d","text":"Alguns alunos foram aprovados"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('95f37ec2-8abf-592b-90be-f8d10199b340', '{"correct":"b"}'::jsonb, 'Negar "todo" resulta em "algum não": pelo menos um aluno não foi aprovado.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('84ee6e9d-285b-53e8-b09f-0be0d692ae58', 'fc7e14b6-b58e-50b1-8252-b0800ecc5613', 'multiple_choice', 'A negação de «Algum político é honesto» é:', '[{"id":"a","text":"Algum político não é honesto"},{"id":"b","text":"Nenhum político é honesto"},{"id":"c","text":"Todo político é honesto"},{"id":"d","text":"Nem todo político é desonesto"}]'::jsonb, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('84ee6e9d-285b-53e8-b09f-0be0d692ae58', '{"correct":"b"}'::jsonb, 'A negação de "algum A é B" é "nenhum A é B".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('127da4d0-b5b1-5a34-8de2-27a600524bcf', 'fc7e14b6-b58e-50b1-8252-b0800ecc5613', 'true_false', 'Se "todo A é B", então necessariamente "todo B é A".', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('127da4d0-b5b1-5a34-8de2-27a600524bcf', '{"correct":false}'::jsonb, 'Falso. Todo cachorro é animal, mas nem todo animal é cachorro.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2f93025e-df2b-590d-ad1b-abe96ec302de', 'fc7e14b6-b58e-50b1-8252-b0800ecc5613', 'problem_solving', 'Complete: a negação de «Nenhum A é B» é «___ A é B». (digite uma palavra)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2f93025e-df2b-590d-ad1b-abe96ec302de', '{"accepted":["algum"],"numeric":false,"tolerance":0}'::jsonb, 'A negação de "nenhum A é B" é "algum A é B".')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('6e8f3539-da4c-5cd6-b856-1ac8196df57b', '1e713127-ecfa-5e4b-a63f-d7cc91146755', 'rl-porcentagem-regra-de-tres', 'Razão, proporção, porcentagem e regra de três', array['Calcular porcentagens e variações percentuais','Resolver regra de três simples, direta e inversa','Compor aumentos e descontos sucessivos']::text[], array['Quantificadores: todo, algum e nenhum']::text[], '## Razão e proporção

**Razão** é a divisão de duas grandezas (a/b). **Proporção** é a igualdade de duas razões (a/b = c/d). Em uma proporção, o **produto dos extremos é igual ao produto dos meios**: a × d = b × c.

## Porcentagem

**Porcentagem** é uma razão com denominador 100: 20% = 20/100 = 0,20.

- 20% de 150 = 0,20 × 150 = **30**.
- **Aumento de x%:** multiplique por (1 + x/100). Aumentar 20% = × 1,20.
- **Desconto de x%:** multiplique por (1 − x/100). Desconto de 20% = × 0,80.
- **Variação percentual:** (valor final − valor inicial) ÷ valor inicial × 100.

### Variações sucessivas

Não somam: **multiplicam**. Um aumento de 20% seguido de um desconto de 20% resulta em 1,20 × 0,80 = **0,96**, ou seja, **queda de 4%**.

## Regra de três

Relaciona grandezas **proporcionais**.

- **Direta:** quando uma aumenta, a outra também. 3 kg custam R$ 12; 5 kg custam x: 3/5 = 12/x → x = 20.
- **Inversa:** quando uma aumenta, a outra diminui. 4 operários terminam em 6 dias; quanto levam 6 operários? 4 × 6 = 6 × x → x = **4 dias**.

Procedimento: (1) organize as grandezas em colunas; (2) verifique se são **diretas** ou **inversas**; (3) monte a proporção; (4) resolva e **confira se o resultado faz sentido**.

### Dicas de prova

- Converta percentuais em decimais antes de calcular.
- Leia o que é a **base** do percentual (`20% **de** quê?`).
- Estime o resultado antes de calcular para descartar alternativas absurdas.', null, 'Resolva: (a) uma loja aumenta um produto de R$ 80 em 25% e depois dá 20% de desconto; qual o preço final e a variação total? (b) 6 pedreiros constroem um muro em 8 dias; em quantos dias 4 pedreiros constroem o mesmo muro?', 'Porcentagem é razão de denominador 100; aumentos e descontos sucessivos se multiplicam. A regra de três direta usa proporção direta e a inversa usa o produto cruzado das grandezas inversamente proporcionais; sempre confira se o resultado faz sentido.', 16, 3, '[{"title":"Iezzi, G. et al. — Fundamentos de Matemática Elementar (Atual)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bdd49585-4bd5-51ab-977e-273bac2ba732', '6e8f3539-da4c-5cd6-b856-1ac8196df57b', 'problem_solving', 'Quanto é 20% de 150? (só o número)', null, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bdd49585-4bd5-51ab-977e-273bac2ba732', '{"accepted":["30"],"numeric":true,"tolerance":0}'::jsonb, 'Converta 20% em 0,20 e multiplique pela base: 0,20 × 150 = 30.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('c00657ed-9070-5081-951f-8ddd2e6fce63', '6e8f3539-da4c-5cd6-b856-1ac8196df57b', 'problem_solving', 'Um aumento de 20% seguido de um desconto de 20% sobre R$ 100 resulta em qual valor final, em reais? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('c00657ed-9070-5081-951f-8ddd2e6fce63', '{"accepted":["96"],"numeric":true,"tolerance":0.01}'::jsonb, '100 × 1,20 × 0,80 = 96, queda de 4%.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ab7b9566-2556-514d-ba96-afaeb7bb95fa', '6e8f3539-da4c-5cd6-b856-1ac8196df57b', 'problem_solving', '3 kg de arroz custam R$ 12. Quanto custam 5 kg, em reais? (só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ab7b9566-2556-514d-ba96-afaeb7bb95fa', '{"accepted":["20"],"numeric":true,"tolerance":0.01}'::jsonb, 'Regra de três direta: 12 ÷ 3 = 4 por kg; 5 × 4 = 20.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('e7b63996-e13c-5383-ad9d-94f9abce72f2', '6e8f3539-da4c-5cd6-b856-1ac8196df57b', 'problem_solving', '4 operários terminam uma obra em 6 dias. Em quantos dias 6 operários terminam a mesma obra? (só o número)', null, null, 1, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('e7b63996-e13c-5383-ad9d-94f9abce72f2', '{"accepted":["4"],"numeric":true,"tolerance":0}'::jsonb, 'Grandezas inversas: 4 × 6 = 6 × x, logo x = 4.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('9bd83bbb-d0f6-5366-a7c1-9321488650c7', '9e026a5a-5a15-5c52-b49c-20d7d7585416', 'avaliacao-raciocinio-logico', 'Avaliação final — Raciocínio lógico', 'Avaliação final de Raciocínio lógico para concursos', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual a negação de «Pedro estuda ou Maria trabalha»?","options_json":[{"id":"a","text":"Pedro não estuda ou Maria não trabalha"},{"id":"b","text":"Pedro não estuda e Maria não trabalha"},{"id":"c","text":"Pedro estuda e Maria trabalha"},{"id":"d","text":"Pedro estuda e Maria não trabalha"}]},{"id":"q2","exercise_type":"multiple_choice","question":"A negação de «Se estudo, então passo» é:","options_json":[{"id":"a","text":"Se não estudo, então não passo"},{"id":"b","text":"Estudo e não passo"},{"id":"c","text":"Não estudo e passo"},{"id":"d","text":"Se passo, então estudo"}]},{"id":"q3","exercise_type":"multiple_choice","question":"A contrapositiva de «Se p então q» é:","options_json":[{"id":"a","text":"Se q então p"},{"id":"b","text":"Se não p então não q"},{"id":"c","text":"Se não q então não p"},{"id":"d","text":"p e não q"}]},{"id":"q4","exercise_type":"true_false","question":"A condicional \"se p, então q\" é verdadeira quando p é falsa.","options_json":null},{"id":"q5","exercise_type":"multiple_choice","question":"A negação de «Todos os candidatos são honestos» é:","options_json":[{"id":"a","text":"Nenhum candidato é honesto"},{"id":"b","text":"Algum candidato não é honesto"},{"id":"c","text":"Todos são desonestos"},{"id":"d","text":"Algum candidato é honesto"}]},{"id":"q6","exercise_type":"problem_solving","question":"Quanto é 15% de 200? (só o número)","options_json":null},{"id":"q7","exercise_type":"problem_solving","question":"3 máquinas fazem um serviço em 12 horas. Quantas horas levariam 4 máquinas iguais? (só o número)","options_json":null},{"id":"q8","exercise_type":"multiple_choice","question":"Qual forma de argumento é válida?","options_json":[{"id":"a","text":"p → q; q; logo p"},{"id":"b","text":"p → q; ¬p; logo ¬q"},{"id":"c","text":"p → q; ¬q; logo ¬p"},{"id":"d","text":"p ∨ q; p; logo ¬q"}]}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('9bd83bbb-d0f6-5366-a7c1-9321488650c7', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Negar \"ou\" resulta em \"e\" com cada parte negada (De Morgan)."},"q2":{"answer_key":{"correct":"b"},"explanation":"A negação de p → q é p ∧ ¬q."},"q3":{"answer_key":{"correct":"c"},"explanation":"A contrapositiva ¬q → ¬p é equivalente à condicional."},"q4":{"answer_key":{"correct":true},"explanation":"Verdadeiro. A condicional só é falsa quando p é V e q é F."},"q5":{"answer_key":{"correct":"b"},"explanation":"A negação de \"todo A é B\" é \"algum A não é B\"."},"q6":{"answer_key":{"accepted":["30"],"numeric":true,"tolerance":0},"explanation":"Converta 15% em 0,15 e multiplique pela base: 0,15 × 200 = 30."},"q7":{"answer_key":{"accepted":["9"],"numeric":true,"tolerance":0},"explanation":"Grandezas inversas: 3 × 12 = 4 × x, logo x = 9."},"q8":{"answer_key":{"correct":"c"},"explanation":"Modus tollens é válido: de p → q e ¬q, conclui-se ¬p."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values ('3e210c29-1bef-534c-9040-659b99026f52', '56806fb9-e292-5f51-9dbd-1ae2a2e4e531', 'organizacao-foco-imagem', 'Organização, foco e imagem profissional', 'Aprenda a definir prioridades, planejar a semana com folga, proteger sua atenção, criar hábitos pequenos e cuidar da imagem profissional com baixo custo, sempre sem culpa e sem punição quando o plano muda.', 'Clareza de prioridades (importante × urgente); planejamento semanal com blocos de tempo e folga; foco e gestão de atenção; hábitos em passos pequenos e retomada sem culpa; imagem pessoal e profissional econômica (apresentação, postura, perfil online). O curso é educacional e não oferece aconselhamento médico, psicológico ou financeiro.', array['Separar o que é importante do que é apenas urgente','Montar uma semana realista com blocos de tempo e margem para imprevistos','Reduzir distrações e proteger períodos de foco','Criar hábitos em passos pequenos e retomar sem culpa depois de uma falha','Cuidar da imagem profissional com orçamento enxuto']::text[], 'beginner', null, 66, 1, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';

insert into public.course_units (id, course_id, title, description, display_order) values ('62201c06-1925-5ae8-ac5f-49d9a5dcda23', '3e210c29-1bef-534c-9040-659b99026f52', 'Organização e tempo', 'Prioridades, planejamento semanal e blocos de tempo.', 1)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('3e077e81-1ab5-50e1-b4c5-ef776330b50b', '3e210c29-1bef-534c-9040-659b99026f52', '62201c06-1925-5ae8-ac5f-49d9a5dcda23', 'Prioridades e planejamento', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('24a6442b-b923-570c-9cd1-2153609b5239', '3e077e81-1ab5-50e1-b4c5-ef776330b50b', 'pd-prioridades-importante-urgente', 'Prioridades: importante × urgente', array['Distinguir tarefas importantes de tarefas urgentes','Classificar tarefas nos quatro quadrantes','Escolher até três prioridades do dia']::text[], '{}'::text[], '## Por que priorizar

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
- O que acontece se eu adiar? E se eu **não** fizer?', null, 'Liste todas as tarefas que estão na sua cabeça hoje (mínimo 10). Classifique-as nos quatro quadrantes e escolha até três prioridades. Anote o que vai para "depois" e o que pode ser eliminado.', 'Urgente exige atenção imediata; importante serve aos seus objetivos. A matriz de quatro quadrantes ajuda a decidir. O quadrante "importante e não urgente" merece tempo reservado, e escolher até três prioridades por dia torna o plano realista.', 12, 1, '[{"title":"Covey, S. R. — Os 7 Hábitos das Pessoas Altamente Eficazes (matriz importante × urgente)"},{"title":"Allen, D. — A Arte de Fazer Acontecer (captura e organização de tarefas)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('28fef63e-f74c-5d0c-bc21-776b15394712', '24a6442b-b923-570c-9cd1-2153609b5239', 'multiple_choice', 'Estudar 30 minutos por dia para uma prova que será daqui a dois meses é, na matriz, uma tarefa:', '[{"id":"a","text":"Urgente e não importante"},{"id":"b","text":"Importante e não urgente"},{"id":"c","text":"Nem urgente nem importante"},{"id":"d","text":"Urgente e importante"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('28fef63e-f74c-5d0c-bc21-776b15394712', '{"correct":"b"}'::jsonb, 'Contribui para um objetivo importante, mas não tem prazo imediato: é o quadrante de planejamento.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6f9d7126-d1d6-5df1-a4b2-edaae3895124', '24a6442b-b923-570c-9cd1-2153609b5239', 'true_false', 'Responder uma mensagem de grupo só porque chegou notificação é sempre uma tarefa importante.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6f9d7126-d1d6-5df1-a4b2-edaae3895124', '{"correct":false}'::jsonb, 'Falso. Ser urgente (chamar atenção) não torna uma tarefa importante para seus objetivos.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('faf5145c-c190-5b11-a0a5-e776f3a8fc1f', '24a6442b-b923-570c-9cd1-2153609b5239', 'matching', 'Associe cada tarefa ao quadrante:', '{"left":[{"id":"1","text":"Entregar relatório com prazo hoje"},{"id":"2","text":"Planejar o mês e estudar inglês"},{"id":"3","text":"Rolar redes sociais sem objetivo"}],"right":[{"id":"b","text":"Importante e não urgente"},{"id":"c","text":"Não importante e não urgente"},{"id":"a","text":"Importante e urgente"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('faf5145c-c190-5b11-a0a5-e776f3a8fc1f', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Classificar com critério mostra onde o tempo está sendo gasto.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('3c7429a1-f3b3-5fed-9832-d3c7e01d586a', '24a6442b-b923-570c-9cd1-2153609b5239', 'open_response', 'Descreva como você escolheria suas três prioridades de amanhã, citando pelo menos uma tarefa importante e não urgente.', null, '["Lista tarefas concretas","Distingue importante de urgente","Inclui uma tarefa do quadrante de planejamento","Explica o critério da escolha"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('3c7429a1-f3b3-5fed-9832-d3c7e01d586a', '{"model_answer":"Amanhã: (1) entregar o relatório (urgente e importante); (2) estudar 40 minutos de inglês (importante, não urgente); (3) marcar a consulta médica. Escolhi pelo que mais impacta meus objetivos e deixei mensagens não críticas para um horário fixo à tarde.","criteria":["Lista tarefas concretas","Distingue importante de urgente","Inclui uma tarefa do quadrante de planejamento","Explica o critério da escolha"]}'::jsonb, 'Amanhã: (1) entregar o relatório (urgente e importante); (2) estudar 40 minutos de inglês (importante, não urgente); (3) marcar a consulta médica. Escolhi pelo que mais impacta meus objetivos e deixei mensagens não críticas para um horário fixo à tarde.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('33bf26d8-c75d-5253-bced-106c8f98f222', '3e077e81-1ab5-50e1-b4c5-ef776330b50b', 'pd-planejamento-semanal', 'Planejamento semanal com blocos de tempo e folga', array['Montar uma semana com blocos de tempo realistas','Aplicar margem para imprevistos','Reorganizar o plano sem apagar o que já aconteceu']::text[], array['Prioridades: importante × urgente']::text[], '## Da lista à agenda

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

Essa pequena revisão é o que mantém o sistema vivo.', null, 'Monte sua próxima semana: marque os compromissos fixos, defina três prioridades semanais, coloque-as em blocos de tempo e reserve pelo menos 20% do tempo livre sem compromisso. No fim da semana, faça a revisão de 15 minutos.', 'Planejar é transformar prioridades em blocos de tempo concretos, com folga de 20 a 30% para imprevistos. Estimativas tendem a ser otimistas, então acompanhe o tempo real. Quando o plano falha, reagende sem culpa; a revisão semanal mantém o sistema ajustado à realidade.', 14, 2, '[{"title":"Allen, D. — A Arte de Fazer Acontecer (captura e organização de tarefas)"},{"title":"Covey, S. R. — Os 7 Hábitos das Pessoas Altamente Eficazes (matriz importante × urgente)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6ede839b-b38d-5d59-b7b3-12bd1c564184', '33bf26d8-c75d-5253-bced-106c8f98f222', 'multiple_choice', 'Qual é a melhor atitude quando um bloco do plano não pôde ser cumprido por um imprevisto?', '[{"id":"a","text":"Apagar a tarefa e esquecer"},{"id":"b","text":"Reagendar a tarefa para outro bloco e manter o histórico"},{"id":"c","text":"Acumular culpa e dobrar a carga no dia seguinte"},{"id":"d","text":"Abandonar o planejamento semanal"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6ede839b-b38d-5d59-b7b3-12bd1c564184', '{"correct":"b"}'::jsonb, 'Reagendar mantém o plano vivo e o histórico intacto; o imprevisto faz parte do processo.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('554987f0-9ff8-54b1-ab5b-6e7f415db017', '33bf26d8-c75d-5253-bced-106c8f98f222', 'problem_solving', 'Você tem 20 horas livres na semana e quer reservar 25% como folga. Quantas horas ficam para blocos planejados? (só o número)', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('554987f0-9ff8-54b1-ab5b-6e7f415db017', '{"accepted":["15"],"numeric":true,"tolerance":0}'::jsonb, 'A folga é 25% de 20 = 5 horas; sobram 20 − 5 = 15 horas.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2ee74343-f4e8-5954-b7ed-6464fa7a1464', '33bf26d8-c75d-5253-bced-106c8f98f222', 'true_false', 'Estimativas de tempo tendem a ser otimistas; por isso é útil acompanhar o tempo real e ajustar.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2ee74343-f4e8-5954-b7ed-6464fa7a1464', '{"correct":true}'::jsonb, 'Verdadeiro. A falácia do planejamento leva a subestimar durações; medir ajuda a calibrar.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('51f6af0c-732d-5363-b67e-b2df162682ea', '33bf26d8-c75d-5253-bced-106c8f98f222', 'open_response', 'Escreva três ajustes que você faria no seu planejamento se um mesmo bloco falhasse todas as semanas.', null, '["Considera que o problema pode estar no plano","Sugere mudar horário ou duração","Propõe reduzir a quantidade de tarefas","Evita culpa ou punição"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('51f6af0c-732d-5363-b67e-b2df162682ea', '{"model_answer":"Se o bloco de estudo das 20h falha toda semana: (1) trocar para as 7h, quando tenho mais energia; (2) reduzir de 90 para 45 minutos; (3) tirar outra tarefa da semana. Em vez de me culpar, trato como um ajuste de plano.","criteria":["Considera que o problema pode estar no plano","Sugere mudar horário ou duração","Propõe reduzir a quantidade de tarefas","Evita culpa ou punição"]}'::jsonb, 'Se o bloco de estudo das 20h falha toda semana: (1) trocar para as 7h, quando tenho mais energia; (2) reduzir de 90 para 45 minutos; (3) tirar outra tarefa da semana. Em vez de me culpar, trato como um ajuste de plano.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.course_units (id, course_id, title, description, display_order) values ('db6e7dc0-76ef-54f2-8c60-cebb67cb1f56', '3e210c29-1bef-534c-9040-659b99026f52', 'Foco, hábitos e imagem', 'Atenção, hábitos pequenos e apresentação profissional.', 2)
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values ('e5c5c612-9530-53cb-a707-517e6ae7fe79', '3e210c29-1bef-534c-9040-659b99026f52', 'db6e7dc0-76ef-54f2-8c60-cebb67cb1f56', 'Foco, hábitos e imagem profissional', null, 1)
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('416727b0-6ee3-5402-8d7a-35d769fa917e', 'e5c5c612-9530-53cb-a707-517e6ae7fe79', 'pd-foco-atencao', 'Foco e gestão da atenção', array['Identificar as principais fontes de distração','Aplicar a técnica de sessões de foco com pausas','Preparar o ambiente para trabalho concentrado']::text[], array['Planejamento semanal com blocos de tempo e folga']::text[], '## Atenção é um recurso limitado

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

Dias de pouco foco existem. Reduza o bloco, escolha a tarefa mais simples e recomece. Constância vale mais que perfeição.', null, 'Durante um dia, anote cada vez que perder o foco e o motivo. Depois, escolha duas mudanças no ambiente (por exemplo, celular em outro cômodo e notificações silenciadas) e teste dois blocos de 25 minutos. Registre o que mudou.', 'A atenção é limitada e alternar entre tarefas tem custo. Mapeie distrações, prepare o ambiente, use blocos de foco com pausas (como o Pomodoro) e anote pensamentos intrusivos para voltar à tarefa. Respeite seus ritmos de energia e recomece sem culpa nos dias difíceis.', 12, 1, '[{"title":"Newport, C. — Trabalho Focado (atenção e trabalho profundo)"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('bbdbd7fb-011d-52b4-91db-3db52f515beb', '416727b0-6ee3-5402-8d7a-35d769fa917e', 'multiple_choice', 'Qual é uma boa forma de lidar com um pensamento intrusivo durante um bloco de foco?', '[{"id":"a","text":"Interromper tudo e resolver na hora"},{"id":"b","text":"Anotar rapidamente e voltar à tarefa"},{"id":"c","text":"Ignorar para sempre"},{"id":"d","text":"Trocar de tarefa"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('bbdbd7fb-011d-52b4-91db-3db52f515beb', '{"correct":"b"}'::jsonb, 'Anotar liberta a mente do pensamento sem esquecê-lo e permite voltar ao foco.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('62cae06b-e667-5d9b-a892-6bbd7ece2ab3', '416727b0-6ee3-5402-8d7a-35d769fa917e', 'true_false', 'Fazer várias tarefas ao mesmo tempo costuma ser, na prática, alternar rapidamente entre elas, com custo de troca.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('62cae06b-e667-5d9b-a892-6bbd7ece2ab3', '{"correct":true}'::jsonb, 'Verdadeiro. Cada troca exige tempo e esforço para retomar o raciocínio.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('61a7c96c-1496-546b-aaf8-13f8f9a1831d', '416727b0-6ee3-5402-8d7a-35d769fa917e', 'problem_solving', 'Em um ciclo Pomodoro clássico, quantos minutos de pausa curta há após cada sessão de foco? (só o número)', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('61a7c96c-1496-546b-aaf8-13f8f9a1831d', '{"accepted":["5"],"numeric":true,"tolerance":0}'::jsonb, 'O formato clássico usa 25 minutos de foco e 5 minutos de pausa curta.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1c16fc46-8839-52ae-80fd-1f5f5b617900', '416727b0-6ee3-5402-8d7a-35d769fa917e', 'open_response', 'Descreva seu plano para um bloco de foco de 45 minutos amanhã: tarefa, ambiente e o que fará se se distrair.', null, '["Define uma tarefa clara","Prepara o ambiente","Prevê uma ação para distrações","Inclui pausa"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1c16fc46-8839-52ae-80fd-1f5f5b617900', '{"model_answer":"Tarefa: escrever o resumo do capítulo 3. Ambiente: celular em outro cômodo, notificações silenciadas e água na mesa. Se me distrair, anoto o pensamento no caderno e volto. Depois do bloco, pausa de 10 minutos para alongar.","criteria":["Define uma tarefa clara","Prepara o ambiente","Prevê uma ação para distrações","Inclui pausa"]}'::jsonb, 'Tarefa: escrever o resumo do capítulo 3. Ambiente: celular em outro cômodo, notificações silenciadas e água na mesa. Se me distrair, anoto o pensamento no caderno e volto. Depois do bloco, pausa de 10 minutos para alongar.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('827d70f3-5167-586b-9825-ce3da866e6af', 'e5c5c612-9530-53cb-a707-517e6ae7fe79', 'pd-habitos-pequenos', 'Hábitos em passos pequenos e retomada sem culpa', array['Dividir um objetivo em um hábito mínimo','Usar gatilhos do tipo "quando X, então Y"','Retomar um hábito após uma falha sem culpa']::text[], array['Foco e gestão da atenção']::text[], '## Por que começar pequeno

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

Este conteúdo é educacional. Se a dificuldade em manter rotinas vier acompanhada de sofrimento intenso, procure um profissional de saúde.', null, 'Escolha um hábito que você quer criar. Reduza-o à versão de 2 minutos, escreva o gatilho "quando... então..." com local e horário, e prepare o ambiente. Faça por 7 dias e registre; se falhar, anote o motivo e ajuste sem se punir.', 'Hábitos se firmam em passos pequenos, ancorados em gatilhos específicos do tipo "quando X, então Y" e em ambientes que facilitam a ação. Falhas fazem parte: retome no dia seguinte, na versão mínima, descubra o motivo e ajuste o plano, sem culpa nem punição.', 14, 2, '[{"title":"Clear, J. — Hábitos Atômicos (gatilhos e pequenos passos)"},{"title":"Gollwitzer, P. M. (1999) — Implementation intentions: strong effects of simple plans. American Psychologist"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('12f4cb06-0e90-56f8-964a-12bb669d96ac', '827d70f3-5167-586b-9825-ce3da866e6af', 'multiple_choice', 'Qual é o melhor formato de intenção para criar um hábito de estudo?', '[{"id":"a","text":"Vou estudar mais"},{"id":"b","text":"Quando eu terminar o café, vou estudar 15 minutos na mesa da sala"},{"id":"c","text":"Um dia eu começo"},{"id":"d","text":"Preciso de mais motivação"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('12f4cb06-0e90-56f8-964a-12bb669d96ac', '{"correct":"b"}'::jsonb, 'Um plano com gatilho, local e duração torna a ação concreta e mais provável.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('ece70a71-a495-5b0b-8bc3-ddebefafbbc4', '827d70f3-5167-586b-9825-ce3da866e6af', 'true_false', 'Perder um dia de hábito significa que todo o progresso anterior foi perdido.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('ece70a71-a495-5b0b-8bc3-ddebefafbbc4', '{"correct":false}'::jsonb, 'Falso. Uma falha isolada não apaga o progresso; o essencial é retomar rapidamente, mesmo na versão mínima.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('2723a537-750b-524a-8d2e-61686951f61b', '827d70f3-5167-586b-9825-ce3da866e6af', 'matching', 'Associe cada elemento ao seu papel:', '{"left":[{"id":"1","text":"Hábito mínimo"},{"id":"2","text":"Gatilho"},{"id":"3","text":"Retomada"}],"right":[{"id":"b","text":"Ação já existente à qual o hábito se ancora"},{"id":"c","text":"Voltar ao hábito no dia seguinte sem punição"},{"id":"a","text":"Versão tão pequena que fica fácil começar"}]}'::jsonb, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('2723a537-750b-524a-8d2e-61686951f61b', '{"pairs":{"1":"a","2":"b","3":"c"}}'::jsonb, 'Pequenos passos, gatilhos claros e retomada gentil sustentam a constância.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6c3c9c47-74c9-5bfb-9686-3b0dca53cec0', '827d70f3-5167-586b-9825-ce3da866e6af', 'open_response', 'Escolha um hábito e descreva sua versão mínima, o gatilho e o que fará se perder um dia.', null, '["Define uma versão mínima concreta","Escreve um gatilho com contexto","Planeja a retomada","Não usa culpa ou punição"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6c3c9c47-74c9-5bfb-9686-3b0dca53cec0', '{"model_answer":"Hábito: ler. Versão mínima: uma página. Gatilho: quando eu deitar, leio uma página. Se perder um dia, no seguinte leio de novo uma página e anoto o que atrapalhou (cansaço) para ajustar o horário.","criteria":["Define uma versão mínima concreta","Escreve um gatilho com contexto","Planeja a retomada","Não usa culpa ou punição"]}'::jsonb, 'Hábito: ler. Versão mínima: uma página. Gatilho: quando eu deitar, leio uma página. Se perder um dia, no seguinte leio de novo uma página e anoto o que atrapalhou (cansaço) para ajustar o horário.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values ('82d82495-6445-5140-b77d-29f52f15eaeb', 'e5c5c612-9530-53cb-a707-517e6ae7fe79', 'pd-imagem-profissional-economica', 'Imagem profissional com baixo custo', array['Escolher uma apresentação adequada ao contexto sem gastar demais','Cuidar de postura e comunicação não verbal','Montar um perfil profissional online coerente']::text[], array['Hábitos em passos pequenos e retomada sem culpa']::text[], '## O que é imagem profissional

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

O objetivo é se sentir **confortável e confiante** sendo você, em um contexto profissional. Imagem não é disfarce.', null, 'Monte uma lista de 5 a 7 peças neutras que você já tem (ou pode conseguir em brechó) e combine duas roupas completas para uma entrevista. Atualize sua foto e o resumo do seu perfil profissional com informações reais, e peça a um amigo uma opinião honesta.', 'A imagem profissional combina adequação ao contexto, cuidado, postura e presença online coerente, e não exige gastos altos. Priorize roupas limpas e bem ajustadas, comunicação não verbal atenta e um perfil profissional verdadeiro; mantenha um orçamento enxuto e evite dívidas por aparência.', 14, 3, '[{"title":"Cuddy, A. — O Poder da Presença (postura e confiança)"},{"title":"SEBRAE — Dicas de comportamento profissional","url":"https://www.sebrae.com.br"}]'::jsonb)
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('63fd9c53-81c0-50b1-88a1-7fa6e9210db9', '82d82495-6445-5140-b77d-29f52f15eaeb', 'multiple_choice', 'Qual abordagem de imagem profissional é mais adequada a um orçamento limitado?', '[{"id":"a","text":"Comprar peças de marca para impressionar"},{"id":"b","text":"Priorizar roupas limpas, bem ajustadas e adequadas ao contexto"},{"id":"c","text":"Ignorar totalmente a apresentação"},{"id":"d","text":"Fazer dívidas para renovar o guarda-roupa"}]'::jsonb, null, 1, 1)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('63fd9c53-81c0-50b1-88a1-7fa6e9210db9', '{"correct":"b"}'::jsonb, 'Adequação e cuidado valem mais que preço; um ajuste simples melhora muito o caimento.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('6a947698-595f-547b-8852-16fa27eb473a', '82d82495-6445-5140-b77d-29f52f15eaeb', 'true_false', 'Inventar experiências no perfil profissional online ajuda a causar boa impressão e é recomendado.', null, null, 1, 2)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('6a947698-595f-547b-8852-16fa27eb473a', '{"correct":false}'::jsonb, 'Falso. Informações falsas prejudicam a credibilidade e podem gerar problemas; use apenas fatos verdadeiros.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('8cd59ceb-6de3-51a9-bdd7-adc35d4f515b', '82d82495-6445-5140-b77d-29f52f15eaeb', 'true_false', 'Pesquisar o contexto da empresa antes de uma entrevista ajuda a escolher uma apresentação adequada.', null, null, 1, 3)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('8cd59ceb-6de3-51a9-bdd7-adc35d4f515b', '{"correct":true}'::jsonb, 'Verdadeiro. A adequação depende do contexto: setor, cargo e cultura da empresa.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values ('1023e7f7-6050-55b5-9b2e-9c352f426202', '82d82495-6445-5140-b77d-29f52f15eaeb', 'open_response', 'Descreva como você montaria uma apresentação para uma entrevista gastando pouco, incluindo roupa, postura e perfil online.', null, '["Propõe peças acessíveis ou já existentes","Cita postura ou comunicação não verbal","Cita a revisão do perfil online com informações reais","Considera o contexto da empresa"]'::jsonb, 2, 4)
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values ('1023e7f7-6050-55b5-9b2e-9c352f426202', '{"model_answer":"Pesquisaria o ambiente da empresa e escolheria uma camisa lisa e uma calça social que já tenho, bem passadas, com sapato limpo. Chegaria 15 minutos antes, com postura ereta e contato visual. Atualizaria a foto do perfil com luz natural e revisaria o resumo apenas com fatos reais.","criteria":["Propõe peças acessíveis ou já existentes","Cita postura ou comunicação não verbal","Cita a revisão do perfil online com informações reais","Considera o contexto da empresa"]}'::jsonb, 'Pesquisaria o ambiente da empresa e escolheria uma camisa lisa e uma calça social que já tenho, bem passadas, com sapato limpo. Chegaria 15 minutos antes, com postura ereta e contato visual. Atualizaria a foto do perfil com luz natural e revisaria o resumo apenas com fatos reais.')
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;

insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values ('17770bcd-3561-5cb3-b179-29b25fa30918', '3e210c29-1bef-534c-9040-659b99026f52', 'avaliacao-organizacao-foco-imagem', 'Avaliação final — Organização, foco e imagem profissional', 'Avaliação final de Organização, foco e imagem profissional', 0.7, '[{"id":"q1","exercise_type":"multiple_choice","question":"Qual tarefa pertence ao quadrante \"importante e não urgente\"?","options_json":[{"id":"a","text":"Atender uma ligação aleatória"},{"id":"b","text":"Planejar a semana e estudar para um objetivo de longo prazo"},{"id":"c","text":"Navegar sem propósito"},{"id":"d","text":"Apagar incêndios de última hora"}]},{"id":"q2","exercise_type":"true_false","question":"É recomendável reservar uma folga no planejamento para imprevistos.","options_json":null},{"id":"q3","exercise_type":"problem_solving","question":"Você tem 12 horas livres e reserva 25% como folga. Quantas horas ficam para blocos planejados? (só o número)","options_json":null},{"id":"q4","exercise_type":"multiple_choice","question":"Qual é a melhor forma de reagir ao perder um dia de hábito?","options_json":[{"id":"a","text":"Desistir de vez"},{"id":"b","text":"Se punir com o dobro de tarefas"},{"id":"c","text":"Retomar no dia seguinte na versão mínima e ajustar o plano"},{"id":"d","text":"Esperar a próxima segunda-feira para recomeçar"}]},{"id":"q5","exercise_type":"true_false","question":"Silenciar notificações e preparar o ambiente ajuda a proteger períodos de foco.","options_json":null},{"id":"q6","exercise_type":"multiple_choice","question":"Qual é a prioridade ao montar uma imagem profissional com pouco dinheiro?","options_json":[{"id":"a","text":"Roupas de marca"},{"id":"b","text":"Peças limpas, bem ajustadas e adequadas ao contexto"},{"id":"c","text":"Muitas peças novas"},{"id":"d","text":"Acessórios caros"}]},{"id":"q7","exercise_type":"problem_solving","question":"Complete: o formato \"quando X, então Y\" é chamado de intenção de ___. (digite uma palavra)","options_json":null}]'::jsonb)
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values ('17770bcd-3561-5cb3-b179-29b25fa30918', '{"q1":{"answer_key":{"correct":"b"},"explanation":"Atividades de planejamento e desenvolvimento contribuem para objetivos, sem prazo imediato."},"q2":{"answer_key":{"correct":true},"explanation":"Verdadeiro. Folga de 20 a 30% do tempo torna o plano mais realista e menos frustrante."},"q3":{"answer_key":{"accepted":["9"],"numeric":true,"tolerance":0},"explanation":"A folga é 25% de 12 = 3 horas; sobram 12 − 3 = 9 horas."},"q4":{"answer_key":{"correct":"c"},"explanation":"Retomada rápida e sem culpa evita que uma falha vire abandono."},"q5":{"answer_key":{"correct":true},"explanation":"Verdadeiro. Reduzir interrupções diminui o custo de troca entre tarefas."},"q6":{"answer_key":{"correct":"b"},"explanation":"Adequação, limpeza e caimento causam melhor impressão do que preço ou marca."},"q7":{"answer_key":{"accepted":["implementação","implementacao"],"numeric":false,"tolerance":0},"explanation":"Intenções de implementação são planos do tipo \"quando X, então Y\" que aumentam a chance de agir."}}'::jsonb)
on conflict (assessment_id) do update set keys_json = excluded.keys_json;

commit;
