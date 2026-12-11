#!/usr/bin/env bash
# Instala o APK num emulador Android que JÁ está rodando (adb), abre o app e registra o resultado.
# Uso: [LAUNCH=0] bash scripts/emulator-install-test.sh <apk> <pasta-de-saída>
# LAUNCH=0: só testa a INSTALAÇÃO (use para o APK arm64 publicado: num emulador x86_64 o app arm64 instala mas não abre, porque o
# carregador de bibliotecas só procura lib/x86_64). LAUNCH=1 (padrão): também abre o app (use com um APK x86_64 de teste).
# Não substitui um aparelho real (emulador x86_64 com tradução ARM), mas mostra o motivo EXATO se o instalador do Android recusar o APK.
set -u
APK="${1:?informe o APK}"; OUT="${2:-emu-out}"; PKG=app.olve.mobile
mkdir -p "$OUT"
echo "== Android $(adb shell getprop ro.build.version.release | tr -d '\r') (API $(adb shell getprop ro.build.version.sdk | tr -d '\r')) | ABIs: $(adb shell getprop ro.product.cpu.abilist | tr -d '\r') | página: $(adb shell getconf PAGE_SIZE | tr -d '\r') bytes"
echo "== adb install (mesma verificação de pacote e assinatura do instalador do sistema)"
adb install -r "$APK" 2>&1 | tee "$OUT/install.txt"
if ! grep -q '^Success' "$OUT/install.txt"; then echo "RESULTADO: INSTALAÇÃO RECUSADA (veja o motivo acima)"; exit 1; fi
echo "== pacote instalado"
adb shell dumpsys package "$PKG" | grep -E "versionCode|versionName|minSdk|targetSdk|apkSigningVersion|signatures=" | head -8
if [ "${LAUNCH:-1}" = "0" ]; then echo "RESULTADO: INSTALOU (abertura não testada neste modo)"; exit 0; fi
adb logcat -c
adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
# Emulador sem GPU é lento: espera até ~3 min pela tela do app, fechando avisos "não está respondendo" de OUTROS apps (ex.: launcher).
cat > "$OUT/ui_check.py" <<'PY'
import re, sys
t = open(sys.argv[1], encoding='utf-8', errors='replace').read()
nodes = re.findall(r'<node\b[^>]*>', t)
def attr(n, k):
    m = re.search(r'\b' + k + r'="([^"]*)"', n); return m.group(1) if m else ''
app_texts, wait_btn, others = [], None, []
for n in nodes:
    txt = (attr(n, 'text') or attr(n, 'content-desc')).strip()
    pkg = attr(n, 'package')
    if pkg == 'app.olve.mobile' and txt and txt not in app_texts: app_texts.append(txt)
    elif txt and txt not in others: others.append(txt)
    if txt.lower() in ('wait', 'aguardar') and wait_btn is None:
        m = re.match(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', attr(n, 'bounds'))
        if m: a, b, c, d = map(int, m.groups()); wait_btn = ((a + c) // 2, (b + d) // 2)
print('APP=' + ' | '.join(app_texts[:40]))
print('OTHERS=' + ' | '.join(others[:15]))
if wait_btn: print('WAIT=%d %d' % wait_btn)
PY
APP_TEXT=""
for i in $(seq 1 18); do
  sleep 10
  PID=$(adb shell pidof "$PKG" | tr -d '\r'); [ -z "$PID" ] && { echo "(o processo do app terminou após ~$((i*10))s)"; break; }
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || continue
  adb pull /sdcard/ui.xml "$OUT/ui.xml" >/dev/null 2>&1 || continue
  R=$(python3 "$OUT/ui_check.py" "$OUT/ui.xml")
  APP_TEXT=$(printf '%s\n' "$R" | sed -n 's/^APP=//p')
  WAIT=$(printf '%s\n' "$R" | sed -n 's/^WAIT=//p')
  echo "[$((i*10))s] app: ${APP_TEXT:-(sem texto do app ainda)} || outros: $(printf '%s\n' "$R" | sed -n 's/^OTHERS=//p' | cut -c1-120)"
  [ -n "$APP_TEXT" ] && break
  [ -n "$WAIT" ] && adb shell input tap $WAIT
done
adb exec-out screencap -p > "$OUT/tela.png" 2>/dev/null || true
echo "== processo do app em execução?"
PID=$(adb shell pidof "$PKG" | tr -d '\r'); [ -n "$PID" ] && echo "sim (pid $PID)" || echo "NÃO (o app fechou: possível falha ao abrir)"
echo "== falhas no logcat"
adb logcat -d -b crash 2>&1 | tail -30 | tee "$OUT/crash.txt"
adb logcat -d -s AndroidRuntime:E ReactNativeJS:E 2>&1 | tail -20
echo "== tela atual"; adb shell dumpsys window | grep -E "mCurrentFocus|mFocusedApp" | head -3
if [ -n "${APP_TEXT:-}" ]; then echo "RESULTADO: INSTALOU E ABRIU (textos do app na tela: ${APP_TEXT:0:200})"
elif [ -n "$PID" ]; then echo "RESULTADO: INSTALOU; processo vivo, mas SEM texto do app na tela (inconclusivo)"; exit 1
else echo "RESULTADO: INSTALOU, MAS NÃO FICOU ABERTO"; exit 1; fi
