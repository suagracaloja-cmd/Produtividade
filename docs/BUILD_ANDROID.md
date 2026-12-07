# OLVE — Gerar o APK, instalar e validar em um aparelho Android

Estado em 2026-12-06: **nenhum build foi gerado e nada rodou em aparelho.** O ambiente do Claude não tem login no EAS, Android SDK nem aparelho.
Os comandos e flags abaixo foram conferidos no `--help` real do `eas-cli` 28.2.0 e do Supabase CLI 3.5.0; o `expo-doctor` e o `expo prebuild` do projeto foram executados (o que provaram está em [`ANDROID.md`](ANDROID.md)). **Não foi conferido contra o serviço do EAS** (sem login): por exemplo, o nome do campo JSON do link do APK abaixo vem da documentação do EAS, não de uma execução.

## 0. Atalho: APK de preview pelo GitHub Actions (sem EAS, sem conta Expo, sem custo)

O workflow [`android-preview.yml`](../.github/workflows/android-preview.yml) compila um APK **arm64-v8a** no runner do GitHub (repositório público = minutos gratuitos) a cada push em `claude/**` ou manualmente
(Actions → *Android preview (APK)* → *Run workflow*). O APK sai como **artefato do run** (retenção de 14 dias; baixar exige estar logado no GitHub) e também como **pré-lançamento público** com link fixo, sem login:
`https://github.com/<dono>/<repositório>/releases/download/preview-latest/olve-preview.apk` (substituído a cada build; apague o release em *Releases* se não quiser o link público). O passo *Validar o APK* falha o build se o arquivo estiver corrompido, sem assinatura válida, sem o pacote `app.olve.mobile`, sem `arm64-v8a`, **com qualquer permissão fora da lista declarada na política de privacidade**, ou se o bundle não corresponder ao modo (demonstração × completo, abaixo). O resumo do run mostra tamanho, SHA-256, assinatura e permissões (`aapt2`).

**Aplicativo completo × demonstração:** com as variáveis `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY` o workflow compila o **aplicativo completo** (sem o modo demonstração no bundle; confere que o host do Supabase está embutido) e publica `https://github.com/<dono>/<repositório>/releases/download/olve-latest/olve.apk`. Sem elas, compila a demonstração e publica `preview-latest/olve-preview.apk`. Para criar o backend e as variáveis, veja “Implantar pelo GitHub Actions” em [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md).

**Publicação do link direto:** fica num job à parte (`publish`), um por vez, e só publica se o commit compilado ainda é a ponta do branch — dois builds de commits seguidos não disputam mais a mesma tag (isso derrubou um build com "cannot lock ref") e um build antigo que termina depois não sobrescreve o APK mais novo. O passo de chave pública recusa `sb_secret_…`/`service_role` antes de compilar o aplicativo completo.

* **Assinatura:** a chave de *debug* do template do Expo. Instala e atualiza por cima de builds anteriores; **não serve para a Play Store** (para isso use o EAS, abaixo).
* **Sem Supabase** (variáveis `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY` não definidas no repositório): o app abre em **modo demonstração offline** — catálogo de cursos, aulas e exercícios corrigidos no aparelho, com progresso salvo localmente. Login, planejador, jornal, concursos e Professor IA **exigem o servidor** e não aparecem.
  O modo é ligado só pelo workflow, e somente quando falta o backend (`EXPO_PUBLIC_DEMO_MODE=1`); sem a flag o código e o conteúdo da demonstração **não entram** no bundle (conferido no bytecode Hermes exportado). O conteúdo embutido inclui os gabaritos — que já são públicos neste repositório.
* **Com Supabase:** defina as duas variáveis em *Settings → Secrets and variables → Actions → Variables* (valores públicos; nunca a chave `service_role`) e rode o workflow de novo: o APK passa a usar o servidor.

## 1. O que falta, exatamente, para o EAS

