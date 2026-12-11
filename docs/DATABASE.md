# OLVE — Banco de dados

Postgres (Supabase). Fonte da verdade: `supabase/migrations/*.sql` (aplicadas em ordem) + `supabase/seed/*.sql` (gerado de `content/`).
Convenções: `id uuid`, `created_at`/`updated_at` (trigger `set_updated_at`), RLS ligado em tudo, erros de regra como `olve:<codigo>`.

## Migrations

| Arquivo | Conteúdo |
|---|---|
| `…000100_helpers` | `set_updated_at`, `normalize_answer`, `rate_limits` + `check_rate_limit` |
| `…000200_identity` | `profiles` (trigger em `auth.users`), `user_preferences`, `user_goals` |
| `…000300_curriculum` | `academies`, `courses`, `course_units`, `course_modules`, `lessons`, `lesson_resources`, `exercises` (+ `exercise_keys`), `assessments` (+ `assessment_keys`), `grade_answer` |
| `…000400_learning_progress` | `user_enrollments`, `lesson_progress`, `exercise_attempts`, `assessment_attempts`, `user_competencies`, `achievements`, `portfolio_projects`; RPCs `enroll_in_course`, `start_lesson`, `submit_exercise_attempt`, `complete_lesson`, `submit_assessment` |
| `…000500_review_planning` | `review_items`, `review_logs` (SM-2 em `grade_review`), `study_plans`, `study_tasks`, `study_sessions`; `reschedule_task`, `get_dashboard_summary` |
| `…000600_news` | `news_sources`, `news_articles`, `news_summaries`, `news_bookmarks`, `news_read_history`, `news_topics`; `get_news_status` |
| `…000700_exams_diagnostic` | `exam_targets`, `exam_subjects`, `exam_questions` (+ `exam_question_keys`), `exam_attempts`, `diagnostic_*`; `submit_exam_answer`, `get_error_notebook`, `get_exam_stats`, `submit_diagnostic_answer`, `get_diagnostic_summary` |
| `…000800_ai_practice_personal` | `ai_conversations`, `ai_messages`, `ai_usage`, `practice_prompts`, `practice_submissions`, `habits`, `habit_checkins`, `journal_entries`, `political_concepts/readings/case_studies`; `delete_my_account` |
| `…000900_ai_quota` | `reserve_ai_request`, `release_ai_request`, `record_ai_tokens` (somente `service_role`) |
| `…001000_hardening` | `delete_my_account` também limpa `rate_limits`; `study_sessions` só aceita início recente (janela), `reschedule_task` valida a data (`olve:invalid_date`); `get_dashboard_summary(p_today, p_tz)` (o app envia o fuso do aparelho); `profiles.avatar_url` e `lesson_resources.resource_url` só `http(s)`; 26 índices em chaves estrangeiras (cobertura verificada por teste) |
| `…001100_search_history_storage` | `fold_text`; `search_content(p_query, p_limit)` (busca sem acento, termos em AND, curingas escapados, só currículo publicado, nunca lê gabarito); `learning_history(p_before, p_limit)` (linha do tempo do próprio usuário: aulas, exercícios, avaliações, sessões); `user_preferences.reminder_minutes`; `profiles.avatar_path/avatar_updated_at` (CHECK: só `<uid>/avatar`); bucket **privado** `avatars` (2 MB; jpeg/png/webp) + 4 políticas em `storage.objects` (cada usuário só enxerga/grava a própria pasta) |
| `…001200_achievements` | `_award` monta o título com o **nome** do curso (não o slug) e diz de qual curso é a avaliação aprovada (títulos antigos são corrigidos); marcos `lessons_10/25/50/100` concedidos por trigger quando uma aula passa a concluída (só por `complete_lesson`, que exige 60% dos exercícios). Conquistas continuam sem nenhum grant de escrita ao cliente |
| `…0100_trigger_function_grants` (20261207) | `handle_new_user()` (função de gatilho) deixa de ser executável por `anon`/`authenticated` pela API REST; o cadastro continua criando perfil e preferências |
| `…0100_default_theme_dark` (20261211) | `user_preferences.theme` passa a ter padrão `'dark'` (azul-marinho) e quem nunca escolheu (`'system'`) vai para `'dark'`; `'light'` e a escolha explícita continuam valendo. O login sincroniza o tema do servidor para o aparelho, por isso o padrão precisa estar também no banco |

## Modelo pedagógico

`academies → courses → course_units → course_modules → lessons → exercises` e `assessments` por curso.
Leitura pública (para autenticados) do conteúdo; **gabaritos em tabelas separadas sem acesso de cliente** (ADR-04).

* Exercícios: múltipla escolha, V/F, numérico, texto curto, associação (auto-corrigidos) e aberto/projeto/estudo de caso
  (autoavaliação com rubrica — nunca contam como acerto automático).
* `complete_lesson`: ≥ 60 % de acerto nos exercícios auto-corrigíveis (ADR-06).
* `user_competencies`: só `_refresh_competency` escreve, exigindo ≥ 60 % das aulas e avaliação final aprovada (ADR-05).
* Revisão espaçada: erros e aulas concluídas geram `review_items`; `grade_review` aplica SM-2 (qualidade 0–5 → intervalo/facilidade).

## Planejamento

`study_tasks` (`source` manual/sugerida, `rescheduled_from`): `reschedule_task` **move** a tarefa preservando o histórico; nada é apagado.
O cálculo do plano do dia/"Reorganizar meu dia" é lógica pura em `src/features/planner` (ADR-09).

## Seed (conteúdo real)

`npm run content:build` → `010_curriculum.sql` (academias, 18 cursos — incluindo os 8 níveis da Escola de Ciência Política —, 107 aulas, 431 exercícios, avaliações) e
`020_reference.sql` (diagnóstico de 23 perguntas, 91 questões de concurso de autoria própria (6 disciplinas), 10 propostas de prática, referências de política, 14 fontes de notícia).
Validação (`content:check`): aula ≥ 600 caracteres, ≥ 2 exercícios (≥ 1 auto-corrigível), ≥ 1 referência, explicações ≥ 20 caracteres,
avaliação com ≥ 5 questões automáticas, ≥ 3 objetivos, sem *placeholders*. As questões de concurso são **autorais** e marcadas como tal na interface.

## Como o banco é testado

`tests/db/*` cria um Postgres (PGlite) do zero, aplica **todas** as migrations e o seed, e exercita RLS/RPCs com os papéis `anon`,
`authenticated` e `service_role` (jornadas completas: cadastro → matrícula → exercícios → aula → avaliação → competência → revisão → exclusão).
