# OLVE — Validação com um projeto Supabase real

Estado em 2026-12-07: **validado contra o stack REAL do Supabase rodando em Docker no GitHub Actions** (workflow `supabase-real.yml`: Postgres, GoTrue, PostgREST, Storage, Kong, Edge Runtime e e-mail de teste, com as migrations e o seed do repositório; CLI 3.5.0). Última execução: **92 PASS · 0 FAIL · 0 WARN · 0 SKIP** — Auth, RLS (A × B, inclusive metas), gabaritos, seed, fluxo de aprendizagem, Edge Functions (ai-gateway sem provedor; news-refresh coletando as 14 fontes reais), busca, histórico, Storage da foto de perfil, recuperação de senha por e-mail e exclusão de conta. O workflow faz uma **segunda passada com a chave no formato novo** (`sb_publishable_…`, a que o app usa): **87 PASS · 0 FAIL · 0 WARN · 1 SKIP** — o único item pulado é a coleta de notícias, que exige o segredo do agendador e já está coberta na passada com a chave legada.
**Projeto hospedado (nuvem) — implantado e validado em 2026-12-07** pelo workflow `supabase-deploy.yml`, num projeto Supabase exclusivo do OLVE, de plano gratuito, numa conta separada (nenhum outro projeto foi tocado): migrations 0001–0013 e seed aplicados (a 0014, tema padrão escuro, de 2026-12-11, **ainda não foi aplicada** nesse projeto: entra na próxima execução do workflow de implantação); `ai-gateway` e `news-refresh` publicadas; coleta agendada a cada 15 min; validação real **88 PASS · 0 FAIL · 0 WARN · 1 SKIP** (a execução seguinte, depois da migration 0013, repetiu o resultado). Conferência direta no banco: 51 tabelas, todas com RLS; 18 cursos e 107 aulas; a primeira coleta gravou notícias das 14 fontes, sem falhas; nenhuma conta de teste ficou para trás; a confirmação de e-mail do cadastro voltou a ficar **ligada** depois dos testes. O único SKIP é a recuperação de senha ponta a ponta, que precisa ler a caixa de e-mail e por isso só roda no stack local (92 PASS lá). **Ainda NÃO validado:** a entrega real de e-mails (confirmação e recuperação de senha) a destinatários de fora da organização Supabase (o e-mail embutido do plano gratuito não os entrega; veja “Limites do plano gratuito”) e o app rodando em aparelho Android real. Achados do linter de segurança do Supabase nesse projeto: 5 avisos *INFO* de tabelas com RLS e sem política (gabaritos e `rate_limits`: negação total de propósito, validada) e 10 avisos *WARN* de RPCs `SECURITY DEFINER` executáveis por usuários logados (são a API do app; todas validam `auth.uid()` e passam na bateria de RLS). O `handle_new_user` exposto e o `pg_net` em `public` também apareciam e foram corrigidos (migration 0013 e `supabase-deploy.yml`). O primeiro teste contra um stack real já valeu a pena: achou um defeito que os testes simulados não pegavam (`URI too long` na coleta de notícias do G1, corrigido).

| Já verificado (sem Supabase real) | Como | Limite |
|---|---|---|
| Migrations, RLS, grants, RPCs, rate limit, cotas de IA, exclusão de conta | 200+ testes sobre Postgres real (PGlite) com os mesmos roles e `auth.uid()` | não cobre GoTrue, PostgREST real, Realtime nem o runtime Deno |
| Lógica das Edge Functions (parser de RSS, SSRF, regras do gateway de IA, categorias) | módulos puros testados com provedor/feeds simulados; parser lido contra os 14 feeds reais (`docs/NEWS.md`) | o `index.ts` de cada função (Deno + supabase-js) não roda nos testes |
| Consultas do app e das funções × esquema | `tests/db/schema-drift.test.ts` (já pegou `profiles.display_name`) | análise estática |
| UI ponta a ponta | `npm run e2e` contra um backend local que emula PostgREST/GoTrue | emulação, não é o serviço real |
| Compatibilidade com Supabase hospedado | as 14 migrations não criam extensões nem dependem de `pg_cron`/`pg_net` (o agendamento fica fora do SQL, em `SETUP.md` §5); `supabase/config.toml` usa Postgres 17 | revisão estática; **depois confirmado no projeto hospedado** (migrations 0001–0013 aplicadas e validadas; a 0014 ainda não, veja o topo deste documento) |

