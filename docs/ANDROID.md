# OLVE — Validação da experiência Android

Última atualização: 2026-12-07. **Nenhum teste em celular físico foi concluído com sucesso.** Desde 2026-12-07 o APK é compilado no CI e testado em
**emuladores Android** (workflows `android-install-test.yml` e `android-diagnostic.yml`; resultados na seção abaixo). Esta página separa o que foi
realmente verificado do que depende de você.

## Verificado em emulador (CI, 2026-12-07)

| O quê | Resultado |
|---|---|
| `olve.apk` publicado (arm64) instala com `adb install` (mesma verificação de pacote/assinatura do instalador) | ✅ Android 11, 12, 14, 15 e 16; ✅ também Android 15 e 16 com **páginas de memória de 16 KB** |
| O app abre e mostra a tela de login (“Bem-vindo de volta”, E-mail, Senha, Entrar) sem falha no logcat | ✅ Android 15, **num build x86_64 de teste feito da mesma base** (o APK publicado é só arm64 e o emulador x86_64 não carrega as bibliotecas dele) |
| APK nativo alinhado a 16 KB (zip e segmentos ELF) | ✅ 28 bibliotecas `.so`, todas sem compressão e alinhadas; `p_align` = 16384 |
| Android 8, 10 e 13; Android 17 | ⚪ **não testados**: as imagens de emulador x86_64 dessas versões não traduzem ARM (instalação recusada por ABI, limitação do emulador) ou, no 17, o runner não achou a imagem |
| Instalação **no celular de quem testou** | ❌ **recusada** com “Como o pacote parece ser inválido, o app não foi instalado” (cópia com o tamanho certo, 41,24 MB; tentada duas vezes). **Causa ainda desconhecida**: nenhum emulador reproduziu o erro. Para separar “problema do OLVE” de “problema do aparelho” existe o APK mínimo `olve-teste-instalador.apk` (release `instalador-teste`, sem nada do OLVE, assinado igual) |

O emulador **não substitui** um celular real (hardware, instalador do fabricante, políticas do aparelho).

## O que foi verificado (e como reproduzir)

| Verificação | Resultado | Como reproduzir |
|---|---|---|
| O JavaScript compila para Android (Metro + bytecode Hermes) | ✅ gerou `entry-….hbc` (≈5,2 MB) | `npx expo export --platform android --output-dir /tmp/android-bundle` (precisa das duas `EXPO_PUBLIC_SUPABASE_*`, valores fictícios servem) |
| Configuração nativa resolve sem erro (`app.json` → manifesto) | ✅ `package=app.olve.mobile`, `versionCode=1` | `npx expo config --type prebuild --json` |
| Permissões do manifesto | ✅ `expo prebuild` gera o manifesto do app com **só `INTERNET`**; `CAMERA`, `READ/WRITE_EXTERNAL_STORAGE`, `RECORD_AUDIO`, `SYSTEM_ALERT_WINDOW` e `VIBRATE` (padrões do Expo/bibliotecas) saem com `tools:node="remove"`. ⚠️ O manifesto FINAL do APK também funde os das bibliotecas: pelas bibliotecas instaladas, o previsto é `INTERNET` + `ACCESS_NETWORK_STATE` (do `expo-image`; permissão “normal”, sem pedido ao usuário) + `POST_NOTIFICATIONS` (Android 13+, **só é pedida quando o usuário liga os lembretes de estudo**) + `RECEIVE_BOOT_COMPLETED` (reagendar os lembretes locais depois de reiniciar o aparelho) + `WAKE_LOCK` (permissão “normal”: acordar o aparelho para entregar o aviso). As bibliotecas ainda declaram permissões que o app não usa (biometria, FCM, selo do ícone de ~15 fabricantes de launcher, referrer da Play Store, câmera/armazenamento do seletor de fotos): todas saem do manifesto por `blockedPermissions` em `app.json`. **Medido no CI:** sem esse bloqueio, o APK de verdade trazia 9 permissões e mais ~17 de launchers. O workflow `android-preview.yml` **falha** se o APK declarar qualquer outra permissão (passo *Validar o APK*, via `aapt2`); no sandbox não há Android SDK, então confira também no seu aparelho com `aapt2 dump permissions app-preview.apk` | `npx expo prebuild --platform android --no-install` numa cópia do repositório e leia `android/app/src/main/AndroidManifest.xml` |
| Projeto nativo gerado (`prebuild`) | ✅ `applicationId app.olve.mobile`, `versionCode 1`, `versionName 0.1.0`, Hermes ligado, nova arquitetura ligada, `screenOrientation=portrait`, `allowBackup=false`, esquema `olve://` no `intent-filter`, atualizações OTA desligadas (`expo.modules.updates.ENABLED=false`). **Não compilado** (o Gradle precisa do Android SDK) | idem |
| Backup automático do Android desligado (`allowBackup:false`) para a sessão não ir para o backup em nuvem | ✅ configurado | idem |
| Armazenamento da sessão (Keystore via `expo-secure-store`, em blocos de ≤ 1.800 **bytes** UTF-8) | ✅ lógica testada em memória: ida e volta com acentos/emoji, sobrescrita sem blocos órfãos, estado corrompido = sem sessão (`src/lib/__tests__/chunked-store.test.ts`). **O Keystore real do aparelho não foi exercitado** | `npm test -- src/lib` |
| Fluxos principais com perfil **Pixel 7** do Playwright (viewport, user agent Android, toque) | ✅ 33/33 verificações (cadastro, onboarding, curso/aula/exercícios, diagnóstico, planejador e disponibilidade, concursos, prática, hábitos, portfólio, IA sem provedor, 8 níveis de Política, links de privacidade) | `npm run e2e -- --device="Pixel 7"` |
| Sem rolagem horizontal em 360×640 (telas comuns de entrada) | ✅ 8 telas principais | incluído no `npm run e2e` |

