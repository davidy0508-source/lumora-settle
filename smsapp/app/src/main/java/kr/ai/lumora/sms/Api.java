package kr.ai.lumora.sms;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import android.telephony.SmsManager;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.Locale;

/** 저장창구와 주고받기 + 문자 보내기 (루모라 문자, 12/19) */
public class Api {
  static final String URL_ = "https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec";

  static SharedPreferences sp(Context c) { return c.getSharedPreferences("sms", Context.MODE_PRIVATE); }

  static JSONObject post(JSONObject body) throws Exception {
    HttpURLConnection h = (HttpURLConnection) new URL(URL_).openConnection();
    h.setConnectTimeout(20000); h.setReadTimeout(40000);
    h.setRequestMethod("POST"); h.setDoOutput(true);
    h.setRequestProperty("Content-Type", "text/plain;charset=utf-8");
    try (OutputStream o = h.getOutputStream()) { o.write(body.toString().getBytes(StandardCharsets.UTF_8)); }
    InputStream in = h.getResponseCode() < 400 ? h.getInputStream() : h.getErrorStream();
    ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
    while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
    return new JSONObject(b.toString("UTF-8"));
  }

  static String now() { return new SimpleDateFormat("M/d HH:mm", Locale.KOREA).format(new Date()); }

  static void log(Context c, String line) {
    String old = sp(c).getString("log", "");
    String s = now() + " " + line + "\n" + old;
    if (s.length() > 6000) s = s.substring(0, 6000);
    sp(c).edit().putString("log", s).apply();
  }

  /** 대기 중인 문자를 받아 보내고 결과를 알림. 보낸 건수를 돌려줌 */
  static synchronized int run(Context c) throws Exception {
    String sec = sp(c).getString("sec", "");
    if (sec.isEmpty()) return 0;
    JSONObject q = new JSONObject().put("act", "smspull").put("sec", sec).put("model", Build.MODEL);
    JSONObject r = post(q);
    sp(c).edit().putString("seen", now()).apply();
    if (!r.optBoolean("ok")) { log(c, "확인 실패: " + r.optString("err")); return 0; }
    JSONArray L = r.optJSONArray("list"); if (L == null) return 0;
    int sent = 0;
    SmsManager sm = Build.VERSION.SDK_INT >= 31 ? c.getSystemService(SmsManager.class) : SmsManager.getDefault();
    for (int i = 0; i < L.length(); i++) {
      JSONObject m = L.getJSONObject(i);
      String to = m.optString("to"), text = m.optString("text"), no = m.optString("no"), who = m.optString("name");
      boolean ok = true; String err = "";
      String img = m.optString("img", "");
      if (!img.isEmpty()) {   // 1.11 그림 문자 (비앤씨 견적서·영수증)
        try { err = Mms.send(c, sm, to, text, android.util.Base64.decode(img, android.util.Base64.DEFAULT), m.optString("subj", "")); ok = err.isEmpty(); }
        catch (Exception e) { ok = false; err = "그림 문자: " + e.getMessage(); }
      } else
      try {
        ArrayList<String> parts = sm.divideMessage(text);
        if (parts.size() <= 1) sm.sendTextMessage(to, null, text, null, null);
        else {
          try { sm.sendMultipartTextMessage(to, null, parts, null, null); }
          catch (Exception e1) { for (String p : parts) { sm.sendTextMessage(to, null, p, null, null); Thread.sleep(800); } err = "긴 문자 이어보내기 실패 → 나눠 보냄"; }
        }
      } catch (Exception e) { ok = false; err = String.valueOf(e.getMessage()); }
      try { post(new JSONObject().put("act", "smsdone").put("sec", sec).put("no", no).put("ok", ok).put("err", err)); } catch (Exception ignore) {}
      log(c, (ok ? "보냄 " : "실패 ") + who + " " + to.replaceAll("(\\d{3})\\d+(\\d{4})", "$1-****-$2") + (ok ? "" : " (" + err + ")"));
      if (ok) sent++;
      Thread.sleep(1500);
    }
    if (sent > 0) notify(c, "문자 " + sent + "건 보냄", "루모라 문자에서 보냈어요. 문자 앱 보낸 메시지함에도 남아 있어요.");
    return sent;
  }

  static void notify(Context c, String title, String body) {
    try {
      NotificationManager nm = c.getSystemService(NotificationManager.class);
      nm.createNotificationChannel(new NotificationChannel("sms", "문자 발송", NotificationManager.IMPORTANCE_DEFAULT));
      android.app.Notification n = new android.app.Notification.Builder(c, "sms")
        .setSmallIcon(android.R.drawable.sym_action_email).setContentTitle(title).setContentText(body).build();
      nm.notify((int) (System.currentTimeMillis() % 100000), n);
    } catch (Exception ignore) {}
  }
}