Para fechar a lacuna existe o validador **`npm run supabase:validate`**: ele testa, por HTTP, o projeto real e imprime PASS/FAIL/WARN/SKIP.
Ele tem uma **trava**: só roda se você digitar o ref do projeto-alvo em `OLVE_VALIDATION_PROJECT_REF` e ele coincidir com a `SUPABASE_URL`
(8 testes em `scripts/__tests__/validation-guard.test.ts`). Assim uma variável esquecida no terminal não o aponta, sem querer, para outro projeto.

## Antes de começar (decisões e pré-requisitos seus)

1. 🔑 **Um projeto NOVO e exclusivo**, nome sugerido `olve`, região `sa-east-1`. **Não** reutilize projetos de outros apps nem o de produção: o validador cria contas, grava e apaga dados.
2. 💲 **Custo/limite**: o plano gratuito permite 2 projetos ativos **somando todas as organizações em que você é dono ou administrador** (projetos pausados não contam) — outra *organização* na mesma conta não resolve. Sem custo, o caminho é uma **conta Supabase separada** só para o OLVE (veja a seção "Implantar pelo GitHub Actions"). Nunca pause ou reutilize projetos de outros apps.
3. Anote a **senha do banco** definida na criação (o CLI a pede) e o **ref** do projeto (20 letras minúsculas; *Project Settings → General → Reference ID*).
4. Um **token de acesso pessoal** (*Account → Access Tokens*) ou `npx supabase login`.
5. Node 22 e este repositório com `npm ci` feito. O CLI do Supabase é usado via `npx` (testado com a **versão 3.5.0**; nas versões 2.x `db push` já mirava o projeto vinculado, na 3.x o padrão é o banco **local** — por isso os comandos abaixo trazem `--remote` explícito).

## Passo a passo

Todos os comandos na raiz do repositório. `REF` é o ref do projeto **novo**; passá-lo explicitamente em cada comando evita atingir outro projeto vinculado antes.

```bash
export REF=abcdefghijklmnopqrst            # ← o ref do projeto de VALIDAÇÃO
export SUPABASE_ACCESS_TOKEN=sbp_…         # (ou: npx supabase@3.5.0 login)
export SUPABASE_DB_PASSWORD=…              # senha do banco do projeto novo
CLI="npx supabase@3.5.0"
```

**1. Vincular e conferir o alvo**
```bash
$CLI link --project-ref $REF
$CLI migration list --remote=$REF          # esperado: 14 migrations locais, nenhuma aplicada ainda no remoto
```

**2. Esquema + seed** — primeiro o ensaio (não grava nada):
```bash
$CLI db push --remote=$REF --dry-run       # deve listar as 14 migrations, 20261206000100 … 20261211000100
$CLI db push --remote=$REF --include-seed  # aplica as migrations e os seeds de supabase/seed (config.toml → [db.seed])
```
Alternativa se `--include-seed` falhar ou o arquivo for grande demais para o seu link: aplique só as migrations (`db push --remote=$REF`) e rode os seeds no *SQL Editor* do Dashboard, **um por vez**,
`supabase/seed/010_curriculum.sql` e depois `020_reference.sql` (~1,2 MB no total; são idempotentes e podem ser reexecutados após `npm run content:build`).

**3. Configuração de Auth** (`config.toml` → projeto):
```bash
$CLI config push --remote=$REF
```
Isso envia o que o arquivo declara: `[api]` (`schemas`, `max_rows`), `[auth]` (`site_url = olve://`, URLs de redirecionamento, senha ≥ 8 com letras e dígitos, rotação de refresh token, `enable_confirmations = true`) — e nada além.
Depois, **só durante a validação**, no Dashboard → *Authentication → Providers → Email*, **desligue “Confirm email”** (o validador cria usuários descartáveis e precisa de sessão imediata; projetos novos já vêm com ele ligado e o `config push` acima o mantém ligado).
Em produção deixe-o ligado e configure **SMTP próprio**. Ative também *leaked password protection* se o plano permitir.

**4. Edge Functions e segredos**
```bash
$CLI functions deploy ai-gateway  --remote=$REF --use-api                  # --use-api: empacota no servidor, sem Docker
$CLI functions deploy news-refresh --remote=$REF --use-api --no-verify-jwt # o agendador chama com x-cron-secret, não com JWT
export CRON_SECRET="$(openssl rand -hex 32)"                               # guarde: o validador e o agendador usam
$CLI secrets set CRON_SECRET="$CRON_SECRET" --remote=$REF
# IA (opcional; sem isto o gateway responde 501 e o app explica a indisponibilidade — valide com EXPECT_AI=unconfigured):
# $CLI secrets set AI_PROVIDER=… AI_API_KEY=… AI_MODEL=… --remote=$REF
```
`SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` são injetadas pelo Supabase nas funções. **Nunca** coloque `service_role`, `CRON_SECRET` ou `AI_API_KEY` no app nem no `.env` do app.

