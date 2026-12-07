package app.olve.diagnostico;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.text.TextUtils;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * Instalador de diagnóstico: instala um APK escolhido pelo usuário usando a mesma API de sessão do instalador do Android
 * (PackageInstaller) e mostra o código e a mensagem EXATOS que o sistema devolve, em vez do aviso genérico
 * "o pacote parece ser inválido". Não tem nada do OLVE e não envia nada para a internet (nem pede essa permissão).
 */
public class MainActivity extends Activity {
    static final String TAG = "OLVEDIAG";
    static final int PICK = 1;
    static final StringBuilder LOG = new StringBuilder();
    static MainActivity current;

    private TextView logView;
    private TextView permView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        current = this;
        getExternalFilesDir(null); // cria a pasta do app (usada só pelo teste automático)

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(32, 64, 32, 32);

        TextView title = new TextView(this);
        title.setTextSize(20);
        title.setText("Diagnóstico de instalação do OLVE");
        root.addView(title);

        TextView device = new TextView(this);
        device.setText("Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ") · " + Build.MANUFACTURER + " " + Build.MODEL
                + " · ABIs: " + TextUtils.join(", ", Build.SUPPORTED_ABIS));
        root.addView(device);

        permView = new TextView(this);
        root.addView(permView);

        Button b1 = new Button(this);
        b1.setText("1. Permitir que este app instale apps");
        b1.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
            }
        });
        root.addView(b1);

        Button b2 = new Button(this);
        b2.setText("2. Escolher o olve.apk e instalar");
        b2.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                startActivityForResult(i, PICK);
            }
        });
        root.addView(b2);

        logView = new TextView(this);
        logView.setTextIsSelectable(true);
        logView.setPadding(0, 32, 0, 0);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(logView);
        root.addView(scroll, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(root);

        refresh();

        // Só para o teste automático (CI): instala direto de um caminho em vez de abrir o seletor de arquivos.
        final String path = getIntent().getStringExtra("apk");
        if (path != null) {
            new Thread(new Runnable() {
                @Override public void run() {
                    try {
                        File f = new File(path);
                        installStream(new FileInputStream(f), f.length(), f.getName());
                    } catch (Throwable t) {
                        add("ERRO ao ler " + path + ": " + t);
                    }
                }
            }).start();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        refresh();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != PICK || resultCode != RESULT_OK || data == null || data.getData() == null) return;
        final Uri uri = data.getData();
        new Thread(new Runnable() {
            @Override public void run() {
                try {
                    long size = -1;
                    String name = "(arquivo)";
                    Cursor c = getContentResolver().query(uri, null, null, null, null);
                    if (c != null) {
                        try {
                            if (c.moveToFirst()) {
                                int ni = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                                int si = c.getColumnIndex(OpenableColumns.SIZE);
                                if (ni >= 0) name = c.getString(ni);
                                if (si >= 0 && !c.isNull(si)) size = c.getLong(si);
                            }
                        } finally { c.close(); }
                    }
                    installStream(getContentResolver().openInputStream(uri), size, name);
                } catch (Throwable t) {
                    add("ERRO ao ler o arquivo: " + t);
                }
            }
        }).start();
    }

    private void installStream(InputStream in, long size, String name) {
        try {
            add("Arquivo: " + name + " (" + size + " bytes). Enviando ao instalador do Android...");
            PackageInstaller pi = getPackageManager().getPackageInstaller();
            PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            if (size > 0) params.setSize(size);
            int id = pi.createSession(params);
            PackageInstaller.Session session = pi.openSession(id);
            try {
                OutputStream out = session.openWrite("base.apk", 0, size > 0 ? size : -1);
                try {
                    byte[] buf = new byte[1 << 16];
                    int n;
                    long total = 0;
                    while ((n = in.read(buf)) > 0) { out.write(buf, 0, n); total += n; }
                    session.fsync(out);
                    add("Copiados " + total + " bytes.");
                } finally { out.close(); in.close(); }
                Intent intent = new Intent(this, ResultReceiver.class).setAction("app.olve.diagnostico.RESULT");
                PendingIntent pending = PendingIntent.getBroadcast(this, id, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
                session.commit(pending.getIntentSender());
                add("Pedido de instalação enviado (sessão " + id + "). Se o Android mostrar uma tela de confirmação, toque em Instalar.");
            } finally { session.close(); }
        } catch (Throwable t) {
            add("ERRO ao instalar: " + t);
        }
    }

    private void refresh() {
        boolean ok = Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls();
        permView.setText(ok ? "Permissão para instalar: SIM" : "Permissão para instalar: NÃO (toque em 1 e ative)");
        logView.setText(LOG.toString());
    }

    static void add(final String line) {
        Log.i(TAG, line);
        synchronized (LOG) { LOG.append(line).append("\n\n"); }
        final MainActivity a = current;
        if (a != null) a.runOnUiThread(new Runnable() { @Override public void run() { a.refresh(); } });
    }
}
