# OLVE — Execução, configuração e publicação

Este guia vai do zero até o app rodando, com notícias reais e (opcionalmente) o Professor IA. Tudo o que depende de
**contas e credenciais suas** está marcado com 🔑 — o código nunca embute segredos.

## 1. Pré-requisitos

* Node 22+ e npm 10+
* Conta no [Supabase](https://supabase.com) 🔑 (o plano gratuito basta para começar) e a [Supabase CLI](https://supabase.com/docs/guides/cli)
* Para publicar nas lojas: conta Expo/EAS 🔑, Apple Developer 🔑 e/ou Google Play Console 🔑

## 2. Rodar localmente

```bash
npm install
cp .env.example .env          # preencha as duas variáveis públicas (seção 4)
npm start                     # Expo: escaneie o QR code (Expo Go) ou pressione i / a / w
```

### Sem Supabase (verificação rápida da interface)

```bash
npm run dev:mock              # backend LOCAL em http://127.0.0.1:54321 (PGlite com as migrations e o seed reais)
# em outro terminal:
EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 EXPO_PUBLIC_SUPABASE_ANON_KEY=local-dev-anon-key-0000 npm run web
```

O `dev:mock` é uma ferramenta de desenvolvimento: mesmas tabelas, RLS e RPCs da produção, mas **não** é um Supabase de verdade
(não valida assinatura de JWT, não envia e-mail — o cadastro é confirmado automaticamente — e não executa Edge Functions).

## 3. Banco de dados (Supabase) 🔑

1. Crie um projeto em supabase.com (anote a *Project URL*, a *publishable/anon key* e o *project ref*).
2. Aplique as migrations (ordem cronológica, 10 arquivos em `supabase/migrations/`). Passe `--remote` e o ref **explicitamente**: no CLI 3.x, `db push` sem `--remote` mira o banco **local**.
   ```bash
   npx supabase@3.5.0 login
   npx supabase@3.5.0 link --project-ref SEU_REF
   npx supabase@3.5.0 db push --remote=SEU_REF --dry-run   # ensaio: lista as migrations, não grava
   npx supabase@3.5.0 db push --remote=SEU_REF
   ```
   Para um projeto de **validação**, siga o roteiro completo e seguro de [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md).
3. Carregue o conteúdo (cursos, aulas, exercícios, banco de questões, diagnóstico, referências de política, fontes de notícias).
   Os arquivos são idempotentes (UUIDs determinísticos) — pode rodar de novo a cada atualização de conteúdo:
   ```bash
   psql "$DATABASE_URL" -f supabase/seed/010_curriculum.sql
   psql "$DATABASE_URL" -f supabase/seed/020_reference.sql
   ```
   (`DATABASE_URL` está em *Project Settings → Database → Connection string*. Alternativa: colar os arquivos no *SQL Editor*.)
4. Para editar conteúdo: altere `content/**` e rode `npm run content:check` (valida) e `npm run content:build` (regenera o seed).
5. **Auth** (*Authentication → URL Configuration*): *Site URL* `olve://`; *Redirect URLs* `olve://reset-password` (e `http://localhost:8081`
   para web em desenvolvimento). Mantenha a confirmação de e-mail ligada e configure um SMTP próprio para produção.

## 4. Variáveis de ambiente

### No app (públicas — embutidas no bundle; nunca coloque segredos aqui)

| Variável | Onde obter |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Mesma tela → *publishable* (ou *anon*) key. Protegida por RLS. |

### Nas Edge Functions (segredos — só no Supabase) 🔑

`SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` são injetadas pela plataforma. Configure o resto com
`npx supabase@3.5.0 secrets set NOME=valor --remote=SEU_REF` (ou *Edge Functions → Secrets*):

| Variável | Função | Obrigatória |
|---|---|---|
| `CRON_SECRET` | Segredo (longo e aleatório) que o agendador envia no cabeçalho `x-cron-secret` ao `news-refresh` | Para notícias |
| `AI_PROVIDER` | `anthropic`, `openai` ou `openai_compatible` | Para o Professor IA |
| `AI_API_KEY` | Chave do provedor escolhido | Para o Professor IA |
| `AI_MODEL` | Modelo do provedor | Para o Professor IA |
| `AI_BASE_URL` | Só para `openai_compatible` (ou para um *proxy* do provedor) | Não |
| `AI_DAILY_LIMIT` | Pedidos por usuário por dia (padrão 40, fuso America/Sao_Paulo) | Não |
| `AI_PER_MINUTE` | Pedidos por usuário por minuto (padrão 8) | Não |

Sem `AI_*` o `ai-gateway` responde `501 ai_not_configured` e o app mostra uma explicação — **o restante funciona normalmente**.

## 5. Edge Functions e agendamento das notícias 🔑

```bash
CLI="npx supabase@3.5.0"
$CLI functions deploy news-refresh --remote=SEU_REF --use-api --no-verify-jwt   # autenticada por x-cron-secret (config.toml: verify_jwt=false)
$CLI functions deploy ai-gateway   --remote=SEU_REF --use-api                   # verify_jwt=true: exige o JWT do usuário
$CLI secrets set CRON_SECRET="$(openssl rand -hex 32)" --remote=SEU_REF         # guarde o valor: o agendador usa o mesmo
```

Agende a coleta com `pg_cron` + `pg_net` (SQL Editor). Guarde o segredo no Vault em vez de escrevê-lo no comando:

```sql
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;  -- fora de public (recomendação do linter do Supabase)
select vault.create_secret('<o mesmo CRON_SECRET>', 'olve_cron_secret');

select cron.schedule('olve-news-refresh', '*/15 * * * *', $$
  select net.http_post(
    url     := 'https://SEU_REF.supabase.co/functions/v1/news-refresh',
    headers := jsonb_build_object('content-type', 'application/json',
               'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'olve_cron_secret')),
    body    := '{}'::jsonb);
$$);
```

A função só busca as fontes "vencidas" (cada uma tem `min_interval_minutes`), então rodar a cada 15 min não sobrecarrega ninguém.
Teste manual: `curl -X POST -H "x-cron-secret: …" -d '{"force":true}' https://SEU_REF.supabase.co/functions/v1/news-refresh`.
Detalhes e regras do jornal: [`NEWS.md`](NEWS.md).

## 6. Testes

```bash
npm run typecheck        # TypeScript estrito
npm run lint             # ESLint (expo)
npm test                 # app (jest-expo) + db/funções/conteúdo (PGlite, Node)
npm run test:db          # só banco + Edge Functions (módulos puros) + validação de conteúdo
npm run content:check    # valida o currículo (Zod + regras pedagógicas)
npm run e2e              # UI web real → backend local; requer Playwright: npm i -D playwright && npx playwright install chromium
npm run e2e -- --device="Pixel 7"   # mesmo fluxo com perfil Android emulado (viewport/UA/toque)
npm run news:verify      # parser real × as 14 fontes reais (precisa de internet)
npm run supabase:validate -- --yes   # valida um projeto Supabase REAL — veja SUPABASE_VALIDATION.md
```

## 7. Publicar

**Web (estático)**
```bash
EXPO_PUBLIC_SUPABASE_URL=… EXPO_PUBLIC_SUPABASE_ANON_KEY=… npx expo export --platform web   # gera dist/
```
Envie `dist/` a qualquer hospedagem estática (Vercel, Netlify, Cloudflare Pages) com fallback de SPA para `index.html`.

**iOS / Android (EAS)** 🔑
```bash
npm i -g eas-cli && eas login && eas build:configure
eas build --platform all --profile production      # defina as duas EXPO_PUBLIC_* no perfil/segredos do EAS
eas submit --platform ios   # e/ou android
```
Antes de enviar: confirme `ios.bundleIdentifier` / `android.package` (`app.olve.mobile`) em `app.json`, troque os ícones/splash provisórios pela marca definitiva (`assets/images/`; ver [`PUBLICACAO_CHECKLIST.md`](PUBLICACAO_CHECKLIST.md) §2.1),
publique política de privacidade e termos (o app trata dados pessoais — veja [`SECURITY.md`](SECURITY.md)) e preencha a
declaração de dados das lojas.

## 8. Integrações que exigem credenciais suas

| Integração | Estado | O que falta |
|---|---|---|
| Supabase (banco/auth/functions) | Pronto para uso | Criar o projeto, aplicar migrations/seed, configurar Auth (seção 3) |
| Coleta de notícias (RSS) | Implementada e testada com feeds simulados | Agendar (seção 5) e conferir as fontes com `npm run news:verify` (status `unverified` até o primeiro ciclo) |
| Provedor de IA | Abstração implementada e testada com provedor simulado | `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL` (seção 4) |
| SMTP de e-mail | — | Configurar no Supabase (confirmação e recuperação de senha) |
| EAS / lojas | — | Contas e assinatura (seção 7) |
