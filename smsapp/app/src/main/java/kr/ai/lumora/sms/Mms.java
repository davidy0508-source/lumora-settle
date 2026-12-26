package kr.ai.lumora.sms;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.ParcelFileDescriptor;
import android.telephony.SmsManager;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/** 그림 문자(MMS) 보내기 (1.11, 12/26 대표 "비앤씨 견적서를 그림으로"): m-send-req 를 직접 만들어 SmsManager.sendMultimediaMessage 로 보냄 */
public class Mms {
  static final String AUTH = "kr.ai.lumora.sms.mms";
  static final String ACT_SENT = "kr.ai.lumora.sms.MMS_SENT";

  /** 그림(jpeg) + 글 보내기. 성공이면 "" , 실패면 사유 */
  static String send(Context c, SmsManager sm, String to, String text, byte[] jpg, String subject) throws Exception {
    String num = to.replaceAll("[^0-9]", "");
    byte[] pdu = pdu(num, text, jpg, subject);
    File dir = new File(c.getCacheDir(), "mms"); dir.mkdirs();
    String name = "m" + System.currentTimeMillis() + ".pdu";
    File f = new File(dir, name);
    try (FileOutputStream o = new FileOutputStream(f)) { o.write(pdu); }
    Uri uri = Uri.parse("content://" + AUTH + "/" + name);

    final int[] code = {-999};
    final CountDownLatch done = new CountDownLatch(1);
    HandlerThread ht = new HandlerThread("mms"); ht.start();
    BroadcastReceiver br = new BroadcastReceiver() {
      @Override public void onReceive(Context x, Intent i) { code[0] = getResultCode(); done.countDown(); }
    };
    String act = ACT_SENT + "." + name;
    IntentFilter fl = new IntentFilter(act);
    if (Build.VERSION.SDK_INT >= 33) c.registerReceiver(br, fl, null, new Handler(ht.getLooper()), Context.RECEIVER_NOT_EXPORTED);
    else c.registerReceiver(br, fl, null, new Handler(ht.getLooper()));
    try {
      Intent it = new Intent(act).setPackage(c.getPackageName());
      PendingIntent pi = PendingIntent.getBroadcast(c, (int) (System.currentTimeMillis() % 100000), it, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_ONE_SHOT);
      sm.sendMultimediaMessage(c, uri, null, null, pi);
      if (!done.await(120, TimeUnit.SECONDS)) return "그림 문자 결과를 2분 동안 못 받음";
      if (code[0] == Activity.RESULT_OK) return "";
      return "그림 문자 실패 (코드 " + code[0] + ")";
    } finally {
      try { c.unregisterReceiver(br); } catch (Exception ignore) {}
      ht.quitSafely();
      final File ff = f; new Thread(() -> { try { Thread.sleep(180000); } catch (Exception ignore) {} ff.delete(); }).start();
    }
  }