**5. Pegar a chave pública** — Dashboard → *Project Settings → API*: copie a **anon/publishable** (a mesma do app; **nunca** a `service_role`).

**6. Rodar o validador** (a chave é a anon/publishable):
```bash
SUPABASE_URL=https://$REF.supabase.co \
OLVE_VALIDATION_PROJECT_REF=$REF \
SUPABASE_ANON_KEY=… \
CRON_SECRET=$CRON_SECRET \
EXPECT_AI=unconfigured \
npm run supabase:validate -- --yes
```
`EXPECT_AI`: `unconfigured` (sem provedor), `configured` (com provedor) ou `any`. Sem `CRON_SECRET` a coleta real de notícias é pulada (SKIP); com ele o validador executa o `news-refresh` com `force`
(requisições reais às 14 fontes, grava artigos) e confere a segunda execução (sem duplicar). Se o Auth recusar e-mails de teste, use `EMAIL_DOMAIN=um-dominio-aceito.com` ou contas já confirmadas:
`A_EMAIL/A_PASSWORD` e `B_EMAIL/B_PASSWORD` (nada é apagado nesse caso).

**7. Ler o resultado.** Critério para considerar a integração validada: **0 FAIL e nenhum SKIP nos itens que você quer garantir**. Todo `SKIP` é “não validado”. O relatório JSON fica em `.validation-out/` (ignorado pelo git; guarde-o como evidência).
Depois do primeiro ciclo de coleta: `select slug, verification_status, last_success_at, last_error from news_sources order by slug;` — as 14 fontes devem passar de `unverified` para `ok`.

**8. Fora do alcance do script (manual):** e-mail real de confirmação/recuperação (SMTP próprio), *Security Advisor* e *Performance Advisor* do Dashboard (zero alertas de RLS desabilitada), agendamento do `news-refresh` a cada 15 min (SQL em [`SETUP.md`](SETUP.md) §5), limites de uso e alertas de custo, backups (PITR em planos pagos).

**9. Encerrar.** Religue “Confirm email”; quando terminar, **pause ou exclua o projeto de validação** (decisão sua; o Claude não faz isso). Revogue o token de acesso pessoal se criou um só para isso.

### Se o Claude for executar a validação
O ambiente de build só alcança hosts liberados. Depois que o projeto existir, o Claude propõe liberar **somente** `REF.supabase.co` (e, para o `db push`, o host do banco que o CLI indicar) — você aprova no prompt do ambiente. Credenciais **nunca** vão no chat: o Claude pede a chave pelo formulário seguro do ambiente.

## O que o validador cobre (cerca de 90 verificações)

1. **Anônimo**: não lê cursos, perfis, gabaritos, tarefas nem artigos; não executa RPCs privadas (`check_rate_limit`, `reserve_ai_request`, `delete_my_account`…).
2. **Auth**: cadastro, login certo/errado, refresh, `/auth/v1/user`, JWT adulterado recusado, gatilho que cria perfil/preferências.
3. **RLS A×B**: B não lê/edita/apaga/forja/transfere dados de A; metas (`user_goals`): A cria, conclui e apaga a sua e B não lê, altera nem apaga; ninguém concede a si mesmo conquistas ou competências.
4. **Gabaritos**: tabelas `*_keys` inacessíveis; `exercises` sem colunas de resposta.
5. **Seed**: 8 academias, ≥18 cursos, ≥107 aulas, ≥431 exercícios, 8 níveis de Política, ≥91 questões de concurso, 14 fontes.
6. **RPCs**: matrícula idempotente, iniciar aula, corrigir exercício e questão de concurso no servidor, concluir aula, painel, status do jornal.
7. **Edge Functions**: `ai-gateway` (401 sem sessão/anon, 400 tarefa inválida, 501 ou 200 conforme `EXPECT_AI`, conversa de A inacessível a B) e `news-refresh` (401 sem/errado segredo, 405, coleta real, idempotência, status).
7b. **Busca, histórico, lembrete e foto (migration 0011)**: `search_content` (acentos, curingas, validação), `learning_history` (só do próprio usuário), `reminder_minutes` (0–1439), Storage do avatar (bucket privado, URL assinada, B × A, pasta própria, tipo e 2 MB, `avatar_path` com CHECK, remoção).
7c. **Recuperação de senha** (só com `MAILPIT_URL`, ou seja, no stack local do CI): `/auth/v1/recover` com o `redirect_to` do app, e-mail recebido, link → sessão de recuperação em `olve://reset-password`, nova senha, senha antiga recusada.
8. **Exclusão de conta**: `delete_my_account` remove os dados e impede novo login.

