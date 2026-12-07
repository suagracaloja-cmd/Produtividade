package app.olve.teste;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.widget.TextView;

/** App mínimo só para testar se o celular aceita instalar APKs deste tipo (sem nada do OLVE). */
public class MainActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TextView t = new TextView(this);
        t.setPadding(48, 96, 48, 48);
        t.setTextSize(20);
        t.setText("Teste de instalação do OLVE\n\nSe você está vendo esta tela, o seu celular aceitou instalar este APK.\n\nAndroid " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n" + Build.MANUFACTURER + " " + Build.MODEL + "\nABIs: " + String.join(", ", Build.SUPPORTED_ABIS));
        setContentView(t);
    }
}
