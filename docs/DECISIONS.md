# OLVE — Decisões técnicas (Fase 0)

Registro das decisões de arquitetura, com o motivo de cada uma. Datas: 2026-12.

## Auditoria do ambiente (Fase 0)

| Item | Achado |
|---|---|
| Repositório | Vazio (apenas `README.md`). Nada foi apagado ou sobrescrito. |
| Ferramentas | Node 22, npm 10, pnpm 10, git 2.43, Python 3.13, `psql` (cliente). |
| Expo | SDK 58 (`expo ~58.1`, React 19.3, React Native 0.88, Expo Router 58). |
| Rede do ambiente de build | Somente npm e GitHub passam pelo proxy. Docs externas, feeds RSS e `api.expo.dev` estão bloqueados. |
| Docker | Cliente instalado, **daemon ausente** → não há stack Supabase local. |
| Supabase | A conta do usuário tem 3 projetos (`arara`, `assistente-financeiro`, `Scalablee`), nenhum do OLVE. **Nenhum foi tocado**; nenhum projeto novo foi criado (custo/dados de terceiros). |

Consequências: (1) o banco é validado localmente com **PGlite** (Postgres real em WASM, com RLS, roles e funções
`SECURITY DEFINER`); (2) as URLs de feeds RSS não puderam ser confirmadas daqui — ver ADR-07.

## ADRs

**ADR-01 — Expo + Expo Router + TypeScript estrito.** Navegação por arquivos em `src/app`. Abas inferiores com o
componente JS `Tabs` (e não `NativeTabs`) para ter o mesmo visual e comportamento em iOS, Android e web (a web é usada
para verificação visual automatizada).

**ADR-02 — Supabase como único backend.** Auth, Postgres, Edge Functions. Sem servidor próprio → custo operacional baixo.
O app só conhece `EXPO_PUBLIC_SUPABASE_URL` e a chave *publishable/anon*. A chave `service_role` só existe nas Edge Functions
(variável de ambiente injetada pela plataforma).

**ADR-03 — Currículo vive no banco, mas é *escrito* em `content/`.** Os cursos são arquivos TypeScript tipados e validados
com Zod (`content/`), compilados por `scripts/build-seed.ts` em `supabase/seed/*.sql` (UUIDs v5 determinísticos →
seed idempotente, IDs estáveis, o progresso do usuário nunca é invalidado por um re-seed). Isso permite revisar o conteúdo
em PR, testá-lo (`content:check`) e evolui-lo sem migrations.

**ADR-04 — Gabaritos nunca saem do banco.** `exercises` (público) e `exercise_keys` (gabarito + explicação) são tabelas
separadas; `exercise_keys` não tem policy nem grant para `anon`/`authenticated`. A correção acontece na RPC
`submit_exercise_attempt` (`SECURITY DEFINER`, `search_path` fixo), que grava a tentativa e só então devolve gabarito e explicação.
Idem para avaliações (`assessment_keys`). Desvio consciente do esquema do documento mestre, que listava `answer_key` em `exercises`:
com `select *` do PostgREST, privilégio por coluna quebra consultas; tabela separada é mais robusta.

**ADR-05 — Competência só com evidência.** `user_competencies` não tem policy de escrita para clientes. Somente
`refresh_competency()` (chamada pelas RPCs de correção) a altera, e exige: ≥ 60 % das aulas concluídas **e** avaliação
final aprovada (`passing_score`). A IA não tem caminho de escrita nessa tabela.

**ADR-06 — Conclusão de aula exige prática.** `complete_lesson()` exige acerto em ≥ 60 % dos exercícios auto-corrigíveis da
aula (se houver). Abrir uma aula grava `in_progress`, nunca `completed`.

