# OLVE

Plataforma mobile-first de formação profissional, intelectual e educacional — **Expo (React Native + TypeScript) + Supabase**.
Aprenda por trilhas completas (curso → unidade → módulo → aula → exercícios → avaliação), com revisão espaçada, planejamento
inteligente, jornal com notícias reais, preparação para concursos e um Professor IA opcional.

## O que existe hoje

| Módulo | Estado |
|---|---|
| Início (dashboard com dados reais), Aprender, Notícias, Professor IA, Perfil, onboarding, login/cadastro/recuperação | ✅ implementado e verificado na interface |
| 8 academias · **18 cursos · 107 aulas · 431 exercícios** (Administração, Excel, Comunicação, Lógica de programação, JavaScript, Backend, English A1, Ciência Política, Economia, Raciocínio lógico, Organização/foco) | ✅ conteúdo autoral, validado |
| Exercícios auto-corrigidos no servidor (gabarito nunca vai ao cliente), avaliações, competência só com evidência, revisão espaçada (SM-2) | ✅ testado (PGlite) |
| Planejamento semanal/mensal, "Sugerir meu dia", "Reorganizar meu dia" (reagenda sem apagar histórico) | ✅ |
| Diagnóstico inicial (23 perguntas) com sugestões sem rótulos | ✅ |
| Concursos: cadastro, matérias, treino, simulado, caderno de erros (questões **autorais**, sinalizadas) | ✅ |
| Laboratório de prática (comunicação/entrevistas/escrita), desenvolvimento pessoal (sem culpa), portfólio | ✅ |
| Metas (criar com área e prazo, pausar, concluir, reabrir, excluir; resumo de progresso e prazos vencidos), foto de perfil (Storage privado), lembretes de estudo locais | ✅ testado na interface (e2e) e no banco; lembretes só no app Android |
| Escola de Ciência Política (apartidária): **8 níveis (N1–N8) · 51 aulas · 266 exercícios/questões de avaliação** com referências, estudos de caso e projeto final + 18 conceitos, 16 leituras, 4 casos com perspectivas plurais | ✅ conteúdo autoral validado por testes automáticos; ⚠️ revisão por especialistas recomendada antes de divulgar |
| **Videoaulas** do YouTube em 101 das 107 aulas (197 vídeos de canais como Curso em Vídeo, Politize!, TV Senado, UNIVESP; 1–4 por aula) | ✅ catálogo conferido no YouTube (197/197 no ar e incorporáveis em 2026-12-11, `npm run videos:verify`); ⚠️ reprodução e miniaturas ainda **não** testadas em aparelho; no Android/iOS o toque abre o YouTube (não toca dentro do app) |
| Evolve News: coleta RSS (Edge Function), deduplicação, controle de frequência, última atualização, falha preserva notícias antigas | ✅ código e testes; ✅ parser real lê os 14 feeds reais (`npm run news:verify`, 2026-12-06); ⚠️ coleta gravando no Supabase ainda não validada |
| Evolve AI: gateway com cota/rate limit e abstração de provedor; app funciona sem IA | ✅ código e testes; 🔑 requer chave de provedor |

## Começar

```bash
npm install
cp .env.example .env     # EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY
npm start
```

Sem Supabase? `npm run dev:mock` sobe um backend local de desenvolvimento (veja [`docs/SETUP.md`](docs/SETUP.md)).

## Comandos

| Comando | O que faz |
|---|---|
| `npm run typecheck` · `npm run lint` | TypeScript estrito · ESLint |
| `npm test` | Testes do app (jest-expo) e de banco/funções/conteúdo (PGlite) |
| `npm run content:check` · `content:build` | Valida o currículo · regenera `supabase/seed/*.sql` |
| `npm run e2e` · `-- --device="Pixel 7"` | UI web de ponta a ponta contra o backend local (requer Playwright); a opção emula viewport/UA/toque Android |
| `npm run videos:verify` | Confere no YouTube (oEmbed) se cada videoaula do catálogo continua no ar e incorporável (precisa de internet) |
| `npm run news:verify` | Roda o parser real contra as 14 fontes reais (precisa de internet) |
| `npm run supabase:validate -- --yes` | Valida um projeto Supabase **real**: Auth, RLS, gabaritos, seed, RPCs e Edge Functions ([`SUPABASE_VALIDATION`](docs/SUPABASE_VALIDATION.md)) |

## Estrutura

