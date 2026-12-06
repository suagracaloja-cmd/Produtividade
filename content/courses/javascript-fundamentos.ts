import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  mdn: ref('MDN Web Docs — Guia de JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide'),
  javascriptInfo: ref('The Modern JavaScript Tutorial', 'https://javascript.info'),
  eloquent: ref('Haverbeke, M. — Eloquent JavaScript (gratuito online)', 'https://eloquentjavascript.net'),
};

export const javascriptFundamentos: Course = {
  slug: 'javascript-fundamentos',
  academy: 'backend',
  title: 'JavaScript do zero ao backend',
  description: 'Aprenda a linguagem mais usada da web: variáveis, tipos, decisões, laços, funções, arrays, objetos, JSON, assincronismo com async/await e tratamento de erros — com foco no uso em servidores Node.js.',
  syllabus: 'Variáveis (let/const) e tipos; operadores, igualdade estrita e coerção; condicionais e laços; funções e escopo; arrays e métodos funcionais (map, filter, reduce); objetos, desestruturação e JSON; Promises, async/await e fetch; erros, módulos e boas práticas.',
  objectives: [
    'Declarar variáveis e reconhecer os tipos de dados do JavaScript',
    'Controlar o fluxo com condicionais e laços',
    'Criar funções e entender escopo',
    'Transformar dados com arrays e objetos',
    'Escrever código assíncrono com Promises e async/await e tratar erros',
  ],
  difficulty: 'beginner',
  order: 2,
  units: [
    {
      title: 'A linguagem',
      description: 'Dados, decisões, repetição e funções.',
      modules: [
        {
          slug: 'js-base',
          title: 'Base da linguagem',
          lessons: [
            lesson({
              slug: 'js-variaveis-e-tipos',
              title: 'Variáveis, tipos e operadores em JavaScript',
              minutes: 14,
              prerequisites: ['Lógica de programação'],
              objectives: ['Declarar variáveis com const e let', 'Identificar os tipos primitivos e usar typeof', 'Entender coerção e preferir === a =='],
              content: `
## Declarando variáveis

Em JavaScript moderno usamos **const** para valores que não serão reatribuídos e **let** quando for preciso reatribuir. Evite **var** (escopo confuso).

~~~
const nome = "Ana";
let idade = 30;
idade = idade + 1;       // ok
// nome = "Bia";          // erro: const não pode ser reatribuída
~~~

Nomes usam **camelCase** (precoTotal). Comece com letra, _ ou $.

### Tipos primitivos

- **number**: inteiros e decimais (ponto, não vírgula): «3.14». Existe também **NaN** (não é número) e **Infinity**.
- **string**: texto, entre aspas simples, duplas ou crase.
- **boolean**: «true» ou «false».
- **undefined**: variável declarada sem valor.
- **null**: ausência intencional de valor.
- **bigint** e **symbol**: usos mais avançados.

Use **typeof** para consultar: «typeof 42» é "number". Curiosidade histórica: «typeof null» devolve "object" — um erro antigo da linguagem mantido por compatibilidade.

### Template strings

As crases permitem inserir expressões: «\`Olá, \${nome}! Você tem \${idade} anos.\`».

### Coerção e igualdade

JavaScript converte tipos automaticamente em algumas operações: «"5" + 3» resulta em "53" (concatenação), mas «"5" - 3» resulta em 2. Para evitar surpresas, use **===** (igualdade estrita, sem coerção) em vez de **==**: «5 === "5"» é false.

### Números de ponto flutuante

«0.1 + 0.2» resulta em 0.30000000000000004, porque números decimais são representados em binário. Para dinheiro, trabalhe com **centavos inteiros** ou use bibliotecas apropriadas.`,
              practice: 'No console do navegador ou no Node.js, declare variáveis com const e let, teste typeof com 5 tipos de valores diferentes e compare «5 == "5"» com «5 === "5"». Anote o que surpreendeu.',
              summary: 'Use const por padrão e let quando precisar reatribuir. Os tipos primitivos incluem number, string, boolean, undefined e null. Prefira === a == para evitar coerção, e cuidado com decimais em ponto flutuante.',
              references: [refs.mdn, refs.javascriptInfo],
              exercises: [
                txt('Qual o resultado de «typeof "42"»? (digite o texto retornado, sem aspas)', ['string'], 'O valor "42" está entre aspas e é, portanto, uma string.'),
                mc('Qual o resultado de «"5" + 3» em JavaScript?', ['8', '"53"', 'NaN', 'Erro'], 1, 'O operador + com uma string faz concatenação: "5" + 3 resulta em "53".'),
                tf('«5 === "5"» retorna true.', false, 'Falso. A igualdade estrita compara valor e tipo; number e string são tipos diferentes.'),
                num('Qual o resultado de «"5" - 3»? (só o número)', '2', 'O operador - converte "5" em número, então 5 − 3 = 2.', 0),
              ],
            }),
            lesson({
              slug: 'js-condicionais-e-lacos',
              title: 'Condicionais e laços de repetição',
              minutes: 14,
              prerequisites: ['Variáveis, tipos e operadores em JavaScript'],
              objectives: ['Escrever if, else if e else', 'Usar for, while e for...of', 'Reconhecer valores truthy e falsy'],
              content: `
## Decidindo

~~~
const nota = 7.5;
if (nota >= 7) {
  console.log("Aprovado");
} else if (nota >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
~~~

Operadores lógicos: «&&» (e), «||» (ou), «!» (não). O operador ternário é uma forma curta: «const status = nota >= 7 ? "Aprovado" : "Reprovado";».

### Truthy e falsy

Em testes, alguns valores são tratados como **falsos (falsy)**: «false», «0», «""» (string vazia), «null», «undefined» e «NaN». Todo o resto é **verdadeiro (truthy)**, inclusive «"0"», «[]» e «{}».

### Repetindo

~~~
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
~~~

O **for** é ideal quando se conhece o número de repetições; o **while** quando se repete até uma condição mudar; o **for...of** percorre elementos de uma lista. Use **break** para sair do laço e **continue** para pular uma volta.

### Cuidados

Laços infinitos acontecem quando a condição nunca fica falsa (esquecer o «n--»). Sempre confirme que algo dentro do laço muda a condição.`,
              practice: 'Escreva um programa que percorra os números de 1 a 20 e imprima "Fizz" para múltiplos de 3, "Buzz" para múltiplos de 5, "FizzBuzz" para ambos e o próprio número nos demais casos.',
              summary: 'Condições usam if/else e operadores lógicos; valores como 0, "", null, undefined e NaN são falsy. Laços for, while e for...of repetem blocos, e é preciso garantir que a condição de parada seja alcançada.',
              references: [refs.mdn, refs.eloquent],
              exercises: [
                num('Quantas vezes «console.log» é executado em: for (let i = 0; i < 5; i++) { console.log(i); } ? (só o número)', '5', 'O laço executa para i = 0, 1, 2, 3 e 4: cinco vezes.', 0),
                mc('Qual dos valores abaixo é truthy?', ['0', '""', '"0"', 'null'], 2, 'A string "0" não é vazia, portanto é truthy. Os demais valores são falsy.'),
                tf('«const status = nota >= 7 ? "Aprovado" : "Reprovado";» usa o operador ternário.', true, 'Verdadeiro. O ternário avalia a condição e devolve o valor da esquerda ou da direita dos dois pontos.'),
                num('Qual o valor de x ao final? let x = 0; for (let i = 1; i <= 4; i++) { x += i; }  (só o número)', '10', 'x acumula 1 + 2 + 3 + 4 = 10.', 0),
              ],
            }),
            lesson({
              slug: 'js-funcoes-e-escopo',
              title: 'Funções, parâmetros e escopo',
              minutes: 14,
              prerequisites: ['Condicionais e laços de repetição'],
              objectives: ['Declarar funções tradicionais e arrow functions', 'Usar parâmetros, valores padrão e retorno', 'Entender escopo de bloco e função'],
              content: `
## Reutilizando lógica

Funções agrupam um comportamento que podemos chamar várias vezes.

~~~
function somar(a, b) {
  return a + b;
}

const dobrar = (n) => n * 2;          // arrow function
const saudar = (nome = "visitante") => \`Olá, \${nome}!\`;

somar(2, 3);          // 5
dobrar(4);            // 8
saudar();             // "Olá, visitante!"
~~~

- **Parâmetros** são os nomes na declaração; **argumentos** são os valores passados na chamada.
- **return** devolve um valor e encerra a função. Sem return, devolve **undefined**.
- **Valores padrão** (nome = "visitante") valem quando o argumento é omitido.

### Escopo

**Escopo** é onde uma variável existe. Variáveis declaradas com **let** e **const** vivem no **bloco** em que foram criadas (entre chaves); as de dentro de uma função não existem fora dela.

~~~
function teste() {
  const segredo = 42;
}
// console.log(segredo);   // erro: segredo não está definido aqui
~~~

### Funções como valores

Em JavaScript, funções são valores: podem ser guardadas em variáveis, passadas como argumentos e devolvidas por outras funções. Isso é a base de métodos como map e filter (próxima lição).

### Boas práticas

Dê nomes que expliquem o que a função faz (**calcularFrete**, não **fazer1**), mantenha cada função com **uma responsabilidade** e evite alterar variáveis externas dentro dela (funções "puras" são mais fáceis de testar).`,
              practice: 'Crie uma função calcularMedia que receba um array de notas e devolva a média, e uma função situacao que receba a média e devolva "Aprovado" ou "Reprovado". Teste com 3 conjuntos de notas.',
              summary: 'Funções encapsulam lógica reutilizável com parâmetros e retorno. Arrow functions têm sintaxe curta. let e const têm escopo de bloco; funções são valores e podem ser passadas como argumentos.',
              references: [refs.mdn, refs.javascriptInfo],
              exercises: [
                num('Qual o resultado de somar(2, 3), sendo function somar(a, b) { return a + b; } ? (só o número)', '5', 'A função retorna 2 + 3 = 5.', 0),
                mc('O que uma função sem instrução return devolve?', ['0', 'null', 'undefined', 'Uma string vazia'], 2, 'Sem return explícito, a função devolve undefined.'),
                tf('Uma variável declarada com const dentro de uma função pode ser usada fora dela.', false, 'Falso. O escopo de const e let é o bloco/função em que foram declaradas.'),
                txt('Qual palavra-chave devolve um valor de uma função e a encerra? (digite uma palavra)', ['return'], 'return devolve o valor e termina a execução da função.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Dados, assincronismo e erros',
      description: 'Arrays, objetos, JSON, Promises e tratamento de falhas.',
      modules: [
        {
          slug: 'js-dados-async',
          title: 'Dados e código assíncrono',
          lessons: [
            lesson({
              slug: 'js-arrays-e-objetos',
              title: 'Arrays, objetos e JSON',
              minutes: 16,
              prerequisites: ['Funções, parâmetros e escopo'],
              objectives: ['Manipular arrays com push, map, filter, find e reduce', 'Criar e acessar objetos, usar desestruturação e spread', 'Converter entre objeto e JSON'],
              content: `
## Listas e registros

Um **array** é uma lista ordenada; um **objeto** agrupa propriedades nomeadas.

~~~
const precos = [10, 20, 30];
precos.push(40);                 // adiciona no fim
precos.length;                   // 4

const pessoa = { nome: "Ana", idade: 30, ativa: true };
pessoa.nome;                     // "Ana"
pessoa["idade"];                 // 30
~~~

### Métodos funcionais

Recebem uma função e **não alteram** o array original (retornam um novo):

~~~
const nums = [1, 2, 3, 4, 5, 6];
nums.map((n) => n * 2);               // [2, 4, 6, 8, 10, 12]
nums.filter((n) => n % 2 === 0);      // [2, 4, 6]
nums.find((n) => n > 3);              // 4 (primeiro que atende)
nums.reduce((soma, n) => soma + n, 0); // 21
~~~

- **map** transforma cada elemento.
- **filter** mantém os que passam no teste.
- **find** devolve o primeiro que passa (ou undefined).
- **reduce** acumula todos em um único valor.

### Desestruturação e spread

~~~
const { nome, idade } = pessoa;          // extrai propriedades
const [primeiro, segundo] = precos;      // extrai posições
const copia = { ...pessoa, idade: 31 };  // copia e altera
const todos = [...precos, 50];           // copia e adiciona
~~~

### JSON

**JSON** é o formato de texto usado para trocar dados entre sistemas:

~~~
const texto = JSON.stringify({ id: 1, titulo: "Estudar" });
// '{"id":1,"titulo":"Estudar"}'
const objeto = JSON.parse(texto);
~~~

JSON só aceita texto com aspas duplas nas chaves e **não** guarda funções nem undefined. Sempre valide dados que chegam de fora antes de confiar neles.`,
              practice: 'Dada uma lista de pedidos [{id, cliente, valor}], use filter para pegar os acima de R$ 100, map para obter só os valores e reduce para somar o total. Depois converta o resultado em JSON e de volta para objeto.',
              summary: 'Arrays e objetos organizam dados. map, filter, find e reduce transformam listas sem alterar o original. Desestruturação e spread simplificam cópias, e JSON converte objetos em texto para troca de dados.',
              references: [refs.mdn, refs.eloquent],
              exercises: [
                mc('O que [1, 2, 3].map((n) => n * 2) retorna?', ['[1, 2, 3]', '[2, 4, 6]', '12', '[6]'], 1, 'map aplica a função a cada elemento e retorna um novo array: [2, 4, 6].'),
                num('Qual o resultado de [1, 2, 3, 4].reduce((soma, n) => soma + n, 0)? (só o número)', '10', 'reduce acumula a soma: 0 + 1 + 2 + 3 + 4 = 10.', 0),
                num('Quantos elementos tem [1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0)? (só o número)', '3', 'Os pares são 2, 4 e 6: três elementos.', 0),
                match('Associe o método ao que ele faz:', [['map', 'Transforma cada elemento'], ['filter', 'Mantém apenas os que passam no teste'], ['reduce', 'Acumula todos em um único valor']], 'Esses três métodos cobrem a maior parte das transformações de listas.'),
                tf('JSON.parse converte uma string JSON em objeto JavaScript.', true, 'Verdadeiro. JSON.stringify faz o caminho inverso, convertendo objeto em string.'),
              ],
            }),
            lesson({
              slug: 'js-assincrono-async-await',
              title: 'Código assíncrono: Promises e async/await',
              minutes: 16,
              prerequisites: ['Arrays, objetos e JSON'],
              objectives: ['Explicar por que operações lentas são assíncronas', 'Usar Promises e async/await', 'Fazer uma requisição HTTP com fetch'],
              content: `
## Esperar sem travar

Operações como ler arquivo, consultar banco ou chamar uma API demoram. Se o programa **esperasse parado**, tudo travaria. JavaScript usa código **assíncrono**: inicia a operação, continua trabalhando e é avisado quando termina. Em servidores Node.js, isso permite atender muitos clientes ao mesmo tempo com uma única thread principal.

### Promise

Uma **Promise** representa um resultado futuro. Tem três estados: **pending** (pendente), **fulfilled** (cumprida, com valor) ou **rejected** (rejeitada, com erro).

~~~
fetch("https://api.exemplo.com/tarefas")
  .then((resposta) => resposta.json())
  .then((dados) => console.log(dados))
  .catch((erro) => console.error(erro));
~~~

### async/await

A sintaxe **async/await** deixa o código assíncrono parecido com o sequencial:

~~~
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
~~~

- Uma função **async** sempre devolve uma Promise.
- **await** só pode ser usado dentro de função async (e em módulos, no nível superior) e pausa **a função**, não o programa.
- O **fetch só rejeita em falha de rede**: respostas 404 ou 500 **não** lançam erro; verifique **resposta.ok** (ou o status).

### Várias operações juntas

**Promise.all([p1, p2])** espera todas e falha se uma falhar; é muito mais rápida do que fazer awaits em sequência para tarefas independentes.`,
              practice: 'Escreva uma função async que faça duas requisições independentes com Promise.all (por exemplo, usuários e tarefas de uma API pública de testes), verifique resposta.ok e trate erros com try/catch, retornando um objeto com os dois resultados.',
              summary: 'Operações lentas são assíncronas. Promises representam resultados futuros e async/await torna o código legível. O fetch só rejeita em falha de rede: verifique resposta.ok. Promise.all roda tarefas independentes em paralelo.',
              references: [refs.mdn, refs.javascriptInfo],
              exercises: [
                mc('O que uma função declarada com async sempre devolve?', ['undefined', 'Uma Promise', 'Um array', 'Um número'], 1, 'Funções async sempre retornam uma Promise, mesmo que você retorne um valor simples.'),
                tf('Uma resposta HTTP 404 faz o fetch rejeitar automaticamente a Promise.', false, 'Falso. O fetch só rejeita em falhas de rede; é preciso verificar resposta.ok ou o status.'),
                mc('Para executar duas requisições independentes ao mesmo tempo e esperar ambas, o mais adequado é:', ['Usar await em sequência', 'Promise.all', 'Um laço while', 'setTimeout'], 1, 'Promise.all inicia as operações juntas e espera todas, reduzindo o tempo total.'),
                match('Associe o estado da Promise ao significado:', [['pending', 'Ainda aguardando o resultado'], ['fulfilled', 'Concluída com um valor'], ['rejected', 'Concluída com um erro']], 'Uma Promise sai de pending para fulfilled ou rejected e não muda mais.'),
              ],
            }),
            lesson({
              slug: 'js-erros-e-modulos',
              title: 'Tratamento de erros, módulos e boas práticas',
              minutes: 12,
              prerequisites: ['Código assíncrono: Promises e async/await'],
              objectives: ['Usar try/catch/finally e lançar erros com throw', 'Organizar código em módulos com import e export', 'Aplicar boas práticas básicas de qualidade'],
              content: `
## Erros acontecem

Dados inválidos, falhas de rede e bugs são inevitáveis. O bom código **antecipa** e **trata** os erros.

~~~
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
~~~

- **throw** lança um erro; use **Error** para ter mensagem e pilha de chamadas.
- **try/catch** captura erros lançados dentro do bloco.
- **finally** executa sempre, útil para liberar recursos.
- **Não engula erros**: um catch vazio esconde problemas. Registre (log) ou responda adequadamente.
- Em servidores, **nunca** devolva a pilha de erro ao cliente: ela expõe detalhes internos.

### Módulos

Divida o código em arquivos com responsabilidades claras e conecte com **import/export** (módulos ES):

~~~
// calculos.js
export function media(notas) {
  return notas.reduce((s, n) => s + n, 0) / notas.length;
}

// app.js
import { media } from "./calculos.js";
console.log(media([6, 8, 10]));   // 8
~~~

### Boas práticas

- Nomes claros e funções pequenas.
- **const** por padrão; evite variáveis globais.
- **Validar entradas** (tipos, intervalos, formatos) na fronteira do sistema.
- **Testes automatizados** para o comportamento importante (por exemplo, com Jest ou o test runner do Node).
- **Segredos** (chaves, senhas) em variáveis de ambiente, nunca no código nem no Git.
- Use um **linter** e um **formatador** para manter o padrão.`,
              practice: 'Crie um módulo validacao.js com funções que validem e-mail e idade, lançando Error com mensagens claras. Importe-as em outro arquivo, teste entradas válidas e inválidas com try/catch e escreva 4 testes simples.',
              summary: 'Use throw para sinalizar erros e try/catch/finally para tratá-los, sem engolir problemas nem expor detalhes internos. Módulos com import/export organizam o código; validar entradas, testar e guardar segredos fora do código são boas práticas essenciais.',
              references: [refs.mdn, refs.javascriptInfo],
              exercises: [
                mc('Qual bloco SEMPRE é executado, haja erro ou não?', ['try', 'catch', 'finally', 'throw'], 2, 'O bloco finally executa independentemente de ter ocorrido erro, sendo útil para liberar recursos.'),
                tf('Deixar um bloco catch vazio é uma boa prática, pois evita que o programa pare.', false, 'Falso. Um catch vazio esconde problemas; registre o erro ou trate-o de forma adequada.'),
                mc('Onde devem ficar chaves de API e senhas de uma aplicação?', ['Direto no código-fonte versionado', 'Em variáveis de ambiente fora do repositório', 'Em comentários', 'No front-end'], 1, 'Segredos não devem ser versionados nem expostos; variáveis de ambiente ou cofres de segredos são o caminho.'),
                open('Explique por que um servidor não deve devolver ao cliente a pilha completa de erros (stack trace) e o que fazer no lugar.', ['Explica o risco de expor detalhes internos', 'Propõe resposta genérica ao cliente', 'Propõe registrar o erro detalhado no servidor', 'Menciona um identificador de correlação ou status adequado'], 'A pilha revela caminhos, bibliotecas e lógica interna que ajudam atacantes. O servidor deve responder com status adequado (por exemplo 500) e uma mensagem genérica, com um identificador do erro, registrando o detalhe completo apenas em logs internos.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-javascript-fundamentos',
    title: 'Avaliação final — JavaScript',
    passingScore: 0.7,
    questions: [
      mc('Qual palavra-chave declara uma constante?', ['let', 'var', 'const', 'def'], 2, 'const declara uma variável que não pode ser reatribuída.'),
      txt('Qual o resultado de «typeof true»? (digite o texto retornado, sem aspas)', ['boolean'], 'true é um valor booleano.'),
      mc('O que «"5" + 3» resulta?', ['8', '"53"', 'NaN', 'Erro'], 1, 'Com string, o + concatena.'),
      num('Quantos elementos tem [10, 20, 30].map((n) => n / 10)? (só o número)', '3', 'O map devolve um novo array com o mesmo tamanho do original.', 0),
      num('Qual o resultado de [2, 4, 6].reduce((a, b) => a + b, 0)? (só o número)', '12', 'A soma acumulada é 2 + 4 + 6, que resulta em 12.', 0),
      tf('Com async/await, o código assíncrono pode ser escrito de forma parecida com o código sequencial.', true, 'Verdadeiro. await pausa a função até a Promise ser resolvida.'),
      mc('Qual a melhor forma de lidar com uma resposta HTTP 500 usando fetch?', ['Ignorar; fetch já lança erro', 'Verificar resposta.ok e tratar o erro', 'Reiniciar o servidor', 'Converter para JSON sem verificar'], 1, 'O fetch não rejeita em respostas 4xx/5xx; verifique resposta.ok.'),
    ],
  },
};
