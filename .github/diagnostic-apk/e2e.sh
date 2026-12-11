#!/usr/bin/env bash
# Teste automático do Instalador OLVE num emulador:
#  1) arquivo inválido → volta com o código/mensagem do sistema;
#  2) APK válido → chega ao pedido de confirmação do Android (PENDING_USER_ACTION);
#  3) conferência de SHA-256 de um arquivo (duas leituras);
#  4) baixar o olve.apk do GitHub, conferir o SHA-256 contra o release e chegar ao pedido de confirmação.
set -u
APK="${1:?informe o apk}"; PKG=app.olve.instalador; D=/sdcard/Android/data/$PKG/files
fail() { echo "FALHOU: $*"; adb logcat -d -s OLVEDIAG:I AndroidRuntime:E | tail -60; exit 1; }
start() { adb logcat -c; adb shell am start -S -n $PKG/.MainActivity "$@" >/dev/null; }
wait_for() { # padrão arquivo segundos
  for _ in $(seq 1 "$3"); do adb logcat -d -s OLVEDIAG:I > "$2"; grep -q "$1" "$2" && return 0; sleep 1; done; return 1; }

adb install -r "$APK" | tail -1 | grep -q Success || fail "instalação do próprio instalador"
adb shell appops set $PKG REQUEST_INSTALL_PACKAGES allow
adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 8
adb shell "ls -d $D" || fail "pasta $D não existe"

echo "== 1) arquivo inválido (APK truncado)"
head -c 4000 "$APK" > bad.apk
adb push bad.apk $D/bad.apk >/dev/null || fail "adb push do arquivo inválido"
start --es apk $D/bad.apk
wait_for "Mensagem do sistema:" bad.log 40 || fail "sem a mensagem do sistema"; cat bad.log

echo "== 2) APK válido (pede confirmação)"
adb push "$APK" $D/good.apk >/dev/null || fail "adb push do arquivo válido"
start --es apk $D/good.apk
wait_for "PENDING_USER_ACTION" good.log 40 || fail "não chegou ao pedido de confirmação"; cat good.log

echo "== 3) conferência de SHA-256"
start --es hash $D/good.apk
wait_for "As duas leituras deram o mesmo resultado" hash.log 40 || fail "conferência de SHA-256"; cat hash.log
WANT=$(sha256sum "$APK" | cut -d' ' -f1)
grep -q "$WANT" hash.log || fail "o SHA-256 mostrado não é o do arquivo ($WANT)"

echo "== 4) baixar o olve.apk do GitHub, conferir e instalar"
start --ez baixar true
wait_for "IDÊNTICO ao publicado" dl.log 150 || fail "o download não foi conferido"
wait_for "PENDING_USER_ACTION" dl.log 60 || fail "depois de conferir, não chegou ao pedido de confirmação"; cat dl.log
echo "RESULTADO: Instalador OLVE OK"
