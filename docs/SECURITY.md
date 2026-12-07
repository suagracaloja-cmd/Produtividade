# OLVE — Segurança

Modelo de ameaça resumido: o app é público (qualquer um pode extrair a URL e a chave *anon* do bundle). Portanto **toda**
proteção de dados vive no banco (RLS + RPCs) e nas Edge Functions; o cliente nunca é confiável.

## Regras aplicadas (e onde são verificadas)

| Regra | Como é garantida | Verificação |
|---|---|---|
| RLS em todas as tabelas de `public` | `enable row level security` em cada tabela | `tests/db/security.test.ts` percorre `pg_class` |
| `anon` sem acesso | `revoke … from anon`; só `authenticated` recebe privilégios mínimos | idem (tabelas e funções) |
| Isolamento entre usuários | Policies `user_id = auth.uid()` | `tests/db/identity.test.ts`, `learning.test.ts`, `domains.test.ts` (usuário A não lê/altera B) |
| `UPDATE` sem transferência de propriedade | Toda policy de UPDATE tem `USING` **e** `WITH CHECK` | teste varre `pg_policies` |
| Gabaritos inacessíveis | `exercise_keys`, `assessment_keys`, `exam_question_keys`, `diagnostic_keys` sem grant/policy para clientes; correção em RPC | teste "tabelas com gabarito não são acessíveis" |
| Sem autorização por `user_metadata` | `user_metadata` só alimenta o nome de exibição | `grep` no CI/manual; nenhuma policy o referencia |
| `SECURITY DEFINER` seguro | `set search_path = ''` + nomes qualificados; `revoke … from public` | teste confere `proconfig` de todas |
| Funções internas não chamáveis | `grade_answer`, `_refresh_competency`, `check_rate_limit`, `reserve_ai_request`… sem `execute` para clientes | teste de privilégios |
| Competência/conquistas só por evidência | Sem policy de escrita para clientes em `user_competencies`/`achievements` | `learning.test.ts` |
| Rate limiting | `check_rate_limit` no envio de exercícios, avaliações, questões de concurso, exclusão de conta e no `ai-gateway` + cota diária atômica de IA (`reserve_ai_request`) | `tests/db/ai-quota.test.ts`, `gateway.test.ts` |
| Exclusão de conta | `delete_my_account()` + `ON DELETE CASCADE` em todos os dados privados | `identity.test.ts` |
| Segredos fora do app | Só `EXPO_PUBLIC_SUPABASE_URL/ANON_KEY` no bundle; `service_role`, `CRON_SECRET`, `AI_API_KEY` só nas Edge Functions | `grep -r service_role src` vazio; `.env` ignorado pelo git |
| Identidade na IA | `ai-gateway` usa **apenas** o JWT verificado; nunca `user_id` vindo do corpo | `gateway.test.ts` |
| SSRF na coleta de notícias | Só `https`, bloqueio de hosts privados/locais **a cada redirecionamento** (até 3), limite de 2 MB, timeout 12 s | `fetch.test.ts`, `feed.test.ts`, `refresh.test.ts` |
| Links externos | Só `http(s)` abre: **todo** link do app passa por `openExternal` (`src/lib/external-link.ts`; nunca `Linking.openURL` direto) e o banco recusa `avatar_url`/`resource_url` que não sejam `http(s)` | `external-link.test.ts`, `safe-link.test.ts`, `tests/db/hardening.test.ts` |
| Foto de perfil (Storage) | Bucket `avatars` **privado**, 2 MB, só jpeg/png/webp, um arquivo por usuário em `<uid>/avatar`; políticas de `storage.objects` limitam leitura/escrita/remoção à própria pasta; `profiles.avatar_path` tem CHECK (não aponta para arquivo alheio); o app mostra a foto por **URL assinada** de 1 h; a exclusão da conta remove o arquivo antes (apagar a conta não remove blobs do Storage) | `tests/db/search-history-storage.test.ts`; e2e `foto de perfil` |
| Busca e histórico | `search_content` e `learning_history` são `SECURITY INVOKER` (a RLS das tabelas decide o que cada um vê), executáveis só por `authenticated`, sem acesso a gabaritos; o texto digitado é tratado como texto (curingas `%`/`_` escapados), 2–80 caracteres | `tests/db/search-history-storage.test.ts` |
| Metas | `user_goals` tem RLS por dono (`user_id = auth.uid()` em leitura, inserção, atualização e exclusão); título de 1 a 160 caracteres e `status` restrito por CHECK; o app valida de 3 a 160 letras antes de enviar; excluir pede confirmação | `tests/db/*` (RLS), e2e `metas` |
| Endurecimento 0010 | exclusão de conta limpa `rate_limits`; janela de início de sessão de estudo; datas de reagendamento limitadas; índices em todas as FKs (desempenho do RLS e de `ON DELETE CASCADE`) | `tests/db/hardening.test.ts`, `tests/db/schema-drift.test.ts` (toda coluna usada pelas Edge Functions existe) |
| XSS | Conteúdo de feeds tem HTML removido; Markdown renderizado em componentes nativos (nunca HTML) | `feed.test.ts`, `src/lib/__tests__/lib.test.ts` |

