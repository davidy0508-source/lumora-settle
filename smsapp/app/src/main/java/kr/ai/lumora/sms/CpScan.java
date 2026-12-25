package kr.ai.lumora.sms;

import android.Manifest;
import android.content.ContentResolver;
import android.content.Context;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/** 쿠팡 본사 문자(1670-9871·1670-9827)를 받는 대로 저장창구로 넘김 (12/23). 문자함은 읽기만 하고 아무것도 지우거나 바꾸지 않음. */
public class CpScan {
  static boolean isCp(String addr) {
    String d = addr == null ? "" : addr.replaceAll("\\D", "");
    if (d.startsWith("82")) d = d.substring(2);
    return d.startsWith("16709871") || d.startsWith("16709827");
  }

  static boolean allowed(Context c) {
    return c.checkSelfPermission(Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED;
  }

  /** 새로 온 쿠팡 본사 문자를 넘기고 넘긴 건수를 돌려줌 */
  static synchronized int run(Context c) {
    String sec = Api.sp(c).getString("sec", "");
    if (sec.isEmpty() || !allowed(c)) return 0;
    ContentResolver cr = c.getContentResolver();
    long since = System.currentTimeMillis() - 24L * 3600 * 1000;   // 처음 켤 때는 최근 하루치만
    long lastS = Api.sp(c).getLong("cp_sms", -1), lastM = Api.sp(c).getLong("cp_mms", -1);
    long maxS = lastS, maxM = lastM;
    JSONArray L = new JSONArray();
    try {
      // 일반 문자
      try (Cursor q = cr.query(Uri.parse("content://sms/inbox"), new String[]{"_id", "address", "date", "body"},
          lastS < 0 ? "date > ?" : "_id > ?", new String[]{String.valueOf(lastS < 0 ? since : lastS)}, "_id ASC")) {
        while (q != null && q.moveToNext()) {
          long id = q.getLong(0); if (id > maxS) maxS = id;
          if (isCp(q.getString(1))) L.put(new JSONObject().put("addr", q.getString(1)).put("ms", q.getLong(2)).put("body", q.getString(3)));
        }
      }
      // 긴 문자(MMS) — 본사 문자는 대부분 이쪽
      try (Cursor q = cr.query(Uri.parse("content://mms/inbox"), new String[]{"_id", "date"},
          lastM < 0 ? "date > ?" : "_id > ?", new String[]{String.valueOf(lastM < 0 ? since / 1000 : lastM)}, "_id ASC")) {
        while (q != null && q.moveToNext()) {
          long id = q.getLong(0); if (id > maxM) maxM = id;
          String addr = mmsFrom(cr, id);
          if (!isCp(addr)) continue;
          String body = mmsText(cr, id);
          if (body.trim().isEmpty()) continue;
          L.put(new JSONObject().put("addr", addr).put("ms", q.getLong(1) * 1000L).put("body", body));
        }
      }
    } catch (Exception e) { Api.log(c, "본사 문자 읽기 실패: " + e.getMessage()); return 0; }
    int sent = 0;
    if (L.length() > 0) {
      try {
        for (int i = 0; i < L.length(); i += 30) {
          JSONArray part = new JSONArray();
          for (int j = i; j < Math.min(L.length(), i + 30); j++) part.put(L.get(j));
          JSONObject r = Api.post(new JSONObject().put("act", "cpadd").put("sec", sec).put("list", part));
          if (!r.optBoolean("ok")) { Api.log(c, "본사 문자 넘기기 실패: " + r.optString("err")); return 0; }
          sent += r.optInt("n");
        }
      } catch (Exception e) { return 0; }   // 인터넷 끊김: 다음 차례에 다시 (번호를 안 올렸으니 그대로 다시 읽음)
      if (sent > 0) Api.log(c, "쿠팡 본사 문자 " + sent + "건 넘김");
    }
    if (maxS < 0) maxS = topId(cr, "content://sms/inbox");
    if (maxM < 0) maxM = topId(cr, "content://mms/inbox");
    Api.sp(c).edit().putLong("cp_sms", maxS).putLong("cp_mms", maxM).putString("cp_seen", Api.now()).apply();
    return sent;
  }

  /** 처음 켤 때 문자함이 비어 있으면 지금 맨 끝 번호부터 (예전 문자 전체를 다시 읽지 않게) */
  static long topId(ContentResolver cr, String uri) {
    try (Cursor q = cr.query(Uri.parse(uri), new String[]{"_id"}, null, null, "_id DESC")) {
      if (q != null && q.moveToFirst()) return q.getLong(0);
    } catch (Exception ignore) {}
    return 0;
  }

  static String mmsFrom(ContentResolver cr, long id) {
    try (Cursor a = cr.query(Uri.parse("content://mms/" + id + "/addr"), new String[]{"address", "type"}, "type=137", null, null)) {
      if (a != null && a.moveToFirst()) return a.getString(0);
    } catch (Exception ignore) {}
    return "";
  }

  static String mmsText(ContentResolver cr, long id) {
    StringBuilder sb = new StringBuilder();
    try (Cursor p = cr.query(Uri.parse("content://mms/part"), new String[]{"_id", "ct", "text", "_data"}, "mid=" + id, null, "_id ASC")) {
      while (p != null && p.moveToNext()) {
        if (!"text/plain".equals(p.getString(1))) continue;
        String t = p.getString(3) != null ? readPart(cr, p.getLong(0)) : p.getString(2);
        if (t != null && !t.isEmpty()) { if (sb.length() > 0) sb.append('\n'); sb.append(t); }
      }
    } catch (Exception ignore) {}
    return sb.toString();
  }

  static String readPart(ContentResolver cr, long partId) {
    try (InputStream in = cr.openInputStream(Uri.parse("content://mms/part/" + partId))) {
      ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[4096]; int n;
      while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
      return b.toString("UTF-8");
    } catch (Exception e) { return ""; }
  }

  /** 1.9: 사진 조각 번호 목록 */
  static JSONArray mmsImgs(ContentResolver cr, long id) {
    JSONArray a = new JSONArray();
    try (Cursor p = cr.query(Uri.parse("content://mms/part"), new String[]{"_id", "ct"}, "mid=" + id, null, "_id ASC")) {
      while (p != null && p.moveToNext()) { String ct = p.getString(1); if (ct != null && ct.startsWith("image/")) a.put(p.getLong(0)); }
    } catch (Exception ignore) {}
    return a;
  }

  /** 1.9: 사진을 긴 쪽 1600px JPEG 로 줄여서 base64 */
  static String imgB64(ContentResolver cr, long partId) {
    Uri u = Uri.parse("content://mms/part/" + partId);
    try {
      android.graphics.BitmapFactory.Options o = new android.graphics.BitmapFactory.Options(); o.inJustDecodeBounds = true;
      try (InputStream in = cr.openInputStream(u)) { android.graphics.BitmapFactory.decodeStream(in, null, o); }
      int s = 1; while (Math.max(o.outWidth, o.outHeight) / (s * 2) >= 1600) s *= 2;
      android.graphics.BitmapFactory.Options o2 = new android.graphics.BitmapFactory.Options(); o2.inSampleSize = s;
      android.graphics.Bitmap bm; try (InputStream in = cr.openInputStream(u)) { bm = android.graphics.BitmapFactory.decodeStream(in, null, o2); }
      if (bm == null) return "";
      int w = bm.getWidth(), h = bm.getHeight(), mx = Math.max(w, h);
      if (mx > 1600) { float f = 1600f / mx; android.graphics.Bitmap b2 = android.graphics.Bitmap.createScaledBitmap(bm, Math.round(w * f), Math.round(h * f), true); if (b2 != bm) bm.recycle(); bm = b2; }
      ByteArrayOutputStream b = new ByteArrayOutputStream(); bm.compress(android.graphics.Bitmap.CompressFormat.JPEG, 82, b); bm.recycle();
      return android.util.Base64.encodeToString(b.toByteArray(), android.util.Base64.NO_WRAP);
    } catch (Throwable e) { return ""; }
  }
}
