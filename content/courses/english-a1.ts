import type { Course } from '../types';
import { lesson, match, mc, open, ref, tf, txt } from '../helpers';

const refs = {
  murphy: ref('Murphy, R. — Essential Grammar in Use (Cambridge University Press)'),
  cambridge: ref('Cambridge Dictionary — Grammar', 'https://dictionary.cambridge.org/grammar/british-grammar/'),
  bbc: ref('BBC Learning English', 'https://www.bbc.co.uk/learningenglish'),
  cefr: ref('Conselho da Europa — Quadro Europeu Comum de Referência para Línguas (CEFR)', 'https://www.coe.int/en/web/common-european-framework-reference-languages'),
};

export const englishA1: Course = {
  slug: 'english-a1',
  academy: 'english',
  title: 'English A1 — primeiros passos',
  description: 'Comece o inglês do zero (nível A1 do CEFR): cumprimentos, verbo to be, artigos e plural, números e horas, presente simples, there is/there are e can. Explicações em português e prática em inglês.',
  syllabus: 'Cumprimentos e apresentação pessoal; verbo to be (afirmativa, negativa, interrogativa); artigos a/an/the e plural dos substantivos; números, dias, meses e horas; presente simples e advérbios de frequência; there is/there are e preposições de lugar; can/can\'t para habilidades e pedidos.',
  objectives: [
    'Cumprimentar, apresentar-se e fazer perguntas pessoais básicas',
    'Usar o verbo to be e os artigos corretamente',
    'Falar sobre números, horas, datas e rotina',
    'Descrever lugares e objetos com there is/there are e preposições',
    'Expressar habilidades e fazer pedidos simples com can',
  ],
  difficulty: 'beginner',
  levelCode: 'A1',
  order: 1,
  units: [
    {
      title: 'Apresentando-se',
      description: 'Cumprimentos, verbo to be, artigos e plural.',
      modules: [
        {
          slug: 'a1-apresentacoes',
          title: 'Apresentações e o verbo to be',
          lessons: [
            lesson({
              slug: 'a1-greetings-verb-to-be',
              title: 'Greetings e o verbo to be',
              minutes: 14,
              objectives: ['Cumprimentar e despedir-se em inglês', 'Conjugar o verbo to be no presente', 'Fazer perguntas e respostas curtas com to be'],
              content: `
## Cumprimentos

- **Hello / Hi** — olá. **Good morning** (até o meio-dia), **Good afternoon**, **Good evening** (ao chegar à noite). **Good night** é despedida antes de dormir.
- **How are you?** — Como vai? Respostas: **I'm fine, thanks. And you?**, **I'm good**, **Not bad**.
- **Nice to meet you.** — Prazer em conhecê-lo(a).
- **Goodbye / Bye / See you later.** — Tchau / Até mais.

### Apresentando-se

~~~
Hello! My name is Carla. I am from Brazil. I am a student.
What is your name? Where are you from?
~~~

### Verbo to be (ser/estar)

| Pronome | Afirmativa | Forma curta | Negativa |
|---|---|---|---|
| I | I am | I'm | I am not (I'm not) |
| You | You are | You're | You are not (aren't) |
| He / She / It | is | He's / She's / It's | is not (isn't) |
| We | We are | We're | are not (aren't) |
| They | They are | They're | are not (aren't) |

**Perguntas:** inverta o verbo e o pronome: **Are you a teacher?** — **Yes, I am.** / **No, I'm not.**

**Pronomes:** I (eu), you (você/vocês), he (ele), she (ela), it (coisa/animal), we (nós), they (eles/elas). Em inglês o **pronome é obrigatório**: diz-se «She is a doctor», nunca apenas «Is a doctor».

### Dica

Em inglês, **to be** serve para **ser** e **estar**, mas também para dizer **idade** («I am 25», e não «I have 25») e para sensações como fome («I am hungry»).`,
              practice: 'Escreva um pequeno texto de 5 frases apresentando você: nome, país, profissão, idade e uma pergunta para o leitor. Depois grave-se lendo em voz alta, atento à forma curta (I\'m, he\'s).',
              summary: 'Cumprimentos como Hello, Good morning e Nice to meet you iniciam a conversa. O verbo to be (am, is, are) é usado com pronomes obrigatórios, inverte-se para perguntas e também indica idade e sensações.',
              references: [refs.murphy, refs.bbc],
              exercises: [
                mc('Complete: "She ___ a doctor."', ['am', 'is', 'are', 'be'], 1, 'Com he, she e it usa-se is: She is a doctor.'),
                mc('Qual é a pergunta correta?', ['You are a student?', 'Are you a student?', 'Do you are a student?', 'Is you a student?'], 1, 'Nas perguntas com to be, invertemos o verbo e o sujeito: Are you a student?'),
                match('Associe cada pronome à forma correta de to be:', [['I', 'am'], ['He', 'is'], ['They', 'are']], 'I am, he is, they are: cada pronome usa uma forma específica.'),
                tf('Em inglês, para dizer a idade usa-se o verbo to be: "I am 25".', true, 'Verdadeiro. Diferentemente do português ("tenho 25 anos"), o inglês usa to be para idade.'),
              ],
            }),
            lesson({
              slug: 'a1-articles-plurals',
              title: 'Artigos (a, an, the) e plural dos substantivos',
              minutes: 12,
              prerequisites: ['Greetings e o verbo to be'],
              objectives: ['Escolher entre a, an e the', 'Formar o plural regular e alguns irregulares', 'Usar this, that, these e those'],
              content: `
## Artigos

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

Palavras como *water, rice, money* são **incontáveis** (sem plural, sem a/an): dizemos *some water*, não *a water*.`,
              practice: 'Olhe ao seu redor e escreva 10 frases usando this/that/these/those com objetos que você vê, flexionando corretamente o plural e escolhendo a/an/the.',
              summary: 'Use an antes de som de vogal e a antes de som de consoante; the é o artigo definido. O plural regular usa -s, -es ou -ies, com irregulares como men e children. This/these indicam o que está perto; that/those o que está longe.',
              references: [refs.murphy, refs.cambridge],
              exercises: [
                mc('Escolha o artigo correto: "I have ___ umbrella."', ['a', 'an', 'the', 'any'], 1, 'Umbrella começa com som de vogal: an umbrella.'),
                txt('Qual é o plural de "child"? (digite a palavra)', ['children'], 'Child tem plural irregular: children.'),
                txt('Qual é o plural de "city"? (digite a palavra)', ['cities'], 'Consoante + y → troca-se y por -ies: cities.'),
                mc('Complete: "___ are my keys." (as chaves estão longe)', ['This', 'That', 'These', 'Those'], 3, 'Plural e longe: those. Para plural e perto usa-se these.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Rotina e lugares',
      description: 'Números, horas, presente simples, there is/are e can.',
      modules: [
        {
          slug: 'a1-rotina-lugares',
          title: 'Rotina, lugares e habilidades',
          lessons: [
            lesson({
              slug: 'a1-numbers-time-days',
              title: 'Números, dias, meses e horas',
              minutes: 12,
              prerequisites: ['Greetings e o verbo to be'],
              objectives: ['Contar de 0 a 100 e falar preços', 'Dizer dias da semana e meses', 'Perguntar e dizer as horas'],
              content: `
## Números

0 zero, 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten, 11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.

Dezenas: 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred. Combina-se com hífen: *twenty-one, forty-five*. Atenção à pronúncia: **thirteen** (acento no final) × **thirty** (acento no início).

**Preços:** *It's ten dollars.* / *How much is it?* (Quanto custa?)

### Dias da semana (com letra maiúscula)

Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Usa-se **on**: *on Monday*.

### Meses

January, February, March, April, May, June, July, August, September, October, November, December. Usa-se **in**: *in March*.

### Horas

- **What time is it?** — Que horas são?
- *It's seven o'clock.* (7:00) / *It's half past seven* ou *seven thirty* (7:30) / *It's a quarter past seven* (7:15) / *It's a quarter to eight* (7:45).
- Para horário do dia: **at**: *I wake up at six.*
- **a.m.** = manhã (0h–11h59); **p.m.** = tarde/noite.

### Resumo de preposições de tempo

**at** + hora (at 8:00), **on** + dia (on Friday), **in** + mês/ano (in May, in 2027).`,
              practice: 'Escreva por extenso (em inglês) seu telefone, sua idade, a data de hoje e três horários do seu dia. Treine falar em voz alta: What time is it? It\'s ...',
              summary: 'Os números de 0 a 100 formam-se com regras simples (twenty-one). Dias e meses levam maiúscula; use at com horas, on com dias e in com meses e anos. A pergunta What time is it? tem várias respostas naturais, como half past e a quarter to.',
              references: [refs.murphy, refs.bbc],
              exercises: [
                mc('Qual preposição usamos com dias da semana? "I have class ___ Monday."', ['at', 'on', 'in', 'to'], 1, 'Dias da semana usam on: on Monday.'),
                txt('Como se escreve o número 15 em inglês? (digite a palavra)', ['fifteen'], '15 = fifteen. Cuidado para não confundir com fifty (50).'),
                mc('"It\'s a quarter past seven" significa:', ['7:15', '7:45', '7:30', '6:45'], 0, 'A quarter past seven = sete e quinze (7:15).'),
                tf('Em inglês, os dias da semana e os meses são escritos com letra maiúscula.', true, 'Verdadeiro. Monday, Tuesday, January, May... sempre com inicial maiúscula.'),
              ],
            }),
            lesson({
              slug: 'a1-present-simple',
              title: 'Presente simples e rotina',
              minutes: 16,
              prerequisites: ['Números, dias, meses e horas'],
              objectives: ['Formar o presente simples com o -s da 3ª pessoa', 'Fazer negativas e perguntas com do/does', 'Usar advérbios de frequência'],
              content: `
## Presente simples: hábitos e fatos

Usamos o **presente simples** para **rotinas, hábitos e verdades gerais**: *I work in São Paulo. The sun rises in the east.*

### Afirmativa

Verbo no infinitivo (sem to), e na **3ª pessoa do singular (he/she/it)** acrescenta-se **-s**:

*I work. You work. He works. She works. We work. They work.*

Regras: **-es** após -s, -sh, -ch, -x, -o: *watch → watches, go → goes*; consoante + y → **-ies**: *study → studies*. Irregular: *have → has*.

### Negativa e pergunta: do / does

- **Negativa:** *I do not (don't) work.* / *She does not (doesn't) work.*
- **Pergunta:** *Do you work here?* / *Does she work here?*
- **Respostas curtas:** *Yes, I do.* / *No, she doesn't.*

⚠️ Com **does/doesn't**, o verbo principal **volta ao infinitivo**: *She doesn't work* (e não *works*); *Does he study?* (e não *studies*).

### Perguntas com palavras interrogativas

*What do you do? Where does he work? What time do you wake up? Why do they study English?*

### Advérbios de frequência

**always** (100%), **usually**, **often**, **sometimes**, **rarely**, **never** (0%). Vêm **antes do verbo principal** e **depois do verbo to be**: *I always drink coffee. She is never late.*

### Exemplo de rotina

*I wake up at 6:30. I have breakfast at 7:00. I usually take the bus to work. I never work on Sundays.*`,
              practice: 'Escreva 8 frases sobre a sua rotina (usando at, on, in e advérbios de frequência). Depois transforme 3 delas em frases negativas e 3 em perguntas.',
              summary: 'O presente simples descreve rotinas: infinitivo, com -s na 3ª pessoa. Negativas e perguntas usam do/does, e o verbo volta ao infinitivo. Advérbios de frequência vêm antes do verbo principal e depois do to be.',
              references: [refs.murphy, refs.cambridge],
              exercises: [
                mc('Complete: "She ___ to school by bus."', ['go', 'goes', 'going', 'is go'], 1, 'Com she, o verbo recebe -es após o: She goes.'),
                mc('Qual a frase correta?', ['She doesn\'t works here.', 'She doesn\'t work here.', 'She not work here.', 'She don\'t work here.'], 1, 'Depois de doesn\'t, o verbo fica no infinitivo: She doesn\'t work here.'),
                mc('Qual a posição correta do advérbio? ', ['I drink always coffee.', 'I always drink coffee.', 'Always I drink coffee.', 'I drink coffee always (no sentido habitual)'], 1, 'Advérbios de frequência vêm antes do verbo principal: I always drink coffee.'),
                open('Escreva 4 frases sobre a rotina de um dia de semana seu usando pelo menos dois advérbios de frequência e uma negativa.', ['Usa o presente simples corretamente', 'Usa pelo menos dois advérbios de frequência na posição correta', 'Contém uma frase negativa com don\'t ou doesn\'t', 'Usa preposições de tempo (at, on, in) adequadas'], 'I wake up at 6:30. I usually take the bus to work. I always have lunch at 12:00. I don\'t work on Saturdays.'),
              ],
            }),
            lesson({
              slug: 'a1-there-is-can',
              title: 'There is/There are, preposições de lugar e can',
              minutes: 14,
              prerequisites: ['Artigos (a, an, the) e plural dos substantivos'],
              objectives: ['Usar there is e there are para descrever lugares', 'Usar in, on, under, next to e between', 'Expressar habilidades e pedidos com can'],
              content: `
## There is / There are

Servem para dizer que algo **existe** em algum lugar: **there is** (singular e incontável), **there are** (plural).

- *There is a park near my house.*
- *There are two bedrooms in the apartment.*
- Negativa: *There isn't a bank here. There aren't any shops.*
- Pergunta: *Is there a bakery near here? Are there any restaurants?* — **Yes, there is. / No, there aren't.**

Use **some** em frases afirmativas e **any** em negativas e perguntas: *There are some books. There aren't any chairs.*

### Preposições de lugar

**in** (dentro), **on** (sobre/em cima de, em contato), **under** (embaixo de), **next to** (ao lado de), **between** (entre dois), **in front of** (na frente de), **behind** (atrás de), **near** (perto de).

*The keys are on the table. The cat is under the chair. The bank is next to the pharmacy.*

## Can

**Can** indica **habilidade** e **pedido/permissão**. É um verbo modal: não leva -s na 3ª pessoa nem do/does.

- *I can swim. She can speak English.*
- Negativa: **can't** (cannot): *He can't drive.*
- Pergunta: *Can you help me? Can I open the window?* — **Yes, I can. / No, I can't.**
- Depois de can, o verbo fica no infinitivo sem to: *can play*, *can't go*.

### Pedidos educados

*Can I have a coffee, please?* / *Can you repeat that, please?* — a palavra **please** suaviza o pedido.`,
              practice: 'Descreva seu quarto ou a sua rua com 6 frases usando there is/there are e preposições de lugar. Depois escreva 4 coisas que você pode e 2 que você não pode fazer, usando can e can\'t.',
              summary: 'There is e there are indicam existência; use some em afirmativas e any em negativas e perguntas. As preposições de lugar (in, on, under, next to, between) localizam objetos. Can expressa habilidade e pedido, sem -s e sem do/does.',
              references: [refs.murphy, refs.cambridge],
              exercises: [
                mc('Complete: "___ two chairs in the room."', ['There is', 'There are', 'It is', 'They is'], 1, 'Com plural usa-se there are: There are two chairs.'),
                mc('Complete: "The cat is ___ the table." (embaixo)', ['on', 'in', 'under', 'between'], 2, 'Under significa embaixo de.'),
                mc('Qual frase está correta?', ['She cans swim.', 'She can swims.', 'She can swim.', 'She does can swim.'], 2, 'Can não leva -s e é seguido do verbo no infinitivo sem to: She can swim.'),
                tf('A resposta curta para "Is there a bank near here?" pode ser "Yes, there is."', true, 'Verdadeiro. A resposta curta repete there + is.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-english-a1',
    title: 'Avaliação final — English A1',
    passingScore: 0.7,
    questions: [
      mc('Complete: "I ___ from Brazil."', ['is', 'am', 'are', 'be'], 1, 'Com I, usa-se am: I am from Brazil.'),
      mc('Complete: "He ___ English every day."', ['study', 'studies', 'studys', 'studying'], 1, 'Consoante + y vira -ies na 3ª pessoa: studies.'),
      txt('Qual é o plural de "box"? (digite a palavra)', ['boxes'], 'Palavras terminadas em x levam -es: boxes.'),
      mc('Complete: "I have class ___ Friday."', ['at', 'on', 'in', 'to'], 1, 'Dias da semana usam on.'),
      mc('Qual frase é a negativa correta?', ['She doesn\'t like coffee.', 'She not likes coffee.', 'She don\'t likes coffee.', 'She doesn\'t likes coffee.'], 0, 'Com doesn\'t o verbo fica no infinitivo: She doesn\'t like coffee.'),
      mc('Complete: "___ a supermarket near here."', ['There are', 'There is', 'They are', 'Is there'], 1, 'Singular: There is a supermarket near here.'),
      tf('"Can" leva -s na terceira pessoa do singular: "She cans swim".', false, 'Falso. Can é verbo modal e não muda: She can swim.'),
      match('Associe a pergunta à resposta curta:', [['Are you a student?', 'Yes, I am.'], ['Does she work here?', 'No, she doesn\'t.'], ['Can you swim?', 'Yes, I can.']], 'A resposta curta repete o verbo auxiliar usado na pergunta.'),
    ],
  },
};
