package kr.ai.lumora.sms;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import java.util.Calendar;

/** 바로 보내기 (12/19 대표 "다음번엔 바로바로"): 앱을 계속 켜 두고 30초마다 보낼 문자를 확인. 08~21시만 확인. */
public class SmsService extends Service {
  static final int EVERY_SEC = 30;
  static volatile boolean running = false;
  Thread loop;

  static void start(Context c) {
    if (Api.sp(c).getString("sec", "").isEmpty()) return;
    Intent i = new Intent(c, SmsService.class);
    try { if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i); }
    catch (Exception e) { Api.log(c, "바로 보내기 시작 못 함: " + e.getMessage()); }
  }

  @Override public int onStartCommand(Intent intent, int flags, int id) {
    NotificationManager nm = getSystemService(NotificationManager.class);
    nm.createNotificationChannel(new NotificationChannel("wait", "문자 대기 (항상 켜짐)", NotificationManager.IMPORTANCE_MIN));
    PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    Notification n = new Notification.Builder(this, "wait").setSmallIcon(android.R.drawable.sym_action_email)
      .setContentTitle("루모라 문자 대기 중").setContentText("문자를 올리면 30초 안에 보내요 (아침 8시~밤 9시)")
      .setOngoing(true).setContentIntent(open).build();
    if (Build.VERSION.SDK_INT >= 34) startForeground(7, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
    else startForeground(7, n);
    if (loop == null || !loop.isAlive()) {
      running = true;
      loop = new Thread(() -> {
        while (running) {
          int h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
          try { CpScan.run(getApplicationContext()); } catch (Exception e) { /* 본사 문자: 다음 차례에 다시 */ }
          if (h >= 8 && h < 21) {
            try { Api.run(getApplicationContext()); } catch (Exception e) { /* 인터넷 끊김 등: 다음 차례에 다시 */ }
          }
          try { Thread.sleep(EVERY_SEC * 1000L); } catch (InterruptedException e) { break; }
        }
      });
      loop.start();
    }
    return START_STICKY;
  }

  @Override public void onDestroy() { running = false; if (loop != null) loop.interrupt(); super.onDestroy(); }
  @Override public IBinder onBind(Intent i) { return null; }
}
