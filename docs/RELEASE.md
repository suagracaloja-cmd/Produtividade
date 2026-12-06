# OLVE — Preparação para publicação

Estado em 2026-12-06: **o repositório está pronto para iniciar o processo de publicação, mas o app NÃO foi publicado nem testado em
aparelho real.** O que depende de contas, credenciais ou decisões suas está marcado com 🔑 (credencial/conta) ou ⚖️ (decisão/jurídico).

## 1. O que já está no repositório

| Item | Arquivo | Observação |
|---|---|---|
| Identificadores, versões, permissões | `app.json` | `app.olve.mobile`, `versionCode 1`, `buildNumber 1`, permissão própria só `INTERNET` (+ `ACCESS_NETWORK_STATE` das bibliotecas, a confirmar no APK), `allowBackup:false` |
| Perfis de build | `eas.json` | `preview` (APK interno) e `production` (AAB, `autoIncrement`); envio ao Play em trilha interna como rascunho |
| Política de privacidade (rascunho) | `docs/legal/politica-de-privacidade.md` | ⚖️ placeholders `[…]` + revisão jurídica obrigatória |
| Termos de uso (rascunho) | `docs/legal/termos-de-uso.md` | ⚖️ idem |
| Texto da ficha nas lojas, formulários de dados | `docs/store/ficha-das-lojas.md` | respostas sugeridas ao “Segurança dos dados” (Play) e “Privacidade do app” (Apple) |
| Links de política/termos dentro do app | `EXPO_PUBLIC_PRIVACY_URL`, `EXPO_PUBLIC_TERMS_URL` → Configurações | testado no e2e; sem as URLs a seção não aparece |
| Validação Android | `docs/ANDROID.md` | o que foi e o que não foi verificado |

## 2. Roteiro (ordem recomendada)

1. 🔑 **Supabase real** — crie o projeto, aplique migrations e seed, configure Auth e funções: [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md). Só avance se todos os passos de lá passarem.
2. ⚖️ **Preencha e publique** a política e os termos (um URL https público, ex.: página estática, Notion público, site seu). Substitua todos os `[…]` e remova o aviso de rascunho depois da revisão jurídica.
3. 🔑 **Contas de loja**: Google Play Console (taxa única US$ 25; contas pessoais novas precisam de teste fechado com testadores antes da produção — confira a regra vigente) e, para iOS, Apple Developer Program (US$ 99/ano).
4. 🔑 **EAS**: `npm i -g eas-cli && eas login && eas init` (grava `extra.eas.projectId` no `app.json`; faça commit dessa mudança). O perfil `preview` lê as variáveis do ambiente EAS **`preview`** e o `production` lê as do **`production`** (definido em `eas.json`) — **crie nos dois**, senão o APK abre em “Configuração ausente”:
   ```bash
   for ENV in preview production; do
     eas env:create --environment $ENV --name EXPO_PUBLIC_SUPABASE_URL      --value "https://SEU_REF.supabase.co" --visibility plaintext
     eas env:create --environment $ENV --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "SUA_CHAVE_ANON_OU_PUBLISHABLE" --visibility plaintext
     eas env:create --environment $ENV --name EXPO_PUBLIC_PRIVACY_URL       --value "https://…" --visibility plaintext
     eas env:create --environment $ENV --name EXPO_PUBLIC_TERMS_URL         --value "https://…" --visibility plaintext
   done
   ```
   Em `preview`, aponte para o projeto Supabase de **validação**; em `production`, para o de produção. Nunca coloque `service_role`, `CRON_SECRET` ou `AI_API_KEY` aqui.
5. `eas build --platform android --profile preview` → instale o APK e percorra o checklist de [`ANDROID.md`](ANDROID.md).
6. `eas build --platform android --profile production` → AAB. 🔑 Crie uma chave de serviço do Google Play, referencie em `eas.json` (`submit.production.android.serviceAccountKeyPath`, **fora do git**) e rode `eas submit --platform android`.
7. Preencha a ficha na loja com `docs/store/ficha-das-lojas.md` (capturas de tela reais do app, ícone 512×512, imagem de destaque 1024×500 — ainda **não** produzidos).
8. iOS (opcional, depois): `eas build --platform ios --profile production`; ⚖️ confirme a declaração de criptografia (`ITSAppUsesNonExemptEncryption`; o app só usa HTTPS padrão, mas a declaração é sua) e preencha “App Privacy”.

## 3. Pendências externas (não resolvíveis a partir deste repositório)

| Pendência | Por quê | Quem |
|---|---|---|
| ~~Publicar os commits no GitHub~~ | **Feito em 2026-12-06** (branch `claude/olve-educational-platform-kc2v5h` no remoto). Falta só decidir o merge em `main` (nenhum PR foi aberto) | você |
| Projeto Supabase real | Criar projeto tem custo/limite na organização e foi barrado; o sandbox só alcança os hosts liberados no ambiente (npm, GitHub e os 4 hosts dos feeds), não `supabase.co` | você: criar (ou autorizar a criação) e rodar o roteiro |
| Conta EAS (`eas login`, `eas init`) e primeiro build de preview | sem login não há build; o `app.json` ainda não tem `extra.eas.projectId` | você |
| Provedor de IA (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`) | credencial | você |
| SMTP próprio no Supabase Auth | o SMTP embutido tem limite baixo e é só para testes | você |
| `CRON_SECRET` e agendamento do `news-refresh` | segredo + agendador | você |
| Revisão por especialista do conteúdo (Política, Direito, Concursos) | o conteúdo é autoral e não foi revisado por professores | você |
| Aparelho Android real, contas de loja, capturas, ícone da loja | físico/contas | você |
| Política de privacidade/termos revisados por advogado, controlador (LGPD) e idade mínima | jurídico | você |
