# OLVE — Validação com um projeto Supabase real

Estado em 2026-12-07: **validado contra o stack REAL do Supabase rodando em Docker no GitHub Actions** (workflow `supabase-real.yml`: Postgres, GoTrue, PostgREST, Storage, Kong, Edge Runtime e e-mail de teste, com as migrations e o seed do repositório; CLI 3.5.0). Última execução: **92 PASS · 0 FAIL · 0 WARN · 0 SKIP** — Auth, RLS (A × B, inclusive metas), gabaritos, seed, fluxo de aprendizagem, Edge Functions (ai-gateway sem provedor; news-refresh coletando as 14 fontes reais), busca, histórico, Storage da foto de perfil, recuperação de senha por e-mail e exclusão de conta.
**Ainda NÃO validado:** um projeto Supabase *hospedado* (nuvem). Não existe projeto de validação/produção do OLVE: o Claude **não criou nem alterou nenhum projeto** e não executou nada contra projetos existentes (o ambiente de build também não alcança `*.supabase.co`). O que fecha essa lacuna é o workflow **`supabase-deploy.yml`** (você cadastra 2 *secrets* e 3 *variables* no GitHub; veja “Implantar pelo GitHub Actions”) ou o roteiro manual deste documento. O primeiro teste real já valeu a pena: achou um defeito que os testes simulados não pegavam (`URI too long` na coleta de notícias do G1, corrigido).

| Já verificado (sem Supabase real) | Como | Limite |
|---|---|---|
| Migrations, RLS, grants, RPCs, rate limit, cotas de IA, exclusão de conta | 200+ testes sobre Postgres real (PGlite) com os mesmos roles e `auth.uid()` | não cobre GoTrue, PostgREST real, Realtime nem o runtime Deno |
| Lógica das Edge Functions (parser de RSS, SSRF, regras do gateway de IA, categorias) | módulos puros testados com provedor/feeds simulados; parser lido contra os 14 feeds reais (`docs/NEWS.md`) | o `index.ts` de cada função (Deno + supabase-js) não roda nos testes |
| Consultas do app e das funções × esquema | `tests/db/schema-drift.test.ts` (já pegou `profiles.display_name`) | análise estática |
| UI ponta a ponta | `npm run e2e` contra um backend local que emula PostgREST/GoTrue | emulação, não é o serviço real |
| Compatibilidade com Supabase hospedado | as 12 migrations não criam extensões nem dependem de `pg_cron`/`pg_net` (o agendamento fica fora do SQL, em `SETUP.md` §5); `supabase/config.toml` usa Postgres 17 | revisão estática: nenhuma migration foi aplicada num projeto real |

Para fechar a lacuna existe o validador **`npm run supabase:validate`**: ele testa, por HTTP, o projeto real e imprime PASS/FAIL/WARN/SKIP.
Ele tem uma **trava**: só roda se você digitar o ref do projeto-alvo em `OLVE_VALIDATION_PROJECT_REF` e ele coincidir com a `SUPABASE_URL`
(8 testes em `scripts/__tests__/validation-guard.test.ts`). Assim uma variável esquecida no terminal não o aponta, sem querer, para outro projeto.

## Antes de começar (decisões e pré-requisitos seus)

1. 🔑 **Um projeto NOVO e exclusivo**, nome sugerido `olve-validacao`, região `sa-east-1`. **Não** reutilize projetos de outros apps nem o de produção: o validador cria contas, grava e apaga dados.
2. 💲 **Custo/limite**: o plano gratuito limita projetos ativos por organização. Se a sua organização já estiver no limite, criar mais um exige plano pago, pausar outro projeto (decisão sua, nunca do Claude) ou usar uma **outra organização**. Conferir em *Organization → Billing*.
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
$CLI migration list --remote=$REF          # esperado: 12 migrations locais, nenhuma aplicada ainda no remoto
```

**2. Esquema + seed** — primeiro o ensaio (não grava nada):
```bash
$CLI db push --remote=$REF --dry-run       # deve listar as 12 migrations, 20261206000100 … 20261206001000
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

## Implantar pelo GitHub Actions (sem terminal)

O workflow **`supabase-deploy.yml`** ("Implantar backend (Supabase hospedado)") faz os passos 1–4 acima por você, no runner do GitHub:
vincula o projeto, ensaia e aplica as 12 migrations com o seed, envia a configuração de Auth (`config.toml`), publica `ai-gateway` e `news-refresh`, gera o `CRON_SECRET`
(só existe dentro da função e no Vault do banco), agenda a coleta de notícias a cada 15 min (`pg_cron` + `pg_net`) e termina com um teste de fumaça (401 esperado nas funções e no currículo sem login).
O que **você** cadastra em *Settings → Secrets and variables → Actions* (nada disso entra no código nem no app):

| Tipo | Nome | Onde obter |
|---|---|---|
| Secret | `SUPABASE_ACCESS_TOKEN` | supabase.com → Account → Access Tokens |
| Secret | `SUPABASE_DB_PASSWORD` | a senha do banco definida ao criar o projeto |
| Variable | `SUPABASE_PROJECT_REF` | Project Settings → General → Reference ID (20 letras) |
| Variable | `EXPO_PUBLIC_SUPABASE_URL` | `https://<ref>.supabase.co` (Project Settings → API) |
| Variable | `EXPO_PUBLIC_SUPABASE_ANON_KEY` | a chave **anon/publishable** (nunca a `service_role`) |

Depois rode *Actions → Implantar backend → Run workflow* e, em seguida, *Android preview (APK)*: com as duas variáveis `EXPO_PUBLIC_*` ele compila o **aplicativo completo** (sem modo demonstração) e publica `olve.apk` em
`https://github.com/<dono>/<repositório>/releases/download/olve-latest/olve.apk`. **Este workflow ainda não foi executado contra um projeto real** (não há projeto): os comandos foram conferidos contra o `--help` do CLI 3.5.0 e a geração do SQL do agendamento foi simulada, mas o resultado real só aparece na primeira execução.
Antes: o Auth do projeto novo vem com “Confirm email” ligado e e-mail embutido do Supabase com limite baixo de envios por hora — para uso real, configure SMTP próprio (Dashboard → Authentication → SMTP).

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
