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
sleep 30
adb exec-out screencap -p > "$OUT/tela.png" 2>/dev/null || true
adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true
adb pull /sdcard/ui.xml "$OUT/ui.xml" >/dev/null 2>&1 || true
echo "== textos visíveis na tela do app"
if [ -s "$OUT/ui.xml" ]; then python3 - "$OUT/ui.xml" <<'PY'
import re, sys
t = open(sys.argv[1], encoding='utf-8', errors='replace').read()
seen = []
for m in re.findall(r'(?:text|content-desc)="([^"]+)"', t):
    if m not in seen: seen.append(m)
print(' | '.join(seen[:40]) or '(nenhum texto)')
PY
else echo "(sem dump da interface)"; fi
echo "== processo do app em execução?"
PID=$(adb shell pidof "$PKG" | tr -d '\r'); [ -n "$PID" ] && echo "sim (pid $PID)" || echo "NÃO (o app fechou: possível falha ao abrir)"
echo "== falhas no logcat"
adb logcat -d -b crash 2>&1 | tail -30 | tee "$OUT/crash.txt"
adb logcat -d -s AndroidRuntime:E 2>&1 | tail -20
[ -n "$PID" ] && echo "RESULTADO: INSTALOU E ABRIU" || { echo "RESULTADO: INSTALOU, MAS NÃO FICOU ABERTO"; exit 1; }
