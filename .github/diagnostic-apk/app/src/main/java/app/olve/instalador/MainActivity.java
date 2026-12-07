package app.olve.instalador;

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

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/**
 * Instalador de diagnóstico do OLVE. Não tem nada do OLVE. Faz quatro coisas:
 *  1. abre a tela do Android que permite a este app instalar apps;
 *  2. instala um APK escolhido pelo usuário pela API de sessão do instalador do Android e mostra o código/mensagem EXATOS do resultado;
 *  3. confere o SHA-256 de um arquivo escolhido (lido duas vezes) contra o do release publicado;
 *  4. baixa o olve.apk do GitHub (HTTPS), confere o SHA-256 contra o publicado e só então instala.
 * Só fala com github.com / api.github.com, só para ler o release público do OLVE.
 */
public class MainActivity extends Activity {
    static final String TAG = "OLVEDIAG";
    static final int PICK_INSTALL = 1;
    static final int PICK_HASH = 2;
    static final String REPO = "suagracaloja-cmd/Produtividade";
    static final String RELEASE_API = "https://api.github.com/repos/" + REPO + "/releases/tags/olve-latest";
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
        title.setText("Instalador OLVE (diagnóstico)");
        root.addView(title);

        TextView device = new TextView(this);
        device.setText("Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ") · " + Build.MANUFACTURER + " " + Build.MODEL
                + " · ABIs: " + TextUtils.join(", ", Build.SUPPORTED_ABIS));
        root.addView(device);

        permView = new TextView(this);
        root.addView(permView);

        root.addView(button("1. Permitir que este app instale apps", new View.OnClickListener() {
            @Override public void onClick(View v) {
                startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
            }
        }));
        root.addView(button("2. Baixar o olve.apk do GitHub, conferir e instalar", new View.OnClickListener() {
            @Override public void onClick(View v) {
                new Thread(new Runnable() { @Override public void run() { baixarConferirInstalar(); } }).start();
            }
        }));
        root.addView(button("3. Escolher um olve.apk que já está no celular e instalar", new View.OnClickListener() {
            @Override public void onClick(View v) { pick(PICK_INSTALL); }
        }));
        root.addView(button("4. Conferir um arquivo (SHA-256)", new View.OnClickListener() {
            @Override public void onClick(View v) { pick(PICK_HASH); }
        }));

        logView = new TextView(this);
        logView.setTextIsSelectable(true);
        logView.setPadding(0, 32, 0, 0);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(logView);
        root.addView(scroll, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(root);

        refresh();

        // Só para o teste automático (CI): ações direto por parâmetro, sem o seletor de arquivos.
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
        final String hashPath = getIntent().getStringExtra("hash");
        if (hashPath != null) {
            new Thread(new Runnable() {
                @Override public void run() {
                    try {
                        File f = new File(hashPath);
                        conferirArquivo(new FileInputStream(f), new FileInputStream(f), f.getName(), f.length());
                    } catch (Throwable t) {
                        add("ERRO ao ler " + hashPath + ": " + t);
                    }
                }
            }).start();
        }
        if (getIntent().getBooleanExtra("baixar", false)) {
            new Thread(new Runnable() { @Override public void run() { baixarConferirInstalar(); } }).start();
        }
    }

    private Button button(String text, View.OnClickListener l) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setOnClickListener(l);
        return b;
    }

    private void pick(int code) {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("*/*");
        startActivityForResult(i, code);
    }

    @Override
    protected void onResume() {
        super.onResume();
        refresh();
    }

    @Override
    protected void onActivityResult(final int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if ((requestCode != PICK_INSTALL && requestCode != PICK_HASH) || resultCode != RESULT_OK || data == null || data.getData() == null) return;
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
                    if (requestCode == PICK_INSTALL) {
                        installStream(getContentResolver().openInputStream(uri), size, name);
                    } else {
                        conferirArquivo(getContentResolver().openInputStream(uri), getContentResolver().openInputStream(uri), name, size);
                    }
                } catch (Throwable t) {
                    add("ERRO ao ler o arquivo: " + t);
                }
            }
        }).start();
    }

    // ---------------------------------------------------------------- instalação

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
                Intent intent = new Intent(this, ResultReceiver.class).setAction("app.olve.instalador.RESULT");
                PendingIntent pending = PendingIntent.getBroadcast(this, id, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
                session.commit(pending.getIntentSender());
                add("Pedido de instalação enviado (sessão " + id + "). Se o Android mostrar uma tela de confirmação, toque em Instalar.");
            } finally { session.close(); }
        } catch (Throwable t) {
            add("ERRO ao instalar: " + t);
        }
    }

    // ---------------------------------------------------------------- conferência (SHA-256)

    static String sha256(InputStream in) throws Exception {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] buf = new byte[1 << 16];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
            return hex(md.digest());
        } finally { in.close(); }
    }

    static String hex(byte[] b) {
        StringBuilder sb = new StringBuilder();
        for (byte x : b) sb.append(String.format("%02x", x));
        return sb.toString();
    }

    /** Lê o arquivo duas vezes: se os dois SHA-256 diferirem, o armazenamento/leitura do aparelho é instável. */
    private void conferirArquivo(InputStream a, InputStream b, String name, long size) {
        try {
            add("Conferindo " + name + " (" + size + " bytes)...");
            String h1 = sha256(a);
            String h2 = sha256(b);
            add("SHA-256 (1ª leitura): " + h1 + "\nSHA-256 (2ª leitura): " + h2 + "\n" + (h1.equals(h2) ? "As duas leituras deram o mesmo resultado." : "ATENÇÃO: as duas leituras DIFEREM (leitura instável do aparelho)."));
            try {
                String[] exp = fetchExpected();
                add("Publicado no GitHub: " + exp[1] + " bytes, SHA-256 " + exp[2] + "\n"
                        + (h1.equals(exp[2]) ? "ESTE ARQUIVO É IDÊNTICO AO PUBLICADO." : "Este arquivo é DIFERENTE do publicado" + (String.valueOf(size).equals(exp[1]) ? " (mesmo tamanho, conteúdo diferente)." : " (tamanho diferente).")));
            } catch (Throwable t) {
                add("(Não consegui consultar o GitHub para comparar: " + t + ")");
            }
        } catch (Throwable t) {
            add("ERRO ao conferir: " + t);
        }
    }

    /** Devolve {url, tamanho, sha256} do olve.apk do release olve-latest (API pública do GitHub). */
    private String[] fetchExpected() throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(RELEASE_API).openConnection();
        c.setRequestProperty("User-Agent", "olve-instalador");
        c.setRequestProperty("Accept", "application/vnd.github+json");
        c.setConnectTimeout(20000);
        c.setReadTimeout(20000);
        try {
            if (c.getResponseCode() != 200) throw new Exception("GitHub respondeu HTTP " + c.getResponseCode());
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            InputStream in = c.getInputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
            JSONArray assets = new JSONObject(bo.toString("UTF-8")).getJSONArray("assets");
            for (int i = 0; i < assets.length(); i++) {
                JSONObject a = assets.getJSONObject(i);
                if ("olve.apk".equals(a.getString("name"))) {
                    String d = a.optString("digest", "");
                    if (!d.startsWith("sha256:")) throw new Exception("o release não informa o SHA-256");
                    return new String[]{a.getString("browser_download_url"), String.valueOf(a.getLong("size")), d.substring(7)};
                }
            }
            throw new Exception("olve.apk não está no release olve-latest");
        } finally { c.disconnect(); }
    }

    // ---------------------------------------------------------------- baixar + conferir + instalar

    private void baixarConferirInstalar() {
        try {
            add("Consultando o release publicado no GitHub...");
            String[] exp = fetchExpected();
            long size = Long.parseLong(exp[1]);
            String want = exp[2];
            add("Publicado: " + size + " bytes, SHA-256 " + want);
            File f = new File(getFilesDir(), "olve-baixado.apk");
            for (int tent = 1; tent <= 3; tent++) {
                long t0 = System.currentTimeMillis();
                add("Baixando (tentativa " + tent + " de 3)...");
                String got = download(exp[0], f);
                String again = sha256(new FileInputStream(f));
                add("Tentativa " + tent + ": " + f.length() + " bytes em " + ((System.currentTimeMillis() - t0) / 1000) + " s.\n"
                        + "SHA-256 durante o download: " + got + "\nSHA-256 relido do armazenamento: " + again);
                if (got.equals(want) && again.equals(want) && f.length() == size) {
                    add("Arquivo conferido: IDÊNTICO ao publicado. Enviando ao instalador do Android...");
                    installStream(new FileInputStream(f), f.length(), f.getName());
                    return;
                }
                add(got.equals(want) ? "O download chegou certo, mas a releitura do armazenamento NÃO bate (armazenamento do aparelho instável)." : "O que chegou pela rede NÃO é igual ao publicado.");
            }
            add("Não consegui uma cópia íntegra em 3 tentativas; não vou instalar um arquivo diferente do publicado.");
        } catch (Throwable t) {
            add("ERRO: " + t);
        }
    }

    /** Baixa para o arquivo e devolve o SHA-256 dos bytes que chegaram. */
    private String download(String url, File dest) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", "olve-instalador");
        c.setConnectTimeout(30000);
        c.setReadTimeout(60000);
        try {
            if (c.getResponseCode() != 200) throw new Exception("download: HTTP " + c.getResponseCode());
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            InputStream in = c.getInputStream();
            FileOutputStream out = new FileOutputStream(dest);
            try {
                byte[] buf = new byte[1 << 16];
                int n;
                long total = 0, nextLog = 10L << 20;
                while ((n = in.read(buf)) > 0) {
                    md.update(buf, 0, n);
                    out.write(buf, 0, n);
                    total += n;
                    if (total >= nextLog) { add("  ...baixados " + (total >> 20) + " MB"); nextLog += 10L << 20; }
                }
                out.getFD().sync();
            } finally { out.close(); in.close(); }
            return hex(md.digest());
        } finally { c.disconnect(); }
    }

    // ---------------------------------------------------------------- tela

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