Limite honesto: o perfil do Playwright **emula** viewport/toque no Chromium; usa `react-native-web`, não o runtime nativo
(Hermes + Fabric). Ele não prova gestos, teclado, botão voltar do sistema, barra de status/navegação, fontes nativas, desempenho
nem consumo de memória no Android.

## O que ainda precisa de aparelho/emulador (checklist para você)

Gere e instale o app seguindo [`BUILD_ANDROID.md`](BUILD_ANDROID.md) (`eas build --platform android --profile preview` gera o `.apk`; `scripts/android-device-check.sh` mede o que o `adb` consegue medir) — ou `npx expo run:android` com o Android SDK.
Teste em **ao menos um aparelho físico de entrada (2–3 GB de RAM)** e um emulador Pixel recente:

- [ ] Abre sem tela branca; ícone adaptativo e splash corretos (fundo `#0E3B2E`)
- [ ] Cadastro, confirmação de e-mail (link `olve://` volta ao app), login, “esqueci a senha”, sair, excluir conta
- [ ] Teclado não cobre campos (cadastro, resposta de exercício, planejador, Professor IA); `Enter` envia onde esperado
- [ ] Botão/gesto **voltar** do sistema em cada pilha (curso → aula, concursos → treino) e na raiz das abas (sai do app, sem loop)
- [ ] Tema claro/escuro seguindo o sistema; tamanho de texto “Muito grande” sem cortes; fonte do sistema ampliada a 200 %
- [ ] TalkBack: rótulos nos botões, ordem de foco, feedback de acerto/erro anunciado
- [ ] Rotação: o app é só retrato (`orientation: portrait`) — conferir que não gira
- [ ] Sem rede: mensagem clara e retomada ao voltar a rede (modo avião ligado/desligado no meio de uma aula)
- [ ] Sessão persiste após fechar e reabrir o app (SecureStore/AsyncStorage) e após “matar” o processo
- [ ] Links externos (leituras de Política, fontes de notícia, política de privacidade) abrem no navegador
- [ ] Desempenho: rolagem da lista de cursos/notícias fluida; tempo de abertura a frio < 3 s no aparelho de entrada
- [ ] `adb logcat` sem exceções do React/Hermes durante o fluxo completo

Registre aqui (ou em issue) aparelho, versão do Android e resultado de cada item antes de publicar.
