# OLVE — Preparação para publicação

Estado em 2026-12-06: **o repositório está pronto para iniciar o processo de publicação, mas o app NÃO foi publicado nem testado em
aparelho real.** O que depende de contas, credenciais ou decisões suas está marcado com 🔑 (credencial/conta) ou ⚖️ (decisão/jurídico).

## 1. O que já está no repositório

| Item | Arquivo | Observação |
|---|---|---|
| Identificadores, versões, permissões | `app.json` | `app.olve.mobile`, `versionCode 1`, `buildNumber 1`, permissão própria só `INTERNET` (+ `ACCESS_NETWORK_STATE`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED` e `WAKE_LOCK` das bibliotecas/lembretes locais; o CI confere a lista no APK), `allowBackup:false` |
| Perfis de build | `eas.json` | `preview` (APK interno) e `production` (AAB, `autoIncrement`); envio ao Play em trilha interna como rascunho |
| Política de privacidade (rascunho) | `docs/legal/politica-de-privacidade.md` | ⚖️ placeholders `[…]` + revisão jurídica obrigatória |
| Termos de uso (rascunho) | `docs/legal/termos-de-uso.md` | ⚖️ idem |
| Texto da ficha nas lojas, formulários de dados | `docs/store/ficha-das-lojas.md` | respostas sugeridas ao “Segurança dos dados” (Play) e “Privacidade do app” (Apple) |
| Links de política/termos dentro do app | `EXPO_PUBLIC_PRIVACY_URL`, `EXPO_PUBLIC_TERMS_URL` → Configurações | testado no e2e; sem as URLs a seção não aparece |
| Validação Android | `docs/ANDROID.md` | o que foi e o que não foi verificado |
| Ícones, splash e gráficos de loja | `assets/images/*`, `docs/store/assets/*`, `scripts/brand/generate-provisional-assets.py` | 🟡 **provisórios** (antes eram os padrões do template do Expo) |
| Lista exata do que falta fornecer | [`PUBLICACAO_CHECKLIST.md`](PUBLICACAO_CHECKLIST.md) | dados legais, contas, gráficos, formulários |

## 2. Roteiro (ordem recomendada)

1. 🔑 **Supabase real** — crie o projeto, aplique migrations e seed, configure Auth e funções: [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md). Só avance se todos os passos de lá passarem.
2. ⚖️ **Preencha e publique** a política e os termos (um URL https público, ex.: página estática, Notion público, site seu). Substitua todos os `[…]` e remova o aviso de rascunho depois da revisão jurídica.
3. 🔑 **Contas de loja**: Google Play Console (taxa única US$ 25; contas pessoais novas precisam de teste fechado com testadores antes da produção — confira a regra vigente) e, para iOS, Apple Developer Program (US$ 99/ano).
4. 🔑 **EAS** — conta, `eas init` (grava `extra.eas.projectId` no `app.json`; faça commit) e as 4 variáveis `EXPO_PUBLIC_*` nos ambientes `preview` **e** `production` (com `eas env:set`; `env:create` está obsoleto). O passo a passo exato, com comandos conferidos no `eas-cli` 28.2.0: [`BUILD_ANDROID.md`](BUILD_ANDROID.md) §1–2. Sem as variáveis o APK abre em “Configuração ausente”.
5. `eas build --platform android --profile preview` → instale o APK e valide com `scripts/android-device-check.sh` + checklist de [`ANDROID.md`](ANDROID.md): [`BUILD_ANDROID.md`](BUILD_ANDROID.md) §3–5.
6. `eas build --platform android --profile production` → AAB. 🔑 Crie uma chave de serviço do Google Play, referencie em `eas.json` (`submit.production.android.serviceAccountKeyPath`, **fora do git**) e rode `eas submit --platform android`.
7. Preencha a ficha na loja com `docs/store/ficha-das-lojas.md`. Ícone 512×512 e imagem de destaque 1024×500 existem como **rascunho provisório** (`docs/store/assets/`); as **capturas de tela reais** ainda não foram produzidas. Especificações e passo a passo: [`PUBLICACAO_CHECKLIST.md`](PUBLICACAO_CHECKLIST.md).
8. iOS (opcional, depois): `eas build --platform ios --profile production`; ⚖️ confirme a declaração de criptografia (`ITSAppUsesNonExemptEncryption`; o app só usa HTTPS padrão, mas a declaração é sua) e preencha “App Privacy”.

## 3. Pendências externas (não resolvíveis a partir deste repositório)

| Pendência | Por quê | Quem |
|---|---|---|
| ~~Publicar os commits no GitHub~~ | **Feito em 2026-12-06.** O PR #1 já foi mesclado em `main`; os commits posteriores (CI, runbooks, ícones provisórios…) estão na branch `claude/olve-educational-platform-kc2v5h` e precisam de **um novo PR** se você quiser levá-los a `main` (não foi aberto) | você |
| Projeto Supabase real | Criar projeto tem custo/limite na organização e foi barrado; o sandbox só alcança os hosts liberados no ambiente (npm, GitHub e os 4 hosts dos feeds), não `supabase.co` | você: criar (ou autorizar a criação) e rodar o roteiro |
| Conta EAS (`eas login`, `eas init`) e primeiro build de preview | sem login não há build; o `app.json` ainda não tem `extra.eas.projectId` | você |
| Provedor de IA (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`) | credencial | você |
| SMTP próprio no Supabase Auth | o SMTP embutido tem limite baixo e é só para testes | você |
| `CRON_SECRET` e agendamento do `news-refresh` | segredo + agendador | você |
| Revisão por especialista do conteúdo (Política, Direito, Concursos) | o conteúdo é autoral e não foi revisado por professores | você |
| Aparelho Android real, contas de loja, capturas de tela | físico/contas | você |
| Marca definitiva (logotipo/ícone) | os ícones atuais são **provisórios** (“O” em Fraunces sobre o azul-marinho do tema); trocar mantendo nomes/tamanhos — ver `PUBLICACAO_CHECKLIST.md` §2.1 | você |
| Política de privacidade/termos revisados por advogado, controlador (LGPD) e idade mínima | jurídico | você |
