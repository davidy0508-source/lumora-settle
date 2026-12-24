package kr.ai.lumora.sms;

import java.util.concurrent.TimeUnit;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;

/** 중앙 서버 알림 (1.8, 12/24): 문자함이 바뀌면(sig/sms) 바로 새로 불러옴. 파일 이름만 받고 내용은 안 받음 */
public class Hub {
  static final String WS = "wss://lumora-hub.lumora-kr.workers.dev/ws?app=watch";
  static final OkHttpClient C = new OkHttpClient.Builder().pingInterval(25, TimeUnit.SECONDS).build();
  final Runnable onSms; WebSocket ws; boolean on;

  Hub(Runnable onSms) { this.onSms = onSms; }

  void start() { on = true; open(); }
  void stop() { on = false; if (ws != null) { ws.close(1000, ""); ws = null; } }

  void open() {
    if (!on || ws != null) return;
    ws = C.newWebSocket(new Request.Builder().url(WS).build(), new WebSocketListener() {
      @Override public void onOpen(WebSocket w, Response r) { w.send("{\"t\":\"watch\"}"); }
      @Override public void onMessage(WebSocket w, String s) { if (s.contains("\"sig/sms\"")) onSms.run(); }
      @Override public void onClosed(WebSocket w, int c, String r) { again(w); }
      @Override public void onFailure(WebSocket w, Throwable t, Response r) { again(w); }
    });
  }
  void again(WebSocket w) {
    if (ws == w) ws = null;
    if (on) new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(this::open, 3000);
  }
}
