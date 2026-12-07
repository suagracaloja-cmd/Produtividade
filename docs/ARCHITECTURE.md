# OLVE — Arquitetura

```
┌────────────────────────── App (Expo / React Native, TS) ──────────────────────────┐
│ src/app (rotas)  →  features/* (hooks + telas)  →  services/* (acesso a dados)    │
│                          │                                │                       │
│                  components/ + theme/              lib/supabase.ts (anon key)      │
└──────────────────────────────────────┬─────────────────────────────────────────────┘
                                       │ HTTPS (JWT do usuário, RLS)
┌──────────────────────────────────────▼─────────────────────────────────────────────┐
│ Supabase                                                                          │
│  Auth · Postgres (RLS + RPCs SECURITY DEFINER) · Edge Functions (service_role)    │
│  functions/news-refresh   (cron/segredo) → RSS/Atom → normaliza → dedup → grava    │
│  functions/ai-gateway     (JWT)          → cotas → provedor de IA (abstração)      │
└────────────────────────────────────────────────────────────────────────────────────┘
```

## Camadas (regra: UI não fala com o banco; serviços não conhecem UI)

| Camada | Pasta | Responsabilidade |
|---|---|---|
| Rotas | `src/app` | Apenas composição e navegação. Sem regra de negócio. |
| Features | `src/features/<dominio>` | Hooks TanStack Query, componentes e lógica pura do domínio. |
| Serviços | `src/services` | Único lugar que chama `supabase.from/rpc/functions`. Retorna dados tipados e lança `AppError`. |
| Lib | `src/lib` | Cliente Supabase, tratamento central de erros, logger, formatação. |
| Tema/UI | `src/theme`, `src/components` | Tokens, componentes reutilizáveis (Button, Card, ProgressRing, QueryState…). |
| Estado global | `src/stores` | Zustand **apenas** para sessão/tema/preferências locais. Dados remotos = TanStack Query. |

## Fluxo de dados educacional

```
content/*.ts ──(build-seed)──► supabase/seed/*.sql ──► academies/courses/units/modules/lessons/exercises(+keys)
usuário ─ enroll_in_course ─► user_enrollments
usuário ─ abre aula ────────► lesson_progress(in_progress) + study_sessions (tempo real em tela)
usuário ─ submit_exercise_attempt ─► exercise_attempts (+ review_items se errou)
usuário ─ complete_lesson ──► exige ≥60% acertos → lesson_progress(completed) + review_items(D+1)
usuário ─ submit_assessment ► assessment_attempts → refresh_competency()
revisão  ─ grade_review ────► SM-2 (intervalo, repetições, facilidade, próxima data)
dashboard ◄─ get_dashboard_summary (agregações reais; zero números fictícios)
```

## Fluxo do jornal

```
cron (pg_cron+pg_net ou agendador externo) ──► news-refresh (header x-cron-secret)
   para cada fonte vencida (min_interval_minutes):
      fetch (timeout, UA identificado) → parse RSS/Atom → normaliza → content_hash
      upsert por (source_id, external_id) e por original_url → deduplicação
      sucesso: last_fetched_at, status ok       falha: last_error, failures++ (artigos antigos preservados)
app ──► news_articles (ordenado por published_at real; mostra "última atualização" e falhas)
usuário ─► resumo IA opcional (ai-gateway task=news_summary, só com excerpt recuperado)
```

## Segurança (resumo; detalhes em `docs/SECURITY.md`)

* RLS ligado em **todas** as tabelas do schema `public`; `UPDATE` com `USING` **e** `WITH CHECK`.
* Nenhum dado de autorização em `user_metadata`.
* `service_role` somente em Edge Functions; segredos só em variáveis de ambiente da plataforma.
* RPCs `SECURITY DEFINER` com `SET search_path = ''` e nomes totalmente qualificados.
* Gabaritos e chaves de avaliações inacessíveis aos clientes.

## Testes

| Suíte | Ferramenta | O que cobre |
|---|---|---|
| `tests/db/*` | Jest + PGlite | Migrations aplicam do zero; RLS (isolamento entre usuários); RPCs; gabarito oculto; exclusão de conta; seed. |
| `src/**/__tests__` | jest-expo | Lógica pura (planejador, formatação, validações), serviços com cliente simulado, telas (estados). |
| `supabase/functions/_shared/**/__tests__` | Jest | Parser RSS/Atom, normalização, deduplicação, regras de frequência, provedor de IA. |
| `tests/e2e` + `scripts/mock-supabase.ts` | Playwright + backend local (PGlite com migrations/seed reais, PostgREST/GoTrue emulados) | `npm run e2e`: cadastro, onboarding, curso/aula/exercícios, diagnóstico, planejador e respeito à disponibilidade, concursos, prática, hábitos, portfólio, metas (criar, pausar, concluir, persistir, excluir), foto de perfil, IA não configurada, 8 níveis de Política, links de privacidade, telas principais e ausência de rolagem horizontal em 360 px; `--device="Pixel 7"` repete tudo com perfil Android emulado. |
| `tests/db/schema-drift.test.ts` | Análise estática das consultas supabase-js (Edge Functions + services) × colunas das migrations em PGlite | pega colunas/tabelas inexistentes que os testes com dados simulados não veem. |
| `scripts/validate-supabase.ts` | HTTP contra um projeto Supabase real (`npm run supabase:validate`) | única verificação de Auth/GoTrue, PostgREST e runtime Deno reais; **ainda não executada** — veja `docs/SUPABASE_VALIDATION.md`. |