  // ───── PDU (OMA MMS Encapsulation 1.2) ─────
  static byte[] pdu(String to, String text, byte[] jpg, String subject) throws Exception {
    ByteArrayOutputStream h = new ByteArrayOutputStream();
    h.write(0x8C); h.write(0x80);                                   // X-Mms-Message-Type: m-send-req
    h.write(0x98); txt(h, "T" + Long.toHexString(System.currentTimeMillis())); // Transaction-ID
    h.write(0x8D); h.write(0x92);                                   // MMS-Version 1.2
    h.write(0x89); h.write(0x01); h.write(0x81);                    // From: insert-address-token
    h.write(0x97); txt(h, to + "/TYPE=PLMN");                       // To
    if (subject != null && !subject.isEmpty()) {                    // Subject (UTF-8)
      ByteArrayOutputStream sb = new ByteArrayOutputStream(); sb.write(0xEA); txt(sb, subject);
      h.write(0x96); vlen(h, sb.size()); h.write(sb.toByteArray());
    }
    h.write(0x8A); h.write(0x80);                                   // Message-Class: personal
    h.write(0x8F); h.write(0x81);                                   // Priority: normal
    h.write(0x86); h.write(0x81);                                   // Delivery-Report: no
    h.write(0x90); h.write(0x81);                                   // Read-Report: no
    // Content-Type: multipart/related; start=<smil>; type=application/smil
    ByteArrayOutputStream ct = new ByteArrayOutputStream();
    ct.write(0xB3); ct.write(0x8A); txt(ct, "<smil>"); ct.write(0x89); txt(ct, "application/smil");
    h.write(0x84); vlen(h, ct.size()); h.write(ct.toByteArray());

    String smil = "<smil><head><layout><root-layout width=\"320px\" height=\"480px\"/>"
      + "<region id=\"Image\" left=\"0\" top=\"0\" width=\"320px\" height=\"320px\" fit=\"meet\"/>"
      + "<region id=\"Text\" left=\"0\" top=\"320\" width=\"320px\" height=\"160px\" fit=\"meet\"/></layout></head>"
      + "<body><par dur=\"5000ms\"><img src=\"image.jpg\" region=\"Image\"/><text src=\"text.txt\" region=\"Text\"/></par></body></smil>";

    uv(h, 3);
    // SMIL
    ByteArrayOutputStream ph = new ByteArrayOutputStream();
    ByteArrayOutputStream sct = new ByteArrayOutputStream(); txt(sct, "application/smil");
    vlen(ph, sct.size()); ph.write(sct.toByteArray());
    ph.write(0xC0); ph.write(0x22); txt(ph, "<smil>");              // Content-ID (quoted)
    ph.write(0x8E); txt(ph, "smil.xml");                            // Content-Location
    part(h, ph.toByteArray(), smil.getBytes(StandardCharsets.UTF_8));
    // 그림
    ph = new ByteArrayOutputStream();
    ph.write(0x9E);                                                 // image/jpeg
    ph.write(0xC0); ph.write(0x22); txt(ph, "<image>");
    ph.write(0x8E); txt(ph, "image.jpg");
    part(h, ph.toByteArray(), jpg);
    // 글 (text/plain; charset=utf-8)
    ph = new ByteArrayOutputStream();
    ph.write(0x03); ph.write(0x83); ph.write(0x81); ph.write(0xEA);
    ph.write(0xC0); ph.write(0x22); txt(ph, "<text>");
    ph.write(0x8E); txt(ph, "text.txt");
    part(h, ph.toByteArray(), text.getBytes(StandardCharsets.UTF_8));
    return h.toByteArray();
  }

  static void part(ByteArrayOutputStream o, byte[] head, byte[] data) throws Exception {
    uv(o, head.length); uv(o, data.length); o.write(head); o.write(data);
  }
  static void txt(ByteArrayOutputStream o, String s) throws Exception {
    byte[] b = s.getBytes(StandardCharsets.UTF_8);
    if (b.length > 0 && (b[0] & 0xFF) >= 0x80) o.write(0x7F);     // Quote
    o.write(b); o.write(0);
  }
  static void vlen(ByteArrayOutputStream o, int n) { if (n < 31) o.write(n); else { o.write(31); uv(o, n); } }
  static void uv(ByteArrayOutputStream o, long v) {
    int n = 1; long t = v; while ((t >>>= 7) != 0) n++;
    for (int i = n - 1; i >= 0; i--) { int b = (int) ((v >>> (7 * i)) & 0x7F); o.write(i > 0 ? (b | 0x80) : b); }
  }

  /** 전화 앱(시스템)이 PDU 파일을 읽어 가는 통로 */
  public static class Provider extends ContentProvider {
    @Override public boolean onCreate() { return true; }
    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws java.io.FileNotFoundException {
      String n = uri.getLastPathSegment();
      if (n == null || !n.matches("m\\d+\\.pdu")) throw new java.io.FileNotFoundException();
      File f = new File(new File(getContext().getCacheDir(), "mms"), n);
      return ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) { return null; }
    @Override public String getType(Uri u) { return "application/vnd.wap.mms-message"; }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
  }
}
