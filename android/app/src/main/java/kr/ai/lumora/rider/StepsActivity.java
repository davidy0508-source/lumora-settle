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

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    overridePendingTransition(0, 0);
    Uri u = getIntent().getData();
    String r = u != null ? u.getQueryParameter("ret") : null;
    if (r != null && r.startsWith(BASE) && r.indexOf('#') < 0 && r.length() < 2000) ret = r;
    String what = u != null ? u.getHost() : "steps";
    if (!Steps.supported(this)) { back("stno=1"); return; }
    if (Steps.granted(this)) { readBack(); return; }
    if ("connect".equals(what)) {
      try { requestPermissions(new String[]{StepsHC.PERM}, 31); } catch (Exception e) { back("stok=0"); }
    } else back("stok=0");
    // 혹시 응답이 없으면 5초 뒤 그냥 돌아감
    new Handler(Looper.getMainLooper()).postDelayed(() -> { if (!sent && !"connect".equals(what)) back("stok=0"); }, 5000);
  }

  @Override public void onRequestPermissionsResult(int rc, String[] p, int[] res) {
    if (Steps.granted(this)) readBack(); else back("stok=0");
  }

  private void readBack() {
    Steps.read(this, n -> {
      if (n >= 0) back("stp=" + n + "&std=" + Steps.today() + "&stok=1");
      else back("stok=1&sterr=1");
    });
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
