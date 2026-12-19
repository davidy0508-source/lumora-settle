package kr.ai.lumora.rider;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import com.google.androidbrowserhelper.trusted.LauncherActivity;
import com.google.firebase.messaging.FirebaseMessaging;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

/** 앱 아이콘/알림을 누르면: 알림 권한 확인 → FCM 토큰을 주소(?fcm=)에 붙여 루모라 화면(TWA)을 연다 */
public class EntryActivity extends Activity {
  private boolean done = false;
  private String token = null;

  private boolean started = false;
  // 걸음 수 (12/19): 앱을 열 때 오늘 걸음 수를 같이 읽어 주소에 붙임 (기사앱·안드로이드 14 이상·권한 허용 때만)
  private boolean stepsSup = false;
  private volatile long stepsN = -1;
  private volatile boolean stepsPending = false;
  private volatile int stepsSh = -1;
  private long goT0 = 0;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    channel();
    try {
      stepsSup = Steps.supported(this);
      if (stepsSup && Steps.granted(this)) { stepsPending = true; Steps.read(this, n -> { stepsN = n; stepsPending = false; }); Steps.samsung(this, k -> stepsSh = (int) k); }
    } catch (Throwable t) { stepsPending = false; }
    // 앱을 열면 아이콘 숫자 배지·쌓인 알림 정리 (2026-12-15)
    try { getSharedPreferences("lm", MODE_PRIVATE).edit().putInt("badge", 0).apply(); getSystemService(NotificationManager.class).cancelAll(); Badge.set(this, 0); } catch (Exception e) { }
    // 새 버전이 있으면 구글 업데이트 화면을 먼저 띄움 (2026-12-15)
    new Handler(Looper.getMainLooper()).postDelayed(this::start, 3000);
    try {
      AppUpdateManager m = AppUpdateManagerFactory.create(this);
      m.getAppUpdateInfo().addOnSuccessListener(info -> {
        int a = info.updateAvailability();
        if ((a == UpdateAvailability.UPDATE_AVAILABLE || a == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS)
            && info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE) && !started && !began) {
          started = true;
          try { m.startUpdateFlowForResult(info, this, AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build(), 9); }
          catch (Exception e) { started = false; start(); }
        } else start();
      }).addOnFailureListener(e -> start());
    } catch (Exception e) { start(); }
  }

  @Override protected void onActivityResult(int rc, int res, Intent d) {
    super.onActivityResult(rc, res, d);
    if (rc == 9) { started = false; start(); }
  }

  private boolean began = false;
  private void start() {
    if (began || started) return; began = true;
    if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
      requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7);
    } else fetch();
  }

  @Override public void onRequestPermissionsResult(int rc, String[] p, int[] r) { fetch(); }

  private void fetch() {
    String cached = getSharedPreferences("lm", MODE_PRIVATE).getString("fcm", null);
    if (cached != null) { token = cached; }
    new Handler(Looper.getMainLooper()).postDelayed(this::go, cached != null ? 300 : 8000);
    try {
      FirebaseMessaging.getInstance().getToken().addOnCompleteListener(t -> {
        if (t.isSuccessful() && t.getResult() != null) {
          token = t.getResult();
          getSharedPreferences("lm", MODE_PRIVATE).edit().putString("fcm", token).apply();
        }
        go();
      });
    } catch (Exception e) { go(); }
  }

  private void go() {
    if (done) return;
    if (stepsPending) {   // 걸음 수 읽기는 보통 0.1~0.3초 — 최대 0.3초만 기다림 (12/19 대표: 느려짐)
      if (goT0 == 0) goT0 = SystemClock.uptimeMillis();
      if (SystemClock.uptimeMillis() - goT0 < 300) { new Handler(Looper.getMainLooper()).postDelayed(this::go, 50); return; }
    }
    done = true;
    String url = getIntent().getStringExtra("url");
    if (url == null || !url.startsWith(BuildConfig.START_URL)) url = BuildConfig.START_URL;
    Uri u = Uri.parse(url);
    if (token != null) u = u.buildUpon().appendQueryParameter("fcm", token).build();
    if (stepsSup) {
      Uri.Builder ub = u.buildUpon().appendQueryParameter("stv", "2").appendQueryParameter("stg", Steps.granted(this) ? "1" : "0");
      if (stepsN >= 0) ub.appendQueryParameter("stp", String.valueOf(stepsN)).appendQueryParameter("std", Steps.today()).appendQueryParameter("sts", "hc");
      if (stepsSh >= 0) ub.appendQueryParameter("ssh", String.valueOf(stepsSh));
      u = ub.build();
    }
    Intent i = new Intent(this, LauncherActivity.class);
    i.setAction(Intent.ACTION_VIEW);
    i.setData(u);
    startActivity(i);
    finish();
  }

  private void channel() {
    if (Build.VERSION.SDK_INT >= 26) {
      NotificationChannel c = new NotificationChannel("lumora", getString(R.string.ch_name), NotificationManager.IMPORTANCE_HIGH);
      c.setDescription(getString(R.string.ch_desc));
      getSystemService(NotificationManager.class).createNotificationChannel(c);
    }
  }
}
