package kr.ai.lumora.rider;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import com.google.androidbrowserhelper.trusted.LauncherActivity;

/**
 * 걸음 수 갱신 (12/19). 기사앱 화면(운행 기록)이 lumorastep://steps?ret=주소 또는 lumorastep://connect?ret=주소 를 열면
 * 보이지 않는 이 화면이 잠깐 앞에 떠서(헬스 커넥트는 앱이 앞에 있을 때만 읽기 가능) 오늘 걸음 수를 읽고,
 * 같은 주소 + #stp=걸음&std=날짜&stok=1 로 돌아간다(주소 뒤 # 만 바뀌어 화면은 다시 안 그려짐).
 */
public class StepsActivity extends Activity {
  private static final String BASE = "https://lumora.ai.kr/";
  private String ret = BASE;
  private boolean sent = false;
  private boolean shWait = false;   // 삼성 헬스 권한 화면에서 돌아오기 기다리는 중

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    overridePendingTransition(0, 0);
    Uri u = getIntent().getData();
    String r = u != null ? u.getQueryParameter("ret") : null;
    if (r != null && r.startsWith(BASE) && r.indexOf('#') < 0 && r.length() < 2000) ret = r;
    String what = u != null ? u.getHost() : "steps";
    if (!Steps.supported(this)) { back("stno=1"); return; }
    if ("shealth".equals(what) && Steps.granted(this)) {   // 12/19: 삼성 헬스가 센 걸음도 헬스 커넥트로 넘기게 권한 화면 바로 열기
      if (openSHealth()) { shWait = true; return; }
      readBack(); return;
    }
    if (Steps.granted(this)) { readBack(); return; }
    if ("connect".equals(what)) {
      try { requestPermissions(new String[]{StepsHC.PERM}, 31); } catch (Exception e) { back("stok=0"); }
    } else back("stok=0");
    // 혹시 응답이 없으면 5초 뒤 그냥 돌아감
    new Handler(Looper.getMainLooper()).postDelayed(() -> { if (!sent && !shWait && !"connect".equals(what) && !"shealth".equals(what)) back("stok=0"); }, 5000);
  }

  private boolean openSHealth() {
    String act = "android.health.connect.action.MANAGE_HEALTH_PERMISSIONS";
    try {
      getPackageManager().getPackageInfo("com.sec.android.app.shealth", 0);
      Intent i = new Intent(act).putExtra(Intent.EXTRA_PACKAGE_NAME, "com.sec.android.app.shealth");
      startActivity(i); return true;
    } catch (Exception e) { }
    try { startActivity(new Intent("android.health.connect.action.HEALTH_HOME_SETTINGS")); return true; } catch (Exception e) { }
    return false;
  }

  private boolean paused = false;
  @Override protected void onPause() { super.onPause(); paused = true; }
  @Override protected void onResume() {
    super.onResume();
    if (shWait && paused) { shWait = false; new Handler(Looper.getMainLooper()).postDelayed(this::readBack, 600); }   // 돌아오면 다시 읽기(삼성 헬스가 넘기는 데 시간이 조금 걸림)
  }

  @Override public void onRequestPermissionsResult(int rc, String[] p, int[] res) {
    if (Steps.granted(this)) readBack(); else back("stok=0");
  }

  private void readBack() {
    Steps.read(this, n -> Steps.samsung(this, k -> {   // 12/19: 삼성 헬스 걸음이 들어오는지도 같이 알려 줌(들어오면 버튼 숨김)
      String sh = k >= 0 ? "&ssh=" + k : "";
      if (n >= 0) back("stp=" + n + "&std=" + Steps.today() + "&stok=1" + sh);
      else back("stok=1&sterr=1" + sh);
    }));
  }

  private void back(String frag) {
    if (sent) return; sent = true;
    try {
      Intent i = new Intent(this, LauncherActivity.class);
      i.setAction(Intent.ACTION_VIEW);
      i.setData(Uri.parse(ret + "#" + frag));
      startActivity(i);
    } catch (Exception e) { }
    finish();
    overridePendingTransition(0, 0);
  }
}
