package kr.ai.lumora.rider;

import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONObject;

/** 앱 아이콘 숫자 배지: 삼성·기타 런처에 직접 숫자를 알림 + 결과 진단 기록 (2026-12-15) */
public final class Badge {
  private static final String EXEC = "https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec";

  public static void set(final Context c, final int n) {
    final StringBuilder d = new StringBuilder();
    d.append("pkg=").append(c.getPackageName()).append(" n=").append(n)
     .append(" sdk=").append(Build.VERSION.SDK_INT).append(" mf=").append(Build.MANUFACTURER).append(" model=").append(Build.MODEL);
    try { d.append(" badging=").append(Settings.Secure.getInt(c.getContentResolver(), "notification_badging", -1)); } catch (Exception e) { d.append(" badging=ex"); }
    String cls = null;
    try {
      Intent l = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
      if (l != null && l.getComponent() != null) cls = l.getComponent().getClassName();
    } catch (Exception e) { d.append(" launchEx=").append(e); }
    d.append(" cls=").append(cls);
    String home = null;
    try {
      Intent h = new Intent(Intent.ACTION_MAIN); h.addCategory(Intent.CATEGORY_HOME);
      ResolveInfo ri = c.getPackageManager().resolveActivity(h, 0);
      if (ri != null && ri.activityInfo != null) home = ri.activityInfo.packageName;
    } catch (Exception e) { d.append(" homeEx=").append(e); }
    d.append(" home=").append(home);
    d.append(" permW=").append(c.checkSelfPermission("com.sec.android.provider.badge.permission.WRITE") == PackageManager.PERMISSION_GRANTED);
    try {
      android.content.pm.ProviderInfo p = c.getPackageManager().resolveContentProvider("com.sec.badge", 0);
      d.append(" prov=").append(p == null ? "none" : p.packageName + "/r:" + p.readPermission + "/w:" + p.writePermission);
    } catch (Exception e) { d.append(" provEx=").append(e); }
    if (cls != null) {
      try {
        Intent i = new Intent("android.intent.action.BADGE_COUNT_UPDATE");
        i.putExtra("badge_count", n);
        i.putExtra("badge_count_package_name", c.getPackageName());
        i.putExtra("badge_count_class_name", cls);
        c.sendBroadcast(i);
        if (home != null) { Intent j = new Intent(i); j.setPackage(home); c.sendBroadcast(j); }
        d.append(" bc=ok");
      } catch (Exception e) { d.append(" bcEx=").append(e); }
      try {
        ContentValues v = new ContentValues();
        v.put("package", c.getPackageName()); v.put("class", cls); v.put("badgecount", n);
        Uri u = Uri.parse("content://com.sec.badge/apps");
        int up = c.getContentResolver().update(u, v, "package=? AND class=?", new String[]{c.getPackageName(), cls});
        d.append(" upd=").append(up);
        if (up == 0) { Uri r = c.getContentResolver().insert(u, v); d.append(" ins=").append(r); }
      } catch (Exception e) { d.append(" provWriteEx=").append(e); }
    }
    final String msg = d.toString();
    new Thread(() -> {
      try {
        HttpURLConnection h = (HttpURLConnection) new URL(EXEC).openConnection();
        h.setRequestMethod("POST"); h.setDoOutput(true); h.setConnectTimeout(10000); h.setReadTimeout(10000);
        h.setRequestProperty("Content-Type", "text/plain;charset=utf-8");
        JSONObject o = new JSONObject(); o.put("act", "diag"); o.put("d", msg);
        try (OutputStream os = h.getOutputStream()) { os.write(o.toString().getBytes("UTF-8")); }
        h.getResponseCode(); h.disconnect();
      } catch (Exception e) { }
    }).start();
  }
}