Contra o backend local (`npm run dev:mock` + `VALIDATE_AGAINST_MOCK=1`) o script roda para testar a sua própria lógica: 73 PASS, 0 FAIL e 12 SKIP (execução de 2026-12-07) (itens que só valem no Supabase real). **Isso não valida o Supabase.**

## Implantar pelo GitHub Actions (sem terminal, sem custo)

**Princípio:** o OLVE usa um projeto Supabase **exclusivo e gratuito**, numa conta Supabase **separada** de qualquer outro app seu. O plano gratuito permite 2 projetos ativos
**somando todas as organizações em que você é dono ou administrador** (projetos pausados não contam), então um projeto novo na mesma conta pode esbarrar nesse limite. Nenhum projeto existente é pausado, alterado ou reutilizado, e nada aqui exige plano pago.

### 1. Criar a conta e o projeto (uma vez)
1. Em supabase.com, crie uma conta **nova** (outro e-mail ou outro login do GitHub que não seja administrador de outros projetos) e crie o projeto **olve** no **Free plan**, região **South America (São Paulo)**.
2. A **senha do banco** é opcional para o workflow: sem ela o CLI cria um papel de login temporário pela API de gerenciamento, usando o token do passo 3. Só cadastre `SUPABASE_DB_PASSWORD` se uma execução reclamar de autenticação no banco
   (a senha pode ser redefinida em *Project Settings → Database → Reset database password*).
3. Gere um **token de acesso** em *Account → Access Tokens* (`supabase.com/dashboard/account/tokens`): é o segredo `SUPABASE_ACCESS_TOKEN`. Ele vale só para essa conta nova, que só contém o OLVE.

### 2. As configurações (Settings → Secrets and variables → Actions do repositório): 1 segredo obrigatório, 3 variáveis públicas e 1 segredo opcional
| Tipo | Nome | Onde cadastrar | Valor / como obter |
|---|---|---|---|
| **Segredo** | `SUPABASE_ACCESS_TOKEN` | aba *Secrets* | token do passo 3 acima (começa com `sbp_`) |
| Segredo *opcional* | `SUPABASE_DB_PASSWORD` | aba *Secrets* | a senha do banco, se você a tiver (veja o passo 1.2); pode ficar em branco |
| Variável pública | `SUPABASE_PROJECT_REF` | aba *Variables* | *Project Settings → General → Reference ID*: 20 letras minúsculas |
| Variável pública | `EXPO_PUBLIC_SUPABASE_URL` | aba *Variables* | `https://<ref>.supabase.co` (*Project Settings → API* → Project URL), sem barra no final |
| Variável pública | `EXPO_PUBLIC_SUPABASE_ANON_KEY` | aba *Variables* | a chave **publishable** (`sb_publishable_…`), em *Project Settings → API Keys* → aba *Publishable and secret API keys* |

*Segredos* nunca aparecem nos logs. (O workflow de implantação aceita os 3 valores públicos também em *Secrets*; eles só ficam mascarados nos logs. O contrário não vale: o token **nunca** pode ir para *Variables*, e o workflow recusa e avisa se isso acontecer.) As *variáveis* são públicas por natureza: vão para dentro do APK (que fica num link público) e aparecem nos logs; é seguro porque a proteção dos dados vem da RLS e não do sigilo dessas três.
**Nunca** use a chave *secret* (`sb_secret_…`) nem a `service_role`: `scripts/check-public-key.js` recusa essas chaves nos dois workflows. As chaves legadas `anon`/`service_role` deixam de funcionar no fim de 2026 (aviso do Supabase); por isso a chave publishable é a indicada,
e o CI valida o backend com as **duas** (`supabase-real.yml`). Opcionais (variáveis): `EXPO_PUBLIC_PRIVACY_URL` e `EXPO_PUBLIC_TERMS_URL`, com os endereços públicos da política de privacidade e dos termos.

