package com.puhu.rota;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

/**
 * Ana ekran widget'ı: seri, LGS'ye kalan gün, Günün Challenge'ı, bugünün görevleri ve tekrar zamanı gelen konu.
 * Veriyi uygulama gönderir (Bridge.widgetUpdate → SharedPreferences); widget gün değişince kendi hesaplar
 * (dünün challenge'ı "hazır", görevler 0/3 olur). Dokununca uygulama ilgili ekranda açılır.
 */
public class RotaWidget extends AppWidgetProvider {
    static final String PREFS = "puhurota_widget";
    static final String EXTRA_OPEN = "open";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) mgr.updateAppWidget(id, build(ctx));
    }

    /** Uygulamadan yeni veri gelince bütün widget'ları yenile. */
    static void refresh(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, RotaWidget.class));
        if (ids == null || ids.length == 0) return;
        RemoteViews v = build(ctx);
        for (int id : ids) mgr.updateAppWidget(id, v);
    }

    private static String today() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }

    private static long daysBetween(String a, String b) {
        try {
            SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
            return Math.round((f.parse(b).getTime() - f.parse(a).getTime()) / (double) TimeUnit.DAYS.toMillis(1));
        } catch (Exception e) { return 0; }
    }

    private static PendingIntent open(Context ctx, String target, int req) {
        Intent i = new Intent(ctx, MainActivity.class);
        i.putExtra(EXTRA_OPEN, target);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(ctx, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static RemoteViews build(Context ctx) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_rota);
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String t = today();
        JSONObject d = null;
        try { d = new JSONObject(p.getString("data", "{}")); } catch (Exception ignored) { }
        boolean has = d != null && d.has("exam");

        v.setOnClickPendingIntent(R.id.w_root, open(ctx, "home", 1));
        v.setOnClickPendingIntent(R.id.w_ch, open(ctx, "challenge", 2));

        if (!has) {
            v.setTextViewText(R.id.w_title, "Puhu Rota");
            v.setTextViewText(R.id.w_sub, "Uygulamayı açıp profilini oluştur");
            v.setTextViewText(R.id.w_ch_t, "⚡ Günün Challenge'ı");
            v.setTextViewText(R.id.w_ch_s, "10 soru · kolaydan zora");
            v.setViewVisibility(R.id.w_tasks, View.GONE);
            v.setViewVisibility(R.id.w_due, View.GONE);
            return v;
        }

        String name = d.optString("name", "");
        long left = Math.max(0, daysBetween(t, d.optString("exam", t)));
        String last = d.optString("lastActive", "");
        int streak = (t.equals(last) || daysBetween(last, t) == 1) ? d.optInt("streak", 0) : 0;
        v.setTextViewText(R.id.w_title, name.isEmpty() ? "Puhu Rota" : name);
        v.setTextViewText(R.id.w_sub, "🔥 " + streak + " gün seri · LGS'ye " + left + " gün");

        boolean chDone = t.equals(d.optString("chDay", ""));
        String chLast = d.optString("chDay", "");
        int chStreak = (chDone || (!chLast.isEmpty() && daysBetween(chLast, t) == 1)) ? d.optInt("chStreak", 0) : 0;
        if (chDone) {
            v.setTextViewText(R.id.w_ch_t, "✓ Challenge tamam · " + d.optInt("chScore", 0) + " puan");
            v.setTextViewText(R.id.w_ch_s, "Zaman saldırısı ya da 3 can ile devam et");
        } else {
            v.setTextViewText(R.id.w_ch_t, "⚡ Günün Challenge'ı hazır");
            v.setTextViewText(R.id.w_ch_s, "10 soru · kolaydan zora" + (chStreak > 0 ? " · " + chStreak + " gün seriyi koru" : ""));
        }
        v.setTextViewText(R.id.w_ch_go, chDone ? "›" : "Başla");

        int tasks = t.equals(d.optString("d", "")) ? d.optInt("tasks", 0) : 0;
        v.setViewVisibility(R.id.w_tasks, View.VISIBLE);
        v.setTextViewText(R.id.w_tasks_t, tasks >= 3 ? "Bugünün rotası tamam 🎉" : "Bugünün görevleri " + tasks + "/3");
        v.setProgressBar(R.id.w_tasks_bar, 3, Math.min(3, tasks), false);

        String due = d.optString("due", "");
        if (due.isEmpty()) v.setViewVisibility(R.id.w_due, View.GONE);
        else { v.setViewVisibility(R.id.w_due, View.VISIBLE); v.setTextViewText(R.id.w_due, "🔁 Tekrar zamanı: " + due); }
        return v;
    }
}
