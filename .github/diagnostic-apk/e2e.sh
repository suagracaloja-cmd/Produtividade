#!/usr/bin/env bash
# Teste automático do instalador de diagnóstico num emulador: (1) um arquivo inválido tem de voltar com o código/mensagem do sistema;
# (2) um APK válido tem de chegar até o pedido de confirmação do Android (PENDING_USER_ACTION).
set -u
APK="${1:?informe o apk}"; PKG=app.olve.diagnostico; D=/sdcard/Android/data/$PKG/files
fail() { echo "FALHOU: $*"; adb logcat -d -s OLVEDIAG:I AndroidRuntime:E | tail -40; exit 1; }
adb install -r "$APK" | tail -1 | grep -q Success || fail "instalação do próprio instalador de diagnóstico"
adb shell appops set $PKG REQUEST_INSTALL_PACKAGES allow
adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 8
adb shell "ls -d $D" || fail "pasta $D não existe"

echo "== 1) arquivo inválido (APK truncado)"
head -c 4000 "$APK" > bad.apk
adb push bad.apk $D/bad.apk >/dev/null || fail "adb push do arquivo inválido"
adb logcat -c
adb shell am start -S -n $PKG/.MainActivity --es apk $D/bad.apk >/dev/null
sleep 20
adb logcat -d -s OLVEDIAG:I | tee bad.log
grep -q "RESULTADO:" bad.log || fail "o instalador não devolveu o resultado do arquivo inválido"
grep -q "Mensagem do sistema:" bad.log || fail "sem a mensagem do sistema"

echo "== 2) APK válido (pede confirmação)"
adb push "$APK" $D/good.apk >/dev/null || fail "adb push do arquivo válido"
adb logcat -c
adb shell am start -S -n $PKG/.MainActivity --es apk $D/good.apk >/dev/null
sleep 20
adb logcat -d -s OLVEDIAG:I | tee good.log
grep -q "PENDING_USER_ACTION" good.log || fail "o instalador não chegou ao pedido de confirmação"
echo "RESULTADO: instalador de diagnóstico OK"
