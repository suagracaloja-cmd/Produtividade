# OLVE — Validação com um projeto Supabase real

Estado em 2026-12-06: **nenhuma integração foi validada contra um Supabase real.** A criação de um projeto novo foi barrada
(organização no plano gratuito com 2 projetos ativos; criar um terceiro cria custo/limite e exige a sua decisão) e o ambiente de
build não alcança `*.supabase.co`. O que existe hoje:

| Já verificado (sem Supabase real) | Como | Limite |
|---|---|---|
| Migrations, RLS, grants, RPCs, rate limit, cotas de IA, exclusão de conta | 200+ testes sobre Postgres real (PGlite) com os mesmos roles e `auth.uid()` | não cobre GoTrue, PostgREST real, Realtime nem o runtime Deno |
| Lógica das Edge Functions (parser de RSS, SSRF, regras do gateway de IA) | módulos puros testados com provedor/feeds simulados | o `index.ts` de cada função (Deno + supabase-js) não roda nos testes |
| Consultas do app e das funções × esquema | `tests/db/schema-drift.test.ts` (já pegou `profiles.display_name`) | análise estática |
| UI ponta a ponta | `npm run e2e` contra um backend local que emula PostgREST/GoTrue | emulação, não é o serviço real |

Para fechar a lacuna existe o validador **`npm run supabase:validate`**: ele testa, por HTTP, o projeto real e imprime PASS/FAIL/WARN/SKIP.

## Passo a passo

1. **Crie (ou escolha) um projeto de VALIDAÇÃO** no Supabase — não use o de produção nem os projetos existentes de outros apps. Região próxima dos usuários (ex.: `sa-east-1`).
2. **Aplique o esquema e o seed** (CLI do Supabase, na raiz do repositório):
   ```bash
   npx supabase login
   npx supabase link --project-ref SEU_REF
   npx supabase db push                                   # 10 migrations em supabase/migrations
   psql "$SUPABASE_DB_URL" -f supabase/seed/010_curriculum.sql -f supabase/seed/020_reference.sql   # ou cole os arquivos no SQL Editor (~1,2 MB no total; rode um por vez)
   ```
   Os seeds são idempotentes (UUIDs determinísticos): podem ser reexecutados após `npm run content:build`.
3. **Auth** (Dashboard → Authentication):
   - *Providers → Email*: para a validação, **desligue “Confirm email”** (o validador cria usuários descartáveis). Religue depois — em produção deixe ligado e configure **SMTP próprio**.
   - *URL Configuration*: `Site URL` e `Redirect URLs` com o esquema do app (`olve://**`) e a URL web, se houver.
   - Política de senha (mínimo 8, recomendado 10+) e *leaked password protection* se o plano permitir.
4. **Edge Functions**:
   ```bash
   npx supabase functions deploy ai-gateway
   npx supabase functions deploy news-refresh --no-verify-jwt     # o agendador chama com x-cron-secret, não com JWT
   npx supabase secrets set CRON_SECRET="$(openssl rand -hex 32)"  # guarde o valor: o validador e o agendador usam
   # IA (opcional; sem isto o gateway responde 501 e o app explica a indisponibilidade):
   npx supabase secrets set AI_PROVIDER=… AI_API_KEY=… AI_MODEL=…
   ```
   `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` são injetadas pelo Supabase nas funções. **Nunca** coloque `service_role`, `CRON_SECRET` ou `AI_API_KEY` no app nem no `.env` do app.
5. **Rode o validador** (chave **anon/publishable** — a mesma do app, nunca a `service_role`):
   ```bash
   SUPABASE_URL=https://SEU_REF.supabase.co \
   SUPABASE_ANON_KEY=… \
   CRON_SECRET=… \
   EXPECT_AI=unconfigured \      # ou configured, quando o provedor de IA estiver configurado; any = aceita os dois
   npm run supabase:validate -- --yes
   ```
   Sem `CRON_SECRET` a coleta real de notícias é pulada (SKIP). Com ele, o validador executa o `news-refresh` com `force` (requisições reais às 14 fontes, grava artigos) e verifica a segunda execução (sem duplicar).
   Se o seu Auth recusar e-mails de teste, use `EMAIL_DOMAIN=um-dominio-aceito.com` ou informe contas já confirmadas: `A_EMAIL/A_PASSWORD`, `B_EMAIL/B_PASSWORD` (nada é apagado nesse caso).
6. **Leia o resumo.** Critério para considerar a integração validada: **0 FAIL e nenhum SKIP nos itens que você quer garantir**. Todo `SKIP` é “não validado” (ex.: confirmação de e-mail ligada, sem `CRON_SECRET`). O relatório JSON fica em `.validation-out/` (ignorado pelo git; guarde-o como evidência).
7. **Depois do validador**, faça manualmente (o script não cobre): recebimento real de e-mail de confirmação/recuperação (SMTP próprio), *Security Advisor* e *Performance Advisor* do Dashboard (zero alertas de RLS desabilitada), agendamento do `news-refresh` a cada 15 min (SQL em [`SETUP.md`](SETUP.md) §5), limites de uso e alertas de custo, backups (PITR em planos pagos).

## O que o validador cobre (cerca de 60 verificações)

1. **Anônimo**: não lê cursos, perfis, gabaritos, tarefas nem artigos; não executa RPCs privadas (`check_rate_limit`, `reserve_ai_request`, `delete_my_account`…).
2. **Auth**: cadastro, login certo/errado, refresh, `/auth/v1/user`, JWT adulterado recusado, gatilho que cria perfil/preferências.
3. **RLS A×B**: B não lê/edita/apaga/forja/transfere dados de A; ninguém concede a si mesmo conquistas ou competências.
4. **Gabaritos**: tabelas `*_keys` inacessíveis; `exercises` sem colunas de resposta.
5. **Seed**: 8 academias, ≥18 cursos, ≥107 aulas, ≥431 exercícios, 8 níveis de Política, ≥91 questões de concurso, 14 fontes.
6. **RPCs**: matrícula idempotente, iniciar aula, corrigir exercício e questão de concurso no servidor, concluir aula, painel, status do jornal.
7. **Edge Functions**: `ai-gateway` (401 sem sessão/anon, 400 tarefa inválida, 501 ou 200 conforme `EXPECT_AI`, conversa de A inacessível a B) e `news-refresh` (401 sem/errado segredo, 405, coleta real, idempotência, status).
8. **Exclusão de conta**: `delete_my_account` remove os dados e impede novo login.

Contra o backend local (`npm run dev:mock` + `VALIDATE_AGAINST_MOCK=1`) o script roda para testar a sua própria lógica: 52 PASS, 0 FAIL e 11 SKIP (execução de 2026-12-06) (itens que só valem no Supabase real). **Isso não valida o Supabase.**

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
