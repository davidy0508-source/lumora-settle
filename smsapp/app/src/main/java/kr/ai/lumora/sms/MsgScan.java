package kr.ai.lumora.sms;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.RemoteInput;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Calendar;
import java.util.regex.Pattern;

/** 1.3 (12/23 대표 "모든 문자 자동으로, 실시간"): 받은·보낸 문자를 바로 저장창구로 넘기고, 답장 초안은 폰 알림으로 받음.
 *  문자함은 읽기만 함. 인증번호 문자는 폰에서 아예 안 넘김. 쿠팡 본사 문자도 이 길로 같이 넘어감(서버가 나눔). */
public class MsgScan {
  static final Pattern OTP = Pattern.compile("인증\\s*번호|인증\\s*코드|승인\\s*번호|확인\\s*코드|보안\\s*코드|verification|OTP|일회용\\s*비밀번호", Pattern.CASE_INSENSITIVE);

  static synchronized JSONObject tick(Context c, boolean run) {
    String sec = Api.sp(c).getString("sec", "");
    if (sec.isEmpty() || !CpScan.allowed(c)) return null;
    ContentResolver cr = c.getContentResolver();
    android.content.SharedPreferences p = Api.sp(c);
    // 시작 위치: 받은 함은 1.2의 본사 문자 위치부터(겹치지 않게), 보낸 함은 지금부터
    long si = p.getLong("m_si", p.getLong("cp_sms", CpScan.topId(cr, "content://sms/inbox")));
    long mi = p.getLong("m_mi", p.getLong("cp_mms", CpScan.topId(cr, "content://mms/inbox")));
    long so = p.getLong("m_so", CpScan.topId(cr, "content://sms/sent"));
    long mo = p.getLong("m_mo", CpScan.topId(cr, "content://mms/sent"));
    long[] mx = {si, mi, so, mo};
    JSONArray L = new JSONArray();
    try {
      sms(cr, "content://sms/inbox", si, "in", L, mx, 0);
      sms(cr, "content://sms/sent", so, "out", L, mx, 2);
      mms(cr, "content://mms/inbox", mi, "in", 137, L, mx, 1);
      mms(cr, "content://mms/sent", mo, "out", 151, L, mx, 3);
    } catch (Exception e) { Api.log(c, "문자 읽기 실패: " + e.getMessage()); return null; }
    JSONObject res = null;
    try {
      int i = 0;
      do {
        JSONArray part = new JSONArray();
        for (int j = i; j < Math.min(L.length(), i + 60); j++) part.put(L.get(j));
        boolean last = i + 60 >= L.length();
        JSONObject r = Api.post(new JSONObject().put("act", "msgtick").put("sec", sec).put("list", part).put("run", last && run ? 1 : 0));
        if (!r.optBoolean("ok")) { Api.log(c, "문자 넘기기 실패: " + r.optString("err")); return null; }
        if (last) res = r;
        i += 60;
      } while (i < L.length());
    } catch (Exception e) { return null; }   // 인터넷 끊김: 위치를 안 올렸으니 다음에 다시
    p.edit().putLong("m_si", mx[0]).putLong("m_mi", mx[1]).putLong("m_so", mx[2]).putLong("m_mo", mx[3])
      .putLong("cp_sms", mx[0]).putLong("cp_mms", mx[1]).putString("cp_seen", Api.now()).apply();
    if (res != null) {
      if (res.optInt("add") > 0) Api.log(c, "문자 " + res.optInt("add") + "건 넘김");
      notifyAll(c, res.optJSONArray("list"));
      int h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
      if (res.optBoolean("auto") && h >= 8 && h < 21) { try { Api.run(c); } catch (Exception ignore) {} }
    }
    return res;
  }

  static void sms(ContentResolver cr, String uri, long from, String box, JSONArray L, long[] mx, int k) throws Exception {
    try (Cursor q = cr.query(Uri.parse(uri), new String[]{"_id", "address", "date", "body"}, "_id > ?", new String[]{String.valueOf(from)}, "_id ASC")) {
      while (q != null && q.moveToNext()) {
        long id = q.getLong(0); if (id > mx[k]) mx[k] = id;
        String body = q.getString(3);
        if (body == null || body.trim().isEmpty() || OTP.matcher(body).find()) continue;
        L.put(new JSONObject().put("addr", q.getString(1)).put("ms", q.getLong(2)).put("body", body).put("box", box));
      }
    }
  }

