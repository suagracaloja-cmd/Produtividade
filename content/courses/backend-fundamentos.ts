import type { Course } from '../types';
import { lesson, match, mc, num, open, ref, tf, txt } from '../helpers';

const refs = {
  mdnHttp: ref('MDN Web Docs — HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP'),
  owasp: ref('OWASP — Top 10 (riscos de segurança em aplicações web)', 'https://owasp.org/www-project-top-ten/'),
  pgdoc: ref('PostgreSQL — Documentação oficial (tutorial de SQL)', 'https://www.postgresql.org/docs/current/tutorial.html'),
  nodedoc: ref('Node.js — Documentação oficial', 'https://nodejs.org/docs/latest/api/'),
  fowler: ref('Fielding, R. — Architectural Styles and the Design of Network-based Software Architectures (REST), tese de doutorado'),
};

export const backendFundamentos: Course = {
  slug: 'backend-fundamentos',
  academy: 'backend',
  title: 'Fundamentos de backend e APIs',
  description: 'Entenda como a web funciona por trás das telas: HTTP, APIs REST, bancos de dados SQL, modelagem, autenticação e segurança, e construa sua primeira API com Node.js.',
  syllabus: 'Cliente-servidor, URLs, métodos e códigos de status HTTP; design de APIs REST; SQL (SELECT, INSERT, UPDATE, DELETE, JOIN, GROUP BY); modelagem relacional e normalização; autenticação, autorização, hash de senhas, injeção de SQL e princípio do menor privilégio; primeira API em Node.js com validação e testes.',
  objectives: [
    'Explicar o ciclo requisição-resposta e usar métodos e status HTTP corretamente',
    'Projetar endpoints REST claros e seguros',
    'Consultar e modificar dados com SQL e relacionar tabelas',
    'Modelar um domínio simples com chaves primárias e estrangeiras',
    'Aplicar práticas básicas de autenticação e proteção contra ataques comuns',
  ],
  difficulty: 'beginner',
  order: 3,
  units: [
    {
      title: 'Web, HTTP e APIs',
      description: 'Como cliente e servidor conversam.',
      modules: [
        {
          slug: 'http-e-rest',
          title: 'HTTP e REST',
          lessons: [
            lesson({
              slug: 'web-e-http',
              title: 'Como a web funciona: cliente, servidor e HTTP',
              minutes: 14,
              prerequisites: ['Lógica de programação'],
              objectives: ['Descrever o ciclo requisição-resposta', 'Reconhecer partes de uma URL e cabeçalhos', 'Associar métodos e códigos de status HTTP'],
              content: `
## Cliente e servidor

Quando você abre um aplicativo, o **cliente** (navegador ou app) envia uma **requisição** a um **servidor**, que processa e devolve uma **resposta**. O protocolo usado é o **HTTP** (e sua versão segura, **HTTPS**, que cifra a comunicação).

### Anatomia de uma requisição

- **Método:** o que se quer fazer.
- **URL:** o endereço do recurso: «https://api.exemplo.com/v1/tarefas?status=aberta» → protocolo, domínio, caminho e parâmetros de consulta.
- **Cabeçalhos (headers):** metadados, como «Content-Type: application/json» e «Authorization».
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

HTTP é **stateless**: cada requisição é independente; o servidor não "lembra" de você. Por isso as identidades vão em cada requisição (por exemplo, um token no cabeçalho Authorization) ou em cookies.`,
              practice: 'Abra as ferramentas de desenvolvedor do navegador (aba Rede/Network), acesse um site e observe uma requisição: método, URL, status e cabeçalhos. Depois, com o comando curl ou uma ferramenta como Insomnia/Postman, faça um GET em uma API pública e leia o JSON retornado.',
              summary: 'HTTP organiza a conversa cliente-servidor em requisições (método, URL, cabeçalhos, corpo) e respostas com código de status. 2xx é sucesso, 4xx erro do cliente, 5xx erro do servidor. HTTP é stateless.',
              references: [refs.mdnHttp],
              exercises: [
                mc('Qual código de status indica que o recurso solicitado não foi encontrado?', ['200', '401', '404', '500'], 2, '404 Not Found indica que o servidor não encontrou o recurso solicitado.'),
                match('Associe o método HTTP ao uso típico:', [['GET', 'Ler dados'], ['POST', 'Criar um recurso'], ['DELETE', 'Remover um recurso']], 'GET lê, POST cria e DELETE remove recursos.'),
                mc('Qual a diferença entre 401 e 403?', ['Nenhuma', '401 = não autenticado; 403 = autenticado, mas sem permissão', '401 = erro do servidor; 403 = erro do cliente', '401 = recurso removido; 403 = redirecionamento'], 1, '401 indica falta de autenticação válida; 403 indica que o usuário é conhecido, mas não pode acessar o recurso.'),
                tf('HTTP é um protocolo stateless: o servidor não guarda memória das requisições anteriores por padrão.', true, 'Verdadeiro. Cada requisição é independente; identidade e contexto precisam ir em cada chamada (token, cookie).'),
              ],
            }),
            lesson({
              slug: 'apis-rest',
              title: 'Projetando APIs REST',
              minutes: 14,
              prerequisites: ['Como a web funciona: cliente, servidor e HTTP'],
              objectives: ['Modelar recursos e URLs de uma API REST', 'Usar métodos e status adequados', 'Aplicar paginação, validação e versionamento'],
              content: `
## REST: recursos e verbos

**REST** é um estilo arquitetural que modela o sistema como **recursos** (substantivos) identificados por URLs e manipulados com os **métodos HTTP**. Uma API REST costuma trocar **JSON**.

### URLs

Use **substantivos no plural** e hierarquia:

- «GET /tarefas» → lista tarefas.
- «GET /tarefas/42» → detalhe da tarefa 42.
- «POST /tarefas» → cria tarefa (responde **201** com a tarefa criada).
- «PATCH /tarefas/42» → altera parte.
- «DELETE /tarefas/42» → remove (responde **204**).
- «GET /usuarios/7/tarefas» → tarefas do usuário 7.

Evite verbos na URL («/criarTarefa»): o verbo é o método.

### Idempotência e segurança

Um método é **idempotente** se repetir a chamada produz o mesmo estado final. **GET**, **PUT** e **DELETE** são idempotentes; **POST** em geral não é (duas chamadas criam dois recursos). GET é também **seguro** (não altera o servidor). Isso importa para **retentativas** em caso de falha de rede.

### Boas práticas

- **Validar a entrada** e devolver **400/422** com mensagem clara.
- **Paginação**: nunca devolva listas ilimitadas. Ex.: «GET /tarefas?limite=20&pagina=2» ou cursor.
- **Filtros e ordenação** por parâmetros de consulta.
- **Versionamento** («/v1/…») para evoluir sem quebrar clientes.
- **Erros padronizados**: corpo com código e mensagem.
- **Nunca confie no cliente**: autenticação e autorização acontecem **no servidor** em toda requisição.
- **HTTPS** sempre e **limite de requisições** (rate limiting) contra abuso.`,
              examples: `
**Resposta de criação:**

~~~
POST /v1/tarefas
{ "titulo": "Estudar SQL", "prazo": "2027-02-10" }

→ 201 Created
{ "id": 42, "titulo": "Estudar SQL", "prazo": "2027-02-10", "concluida": false }
~~~`,
              practice: 'Desenhe no papel uma API para uma biblioteca (livros, autores, empréstimos): liste as URLs, os métodos e os status esperados para listar livros, emprestar um livro e devolver um livro. Indique quais endpoints são idempotentes.',
              summary: 'APIs REST expõem recursos com URLs no plural e usam os métodos HTTP como verbos. GET, PUT e DELETE são idempotentes; POST não. Validação, paginação, versionamento, HTTPS e autorização no servidor são práticas essenciais.',
              references: [refs.mdnHttp, refs.fowler],
              exercises: [
                mc('Qual é o melhor endpoint REST para listar as tarefas do usuário 7?', ['/getTarefasDoUsuario?id=7', 'GET /usuarios/7/tarefas', 'POST /listarTarefas/7', '/usuarios/tarefas/buscar/7'], 1, 'Recursos aparecem como substantivos em hierarquia, e o verbo é o método HTTP.'),
                mc('Qual status é o mais adequado para uma criação bem-sucedida com POST?', ['200', '201', '204', '301'], 1, '201 Created indica que o recurso foi criado, normalmente devolvendo-o no corpo.'),
                tf('POST é um método idempotente: chamar duas vezes produz sempre o mesmo estado final.', false, 'Falso. POST normalmente cria um novo recurso a cada chamada; PUT e DELETE são idempotentes.'),
                tf('A autorização pode ficar apenas no aplicativo cliente, pois o servidor confia nele.', false, 'Falso. Nunca confie no cliente: o servidor deve verificar autenticação e permissão em toda requisição.'),
              ],
            }),
          ],
        },
      ],
    },
    {
      title: 'Dados e segurança',
      description: 'SQL, modelagem, autenticação e primeira API.',
      modules: [
        {
          slug: 'dados-seguranca',
          title: 'Bancos de dados, segurança e primeira API',
          lessons: [
            lesson({
              slug: 'sql-basico',
              title: 'SQL essencial: consultar e modificar dados',
              minutes: 18,
              prerequisites: ['Projetando APIs REST'],
              objectives: ['Escrever SELECT com WHERE, ORDER BY e LIMIT', 'Inserir, atualizar e remover registros com segurança', 'Combinar tabelas com JOIN e resumir com GROUP BY'],
              content: `
## Bancos relacionais

Um **banco de dados relacional** guarda dados em **tabelas** (linhas = registros, colunas = campos). Cada tabela tem uma **chave primária** (PK) que identifica cada linha. **SQL** é a linguagem para consultá-lo; os exemplos usam sintaxe compatível com PostgreSQL.

### Consultar: SELECT

~~~
SELECT id, titulo FROM tarefas
WHERE concluida = false
ORDER BY prazo ASC
LIMIT 10;
~~~

- **SELECT** escolhe as colunas (evite «*» em código de produção).
- **WHERE** filtra linhas (operadores: =, <>, <, >, LIKE, IN, IS NULL, AND, OR).
- **ORDER BY** ordena; **LIMIT** restringe a quantidade.

### Modificar dados

~~~
INSERT INTO tarefas (titulo, prazo) VALUES ('Estudar SQL', '2027-02-10');
UPDATE tarefas SET concluida = true WHERE id = 42;
DELETE FROM tarefas WHERE id = 42;
~~~

**Cuidado máximo:** UPDATE e DELETE **sem WHERE** afetam **todas** as linhas. Teste primeiro com SELECT usando o mesmo WHERE e, em produção, use transações.

### Juntar tabelas: JOIN

Dados relacionados ficam em tabelas diferentes, ligados por **chave estrangeira** (FK).

~~~
SELECT t.titulo, u.nome
FROM tarefas t
JOIN usuarios u ON u.id = t.usuario_id;
~~~

O **INNER JOIN** (padrão de JOIN) traz só linhas que casam nas duas tabelas; o **LEFT JOIN** mantém todas as da esquerda, mesmo sem correspondência (colunas da direita vêm NULL).

### Agregar: GROUP BY

~~~
SELECT usuario_id, COUNT(*) AS total
FROM tarefas
GROUP BY usuario_id
HAVING COUNT(*) > 5;
~~~

Funções: **COUNT**, **SUM**, **AVG**, **MIN**, **MAX**. **WHERE** filtra linhas antes de agrupar; **HAVING** filtra grupos depois.`,
              examples: `
Tabela **pedidos** (id, cliente, valor): (1, Ana, 100), (2, Bia, 250), (3, Ana, 50), (4, Caio, 80).

«SELECT cliente, SUM(valor) FROM pedidos GROUP BY cliente» → Ana 150, Bia 250, Caio 80.`,
              practice: 'Crie (por exemplo, em um banco SQLite ou PostgreSQL local) as tabelas usuarios e tarefas. Insira dados, liste as tarefas abertas por prazo, junte com o nome do usuário e conte tarefas por usuário. Treine um UPDATE: primeiro escreva o SELECT com o WHERE e só depois transforme em UPDATE.',
              summary: 'SQL consulta com SELECT/WHERE/ORDER BY/LIMIT e modifica com INSERT, UPDATE e DELETE (sempre com WHERE). JOIN combina tabelas por chaves estrangeiras e GROUP BY com funções agregadas resume dados.',
              references: [refs.pgdoc],
              exercises: [
                num('Na tabela pedidos (1, Ana, 100), (2, Bia, 250), (3, Ana, 50), (4, Caio, 80), qual o resultado de SELECT SUM(valor) FROM pedidos WHERE cliente = \'Ana\'? (só o número)', '150', 'Os pedidos da Ana somam 100 + 50 = 150.', 0),
                mc('O que acontece ao executar DELETE FROM tarefas; (sem WHERE)?', ['Nada', 'Remove todas as linhas da tabela', 'Remove apenas a primeira linha', 'Gera erro obrigatoriamente'], 1, 'Sem WHERE, o DELETE alcança todas as linhas. Sempre escreva e teste o filtro antes.'),
                match('Associe o conceito à definição:', [['Chave primária', 'Identifica cada linha da tabela'], ['Chave estrangeira', 'Referencia a chave primária de outra tabela'], ['JOIN', 'Combina linhas de tabelas relacionadas']], 'Chaves primárias e estrangeiras criam os relacionamentos que o JOIN percorre.'),
                mc('Qual cláusula filtra GRUPOS depois do agrupamento?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE filtra linhas antes de agrupar; HAVING filtra os grupos resultantes.'),
              ],
            }),
            lesson({
              slug: 'modelagem-relacional',
              title: 'Modelagem relacional e normalização básica',
              minutes: 14,
              prerequisites: ['SQL essencial: consultar e modificar dados'],
              objectives: ['Identificar entidades e relacionamentos 1:N e N:N', 'Criar tabelas com chaves e restrições', 'Explicar por que normalizar'],
              content: `
## Do problema às tabelas

Modelar é decidir **quais coisas** o sistema guarda (entidades), **quais características** cada uma tem (atributos) e **como se relacionam**.

Exemplo: uma escola. Entidades: **aluno**, **curso**, **matrícula**.

### Relacionamentos

- **1:N (um para muitos):** um curso tem muitas aulas; cada aula pertence a um curso. A tabela do lado "N" guarda a **chave estrangeira**: «aulas.curso_id».
- **N:N (muitos para muitos):** um aluno faz vários cursos e um curso tem vários alunos. Cria-se uma **tabela associativa** (matrículas) com as chaves dos dois lados.

~~~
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
~~~

### Restrições

**NOT NULL**, **UNIQUE**, **CHECK** e **FOREIGN KEY** fazem o **banco** garantir a integridade, em vez de confiar só no código da aplicação.

### Normalização (em termos simples)

- **1ª forma normal:** cada campo guarda **um** valor (nada de lista "SQL, JS" dentro de uma coluna).
- **2ª e 3ª formas:** cada informação **mora em um lugar só**; o nome do curso fica na tabela de cursos, não repetido em cada matrícula.

O objetivo é evitar **redundância e inconsistência**: se o nome do curso muda, atualiza-se uma linha só. Em cenários de leitura muito pesada pode-se desnormalizar de propósito, mas isso é exceção consciente.

### Índices

Um **índice** acelera buscas em colunas muito filtradas ou usadas em joins, ao custo de espaço e de escrita mais lenta. Crie índices guiados por consultas reais.`,
              practice: 'Modele um sistema de biblioteca (livros, autores, usuários, empréstimos). Defina as tabelas, as chaves primárias e estrangeiras e diga qual relacionamento é N:N. Escreva os CREATE TABLE e liste três restrições (NOT NULL, UNIQUE, CHECK) que garantiriam dados corretos.',
              summary: 'Modelagem identifica entidades e relacionamentos. 1:N usa chave estrangeira no lado N; N:N usa tabela associativa. Restrições mantêm a integridade no banco e a normalização evita redundância; índices aceleram consultas.',
              references: [refs.pgdoc],
              exercises: [
                mc('Como se implementa um relacionamento N:N (alunos e cursos) em um banco relacional?', ['Colocando uma lista de cursos dentro da tabela de alunos', 'Com uma tabela associativa contendo as chaves dos dois lados', 'Repetindo o aluno em cada linha de curso sem chave', 'Não é possível'], 1, 'A tabela associativa (como matrículas) guarda as chaves estrangeiras dos dois lados.'),
                tf('Guardar vários valores em uma única coluna, como "SQL, JS, Python", respeita a primeira forma normal.', false, 'Falso. A 1ª forma normal exige um único valor por campo; listas devem virar linhas em outra tabela.'),
                mc('Qual restrição garante que dois usuários não terão o mesmo e-mail?', ['NOT NULL', 'UNIQUE', 'CHECK', 'DEFAULT'], 1, 'UNIQUE impede valores repetidos na coluna.'),
                txt('Em um relacionamento 1:N, onde fica a chave estrangeira: no lado "1" ou no lado "N"? (digite 1 ou N)', ['n'], 'A chave estrangeira fica no lado N, apontando para a chave primária do lado 1.'),
              ],
            }),
            lesson({
              slug: 'autenticacao-e-seguranca',
              title: 'Autenticação, autorização e segurança básica',
              minutes: 16,
              prerequisites: ['Projetando APIs REST', 'SQL essencial: consultar e modificar dados'],
              objectives: ['Diferenciar autenticação e autorização', 'Armazenar senhas com hash e tratar tokens corretamente', 'Evitar injeção de SQL e proteger segredos'],
              content: `
## Quem é você e o que pode fazer?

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

Toda rota deve verificar **quem é o usuário e se pode acessar aquele recurso**. Erro comum: «GET /pedidos/123» devolve o pedido de **qualquer** usuário apenas porque o id existe (falha conhecida como **BOLA/IDOR**). Aplique o **princípio do menor privilégio**: cada conta e cada serviço recebe apenas as permissões necessárias. Em bancos como o PostgreSQL, políticas de linha (**Row Level Security**) fazem o próprio banco filtrar o que cada usuário enxerga.

### Injeção de SQL

Ocorre quando entradas do usuário são **concatenadas** em um comando SQL:

~~~
// ERRADO: vulnerável
const sql = "SELECT * FROM usuarios WHERE email = '" + email + "'";
// CERTO: consulta parametrizada
const sql = "SELECT * FROM usuarios WHERE email = $1";
await db.query(sql, [email]);
~~~

Parâmetros separam **código** de **dados**. Valide também o formato das entradas.

### Segredos e configuração

- **Chaves e senhas fora do código** (variáveis de ambiente ou cofre de segredos); nunca no Git.
- **HTTPS** em todo lugar e **cabeçalhos de segurança**.
- Mensagens de erro genéricas para o cliente; detalhes só nos **logs**.
- **Atualize dependências** e rode auditorias (por exemplo, npm audit).
- Revise a lista **OWASP Top 10** para conhecer os riscos mais comuns.`,
              practice: 'Pegue uma rota imaginária «GET /pedidos/:id». Escreva em pseudocódigo as verificações que o servidor faz: o usuário está autenticado? O pedido pertence a ele? O que responder se não pertencer? Depois reescreva uma consulta SQL concatenada para uma versão parametrizada.',
              summary: 'Autenticação prova identidade; autorização decide permissões e deve ser feita no servidor em toda requisição. Senhas usam hashes próprios (Argon2/bcrypt) com salt; JWT é assinado, não secreto; consultas parametrizadas evitam injeção de SQL; segredos ficam fora do código.',
              references: [refs.owasp],
              exercises: [
                mc('Qual é a forma correta de armazenar senhas?', ['Texto puro', 'MD5 simples', 'Hash com Argon2 ou bcrypt, com salt', 'Criptografia reversível com chave no código'], 2, 'Senhas devem ser armazenadas com funções de hash próprias para senhas e salt único; hashes rápidos como MD5 são inadequados.'),
                mc('O que evita a injeção de SQL?', ['Concatenar a entrada do usuário no comando', 'Consultas parametrizadas', 'Esconder as mensagens de erro apenas', 'Usar GET em vez de POST'], 1, 'Parâmetros mantêm os dados separados do código SQL, impedindo que a entrada altere o comando.'),
                tf('Um JWT é criptografado, então ninguém consegue ler seu conteúdo.', false, 'Falso. Um JWT comum é apenas assinado; seu conteúdo pode ser lido. Não coloque dados sensíveis nele.'),
                match('Associe o conceito ao significado:', [['Autenticação', 'Provar quem você é'], ['Autorização', 'Definir o que você pode acessar ou fazer'], ['Menor privilégio', 'Dar somente as permissões estritamente necessárias']], 'Autenticar identifica; autorizar limita; menor privilégio reduz o dano em caso de falha.'),
                open('Uma rota GET /pedidos/123 devolve o pedido de qualquer usuário autenticado. Explique o problema e como corrigi-lo.', ['Identifica a falha de autorização (IDOR/BOLA)', 'Explica que o servidor deve verificar a posse do recurso', 'Propõe filtro por usuário ou política no banco', 'Indica resposta adequada (403 ou 404)'], 'É uma falha de autorização (IDOR/BOLA): ter um id válido não dá direito ao recurso. O servidor deve filtrar por usuário (WHERE usuario_id = usuário autenticado) ou usar políticas de linha no banco, respondendo 404 ou 403 quando o pedido não for do usuário.'),
              ],
            }),
            lesson({
              slug: 'primeira-api-node',
              title: 'Sua primeira API com Node.js',
              minutes: 18,
              prerequisites: ['Autenticação, autorização e segurança básica', 'JavaScript do zero ao backend'],
              objectives: ['Criar um servidor HTTP com rotas em Node.js', 'Validar entradas e devolver status corretos', 'Planejar testes e configuração por ambiente'],
              content: `
## Do conceito ao código

Node.js executa JavaScript fora do navegador. Com o framework **Express** (muito popular) uma API simples fica assim:

~~~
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
~~~

### O que observar

- **Rotas** ligam método + caminho a uma função (req, res).
- **Validação** logo no início, com status **422/400** e mensagem clara.
- **Status corretos**: 201 na criação, 404 quando não existe.
- **Configuração por ambiente**: porta, URL do banco e chaves em **process.env**.
- Dados em memória somem ao reiniciar: o próximo passo é trocar o array por um banco com **consultas parametrizadas**.

### Testando

Teste com **curl** ou Insomnia, e depois escreva **testes automatizados** (por exemplo, com o test runner do Node e a biblioteca supertest) que verifiquem: lista vazia no início; POST válido retorna 201; POST com título curto retorna 422; GET de id inexistente retorna 404.

### Rumo à produção

**Autenticação** nas rotas, **limite de requisições**, **logs estruturados**, tratamento centralizado de erros, **CORS** restrito às origens necessárias, **HTTPS** e implantação em um serviço com variáveis de ambiente seguras.`,
              practice: 'Implemente e rode a API acima. Adicione PATCH /v1/tarefas/:id para marcar como concluída e DELETE devolvendo 204. Escreva 4 testes automatizados cobrindo sucesso e erro. Depois substitua o array por uma tabela em um banco SQL usando consultas parametrizadas.',
              summary: 'Uma API em Node.js define rotas que recebem requisições, validam entradas e devolvem respostas com status adequados. Configuração fica em variáveis de ambiente; testes automatizados e, depois, autenticação, banco de dados e limites de uso levam a API à produção.',
              references: [refs.nodedoc, refs.mdnHttp],
              exercises: [
                mc('Que status HTTP a rota POST /v1/tarefas deve devolver quando o título é inválido (muito curto)?', ['200', '201', '422 ou 400', '500'], 2, 'Entradas inválidas são erro do cliente: 422 (ou 400) com mensagem explicando o problema.'),
                tf('É correto escrever a porta e as senhas diretamente no código da API e commitá-las no repositório.', false, 'Falso. Configurações e segredos devem vir de variáveis de ambiente, fora do código versionado.'),
                txt('Qual objeto do Node.js guarda as variáveis de ambiente? (digite process.env ou apenas env)', ['process.env', 'env'], 'process.env expõe as variáveis de ambiente do processo.'),
                open('Liste 4 testes automatizados que você escreveria para a API de tarefas, indicando entrada e saída esperada.', ['Testa listagem inicial vazia', 'Testa criação válida com 201', 'Testa validação inválida com 422', 'Testa recurso inexistente com 404'], '1) GET /v1/tarefas no início → 200 e []; 2) POST com título "Estudar" → 201 com id e concluida=false; 3) POST com título "ab" → 422 e mensagem de erro; 4) GET /v1/tarefas/999 → 404.'),
              ],
            }),
          ],
        },
      ],
    },
  ],
  assessment: {
    slug: 'avaliacao-backend-fundamentos',
    title: 'Avaliação final — Fundamentos de backend',
    passingScore: 0.7,
    questions: [
      mc('Qual código de status indica criação bem-sucedida de um recurso?', ['200', '201', '301', '404'], 1, '201 Created indica que o recurso foi criado.'),
      mc('Qual o método HTTP mais adequado para ler dados sem alterá-los?', ['GET', 'POST', 'PUT', 'DELETE'], 0, 'GET é usado para leitura e não deve alterar o estado do servidor.'),
      tf('Em APIs REST, o ideal é usar verbos nas URLs, como /criarTarefa.', false, 'Falso. A URL identifica o recurso; o verbo é o método HTTP.'),
      mc('Qual comando SQL altera registros já existentes?', ['SELECT', 'INSERT', 'UPDATE', 'JOIN'], 2, 'UPDATE modifica linhas existentes; use sempre com WHERE.'),
      num('Na tabela vendas (valor): 10, 20, 30, quanto resulta SELECT SUM(valor) FROM vendas? (só o número)', '60', 'A soma de 10 + 20 + 30 é 60.', 0),
      mc('Como armazenar senhas corretamente?', ['Em texto puro', 'Com hash Argon2 ou bcrypt e salt', 'Com Base64', 'Com SHA-1 sem salt'], 1, 'Hashes próprios para senhas, com salt, dificultam ataques; Base64 é só codificação.'),
      mc('Qual prática previne a injeção de SQL?', ['Consultas parametrizadas', 'Concatenar entradas', 'Desativar HTTPS', 'Usar nomes de colunas longos'], 0, 'Parâmetros separam código e dados.'),
      tf('A autorização deve ser verificada no servidor a cada requisição.', true, 'Verdadeiro. Não se deve confiar no cliente para decidir o que cada usuário pode acessar.'),
    ],
  },
};
