package app.olve.diagnostico;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

/** Recebe o resultado da instalação e o registra com o código e a mensagem exatos do sistema. */
public class ResultReceiver extends BroadcastReceiver {
    @Override
    @SuppressWarnings("deprecation")
    public void onReceive(Context context, Intent intent) {
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, -999);
        String msg = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE);
        int legacy = intent.getIntExtra("android.content.pm.extra.LEGACY_STATUS", 0);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            MainActivity.add("STATUS: PENDING_USER_ACTION (aguardando você tocar em Instalar na tela do Android)");
            Intent confirm = (Intent) intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null) {
                confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(confirm);
            }
            return;
        }
        MainActivity.add("RESULTADO: " + name(status) + " (status " + status + ", código interno " + legacy + (legacy != 0 ? " = " + legacyName(legacy) : "") + ")\n"
                + "Mensagem do sistema: " + msg
                + (intent.getStringExtra(PackageInstaller.EXTRA_PACKAGE_NAME) != null ? "\nPacote: " + intent.getStringExtra(PackageInstaller.EXTRA_PACKAGE_NAME) : "")
                + (intent.getStringExtra(PackageInstaller.EXTRA_OTHER_PACKAGE_NAME) != null ? "\nEm conflito com: " + intent.getStringExtra(PackageInstaller.EXTRA_OTHER_PACKAGE_NAME) : ""));
    }

    static String name(int s) {
        switch (s) {
            case PackageInstaller.STATUS_SUCCESS: return "SUCCESS (instalou!)";
            case PackageInstaller.STATUS_FAILURE: return "FAILURE";
            case PackageInstaller.STATUS_FAILURE_BLOCKED: return "FAILURE_BLOCKED";
            case PackageInstaller.STATUS_FAILURE_ABORTED: return "FAILURE_ABORTED";
            case PackageInstaller.STATUS_FAILURE_INVALID: return "FAILURE_INVALID";
            case PackageInstaller.STATUS_FAILURE_CONFLICT: return "FAILURE_CONFLICT";
            case PackageInstaller.STATUS_FAILURE_STORAGE: return "FAILURE_STORAGE";
            case PackageInstaller.STATUS_FAILURE_INCOMPATIBLE: return "FAILURE_INCOMPATIBLE";
            default: return "STATUS_" + s;
        }
    }

    static String legacyName(int c) {
        switch (c) {
            case -1: return "INSTALL_FAILED_ALREADY_EXISTS";
            case -2: return "INSTALL_FAILED_INVALID_APK";
            case -4: return "INSTALL_FAILED_INSUFFICIENT_STORAGE";
            case -5: return "INSTALL_FAILED_DUPLICATE_PACKAGE";
            case -7: return "INSTALL_FAILED_UPDATE_INCOMPATIBLE";
            case -11: return "INSTALL_FAILED_DEXOPT";
            case -12: return "INSTALL_FAILED_OLDER_SDK";
            case -13: return "INSTALL_FAILED_CONFLICTING_PROVIDER";
            case -15: return "INSTALL_FAILED_TEST_ONLY";
            case -16: return "INSTALL_FAILED_CPU_ABI_INCOMPATIBLE";
            case -17: return "INSTALL_FAILED_MISSING_FEATURE";
            case -18: return "INSTALL_FAILED_CONTAINER_ERROR";
            case -21: return "INSTALL_FAILED_VERIFICATION_TIMEOUT";
            case -22: return "INSTALL_FAILED_VERIFICATION_FAILURE";
            case -25: return "INSTALL_FAILED_VERSION_DOWNGRADE";
            case -100: return "INSTALL_PARSE_FAILED_NOT_APK";
            case -101: return "INSTALL_PARSE_FAILED_BAD_MANIFEST";
            case -102: return "INSTALL_PARSE_FAILED_UNEXPECTED_EXCEPTION";
            case -103: return "INSTALL_PARSE_FAILED_NO_CERTIFICATES";
            case -104: return "INSTALL_PARSE_FAILED_INCONSISTENT_CERTIFICATES";
            case -108: return "INSTALL_PARSE_FAILED_MANIFEST_MALFORMED";
            case -110: return "INSTALL_FAILED_INTERNAL_ERROR";
            case -111: return "INSTALL_FAILED_USER_RESTRICTED";
            case -112: return "INSTALL_FAILED_DUPLICATE_PERMISSION";
            case -113: return "INSTALL_FAILED_NO_MATCHING_ABIS";
            case -115: return "INSTALL_FAILED_ABORTED";
            case -117: return "INSTALL_FAILED_BAD_DEX_METADATA";
            default: return "código " + c;
        }
    }
}
