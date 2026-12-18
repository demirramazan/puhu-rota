package com.puhu.rota;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import android.graphics.Bitmap;
import android.graphics.pdf.PdfRenderer;
import android.os.ParcelFileDescriptor;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.HashMap;
import java.util.Locale;

public class MainActivity extends Activity {
    // Uygulama dosyaları gerçek bir https adresinden sunulur; böylece YouTube gömülü oynatıcısı
    // (Referer ister) uygulamanın içinde çalışır.
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private int insetTop = 0, insetBottom = 0;
    private View fullView;
    private WebChromeClient.CustomViewCallback fullCb;
    private Plus plus;
    private Plus plus() { if (plus == null) plus = new Plus(this, this::callJs); return plus; }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#F2F1EC"));
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setSafeBrowsingEnabled(true);
        s.setSupportMultipleWindows(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) { pushInsets(); }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
                if (path.contains("..")) return notFound();
                if (path.startsWith("/pdfcache/")) {
                    // Okul kitapçığının telefonda oluşturulmuş sayfa görüntüleri
                    // Sayfa daha önce çizilmediyse şimdi çiz (uzun kitaplar için gerektiğinde çizim)
                    try {
                        String rel = path.substring("/pdfcache/".length());
                        File f = new File(new File(getCacheDir(), "pdf"), rel);
                        if (!f.exists()) {
                            String[] parts = rel.split("/");
                            if (parts.length == 2 && parts[1].endsWith(".jpg")) renderPage(parts[0], Integer.parseInt(parts[1].replace(".jpg", "")), f);
                        }
                        return new WebResourceResponse("image/jpeg", null, new FileInputStream(f));
                    } catch (Exception e) {
                        return notFound();
                    }
                }
                try {
                    InputStream in = getAssets().open("www" + path);
                    WebResourceResponse r = new WebResourceResponse(mime(path), "utf-8", in);
                    HashMap<String, String> hd = new HashMap<>();
                    hd.put("Cache-Control", "no-cache");
                    r.setResponseHeaders(hd);
                    return r;
                } catch (IOException e) {
                    return notFound();
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if (!req.isForMainFrame()) return false; // gömülü video çerçevesi içinde kal
                String host = u.getHost() == null ? "" : u.getHost();
                if (host.contains("youtube.com") || host.contains("youtu.be") || host.contains("google.com")) {
                    Toast.makeText(MainActivity.this, "Videolar uygulamanın içinde oynatılır 🦉", Toast.LENGTH_SHORT).show();
                    return true; // YouTube uygulamasına/sitesine gitme
                }
                openExternal(u.toString()); // okul PDF'leri vb. (yalnızca izinli https adresleri)
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                // WebView'in çizim süreci çökerse uygulamayı kapatmadan yeniden başlat
                if (web == view) { ((ViewGroup) view.getParent()).removeView(view); view.destroy(); web = null; }
                recreate();
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fullView != null) { callback.onCustomViewHidden(); return; }
                fullView = view; fullCb = callback;
                ((FrameLayout) getWindow().getDecorView()).addView(view,
                        new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                view.setBackgroundColor(Color.BLACK);
                setSystemBars(false);
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
            }

