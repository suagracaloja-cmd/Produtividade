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

commit;
