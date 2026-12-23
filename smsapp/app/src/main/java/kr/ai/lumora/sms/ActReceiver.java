package kr.ai.lumora.sms;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.RemoteInput;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import org.json.JSONObject;
import java.util.Calendar;

/** 알림 버튼: 보내기 / 고쳐서 보내기 / 무시, 요청은 승인 / 거절 / 되돌리기 → 저장창구(msgact) */
public class ActReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context c, Intent in) {
    final String id = in.getStringExtra("id"), what = in.getStringExtra("do");
    final int nid = in.getIntExtra("nid", 0);
    String t = in.getStringExtra("text") == null ? "" : in.getStringExtra("text").trim();
    Bundle ri = RemoteInput.getResultsFromIntent(in);
    if (ri != null && ri.getCharSequence("t") != null) t = ri.getCharSequence("t").toString().trim();
    final String text = t;
    final PendingResult pr = goAsync();
    final Context ac = c.getApplicationContext();
    new Thread(() -> {
      String msg;
      try {
        JSONObject r = Api.post(new JSONObject().put("act", "msgact").put("sec", Api.sp(ac).getString("sec", ""))
          .put("id", id).put("do", what.equals("skip") || what.equals("approve") || what.equals("reject") || what.equals("undo") ? what : "send").put("text", text));
        if (!r.optBoolean("ok")) msg = "처리 못 함: " + r.optString("err");
        else if (r.optBoolean("already")) msg = "이미 처리된 건이에요";
        else if ("skip".equals(what)) msg = null;
        else if ("approve".equals(what)) msg = "승인했어요 · 처리 시작 (끝나면 알림)";
        else if ("reject".equals(what)) msg = "거절했어요";
        else if ("undo".equals(what)) msg = "되돌리기 시작 (끝나면 알림)";
        else {
          int h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
          if (id.startsWith("s:") && h >= 8 && h < 21) { try { Api.run(ac); } catch (Exception ignore) {} }
          msg = id.startsWith("s:") ? (h >= 8 && h < 21 ? "보냈어요" : "아침 8시에 보내요") : "답변 올렸어요 (기사에게 알림 감)";
        }
      } catch (Exception e) { msg = "인터넷 문제로 못 보냈어요. 다시 눌러 주세요"; }
      NotificationManager nm = ac.getSystemService(NotificationManager.class);
      if (msg == null) nm.cancel(nid);
      else {
        try {
          nm.notify(nid, new Notification.Builder(ac, "botauto").setSmallIcon(android.R.drawable.sym_action_email)
            .setContentTitle(msg).setContentText(text).setTimeoutAfter(msg.startsWith("인터넷") || msg.startsWith("처리") ? 3600000L : 8000L).build());
        } catch (SecurityException ignore) {}
      }
      pr.finish();
    }).start();
  }
}