### 3. Rodar
1. *Actions → Implantar backend (Supabase hospedado) → Run workflow* (o GitHub só lista um workflow só-manual depois que ele existe no branch padrão; por isso ele também roda por **push** nos branches `claude/**` que alterem o próprio arquivo ou `.github/deploy-backend.txt`). Ele aplica as 14 migrations e o seed, envia a configuração de Auth, publica `ai-gateway` e `news-refresh`, gera o `CRON_SECRET` (só existe dentro da função e no Vault do banco),
   agenda a coleta de notícias a cada 15 min (`pg_cron` + `pg_net`) e faz um teste de fumaça (401 esperado nas funções e no currículo sem login).
2. Em seguida **valida o projeto real** (`scripts/validate-supabase.ts`, ~90 verificações): cadastro, login e renovação de sessão, perfil criado por gatilho, RLS entre dois usuários (inclusive metas), gabaritos, seed, fluxo de aprendizagem, busca, histórico, Storage da foto, Edge Functions
   (coleta real das 14 fontes) e exclusão de conta. Para isso a **confirmação de e-mail fica desligada só durante os testes**; o último passo (sempre executado, mesmo se a validação falhar) a liga de novo e confere pela API de gerenciamento. Não criar as contas de teste é **falha**, nunca "pulado"
   (`REQUIRE_ACCOUNTS=1`). O relatório fica no artefato `validacao-supabase`.
3. *Actions → Android preview (APK) → Run workflow* (ou qualquer push em `src/`): com as duas variáveis `EXPO_PUBLIC_*` ele compila o **aplicativo completo** (sem modo demonstração) e publica `olve.apk` em
   `https://github.com/<dono>/<repositório>/releases/download/olve-latest/olve.apk`.

**Este workflow já rodou contra o projeto real** (2026-12-07): a primeira tentativa parou no passo de vínculo porque o token tinha escopo restrito (`project_admin_read` ausente; solução: token de acesso total, classic); com o token certo, a execução inteira passou (88 PASS · 0 FAIL · 1 SKIP) e a seguinte também.

### 4. Limites do plano gratuito que afetam o uso (conferidos na documentação do Supabase em 2026-12-07)
* **E-mails de autenticação:** sem SMTP próprio, o Supabase só envia para endereços **membros da organização** do projeto (os demais recebem `email_address_not_authorized`) e com limite baixo por hora. Na prática: **crie sua conta no app com o mesmo e-mail dono da conta Supabase do OLVE**.
  Com a confirmação de e-mail ligada, a conta de um desconhecido não é criada: isso também impede que qualquer pessoa que baixe o APK público se cadastre e consuma a cota. Para liberar outros e-mails, configure um SMTP próprio gratuito (Dashboard → Authentication → SMTP; Resend e Brevo têm planos gratuitos); isso exige credenciais suas e não é feito por este repositório.
* **Pausa por inatividade:** projetos gratuitos com pouca atividade por 7 dias podem ser pausados (aviso por e-mail ~1 semana antes). Abrir o app e a própria coleta de notícias ajudam, mas não há garantia; se pausar, *Resume project* no painel restaura sem perda de dados (até 90 dias).
* **Cotas gratuitas relevantes:** banco 500 MB, Storage 1 GB, 5 GB de saída, 500 mil invocações de Edge Functions por mês (a coleta a cada 15 min usa ~3 mil), 50 mil usuários ativos por mês.
* **Sem backup para download** no plano gratuito.

## Se algo falhar

| Sintoma | Provável causa |
|---|---|
| `anon não lê …` FAIL | grants/RLS não aplicados (migrations incompletas) — rode `db push` de novo e o Security Advisor |
| cadastro SKIP “Confirm email” | confirmação ligada (veja passo 3) |
| cadastro 429 | limite de e-mails/cadastros do Auth — aguarde ou use contas informadas |
| seed FAIL (contagens baixas) | seeds não aplicados ou aplicados pela metade |
| `news-refresh sem segredo` → 503 | `CRON_SECRET` não definido nas secrets da função |
| `news-refresh …` → 401 mesmo com segredo | função implantada com verificação de JWT: reimplante com `--no-verify-jwt` |
| `ai-gateway tutor_chat` → 500 com provedor configurado | veja `supabase functions logs ai-gateway`: chave inválida, modelo inexistente ou erro de consulta |
| fontes `failing` | rode `npm run news:verify` para ver HTTP/formato/data de cada feed e corrija `content/reference/news-sources.ts` |
