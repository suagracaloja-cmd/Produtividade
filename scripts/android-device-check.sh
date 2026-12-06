#!/usr/bin/env bash
# Checagens AUTOMÁTICAS em um aparelho/emulador Android ligado por adb. NÃO substitui o checklist manual de docs/ANDROID.md
# (gestos, teclado, TalkBack, rede...): ele só coleta o que um comando consegue medir e grava um relatório em .device-out/.
#
# Uso:  scripts/android-device-check.sh [caminho/do/olve-preview.apk]
#   Com o APK: instala (adb install -r) antes de medir. Sem o APK: mede o app já instalado.
#   Vários aparelhos conectados: ANDROID_SERIAL=<serial do adb devices> scripts/android-device-check.sh …
# Requer: adb no PATH (Android platform-tools). Opcional: aapt2 (build-tools) para listar as permissões DECLARADAS no APK.
set -uo pipefail

PKG="app.olve.mobile"
APK="${1:-}"
OUT=".device-out/$(date +%Y%m%d-%H%M%S)"
RUNS="${COLD_START_RUNS:-3}"

command -v adb >/dev/null 2>&1 || { echo "adb não encontrado. Instale o Android platform-tools: https://developer.android.com/tools/releases/platform-tools" >&2; exit 2; }

n=$(adb devices | awk 'NR>1 && $2=="device"' | wc -l | tr -d ' ')
if [ "$n" = "0" ]; then echo "Nenhum aparelho autorizado. Ligue por USB, ative a depuração USB e aceite a chave RSA (adb devices deve mostrar 'device')." >&2; exit 2; fi
if [ "$n" -gt 1 ] && [ -z "${ANDROID_SERIAL:-}" ]; then echo "Há $n aparelhos. Defina ANDROID_SERIAL=<serial> (veja 'adb devices')." >&2; exit 2; fi

mkdir -p "$OUT"
REPORT="$OUT/relatorio.md"
adbsh() { adb shell "$@" 2>/dev/null | tr -d '\r'; }
say() { echo "$*" | tee -a "$REPORT"; }

say "# Relatório de checagem automática — OLVE ($(date -u +%Y-%m-%dT%H:%MZ))"
say ""
say "> Gerado por scripts/android-device-check.sh. Cobre só o que é mensurável por adb; o checklist manual (docs/ANDROID.md) continua obrigatório."
say ""
say "## Aparelho"
say "- Modelo: $(adbsh getprop ro.product.model) ($(adbsh getprop ro.product.manufacturer))"
say "- Android: $(adbsh getprop ro.build.version.release) (API $(adbsh getprop ro.build.version.sdk)); ABI: $(adbsh getprop ro.product.cpu.abi)"
say "- RAM total: $(adbsh cat /proc/meminfo | awk '/MemTotal/ {printf "%.1f GB", $2/1048576}')"
say "- Emulador? $(adbsh getprop ro.kernel.qemu | grep -q 1 && echo sim || echo 'não (ou não detectado)')"

if [ -n "$APK" ]; then
  [ -f "$APK" ] || { echo "APK não encontrado: $APK" >&2; exit 2; }
  say ""; say "## Instalação"
  if adb install -r "$APK" 2>&1 | tee "$OUT/install.txt" | grep -q "Success"; then say "- ✅ adb install -r: Success"; else say "- ❌ adb install falhou (veja $OUT/install.txt)"; exit 1; fi
  if command -v aapt2 >/dev/null 2>&1; then
    say "- Permissões DECLARADAS no APK (aapt2): $(aapt2 dump permissions "$APK" 2>/dev/null | awk -F"'" '/uses-permission/ {print $2}' | sort -u | tr '\n' ' ')"
  else
    say "- aapt2 não encontrado: permissões do APK não listadas (confira a seção 'Permissões instaladas' abaixo)."
  fi
fi

if ! adbsh pm list packages | grep -q "package:$PKG\$"; then say ""; say "❌ $PKG não está instalado. Passe o caminho do APK."; exit 1; fi

say ""; say "## Pacote instalado"
adbsh dumpsys package "$PKG" | grep -E "versionName=|versionCode=|targetSdk=" | head -3 | sed 's/^ */- /' | tee -a "$REPORT"
say ""; say "## Permissões instaladas (o que o Android realmente concedeu/registrou)"
adbsh dumpsys package "$PKG" | awk '/^ +(requested|install|runtime) permissions:/ {f=1; next} f && /^     [ ]*[A-Za-z]/ {print; next} {f=0}' | sed -E 's/^ +//; s/: granted=.*$//' | sort -u | sed 's/^/- /' | tee -a "$REPORT"

say ""; say "## Abertura a frio (am start -W, $RUNS execuções; meta do checklist: < 3 s em aparelho de entrada)"
adb logcat -c >/dev/null 2>&1
times=()
for i in $(seq 1 "$RUNS"); do
  adbsh am force-stop "$PKG" >/dev/null
  sleep 2
  t=$(adbsh am start -W -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n "$PKG/.MainActivity" | awk '/TotalTime/ {print $2}')
  say "- execução $i: ${t:-?} ms"
  [ -n "$t" ] && times+=("$t")
  sleep 4
done
if [ "${#times[@]}" -gt 0 ]; then
  med=$(printf '%s\n' "${times[@]}" | sort -n | awk '{a[NR]=$1} END {print a[int((NR+1)/2)]}')
  say "- **mediana: ${med} ms**"
fi

say ""; say "## Memória após ~8 s na tela inicial"
sleep 4
mem=$(adbsh dumpsys meminfo "$PKG" | grep -m1 -E "TOTAL PSS:" )
[ -z "$mem" ] && mem=$(adbsh dumpsys meminfo "$PKG" | grep -m1 -E "^ *TOTAL ")
say "- ${mem:-não foi possível ler (app fechou?)}"

say ""; say "## Falhas no logcat desde a primeira abertura"
adb logcat -d -b crash > "$OUT/logcat-crash.txt" 2>/dev/null
adb logcat -d > "$OUT/logcat-completo.txt" 2>/dev/null
fatal=$(grep -c "FATAL EXCEPTION" "$OUT/logcat-crash.txt" "$OUT/logcat-completo.txt" 2>/dev/null | awk -F: '{s+=$2} END {print s+0}')
rnerr=$(grep -cE "ReactNativeJS.*(Error|error)|Hermes.*(error|Error)" "$OUT/logcat-completo.txt" 2>/dev/null || true)
say "- FATAL EXCEPTION: ${fatal}"
say "- Linhas de erro do React Native/Hermes: ${rnerr:-0}"
say "- Logs completos: $OUT/logcat-completo.txt"

adb exec-out screencap -p > "$OUT/tela-inicial.png" 2>/dev/null && say "" && say "## Captura de tela: $OUT/tela-inicial.png (confira visualmente: splash/ícone, sem tela branca)"

say ""
say "## Próximo passo (manual)"
say "Percorra o checklist de docs/ANDROID.md (cadastro, teclado, voltar do sistema, TalkBack, rotação, sem rede, links) e registre aparelho + resultado de cada item."
echo; echo "Relatório: $REPORT"
exit 0