## Funções que contornam RLS (revisadas)

Todas `SECURITY DEFINER`, com `search_path` vazio e `revoke … from public, anon`. As que operam sobre dados do usuário validam `auth.uid()` logo no início (`require_user`); `get_news_status` só agrega metadados públicos das fontes de notícia:
`enroll_in_course`, `start_lesson`, `submit_exercise_attempt`, `complete_lesson`, `submit_assessment`, `grade_review`,
`reschedule_task`, `get_dashboard_summary`, `get_news_status`, `submit_exam_answer`, `get_error_notebook`, `get_exam_stats`,
`submit_diagnostic_answer`, `get_diagnostic_summary`, `delete_my_account`. Funções somente `service_role`:
`reserve_ai_request`, `release_ai_request`, `record_ai_tokens`, `check_rate_limit`.

## Limitações conhecidas (aceitas e documentadas)

* **Gabarito devolvido após cada tentativa e tentativas ilimitadas** (com `check_rate_limit` por minuto): quem repete o mesmo exercício pode "descobrir" a resposta
  e gerar evidência de competência. É uma escolha pedagógica (feedback imediato, ADR-04/06); a competência exige também ≥ 60 % das aulas e avaliação final aprovada,
  mas não é prova de identidade nem de autoria. Para uso em certificação, adicionar limite de tentativas por exercício e banco rotativo de questões.
* **DNS rebinding na coleta de notícias:** `assertSafeFeedUrl` bloqueia hosts privados por nome/IP literal; o runtime Deno da Edge Function não expõe a IP resolvido
  para revalidação. Mitigação: as 14 fontes são fixas (seed) e só `service_role` altera `news_sources`.
* **Auth:** as regras de senha/confirmação de e-mail estão em `supabase/config.toml` (valem no Supabase local e com `supabase config push`); em um projeto hospedado,
  confira o mesmo no painel (Authentication → Providers/URL Configuration) — roteiro em `docs/SUPABASE_VALIDATION.md`.

## Dependências

`npm audit` (com e sem `--omit=dev`): **0 vulnerabilidades** em 2026-12-06.

Histórico: a auditoria anterior listava 20 avisos moderados, todos transitivos de ferramentas que **não entram no bundle do app** —
`glob`/`minimatch` sob o Jest (via peer opcional do `expo-router`) e sob `@expo/fingerprint` (CLI do Expo/EAS). Em vez de aceitá-los, foram
corrigidos com `overrides` em `package.json` (`minimatch ^11.0.10`, `glob ^14.0.7`, versões com os patches de GHSA-g3hv-75wg-m249,
GHSA-c859-jr93-m5j4, GHSA-3g3m-2fjr-6pw4, GHSA-qxr8-q827-836c e GHSA-c6wh-w8c3-cv3g). Prova de que nada quebrou: suíte completa de testes, typecheck, lint,
`expo export` Android (Hermes), e2e 33/33 e `@expo/fingerprint` executado diretamente; depois, o CI (`.github/workflows/ci.yml`) repetiu tudo em um runner limpo do GitHub Actions (verde).

Manutenção: ao atualizar o SDK do Expo, rode `npm audit` e **tente remover os `overrides`** (se o Expo/Jest já trouxerem versões corrigidas, eles viram ruído).
O CI (`.github/workflows/ci.yml`) roda `npm audit --omit=dev --audit-level=high` a cada alteração.

## Privacidade e conformidade

* Dados pessoais: e-mail, nome, progresso, diário/hábitos, projetos. Tudo privado por RLS; excluível pelo próprio usuário.
* IA: o texto enviado ao Professor IA vai ao provedor que **você** configurar — informe isso na política de privacidade.
* Política: o conteúdo é apartidário por regra (aviso fixo na tela e instruções do `ai-gateway`).
* Antes de publicar: política de privacidade, termos de uso e (LGPD) canal de contato do controlador.

## Fora do alcance desta verificação

Não foi possível, no ambiente de build, testar contra um projeto Supabase real (rede restrita, sem Docker): as políticas foram
verificadas em Postgres real (PGlite) com os mesmos roles e `auth.uid()`; o comportamento do GoTrue (e-mail, limites de login)
e do runtime Deno das Edge Functions deve ser validado após o deploy. Recomenda-se rodar o *Security Advisor* do Supabase.