| # | O que falta | Quem | Como saber que está feito |
|---|---|---|---|
| 1 | **Conta Expo** (expo.dev) e `eas login` | você | `npx eas-cli@latest whoami` mostra seu usuário (hoje: *Not logged in*) |
| 2 | **`extra.eas.projectId`** no `app.json` (hoje ausente) — criado por `eas init` | você, 1 comando | `grep projectId app.json` mostra um UUID; faça **commit** dessa mudança |
| 3 | **Variáveis de ambiente** `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, `EXPO_PUBLIC_PRIVACY_URL`, `EXPO_PUBLIC_TERMS_URL` nos ambientes EAS `preview` **e** `production` | você (os valores são seus) | `eas env:list preview` e `eas env:list production` listam as 4 |
| 4 | **Keystore Android** | EAS gera na 1ª compilação *interativa* | a 1ª execução pergunta “Generate a new Android Keystore?” → **Y** |
| 5 | Projeto Supabase para apontar o APK de preview | você — [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md) | sem isso o app abre em “Configuração ausente” |

Já pronto no repositório: `eas.json` (perfis `preview` → APK interno, ambiente `preview`; `production` → AAB, ambiente `production`, `autoIncrement`), `app.json` (`app.olve.mobile`,
`versionCode 1`, permissão própria só `INTERNET` (+ `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED` e `WAKE_LOCK` dos lembretes locais, e `ACCESS_NETWORK_STATE` das bibliotecas), `allowBackup:false`, esquema `olve://`), `expo-doctor` com 18/20 verificações aprovadas (as 2 restantes precisam de `exp.host`/diretório do React Native e **não rodaram** no sandbox — rode na sua máquina).

## 2. Configurar o EAS (uma vez)

```bash
npm ci
npx eas-cli@latest login
npx eas-cli@latest init --account SEU_USUARIO_OU_ORGANIZACAO     # grava extra.eas.projectId no app.json
git add app.json && git commit -m "chore(eas): projectId"        # o EAS compila o que está COMMITADO

# 4 variáveis × 2 ambientes. São EXPO_PUBLIC_*: vão para dentro do app, então use visibilidade plaintext (nunca segredos aqui).
for ENV in preview production; do
  npx eas-cli@latest env:set $ENV --name EXPO_PUBLIC_SUPABASE_URL      --value "https://SEU_REF.supabase.co" --visibility plaintext --non-interactive
  npx eas-cli@latest env:set $ENV --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "SUA_CHAVE_ANON_OU_PUBLISHABLE" --visibility plaintext --non-interactive
  npx eas-cli@latest env:set $ENV --name EXPO_PUBLIC_PRIVACY_URL       --value "https://…/privacidade"          --visibility plaintext --non-interactive
  npx eas-cli@latest env:set $ENV --name EXPO_PUBLIC_TERMS_URL         --value "https://…/termos"               --visibility plaintext --non-interactive
done
npx eas-cli@latest env:list preview ; npx eas-cli@latest env:list production
```
Em `preview` use o projeto Supabase de **validação**; em `production`, o de produção. **Nunca** `service_role`, `CRON_SECRET` ou `AI_API_KEY` (`eas env:create` está obsoleto; use `env:set`).

## 3. Gerar o APK de preview

```bash
npx eas-cli@latest build --platform android --profile preview --message "preview $(git rev-parse --short HEAD)"
```
Na **primeira** vez, responda **Y** para gerar o keystore (modo `--non-interactive` não cria credenciais). Depois: `npx eas-cli@latest credentials -p android` e **baixe um backup do keystore** (sem ele não dá para atualizar o mesmo app).
Quando terminar (~10–20 min), pegue o arquivo:

```bash
npx eas-cli@latest build:list --platform android --profile preview --limit 1 --json   # procure o link do artefato (campo artifacts.buildUrl); se não achar, use o painel
curl -L -o olve-preview.apk "COLE_A_URL_AQUI"
```
(ou abra o link do build no painel do EAS e baixe pelo navegador do aparelho).

**Alternativa local** (sem EAS; precisa de JDK 17 e Android SDK): `npx expo prebuild --platform android` e `cd android && ./gradlew assembleRelease` → `android/app/build/outputs/apk/release/`. O APK usa as variáveis do seu shell: defina as 4 `EXPO_PUBLIC_*` antes.

## 4. Instalar no aparelho

No aparelho: *Configurações → Sobre o telefone → toque 7× em “Número da versão”* → *Opções do desenvolvedor → Depuração USB*. Conecte o cabo e aceite a chave RSA.