  static void mms(ContentResolver cr, String uri, long from, String box, int type, JSONArray L, long[] mx, int k) throws Exception {
    try (Cursor q = cr.query(Uri.parse(uri), new String[]{"_id", "date"}, "_id > ?", new String[]{String.valueOf(from)}, "_id ASC")) {
      while (q != null && q.moveToNext()) {
        long id = q.getLong(0); if (id > mx[k]) mx[k] = id;
        String body = CpScan.mmsText(cr, id);
        if (body.trim().isEmpty() || OTP.matcher(body).find()) continue;
        L.put(new JSONObject().put("addr", addr(cr, id, type)).put("ms", q.getLong(1) * 1000L).put("body", body).put("box", box));
      }
    }
  }

  static String addr(ContentResolver cr, long id, int type) {
    try (Cursor a = cr.query(Uri.parse("content://mms/" + id + "/addr"), new String[]{"address"}, "type=" + type, null, null)) {
      if (a != null && a.moveToFirst()) return a.getString(0);
    } catch (Exception ignore) {}
    return "";
  }

  /** 초안: [보내기] [고쳐서 보내기] [무시] / 자동으로 보낸 것: 알림만 */
  static void notifyAll(Context c, JSONArray L) {
    if (L == null || L.length() == 0) return;
    NotificationManager nm = c.getSystemService(NotificationManager.class);
    nm.createNotificationChannel(new NotificationChannel("bot", "기사 답장 (확인 필요)", NotificationManager.IMPORTANCE_HIGH));
    nm.createNotificationChannel(new NotificationChannel("botauto", "자동 답장 보낸 것", NotificationManager.IMPORTANCE_LOW));
    for (int i = 0; i < L.length(); i++) {
      JSONObject x = L.optJSONObject(i); if (x == null) continue;
      String id = x.optString("id"), kind = x.optString("kind"), name = x.optString("name"), ch = x.optString("ch");
      String q = x.optString("q"), d = x.optString("draft"), why = x.optString("why");
      int nid = 1000 + (id.hashCode() & 0x7ffffff);
      boolean auto = "auto".equals(kind);
      String title = (auto ? "자동 답장 보냄 · " : "owner".equals(kind) ? "대표 판단 필요 · " : "답장 초안 · ") + (name.isEmpty() ? "모르는 번호" : name) + " (" + ch + ")";
      String text = "받은 글: " + q + "\n\n" + (auto ? "보낸 답: " : "초안: ") + (d.isEmpty() ? "(초안 없음)" : d) + (why.isEmpty() || auto ? "" : "\n\n이유: " + why);
      Intent ri0 = new Intent(c, ReadActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP)
        .putExtra("id", id).putExtra("kind", kind).putExtra("name", name).putExtra("ch", ch).putExtra("q", q).putExtra("draft", d).putExtra("why", why).putExtra("nid", nid);
      PendingIntent open = PendingIntent.getActivity(c, nid, ri0, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
      Notification.Builder b = new Notification.Builder(c, auto ? "botauto" : "bot").setSmallIcon(android.R.drawable.sym_action_email)
        .setContentTitle(title).setContentText(auto ? d : q).setStyle(new Notification.BigTextStyle().bigText(text))
        .setContentIntent(open).setAutoCancel(true);
      if (!auto) {
        if (!d.isEmpty()) b.addAction(new Notification.Action.Builder(null, "보내기", act(c, id, "send", nid)).build());
        RemoteInput ri = new RemoteInput.Builder("t").setLabel("고칠 답장").build();
        b.addAction(new Notification.Action.Builder(null, d.isEmpty() ? "답장 쓰기" : "고쳐서 보내기", actMut(c, id, nid)).addRemoteInput(ri).build());
        b.addAction(new Notification.Action.Builder(null, "무시", act(c, id, "skip", nid)).build());
      }
      try { nm.notify(nid, b.build()); } catch (SecurityException ignore) {}
    }
  }

  static PendingIntent act(Context c, String id, String what, int nid) {
    Intent i = new Intent(c, ActReceiver.class).putExtra("id", id).putExtra("do", what).putExtra("nid", nid);
    return PendingIntent.getBroadcast(c, (id + what).hashCode(), i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
  }

  static PendingIntent actMut(Context c, String id, int nid) {
    Intent i = new Intent(c, ActReceiver.class).setPackage(c.getPackageName()).putExtra("id", id).putExtra("do", "edit").putExtra("nid", nid);
    return PendingIntent.getBroadcast(c, (id + "edit").hashCode(), i, PendingIntent.FLAG_MUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
  }
}