```
src/app            rotas (Expo Router): (auth), (app)/(tabs), cursos, aulas, planejador, concursos, prática…
src/features/*     hooks (TanStack Query) + lógica pura testável por domínio
src/services       única camada que fala com o Supabase
src/components     design system (claro/escuro, acessível)     src/theme  tokens
content/           currículo escrito em TypeScript tipado → validado → seed SQL idempotente
supabase/          migrations, seed, Edge Functions (news-refresh, ai-gateway) e módulos compartilhados testados
tests/             db (PGlite) e e2e (Playwright)     scripts/  build do seed, backend local, runner e2e, validador Supabase, checagem por adb, ícones provisórios
.github/workflows  CI (tipos, lint, conteúdo, testes, auditoria de dependências, e2e)
docs/              ARCHITECTURE · DECISIONS · DATABASE · SECURITY · NEWS · CONTENT_REVIEW · UX_AUDIT · SETUP · SUPABASE_VALIDATION · ANDROID · BUILD_ANDROID · RELEASE · PUBLICACAO_CHECKLIST · legal/ · store/
```

## Documentação

[`SETUP`](docs/SETUP.md) (variáveis, deploy, agendamento, publicação) · [`ARCHITECTURE`](docs/ARCHITECTURE.md) ·
[`DECISIONS`](docs/DECISIONS.md) · [`DATABASE`](docs/DATABASE.md) · [`SECURITY`](docs/SECURITY.md) · [`NEWS`](docs/NEWS.md) · [`CONTENT_REVIEW`](docs/CONTENT_REVIEW.md) · [`UX_AUDIT`](docs/UX_AUDIT.md) ·
[`SUPABASE_VALIDATION`](docs/SUPABASE_VALIDATION.md) (projeto de teste) · [`ANDROID`](docs/ANDROID.md) (o que foi e não foi verificado) · [`BUILD_ANDROID`](docs/BUILD_ANDROID.md) (EAS, APK, instalação e validação em aparelho) ·
[`RELEASE`](docs/RELEASE.md) (roteiro de publicação) · [`PUBLICACAO_CHECKLIST`](docs/PUBLICACAO_CHECKLIST.md) (dados, contas e gráficos que faltam; política de privacidade e termos em rascunho)

## Pendências reais (nada disto está "em breve" na interface)

* **Não testado em ambiente real:** a entrega de e-mails (confirmação e recuperação de senha) a quem não é membro da organização Supabase (limite do e-mail embutido do plano gratuito) e dispositivos iOS/Android (a interface foi verificada em build web, 360–768 px, claro/escuro, e com perfil Pixel 7 emulado; o bundle Android/Hermes compila, mas nada rodou em aparelho — veja [`docs/ANDROID.md`](docs/ANDROID.md)). **Já testado em 2026-12-07:** o backend no projeto Supabase hospedado (migrations, seed, Auth, RLS, Storage, Edge Functions, coleta de notícias gravando no banco: 88 PASS · 0 FAIL · 1 SKIP; [`SUPABASE_VALIDATION`](docs/SUPABASE_VALIDATION.md)). **Já testado em 2026-12-06:** o parser real contra os 14 feeds reais em bytes originais (14/14 aceitos; detalhes e achados em [`docs/NEWS.md`](docs/NEWS.md)); e a suíte inteira (tipos, lint, conteúdo, seed em dia, testes, `npm audit` de produção e e2e web nos dois perfis) **em um runner limpo do GitHub Actions** (`npm ci` do zero). Para o Supabase real há um validador pronto: [`docs/SUPABASE_VALIDATION.md`](docs/SUPABASE_VALIDATION.md).
* **Conteúdo:** os 8 níveis de Ciência Política foram escritos e validados estruturalmente (tamanho, referências, gabaritos, apartidarismo), mas
  **não passaram por revisão de especialistas** (cientistas políticos/juristas): datas, números e normas citados devem ser conferidos nas fontes
  listadas em cada aula antes da divulgação — leis e regras mudam (ex.: regras fiscais, sobras eleitorais). O banco de questões de concurso
  tem 91 questões **autorais** (6 disciplinas, incluindo Direito Administrativo), ainda pouco para uma preparação séria; questões oficiais só devem entrar com fonte verificada.
* **Credenciais e decisões suas:** projeto Supabase, `CRON_SECRET`, chave do provedor de IA, SMTP, contas EAS/lojas, revisão jurídica da política de privacidade e dos termos (rascunhos em `docs/legal/`), idade mínima, controlador LGPD. Lista exata, campo a campo: [`docs/PUBLICACAO_CHECKLIST.md`](docs/PUBLICACAO_CHECKLIST.md).
* **Identidade visual:** os ícones, o splash e os gráficos de loja são **provisórios** (o “O” em Fraunces sobre o azul-marinho do tema); antes eram os padrões do template do Expo. Troque pela marca definitiva mantendo nomes e tamanhos. Faltam também as capturas de tela da loja (precisam de aparelho).