**ADR-07 — Jornal: fontes validadas em tempo de execução.** Não foi possível verificar, deste ambiente, URLs de feeds
(pesquisa web só retornou agregadores de terceiros, em conflito). Portanto `news_sources` traz **candidatas** (`verification_status = 'unverified'`),
a Edge Function `news-refresh` faz a coleta real, marca cada fonte como `ok`/`failing`, desativa após falhas consecutivas e guarda o último erro.
Reuters e AP não têm RSS público gratuito oficial atualmente e Valor Econômico é conteúdo pago: **não foram incluídos**.
Nenhuma notícia é inventada: sem coleta bem-sucedida, a tela mostra estado vazio e o horário/erro da última tentativa.

**ADR-08 — IA por camada de abstração, nunca no cliente.** O app chama a Edge Function `ai-gateway`; ela escolhe o provedor
por variáveis de ambiente (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`), aplica cotas diárias (`ai_usage`) e *rate limit*. Sem provedor configurado
responde `501 ai_not_configured` e o restante do app segue funcionando. Resumos de notícias usam **somente** o texto recuperado da fonte.

**ADR-09 — Regras de negócio em um só lugar.** Correção, progresso, competência e repetição espaçada (SM-2) vivem no SQL
(RPCs testadas com PGlite). O planejador diário (distribuição de minutos, "Reorganizar meu dia") é lógica pura em TypeScript
(`src/features/planner`), com testes unitários; a UI só chama essas funções.

**ADR-10 — Exclusão de conta.** RPC `delete_my_account()` remove o usuário em `auth.users`; todas as tabelas privadas têm
`ON DELETE CASCADE`. A UI exige confirmação digitada.

**ADR-11 — Dependências.** `expo install` depende de `api.expo.dev` (bloqueado aqui); as versões nativas foram fixadas
manualmente a partir de `node_modules/expo/bundledNativeModules.json` (SDK 58). Versões travadas em `package-lock.json`.

**ADR-12 — Tema.** Tokens centralizados em `src/theme`; títulos em serifada (Fraunces), texto em Inter. *Revisado em 2026-12-11:* a paleta
oliva/verde-floresta foi trocada por **azul-marinho** (pedido do dono do produto: “aquele azul do mar”). O padrão é o escuro “Mar profundo”
(fundo `#04101D`); o claro “Maré” (fundo `#EAF2F9`) continua disponível, e “Automático” segue o sistema. O padrão vale no app
(`src/stores/prefs.ts`) e no banco (migration `…0100_default_theme_dark`), porque o login sincroniza a preferência do servidor. Contraste
WCAG AA (≥ 4,5:1 para texto) verificado por `src/theme/__tests__/contrast.test.ts` nas duas paletas.

**ADR-13 — Videoaulas do YouTube.** Cada aula pode trazer de 1 a 4 vídeos públicos do YouTube, escolhidos à mão e ligados à aula pelo
`slug` (`content/videos.data.ts`, gerado; API em `content/videos.ts`). Decisões: (1) **só IDs verificados** — cada vídeo foi conferido pelo
oEmbed do YouTube (existe e permite incorporação) e `npm run videos:verify` repete a conferência a qualquer momento (útil porque vídeos
saem do ar); (2) **curadoria por relevância ao tema e reputação do canal** (Curso em Vídeo, Politize!, TV Senado, Brasil Escola, UNIVESP,
Khan Academy Brasil, Banco Central, STF etc.) — o OLVE **não mede** visualizações nem avaliações, então não afirma que são “os melhores”
em termos absolutos; (3) **sem duração** exibida — não há API oficial sem chave neste ambiente e extrair da página do vídeo foi descartado;
(4) **sem dependência nativa nova**: na web o player (`youtube-nocookie.com`) só é criado depois do toque; no Android/iOS o toque abre o
vídeo no app do YouTube ou no navegador (WebViews de iframe do YouTube costumam falhar com “Erro 153” por causa do referrer, e não
seria possível testá-las aqui); (5) lição sem vídeo adequado fica **sem vídeo** em vez de receber um fora do tema: 6 das 107 aulas
(Ciência Política N5–N8) estão nessa situação, e um teste trava a lista para ela não crescer sem querer.
