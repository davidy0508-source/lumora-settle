package kr.ai.lumora.rider;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.util.Map;

/** 루모라 서버가 보낸 알림을 '루모라 라이더' 이름으로 직접 띄움 */
public class PushService extends FirebaseMessagingService {
  @Override public void onNewToken(String t) {
    getSharedPreferences("lm", MODE_PRIVATE).edit().putString("fcm", t).apply();
  }

  @Override public void onMessageReceived(RemoteMessage m) {
    Map<String, String> d = m.getData();
    String title = d.get("title"), body = d.get("body"), url = d.get("url");
    if (title == null && m.getNotification() != null) { title = m.getNotification().getTitle(); body = m.getNotification().getBody(); }
    if (title == null) title = "루모라";
    if (body == null) body = "";
    NotificationManager nm = getSystemService(NotificationManager.class);
    if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel("lumora") == null) {
      nm.createNotificationChannel(new NotificationChannel("lumora", getString(R.string.ch_name), NotificationManager.IMPORTANCE_HIGH));
    }
    Intent i = new Intent(this, EntryActivity.class);
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
    if (url != null) i.putExtra("url", url);
    int id = (int) (System.currentTimeMillis() & 0x7fffffff);
    PendingIntent pi = PendingIntent.getActivity(this, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    // 앱 아이콘 숫자 배지: 앱을 열기 전까지 받은 알림 수 (2026-12-15)
    int cnt = getSharedPreferences("lm", MODE_PRIVATE).getInt("badge", 0) + 1;
    getSharedPreferences("lm", MODE_PRIVATE).edit().putInt("badge", cnt).apply();
    NotificationCompat.Builder n = new NotificationCompat.Builder(this, "lumora")
      .setSmallIcon(R.drawable.ic_stat)
      .setContentTitle(title)
      .setContentText(body)
      .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
      .setPriority(NotificationCompat.PRIORITY_HIGH)
      .setAutoCancel(true)
      .setNumber(cnt)
      .setBadgeIconType(NotificationCompat.BADGE_ICON_SMALL)
      .setContentIntent(pi);
    try { nm.notify(id, n.build()); } catch (SecurityException e) { }
    Badge.set(this, cnt);
  }
}
