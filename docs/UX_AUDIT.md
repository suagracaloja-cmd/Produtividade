# OLVE — Auditoria de UX (2026-12-06)

Escopo: todas as rotas de `src/app`. Método: leitura do código de cada tela + varreduras automáticas + `npm run e2e` (33 verificações, também com perfil Pixel 7 emulado).
**Não foi feita avaliação com pessoas nem em aparelho real** (veja `ANDROID.md`).

## Verificações e resultado

| Pergunta | Como foi verificada | Resultado |
|---|---|---|
| Algum botão decorativo/sem ação? | varredura de `<Button>/<Pressable>` sem `onPress`; teste `src/features/tools/__tests__/tools.test.ts` (todo atalho aponta para rota existente e nenhum diz “em breve”) | nenhum encontrado |
| Há dado fictício apresentado como real? | varredura por `lorem/todo/fake/mock/exemplo`; conferência das telas de notícias, concursos e prática | nenhum; notícias só aparecem se coletadas (estado vazio explica); campos têm só *placeholder* de formato |
| Telas vazias sem explicação? | tabela de `EmptyState/ErrorState/Loading/QueryState` por tela | toda lista tem estado vazio com orientação; consultas usam `QueryState` (carregando/erro/vazio) |
| Textos que mandam o usuário a arquivos do repositório? | `grep "docs/"` em `src` | **corrigido**: 3 telas diziam “veja docs/SETUP.md”; agora dizem que quem administra o app precisa carregar o conteúdo/ativar a IA (`ConfigMissing` é tela de desenvolvedor e mantém a referência) |
| Navegação mobile consistente? | `(tabs)/_layout.tsx` (5 abas) e `(app)/_layout.tsx` (títulos de todas as pilhas); atalhos de `ToolsGrid` | consistente; as 7 ferramentas são alcançáveis pela aba Aprender |
| Progresso persiste? | e2e: conclui aula/exercícios e reabre telas; testes de banco (`learning.test.ts`) | progresso vive no banco (RPCs), não em estado local |
| Planejamento respeita a disponibilidade? | testes de `planner.test.ts` + fluxo e2e “planejamento respeita a disponibilidade” | **corrigido** (veja abaixo) |
| App funciona sem provedor de IA? | e2e “Professor IA sem provedor” | sim: banner explica; cursos, exercícios, revisão e notícias seguem normais |

## Problemas encontrados e corrigidos

1. **“Sugerir meu dia” ignorava o que já foi estudado hoje.** Quem estudou 40 min fora de tarefas recebia um plano de 60 min completos. Agora `suggestForToday` desconta tarefas planejadas e o maior entre minutos estudados e minutos de tarefas feitas (sem contar em dobro), e não repete aula/revisão já no dia.
2. **“Reorganizar meu dia” empilhava tudo no primeiro dia** quando nada cabia. Agora usa o dia menos carregado dentro dos próximos dias de estudo; nada é apagado.
3. **Rótulo “meta Xh” no painel** sugeria uma meta imposta; é a disponibilidade informada pelo usuário. Agora “de Xh disponíveis”.
4. **Dia fora da rotina:** quando hoje não é um dos dias de estudo escolhidos, painel e planejador avisam (e ainda permitem pedir sugestão).
5. **Sessão no Android:** o armazenamento seguro dividia o JSON da sessão por caracteres, mas o limite do SecureStore é em bytes (nomes acentuados podiam estourar). Agora divide por bytes UTF-8, com testes; o formato das chaves não mudou.

## O que ainda precisa de pessoas

* Teste de usabilidade com estudantes reais (clareza do onboarding, do diagnóstico e do planejador).
* Revisão de acessibilidade com leitor de tela (TalkBack/VoiceOver) — checklist em `ANDROID.md`.
* Contraste e tamanho de toque foram cuidados no design system, mas não auditados por ferramenta externa.
