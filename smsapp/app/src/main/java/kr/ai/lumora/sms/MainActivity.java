package kr.ai.lumora.sms;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.text.InputType;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import org.json.JSONObject;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.concurrent.TimeUnit;

/** 루모라 문자: 대표 폰에서 저장창구의 '문자' 목록을 대표 번호로 보냄 (12/19) */
public class MainActivity extends Activity {
  LinearLayout box; TextView st; final Handler ui = new Handler(Looper.getMainLooper());

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    ScrollView sv = new ScrollView(this); box = new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL);
    int p = (int) (20 * getResources().getDisplayMetrics().density); box.setPadding(p, p, p, p); sv.addView(box); setContentView(sv);
    draw();
  }
  @Override protected void onResume() { super.onResume(); if (!Api.sp(this).getString("sec", "").isEmpty()) { SmsService.start(this); draw(); check(); } }

  TextView tv(String s, float size, boolean bold) { TextView t = new TextView(this); t.setText(s); t.setTextSize(size); if (bold) t.setTypeface(Typeface.DEFAULT_BOLD); t.setPadding(0, 12, 0, 12); box.addView(t); return t; }
  Button btn(String s) { Button x = new Button(this); x.setText(s); box.addView(x, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)); return x; }

  void draw() {
    box.removeAllViews();
    tv("루모라 문자", 24, true);
    String sec = Api.sp(this).getString("sec", "");
    if (sec.isEmpty()) {
      tv("관리자 앱과 같은 윤창식 계정 비밀번호로 한 번만 로그인하면, 이 폰이 문자 보내는 폰으로 등록돼요.", 15, false);
      EditText pw = new EditText(this); pw.setHint("관리자 비밀번호"); pw.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD); box.addView(pw);
      st = tv("", 14, false);
      btn("로그인하고 이 폰 등록").setOnClickListener(v -> reg(pw.getText().toString()));
      return;
    }
    boolean smsOk = checkSelfPermission(Manifest.permission.SEND_SMS) == PackageManager.PERMISSION_GRANTED
      && checkSelfPermission(Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED;
    boolean bat = ((PowerManager) getSystemService(POWER_SERVICE)).isIgnoringBatteryOptimizations(getPackageName());
    tv("✅ 등록된 폰이에요. 문자가 오면 바로 넘기고, 기사 문자·앱 문의 답장 초안은 알림으로 와요. 알림에서 [보내기]·[고쳐서 보내기]·[무시]를 누르면 돼요. 보내기는 아침 8시~밤 9시만(오배달 안내는 밤에도 바로). 위쪽 알림줄에 '루모라 문자 대기 중'이 떠 있으면 정상이에요.", 15, false);
    tv((smsOk ? "✅" : "⚠️") + " 문자 권한 " + (smsOk ? "허용됨" : "필요해요"), 15, true);
    if (!smsOk) btn("문자 권한 허용 (보내기·읽기)").setOnClickListener(v -> perms());
    tv((CpScan.allowed(this) ? "✅ 문자 바로 넘기기 켜짐 (인증번호 문자는 안 넘김)" : "⚠️ 문자 바로 넘기기 꺼짐 (문자 읽기 권한 필요)") + " · 마지막 확인 " + Api.sp(this).getString("cp_seen", "아직 없음"), 14, false);
    tv((bat ? "✅" : "⚠️") + " 배터리 절약 예외 " + (bat ? "됨" : "필요해요"), 15, true);
    if (!bat) btn("배터리 절약 예외로 두기").setOnClickListener(v -> battery());
    st = tv("마지막 확인: " + Api.sp(this).getString("seen", "아직 없음"), 14, false);
    btn("지금 확인하기").setOnClickListener(v -> check());
    tv("최근 기록", 16, true);
    tv(Api.sp(this).getString("log", "아직 없음"), 13, false);
  }

  void perms() {
    if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{Manifest.permission.SEND_SMS, Manifest.permission.READ_SMS, Manifest.permission.READ_PHONE_STATE, Manifest.permission.POST_NOTIFICATIONS}, 1);
    else requestPermissions(new String[]{Manifest.permission.SEND_SMS, Manifest.permission.READ_SMS, Manifest.permission.READ_PHONE_STATE}, 1);
  }
  void battery() {
    try { startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName()))); }
    catch (Exception e) { startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); }
  }
  @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) { draw(); }

  void schedule() {
    PeriodicWorkRequest w = new PeriodicWorkRequest.Builder(SmsWorker.class, 15, TimeUnit.MINUTES)
      .setConstraints(new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build();
    WorkManager.getInstance(this).enqueueUniquePeriodicWork("sms", ExistingPeriodicWorkPolicy.UPDATE, w);
  }

  void reg(String pw) {
    if (pw.trim().isEmpty()) { st.setText("비밀번호를 넣어 주세요"); return; }
    st.setText("등록하는 중…");
    new Thread(() -> {
      String msg;
      try {
        MessageDigest md = MessageDigest.getInstance("SHA-256"); StringBuilder hx = new StringBuilder();
        for (byte x : md.digest(pw.getBytes(StandardCharsets.UTF_8))) hx.append(String.format("%02x", x));
        JSONObject r = Api.post(new JSONObject().put("act", "smsreg").put("adm", hx.toString()).put("model", Build.MANUFACTURER + " " + Build.MODEL));
        if (r.optBoolean("ok")) { Api.sp(this).edit().putString("sec", r.getString("sec")).apply(); Api.log(this, "이 폰 등록됨"); msg = null; }
        else msg = "등록 안 됨: " + r.optString("err");
      } catch (Exception e) { msg = "연결 오류: " + e.getMessage(); }
      final String m = msg;
      ui.post(() -> { if (m != null) { st.setText(m); return; } schedule(); SmsService.start(this); draw(); perms(); });
    }).start();
  }

  void check() {
    schedule();
    if (st != null) st.setText("확인하는 중…");
    new Thread(() -> {
      String m;
      int cp = 0; try { org.json.JSONObject r = MsgScan.tick(this, true); if (r != null) cp = r.optInt("add"); } catch (Exception ignore) {}
      final int cpn = cp;
      try { int n = Api.run(this); m = (cpn > 0 ? "문자 " + cpn + "건 넘김 · " : "") + "마지막 확인: " + Api.now() + (n > 0 ? " · " + n + "건 보냄" : " · 보낼 문자 없음"); }
      catch (Exception e) { m = "연결 오류: " + e.getMessage(); }
      final String s = m; ui.post(() -> { draw(); if (st != null) st.setText(s); });
    }).start();
  }
}