```bash
adb devices                                  # deve mostrar "device" (não "unauthorized")
adb install -r olve-preview.apk              # "Success"
adb shell monkey -p app.olve.mobile -c android.intent.category.LAUNCHER 1   # abre o app
```
Vários aparelhos: `export ANDROID_SERIAL=<serial>`. Sem cabo: o link do build no EAS também instala direto no aparelho (permita “fontes desconhecidas” para o navegador).

**Emulador** (se não tiver aparelho): `sdkmanager "system-images;android-35;google_apis;x86_64"`, `avdmanager create avd -n olve-pixel -k "system-images;android-35;google_apis;x86_64" -d pixel_7`, `emulator -avd olve-pixel`. O APK inclui x86_64. Vale como 1ª passada, **não substitui** um aparelho físico de entrada.

## 5. Validar

### 5.1 Automático (≈ 1 minuto) — `scripts/android-device-check.sh`
```bash
scripts/android-device-check.sh olve-preview.apk      # instala e mede; sem o APK, mede o app já instalado
```
Grava `.device-out/<data>/relatorio.md` (ignorado pelo git) com: modelo/Android/RAM, versão instalada, **permissões realmente registradas** e as do APK (se `aapt2` existir),
abertura a frio (mediana de 3, meta < 3 s), memória (PSS), `FATAL EXCEPTION` e erros do React Native/Hermes no logcat, e uma captura de tela.
⚠️ O script foi testado apenas contra um `adb` simulado (lógica de leitura das saídas); **nunca foi executado em aparelho real** — se algum campo vier vazio, abra `logcat-completo.txt` e me diga.
Critério: 0 `FATAL EXCEPTION`; permissões = `INTERNET`, `ACCESS_NETWORK_STATE`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK` (nenhuma outra); mediana de abertura a frio < 3 s no aparelho de entrada.

### 5.2 Comandos úteis para o checklist manual (os itens estão em [`ANDROID.md`](ANDROID.md))
```bash
adb shell cmd uimode night yes                          # tema escuro (night no = claro)
adb shell settings put system font_scale 2.0            # texto 200 %; volte com 1.0
adb shell am start -W -a android.intent.action.VIEW -d "olve://reset-password" app.olve.mobile   # esquema olve:// abre o app
adb shell pm clear app.olve.mobile                      # apaga os dados (testa "primeira abertura" / sessão limpa)
adb shell am force-stop app.olve.mobile                 # "matar" o processo e conferir se a sessão persiste ao reabrir
adb logcat -c && adb logcat *:E ReactNativeJS:V AndroidRuntime:E     # erros ao vivo durante o fluxo
adb exec-out screencap -p > tela.png                    # captura (serve para a ficha da loja, veja PUBLICACAO_CHECKLIST.md)
adb shell screenrecord /sdcard/olve.mp4                 # grava; pare com Ctrl+C e: adb pull /sdcard/olve.mp4
adb shell dumpsys meminfo app.olve.mobile | head -30
```
Modo avião no meio de uma aula: use o painel do aparelho (o `adb` não liga o modo avião sem permissões especiais). TalkBack: *Configurações → Acessibilidade*.

### 5.3 Registro do resultado
Copie o modelo abaixo para `docs/ANDROID_TEST_REPORT.md`, preencha e faça commit **só com o que de fato foi observado**:

```markdown
# Teste em aparelho — OLVE <versão> (build <id do EAS>, commit <sha>)
Aparelho: <modelo> · Android <versão> · RAM <GB> · data <AAAA-MM-DD> · testador <nome>
Automático: relatorio.md anexado (mediana de abertura a frio: __ ms; FATAL: __; permissões: __)
| Item do checklist (ANDROID.md) | Resultado (OK / falha / não testado) | Observação |
|---|---|---|
| Abre sem tela branca; ícone e splash | | |
| … um item por linha do checklist … | | |
Defeitos encontrados: <lista com passos para reproduzir e trecho do logcat>
```

## 6. Depois do preview aprovado
`npx eas-cli@latest build --platform android --profile production` gera o **AAB** (não é APK). O envio ao Google Play (`eas submit`) exige a chave de serviço da conta do Play — **só com a sua autorização**; veja [`RELEASE.md`](RELEASE.md).