            @Override
            public void onHideCustomView() { exitFullscreen(); }
        });

        web.addJavascriptInterface(new Bridge(), "Android");

        // Android 15+ uygulamayı kenardan kenara çizer: durum çubuğu ve gezinme çubuğu boşluklarını sayfaya bildir.
        if (Build.VERSION.SDK_INT >= 35) {
            web.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                float d = getResources().getDisplayMetrics().density;
                // Kenardan kenara modda adjustResize çalışmaz: klavye açılınca WebView'i klavyenin üstüne kadar küçült
                int ime = insets.getInsets(WindowInsets.Type.ime()).bottom;
                android.view.View root = (android.view.View) v.getParent();
                if (root != null && root.getPaddingBottom() != ime) root.setPadding(0, 0, 0, ime);
                insetTop = Math.round(b.top / d);
                insetBottom = ime > 0 ? 0 : Math.round(b.bottom / d);
                pushInsets();
                return insets;
            });
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsAppearance(WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                        WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
        }

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        prefs = getSharedPreferences("puhurota", MODE_PRIVATE);
        speechRate = prefs.getFloat("rate", 0.95f);
        // Türkçe sesi en doğal olan Google motorunu tercih et; yoksa cihazın varsayılan motoru
        initTts(isInstalled(GOOGLE_TTS) ? GOOGLE_TTS : null);

        pendingOpen = getIntent() != null ? getIntent().getStringExtra(RotaWidget.EXTRA_OPEN) : null;
        web.loadUrl(START);
    }

    // ---------- Eski Android sürümleri (yalnızca SDK kontrolünün "else" kolunda çağrılır) ----------
    /** Android 11 ve öncesi: VibratorManager yok. */
    @SuppressWarnings("deprecation")
    private android.os.Vibrator legacyVibrator() { return (android.os.Vibrator) getSystemService(VIBRATOR_SERVICE); }

    /** Android 10 ve öncesi: gezinme çubuğu rengi doğrudan verilir. */
    @SuppressWarnings("deprecation")
    private void legacyNavBarColor(int color) { getWindow().setNavigationBarColor(color); }

    // ---------- Ana ekran widget'ı ----------
    private volatile String pendingOpen;

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String t = intent != null ? intent.getStringExtra(RotaWidget.EXTRA_OPEN) : null;
        if (t != null && t.matches("[a-z]{1,20}")) callJs("window.onOpenTarget&&onOpenTarget('" + t + "')");
    }

    // ---------- Sesli okuma ----------
    private static final String GOOGLE_TTS = "com.google.android.tts";
    private static final int REQ_SPEECH = 77;
    private android.content.SharedPreferences prefs;
    private float speechRate = 0.95f;

    private boolean isInstalled(String pkg) {
        try { getPackageManager().getPackageInfo(pkg, 0); return true; } catch (Exception e) { return false; }
    }

    private void initTts(final String engine) {
        TextToSpeech.OnInitListener l = status -> {
            if (tts == null) return;
            int r = status == TextToSpeech.SUCCESS ? tts.setLanguage(Locale.forLanguageTag("tr-TR")) : TextToSpeech.LANG_NOT_SUPPORTED;
            ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            if (!ttsReady && engine != null) { tts.shutdown(); tts = null; initTts(null); return; }
            if (ttsReady) { tts.setSpeechRate(speechRate); tts.setPitch(1.0f); pickVoice(prefs.getString("voice", "")); listenTts(); }
        };
        tts = engine == null ? new TextToSpeech(this, l) : new TextToSpeech(this, l, engine);
    }

    /** Konuşmanın başladığını / bittiğini web tarafına bildirir ("Puhu Anlatıyor" ekranı buna göre ilerler). */
    private volatile String lastUtt = "";
    private final java.util.Map<String, Integer> uttOff = new java.util.concurrent.ConcurrentHashMap<>();
    private volatile int uttTotal = 1;
    private volatile int uttGen = 0;
    private volatile String lastText = null, lastLang = "tr";
    private volatile boolean retried = false;
    /** İnternetli ses hata verdiyse bir süre telefondaki (internetsiz) ses kullanılır. */
    private volatile long offlineUntil = 0;
    private void listenTts() {
        if (tts == null) return;
        tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
            // Okunan kelime: tahtadaki yazı sözle aynı anda ilerlesin diye konum (0-1) bildirilir
            @Override public void onRangeStart(String id, int start, int end, int frame) {
                Integer o = id == null ? null : uttOff.get(id);
                if (o != null) callJs("window.onTtsProgress&&onTtsProgress(" + Math.min(1f, (o + start) / (float) uttTotal) + ")");
            }
            @Override public void onStart(String id) { if (id != null && id.equals("g" + uttGen + "p1")) callJs("window.onTtsState&&onTtsState('start')"); }
            @Override public void onDone(String id) { if (id != null && id.equals(lastUtt)) callJs("window.onTtsState&&onTtsState('done')"); }
            // Soyut olduğu için yazılmak zorunda; yeni Android sürümleri aşağıdaki onError(id, code)'u çağırır
            @SuppressWarnings("deprecation") @Override public void onError(String id) { onError(id, TextToSpeech.ERROR); }
            @Override public void onError(String id, int code) {
                if (id == null || !id.startsWith("g" + uttGen + "p")) return; // eski okumaya ait
                // İnternetli ses takılırsa (bağlantı zayıf) telefondaki sese geçip aynı cümleyi bir kez daha oku
                boolean net = false;
                try { net = tts.getVoice() != null && tts.getVoice().isNetworkConnectionRequired(); } catch (Exception ignored) { }
                if ((net || code == TextToSpeech.ERROR_NETWORK || code == TextToSpeech.ERROR_NETWORK_TIMEOUT) && !retried && lastText != null) {
                    offlineUntil = System.currentTimeMillis() + 10 * 60 * 1000;
                    final String t = lastText, l = lastLang;
                    runOnUiThread(() -> { if (!"en".equals(l)) pickVoice(prefs.getString("voice", "")); speakChunks(t, l, true); });
                    return;
                }
                callJs("window.onTtsState&&onTtsState('done')");
            }
            @Override public void onStop(String id, boolean interrupted) { if (id != null && id.equals(lastUtt)) callJs("window.onTtsState&&onTtsState('stop')"); }
        });
    }

    /**
     * Kayıtlı ses varsa onu, yoksa cihazdaki en kaliteli Türkçe sesi seçer. İnternet varken Google'ın
     * internetli (daha doğal, akıcı) sesi, yokken telefondaki internetsiz ses tercih edilir.
     */
    private void pickVoice(String wanted) {
        try {
            boolean online = isOnline() && System.currentTimeMillis() > offlineUntil;
            android.speech.tts.Voice best = null; int bestScore = Integer.MIN_VALUE;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                if (!"tr".equals(v.getLocale().getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                if (v.getName().equals(wanted) && (online || !v.isNetworkConnectionRequired())) { best = v; break; }
                int s = v.getQuality() + (v.isNetworkConnectionRequired() ? (online ? 60 : -1000) : 0);
                if (s > bestScore) { bestScore = s; best = v; }
            }
            if (best != null && (tts.getVoice() == null || !best.getName().equals(tts.getVoice().getName()))) tts.setVoice(best);
        } catch (Exception ignored) { }
    }

    private boolean isOnline() {
        try {
            android.net.ConnectivityManager cm = (android.net.ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            android.net.NetworkCapabilities c = cm == null ? null : cm.getNetworkCapabilities(cm.getActiveNetwork());
            return c != null && c.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_VALIDATED);
        } catch (Exception e) { return false; }
    }

    private String voicesJson() {
        org.json.JSONArray a = new org.json.JSONArray();
        try {
            String cur = tts.getVoice() != null ? tts.getVoice().getName() : "";
            int i = 0;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                if (!"tr".equals(v.getLocale().getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                org.json.JSONObject o = new org.json.JSONObject();
                o.put("n", v.getName()); o.put("q", v.getQuality()); o.put("net", v.isNetworkConnectionRequired()); o.put("on", v.getName().equals(cur));
                a.put(o); if (++i >= 12) break;
            }
        } catch (Exception ignored) { }
        return a.toString();
    }

    /** Uzun metinleri cümle sınırlarından bölerek sıraya ekler (TTS motorlarının uzunluk sınırı vardır). */
    /** İngilizce metinler için İngiliz aksanlı (en-GB) sesi seçer; yoksa herhangi bir İngilizce ses kullanılır. */
    private void pickEnglishVoice() {
        try {
            tts.setLanguage(Locale.UK);
            boolean online = isOnline() && System.currentTimeMillis() > offlineUntil;
            android.speech.tts.Voice best = null; int bestScore = Integer.MIN_VALUE;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                Locale l = v.getLocale();
                if (!"en".equals(l.getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                int s = v.getQuality() + ("GB".equals(l.getCountry()) ? 1000 : 0) + (v.isNetworkConnectionRequired() ? (online ? 60 : -5000) : 0);
                if (s > bestScore) { bestScore = s; best = v; }
            }
            if (best != null) tts.setVoice(best);
        } catch (Exception ignored) { }
    }

    private boolean englishMode = false;

    private void speakChunks(String text) { speakChunks(text, "tr"); }

    private void speakChunks(String text, String lang) { speakChunks(text, lang, false); }

    private synchronized void speakChunks(String text, String lang, boolean retry) {
        if (tts == null || text == null) return;
        String[] parts = text.split("(?<=[.!?…:;])\\s+");
        StringBuilder buf = new StringBuilder(); int n = 0;
        // Her okuma yeni bir "nesil" alır: eski okumadan geç gelen bitti/hata bildirimleri yok sayılır
        String g = "g" + (++uttGen) + "p";
        lastText = text; lastLang = lang; retried = retry;
        tts.stop();
        if ("en".equals(lang)) { pickEnglishVoice(); englishMode = true; }
        else if (englishMode) {
            // İngilizce okumadan sonra Türkçe sese geri dön
            englishMode = false; tts.setLanguage(Locale.forLanguageTag("tr-TR")); pickVoice(prefs.getString("voice", ""));
        }
        // Ses "Otomatik" ise internet durumuna göre en doğal sesi yeniden seç (internet gidip gelebilir)
        else if (prefs.getString("voice", "").isEmpty()) pickVoice("");
        // Parçalar uzun tutulur: her parça arasında küçük bir duraklama olduğundan az parça = daha akıcı okuma
        int max = Math.min(TextToSpeech.getMaxSpeechInputLength() - 100, 900);
        // Her parçanın metindeki başlangıcı tutulur: okunan kelimenin konumu web tarafına oran olarak bildirilir
        uttOff.clear(); uttTotal = Math.max(1, text.length());
        int bufOff = 0;
        for (String p : parts) {
            if (buf.length() + p.length() > max && buf.length() > 0) {
                String id = g + (n + 1); uttOff.put(id, bufOff); lastUtt = id;
                tts.speak(buf.toString(), n++ == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, null, id);
                bufOff += buf.length(); buf.setLength(0);
            }
            buf.append(p).append(' ');
        }
        if (buf.length() > 0) { String id = g + (n + 1); uttOff.put(id, bufOff); lastUtt = id; tts.speak(buf.toString(), n == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, null, id); }
    }

    // ---------- Sesli soru (konuşmayı yazıya çevirme) ----------
    private boolean canListen() {
        Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        return i.resolveActivity(getPackageManager()) != null || android.speech.SpeechRecognizer.isRecognitionAvailable(this);
    }

    private void startListening() {
        if (tts != null) tts.stop();
        Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "tr-TR");
        i.putExtra(android.speech.RecognizerIntent.EXTRA_PROMPT, "Puhu'ya sorunu söyle 🦉");
        i.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        try {
            startActivityForResult(i, REQ_SPEECH);
        } catch (Exception e) {
            callJs("window.onSpeechError&&onSpeechError('yok')");
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQ_SPEECH) return;
        java.util.ArrayList<String> r = data == null ? null : data.getStringArrayListExtra(android.speech.RecognizerIntent.EXTRA_RESULTS);
        if (resultCode == RESULT_OK && r != null && !r.isEmpty()) callJs("window.onSpeech&&onSpeech(" + org.json.JSONObject.quote(r.get(0)) + ")");
        else callJs("window.onSpeechError&&onSpeechError('iptal')");
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), null);
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    @SuppressWarnings("deprecation")
    private void setSystemBars(boolean show) {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            if (show) c.show(WindowInsets.Type.systemBars());
            else {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(show ? 0 :
                    View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    private void exitFullscreen() {
        if (fullView == null) return;
        ((FrameLayout) getWindow().getDecorView()).removeView(fullView);
        fullView = null;
        if (fullCb != null) { fullCb.onCustomViewHidden(); fullCb = null; }
        setSystemBars(true);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
    }

    private void pushInsets() {
        if (web == null) return;
        final String js = "document.documentElement.style.setProperty('--sat','" + insetTop + "px');"
                + "document.documentElement.style.setProperty('--sab','" + insetBottom + "px');";
        web.post(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    private void handleBack() {
        if (fullView != null) { exitFullscreen(); return; }
        web.evaluateJavascript("(window.appBack && window.appBack()) ? 'y' : 'n'", v -> {
            if (v == null || !v.contains("y")) finish();
        });
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        handleBack();
    }

    // ---------- Güvenlik: yalnızca bilinen eğitim sitelerine izin ver ----------
    private static final long MAX_PDF_BYTES = 160L * 1024 * 1024;

    /** Kitapçık/kitap indirilebilecek adresler: MEB, EBA ve okul siteleri (yalnızca https). */
    static boolean isPdfHostAllowed(String url) {
        try {
            Uri u = Uri.parse(url);
            if (!"https".equals(u.getScheme()) || u.getHost() == null) return false;
            String h = u.getHost().toLowerCase(Locale.ROOT);
            return h.equals("meb.gov.tr") || h.endsWith(".meb.gov.tr") || h.endsWith(".meb.k12.tr") || h.equals("eba.gov.tr") || h.endsWith(".eba.gov.tr");
        } catch (Exception e) { return false; }
    }

    /** Uygulama dışında açılabilecek adresler: yalnızca MEB/EBA kitapçıkları.
     *  YouTube bilerek yok: videolar yalnızca uygulama içinde oynar, öğrenci YouTube'a (öneriler, yorumlar) çıkmaz. */
    static boolean isExternalAllowed(String url) {
        return isPdfHostAllowed(url);
    }

    // ---------- Titreşim (doğru/yanlış geri bildirimi) ----------
    /** "18" gibi tek süre ya da "30,40,30" gibi titreşim-ara-titreşim deseni (ms). */
    private void vibrateMs(String spec) {
        try {
            String[] p = spec.split(",");
            long[] pattern = new long[p.length + 1];
            pattern[0] = 0;
            for (int i = 0; i < p.length; i++) pattern[i + 1] = Math.max(0, Math.min(400, Long.parseLong(p[i].trim())));
            android.os.Vibrator v;
            if (Build.VERSION.SDK_INT >= 31) {
                android.os.VibratorManager vm = (android.os.VibratorManager) getSystemService(VIBRATOR_MANAGER_SERVICE);
                v = vm == null ? null : vm.getDefaultVibrator();
            } else {
                v = legacyVibrator();
            }
            if (v == null || !v.hasVibrator()) return;
            v.vibrate(android.os.VibrationEffect.createWaveform(pattern, -1));
        } catch (Exception ignored) { }
    }

    private void openExternal(String url) {
        if (!isExternalAllowed(url)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (Exception e) {
            Toast.makeText(this, "Bağlantı açılamadı", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onPause() {
        // Ekran kapanınca / uygulamadan çıkınca sayfaya haber ver: "Puhu Anlatıyor" kaldığı yerde duraklasın
        if (web != null) web.evaluateJavascript("window.onAppState&&onAppState('hide')", null);
        lastUtt = ""; uttGen++;
        if (tts != null) tts.stop();
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) { web.onResume(); web.evaluateJavascript("window.onAppState&&onAppState('show')", null); }
        // Sayfa ilk kontrolü başlattıysa, uygulamaya her dönüşte indirilmiş güncelleme var mı bak
        if (updates != null) checkForUpdate();
    }

    // ---------- Uygulama içi güncelleme (Google Play) ----------
    // Yeni sürüm varsa Play'in güncelleme penceresi açılır (en fazla 2 günde bir sorar); kabul edilirse
    // güncelleme arka planda iner, uygulama kullanılmaya devam eder. İndirme bitince sayfaya haber verilir,
    // sayfa uygun bir anda (ana ekranda) "yeniden başlat" önerir. Play'den kurulmamışsa hiçbir şey olmaz.
    private static final int REQ_UPDATE = 78;
    private static final long UPDATE_ASK_EVERY = 2L * 24 * 60 * 60 * 1000;
    private com.google.android.play.core.appupdate.AppUpdateManager updates;
    private final com.google.android.play.core.install.InstallStateUpdatedListener updateListener = s -> {
        if (s.installStatus() == com.google.android.play.core.install.model.InstallStatus.DOWNLOADED)
            callJs("window.onUpdateReady&&onUpdateReady()");
    };

    private void checkForUpdate() {
        try {
            if (updates == null) {
                updates = com.google.android.play.core.appupdate.AppUpdateManagerFactory.create(this);
                updates.registerListener(updateListener);
            }
            updates.getAppUpdateInfo().addOnSuccessListener(info -> {
                if (info.installStatus() == com.google.android.play.core.install.model.InstallStatus.DOWNLOADED) {
                    callJs("window.onUpdateReady&&onUpdateReady()");
                    return;
                }
                int flexible = com.google.android.play.core.install.model.AppUpdateType.FLEXIBLE;
                if (info.updateAvailability() != com.google.android.play.core.install.model.UpdateAvailability.UPDATE_AVAILABLE
                        || !info.isUpdateTypeAllowed(flexible)) return;
                long now = System.currentTimeMillis();
                if (now - prefs.getLong("updateAsked", 0) < UPDATE_ASK_EVERY) return;
                prefs.edit().putLong("updateAsked", now).apply();
                try {
                    updates.startUpdateFlowForResult(info, this,
                            com.google.android.play.core.appupdate.AppUpdateOptions.newBuilder(flexible).build(), REQ_UPDATE);
                } catch (Exception ignored) { }
            });
        } catch (Exception ignored) { }
    }

    @Override
    protected void onDestroy() {
        if (plus != null) plus.end();
        if (updates != null) updates.unregisterListener(updateListener);
        if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
        synchronized (renderLock) { closeRenderer(); }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    private void callJs(final String js) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    // --- Gerektiğinde sayfa çizimi: açık PdfRenderer'ı tek tek kullan (thread güvenliği için kilitli)
    private final Object renderLock = new Object();
    private String openId = null;
    private ParcelFileDescriptor openFd = null;
    private PdfRenderer openRenderer = null;

    private void renderPage(String id, int pageNo, File outFile) throws IOException {
        if (!id.matches("[a-zA-Z0-9_-]{1,80}")) throw new IOException("id");
        synchronized (renderLock) {
            if (outFile.exists()) return;
            File pdf = new File(new File(new File(getCacheDir(), "pdf"), id), "doc.pdf");
            if (!pdf.exists()) throw new IOException("pdf yok");
            if (!id.equals(openId)) {
                closeRenderer();
                openFd = ParcelFileDescriptor.open(pdf, ParcelFileDescriptor.MODE_READ_ONLY);
                openRenderer = new PdfRenderer(openFd);
                openId = id;
            }
            int i = pageNo - 1;
            if (i < 0 || i >= openRenderer.getPageCount()) throw new IOException("sayfa");
            try (PdfRenderer.Page p = openRenderer.openPage(i)) {
                int w = 1800; // büyütünce de net okunsun
                int h = Math.max(1, Math.round((float) p.getHeight() / p.getWidth() * w));
                Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                b.eraseColor(Color.WHITE);
                p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                File tmp = new File(outFile.getPath() + ".tmp");
                try (FileOutputStream o = new FileOutputStream(tmp)) {
                    b.compress(Bitmap.CompressFormat.JPEG, 82, o);
                }
                b.recycle();
                //noinspection ResultOfMethodCallIgnored
                tmp.renameTo(outFile);
            }
        }
    }

    private void closeRenderer() {
        try { if (openRenderer != null) openRenderer.close(); } catch (Exception ignored) { }
        try { if (openFd != null) openFd.close(); } catch (Exception ignored) { }
        openRenderer = null; openFd = null; openId = null;
    }

    // PDF'i indirir, sayfa sayısını ve sayfa oranını bildirir. Sayfalar açıldıkça çizilir.
    private void renderPdf(final String id, final String url) {
        File dir = new File(new File(getCacheDir(), "pdf"), id);
        File countFile = new File(dir, "count.txt");
        File pdf = new File(dir, "doc.pdf");
        try {
            if (countFile.exists() && (pdf.exists() || new File(dir, "1.jpg").exists())) {
                String[] v = new String(Files.readAllBytes(countFile.toPath()), StandardCharsets.UTF_8).trim().split(",");
                callJs("window.onPdfReady&&onPdfReady('" + id + "'," + v[0] + "," + (v.length > 1 ? v[1] : "1414") + ")");
                return;
            }
            if (!dir.exists() && !dir.mkdirs()) throw new IOException("klasör");
            File part = new File(dir, "doc.pdf.part");

            HttpURLConnection c = (HttpURLConnection) java.net.URI.create(url).toURL().openConnection();
            c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android) PuhuRota/1.0");
            c.setConnectTimeout(20000);
            c.setReadTimeout(60000);
            c.setInstanceFollowRedirects(true);
            int code = c.getResponseCode();
            if (code != 200) throw new IOException("HTTP " + code);
            // Yönlendirme sonrası adres de izinli olmalı
            if (!isPdfHostAllowed(c.getURL().toString())) throw new IOException("izinsiz adres");
            long total = c.getContentLengthLong(), got = 0;
            if (total > MAX_PDF_BYTES) throw new IOException("dosya çok büyük");
            int lastPct = -1;
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(part)) {
                byte[] buf = new byte[64 * 1024];
                int r;
                while ((r = in.read(buf)) > 0) {
                    out.write(buf, 0, r);
                    got += r;
                    if (got > MAX_PDF_BYTES) throw new IOException("dosya çok büyük");
                    int pct = total > 0 ? (int) (got * 100 / total) : -1;
                    if (pct != lastPct && pct % 5 == 0) {
                        lastPct = pct;
                        callJs("window.onPdfProgress&&onPdfProgress('" + id + "','indir'," + pct + ")");
                    }
                }
            } finally {
                c.disconnect();
            }

            //noinspection ResultOfMethodCallIgnored
            pdf.delete();
            if (!part.renameTo(pdf)) throw new IOException("taşıma");
            int n, ratio;
            synchronized (renderLock) {
                if (id.equals(openId)) closeRenderer();
                try (ParcelFileDescriptor fd = ParcelFileDescriptor.open(pdf, ParcelFileDescriptor.MODE_READ_ONLY);
                     PdfRenderer renderer = new PdfRenderer(fd)) {
                    n = renderer.getPageCount();
                    try (PdfRenderer.Page p = renderer.openPage(0)) {
                        ratio = Math.round((float) p.getHeight() / p.getWidth() * 1000);
                    }
                }
            }
            Files.write(countFile.toPath(), (n + "," + ratio).getBytes(StandardCharsets.UTF_8));
            callJs("window.onPdfReady&&onPdfReady('" + id + "'," + n + "," + ratio + ")");
        } catch (Throwable e) {
            callJs("window.onPdfError&&onPdfError('" + id + "')");
        }
    }

    public class Bridge {
        @JavascriptInterface
        public void checkUpdate() {
            runOnUiThread(MainActivity.this::checkForUpdate);
        }

        @JavascriptInterface
        public void completeUpdate() {
            // İndirilen güncellemeyi kurar ve uygulamayı yeniden başlatır (kayıtlar silinmez)
            runOnUiThread(() -> { if (updates != null) updates.completeUpdate(); });
        }

        @JavascriptInterface
        public void preparePdf(String id, String url) {
            if (id == null || !id.matches("[a-zA-Z0-9_-]{1,80}") || url == null || !isPdfHostAllowed(url)) {
                callJs("window.onPdfError&&onPdfError('" + (id == null ? "" : id.replaceAll("[^a-zA-Z0-9_-]", "")) + "')");
                return;
            }
            new Thread(() -> renderPdf(id, url)).start();
        }

        @JavascriptInterface
        public boolean canRenderPdf() {
            return true;
        }

        @JavascriptInterface
        public void speak(String text) {
            speakChunks(text);
        }

        @JavascriptInterface
        public void speakLang(String text, String lang) {
            speakChunks(text, lang);
        }

        @JavascriptInterface
        public void setRate(String rate) {
            try {
                float r = Math.max(0.6f, Math.min(1.4f, Float.parseFloat(rate)));
                speechRate = r; prefs.edit().putFloat("rate", r).apply();
                if (tts != null) tts.setSpeechRate(r);
            } catch (Exception ignored) { }
        }

        @JavascriptInterface
        public String voices() {
            return tts == null ? "[]" : voicesJson();
        }

        @JavascriptInterface
        public void setVoice(String name) {
            if (name == null) return;
            prefs.edit().putString("voice", name).apply();
            if (tts != null) pickVoice(name);
        }

        @JavascriptInterface
        public boolean canListen() {
            return MainActivity.this.canListen();
        }

        @JavascriptInterface
        public void listen() {
            runOnUiThread(MainActivity.this::startListening);
        }

        @JavascriptInterface
        public void stop() {
            lastUtt = ""; uttGen++;
            if (tts != null) tts.stop();
        }

        /** Ders anlatılırken ekran kendiliğinden kapanmasın (video izler gibi). */
        @JavascriptInterface
        public void keepAwake(final boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        // ---------- Puhu Rota Plus (Google Play Billing, bkz. Plus.java) ----------
        @JavascriptInterface
        public void plusConnect() { runOnUiThread(() -> plus().connect()); }

        @JavascriptInterface
        public void plusBuy() { runOnUiThread(() -> plus().buy()); }

        @JavascriptInterface
        public void plusRestore() { runOnUiThread(() -> plus().restore()); }

        /** Debug derlemede web tarafı "Geliştirici testi" kartını gösterir; mağaza sürümünde false. */
        @JavascriptInterface
        public boolean isDebug() { return (getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0; }

        @JavascriptInterface
        public boolean ttsOk() {
            return ttsReady;
        }

        @JavascriptInterface
        public void vibrate(String ms) {
            if (ms != null && ms.matches("[0-9, ]{1,40}")) vibrateMs(ms);
        }

        /** Tema değişince pencere zemini ve sistem çubuğu simgelerini uyumlu yap (light | sepia | dark). */
        @JavascriptInterface
        public void setTheme(String theme) {
            final boolean dark = "dark".equals(theme);
            final int bg = Color.parseColor(dark ? "#17162B" : "sepia".equals(theme) ? "#F3EBD9" : "#F2F1EC");
            runOnUiThread(() -> {
                if (web != null) web.setBackgroundColor(bg);
                getWindow().getDecorView().setBackgroundColor(bg);
                if (Build.VERSION.SDK_INT >= 30) {
                    WindowInsetsController c = getWindow().getInsetsController();
                    if (c != null) c.setSystemBarsAppearance(dark ? 0 : WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                            WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
                } else {
                    legacyNavBarColor(bg);
                }
            });
        }

        /** Challenge sonucunu WhatsApp ya da başka bir uygulamayla paylaş (Android paylaş menüsü). */
        @JavascriptInterface
        public void shareText(String text) {
            if (text == null || text.isEmpty() || text.length() > 2000) return;
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, "Sonucunu paylaş"));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Paylaşım açılamadı", Toast.LENGTH_SHORT).show();
                }
            });
        }

        /** Ana ekran widget'ının verisi (www/js/widget.js gönderir). */
        @JavascriptInterface
        public void widgetUpdate(String json) {
            if (json == null || json.length() > 4000) return;
            getSharedPreferences(RotaWidget.PREFS, MODE_PRIVATE).edit().putString("data", json).apply();
            RotaWidget.refresh(getApplicationContext());
        }

        /** Widget'a dokunularak açıldıysa hangi ekran açılacak ("challenge", "home"); bir kez okunur. */
        @JavascriptInterface
        public String takeOpen() {
            String t = pendingOpen; pendingOpen = null;
            return t == null ? "" : t;
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && isExternalAllowed(url)) runOnUiThread(() -> openExternal(url));
        }
    }
}
