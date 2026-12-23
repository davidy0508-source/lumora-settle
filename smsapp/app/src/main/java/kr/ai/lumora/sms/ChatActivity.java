package kr.ai.lumora.sms;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.View;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Calendar;

/** 대화 화면 (1.5, 12/23): 받은 글·보낸 글 말풍선, 초안 고쳐 보내기 / 무시 / 직접 보내기 */
public class ChatActivity extends Activity {
  static final int PUR = InboxActivity.PUR;
  float dp; boolean dark; JSONObject th; boolean busy = false;
  LinearLayout msgs, bar; ScrollView sv; TextView hName, hSub; EditText ed; TextView send, skip;
  final Handler h = new Handler(Looper.getMainLooper());

  int px(float v) { return (int) (v * dp); }
  int bg() { return dark ? 0xFF121214 : 0xFFF7F7FA; }
  int fg() { return dark ? 0xFFEDEDF0 : 0xFF17171C; }
  int sub2() { return dark ? 0xFF9B9BA3 : 0xFF6E6E78; }
  GradientDrawable rr(int color, float a, float b, float c, float d) {
    GradientDrawable g = new GradientDrawable(); g.setColor(color);
    g.setCornerRadii(new float[]{px(a), px(a), px(b), px(b), px(c), px(c), px(d), px(d)}); return g;
  }
  TextView t(String s, float size, boolean bold, int color) {
    TextView x = new TextView(this); x.setText(s); x.setTextSize(size); x.setTextColor(color);
    if (bold) x.setTypeface(Typeface.DEFAULT_BOLD); return x;
  }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    dp = getResources().getDisplayMetrics().density;
    dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    int headBg = dark ? 0xFF1C1C20 : 0xFFFFFFFF;
    getWindow().setStatusBarColor(headBg);
    if (!dark) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
    try { th = new JSONObject(getIntent().getStringExtra("t")); } catch (Exception e) { finish(); return; }

    LinearLayout root = new LinearLayout(this); root.setOrientation(LinearLayout.VERTICAL); root.setBackgroundColor(bg());
    root.setFitsSystemWindows(true);

    LinearLayout head = new LinearLayout(this); head.setGravity(Gravity.CENTER_VERTICAL); head.setBackgroundColor(headBg);
    head.setPadding(px(4), px(8), px(8), px(8));
    TextView back = t("‹", 30, false, fg()); back.setGravity(Gravity.CENTER); back.setOnClickListener(v -> finish());
    head.addView(back, new LinearLayout.LayoutParams(px(44), px(44)));
    String nm = name();
    TextView av = t(nm.substring(0, 1), 15, true, PUR); av.setGravity(Gravity.CENTER);
    GradientDrawable c = new GradientDrawable(); c.setShape(GradientDrawable.OVAL); c.setColor(dark ? 0xFF2C2950 : 0xFFEEEDFE); av.setBackground(c);
    head.addView(av, new LinearLayout.LayoutParams(px(36), px(36)));
    LinearLayout tt = new LinearLayout(this); tt.setOrientation(LinearLayout.VERTICAL); tt.setPadding(px(10), 0, 0, 0);
    hName = t(nm, 16.5f, true, fg()); hName.setSingleLine(true); tt.addView(hName);
    hSub = t("", 12, false, sub2()); hSub.setSingleLine(true); tt.addView(hSub);
    head.addView(tt, new LinearLayout.LayoutParams(0, -2, 1f));
    final String dig = th.optString("dig");
    if (!dig.isEmpty()) {
      TextView ph = t("☎", 20, false, PUR); ph.setGravity(Gravity.CENTER);
      ph.setOnClickListener(v -> { try { startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + dig))); } catch (Exception ignore) {} });
      head.addView(ph, new LinearLayout.LayoutParams(px(44), px(44)));
    }
    root.addView(head);
    View hr = new View(this); hr.setBackgroundColor(dark ? 0xFF2A2A30 : 0xFFECECF1); root.addView(hr, new LinearLayout.LayoutParams(-1, px(1)));

    sv = new ScrollView(this); sv.setFillViewport(true);
    msgs = new LinearLayout(this); msgs.setOrientation(LinearLayout.VERTICAL); msgs.setPadding(px(12), px(12), px(12), px(12));
    sv.addView(msgs); root.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1f));

    bar = new LinearLayout(this); bar.setGravity(Gravity.CENTER_VERTICAL); bar.setBackgroundColor(headBg);
    bar.setPadding(px(8), px(8), px(8), px(8));
    skip = t("무시", 15, true, sub2()); skip.setGravity(Gravity.CENTER); skip.setPadding(px(10), 0, px(10), 0);
    skip.setOnClickListener(v -> new AlertDialog.Builder(this).setMessage("이 문의는 답장하지 않을까요?")
      .setPositiveButton("무시", (d, w) -> act("skip", "")).setNegativeButton("취소", null).show());
    bar.addView(skip, new LinearLayout.LayoutParams(-2, px(44)));
    ed = new EditText(this); ed.setTextSize(15.5f); ed.setTextColor(fg()); ed.setHintTextColor(sub2()); ed.setMaxLines(5);
    ed.setPadding(px(14), px(10), px(14), px(10));
    GradientDrawable eg = new GradientDrawable(); eg.setColor(dark ? 0xFF2A2A30 : 0xFFF1F1F5); eg.setCornerRadius(px(22)); ed.setBackground(eg);
    bar.addView(ed, new LinearLayout.LayoutParams(0, -2, 1f));
    send = t("➤", 18, true, 0xFFFFFFFF); send.setGravity(Gravity.CENTER);
    GradientDrawable sg = new GradientDrawable(); sg.setShape(GradientDrawable.OVAL); sg.setColor(PUR); send.setBackground(sg);
    LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(px(44), px(44)); slp.leftMargin = px(8);
    bar.addView(send, slp);
    send.setOnClickListener(v -> onSend());
    root.addView(bar);
    setContentView(root);
    draw();
  }

  String name() {
    String n = th.optString("name");
    return n.isEmpty() ? InboxActivity.fmtPhone(th.optString("dig")) : n;
  }
  boolean pending() { String s = th.optString("state"); return ("owner".equals(s) || "draft".equals(s)) && !th.optString("id").isEmpty(); }

  void draw() {
    String st = th.optString("state"), ch = th.optString("ch"), cls = th.optString("cls");
    String s2 = "앱 문의".equals(ch) ? "앱 문의" : InboxActivity.fmtPhone(th.optString("dig"));
    if ("owner".equals(st)) s2 += " · 대표님 판단 필요";
    else if ("auto".equals(st)) s2 += " · 자동으로 답장함";
    else if (!cls.isEmpty() && !"기사".equals(cls)) s2 += " · " + cls;
    hSub.setText(s2);

    msgs.removeAllViews();
    JSONArray L = th.optJSONArray("msgs"); if (L == null) L = new JSONArray();
    String lastDay = "";
    for (int i = 0; i < L.length(); i++) {
      JSONObject m = L.optJSONObject(i); String tm = m.optString("t");
      String day = tm.length() >= 10 ? tm.substring(0, 10) : "";
      if (!day.equals(lastDay)) {
        lastDay = day;
        TextView d = t(dayLabel(tm), 12, false, sub2()); d.setGravity(Gravity.CENTER); d.setPadding(0, px(10), 0, px(6));
        msgs.addView(d, new LinearLayout.LayoutParams(-1, -2));
      }
      bubble(m.optInt("me") == 1, m.optString("text"), tm.length() >= 16 ? tm.substring(11, 16) : "", m.optString("k"), null);
    }
    boolean p = pending();
    if (p && !th.optString("draft").isEmpty()) {
      String why = th.optString("why");
      bubble(true, th.optString("draft"), "", "draft", "초안" + (why.isEmpty() ? "" : " · " + why));
    } else if (p && "owner".equals(st)) {
      TextView n = t("대표님이 직접 답장해 주세요" + (th.optString("why").isEmpty() ? "" : "\n(" + th.optString("why") + ")"), 13, false, 0xFFE8833A);
      n.setGravity(Gravity.CENTER); n.setPadding(0, px(10), 0, 0); msgs.addView(n, new LinearLayout.LayoutParams(-1, -2));
    }
    // 아래 칸
    boolean free = !p && "문자".equals(ch) && th.optString("dig").matches("^01\\d{8,9}$");
    bar.setVisibility(p || free ? View.VISIBLE : View.GONE);
    skip.setVisibility(p ? View.VISIBLE : View.GONE);
    ed.setHint(p ? (th.optString("draft").isEmpty() ? "답장 쓰기" : "초안 고치기 (비우면 초안 그대로)") : "문자 보내기");
    sv.post(() -> sv.fullScroll(View.FOCUS_DOWN));
  }

  static String dayLabel(String t) {
    try { return Integer.parseInt(t.substring(5, 7)) + "월 " + Integer.parseInt(t.substring(8, 10)) + "일"; } catch (Exception e) { return ""; }
  }

  void bubble(boolean me, String text, String time, String k, String label) {
    LinearLayout row = new LinearLayout(this); row.setOrientation(LinearLayout.VERTICAL); row.setGravity(me ? Gravity.END : Gravity.START);
    row.setPadding(me ? px(48) : 0, px(3), me ? 0 : px(48), px(3));
    if (label != null) { TextView l = t(label, 11.5f, true, PUR); l.setPadding(px(4), 0, px(4), px(3)); row.addView(l); }
    LinearLayout line = new LinearLayout(this); line.setGravity(Gravity.BOTTOM);
    TextView b = t(text, 15.5f, false, fg()); b.setLineSpacing(0, 1.25f); b.setPadding(px(13), px(9), px(13), px(9));
    b.setTextIsSelectable(!"draft".equals(k));
    if ("draft".equals(k)) {
      GradientDrawable g = rr(dark ? 0xFF2C2950 : 0xFFEEEDFE, 16, 16, 4, 16);
      g.setStroke(px(1.3f), 0xFF7F77DD, px(5), px(3)); b.setBackground(g);
      b.setOnClickListener(v -> { ed.setText(text); ed.setSelection(ed.getText().length()); ed.requestFocus(); });
    } else if (me) {
      b.setTextColor(0xFFFFFFFF); b.setBackground(rr("auto".equals(k) ? 0xFF1D9E75 : PUR, 16, 16, 4, 16));
      if ("sending".equals(k)) b.setAlpha(0.6f);
    } else b.setBackground(rr(dark ? 0xFF26262C : 0xFFFFFFFF, 16, 16, 16, 4));
    String meta = "sending".equals(k) ? "보내는 중" : ("auto".equals(k) ? "자동 " : "") + time;
    TextView tm = t(meta, 11, false, sub2()); tm.setPadding(px(5), 0, px(5), px(2));
    if (me) { line.addView(tm); line.addView(b); } else { line.addView(b); line.addView(tm); }
    row.addView(line);
    msgs.addView(row, new LinearLayout.LayoutParams(-1, -2));
  }

  void onSend() {
    if (busy) return;
    String text = ed.getText().toString().trim();
    if (pending()) {
      if (text.isEmpty() && th.optString("draft").isEmpty()) { Toast.makeText(this, "보낼 내용을 써 주세요", Toast.LENGTH_SHORT).show(); return; }
      act("send", text);
    } else {
      if (text.isEmpty()) return;
      busy = true; send.setAlpha(0.4f);
      final String sec = Api.sp(this).getString("sec", "");
      new Thread(() -> {
        String msg;
        try {
          JSONObject r = Api.post(new JSONObject().put("act", "msgsend").put("sec", sec).put("dig", th.optString("dig")).put("name", th.optString("name")).put("text", text));
          msg = r.optBoolean("ok") ? sendNow() : "보내지 못함: " + r.optString("err");
        } catch (Exception e) { msg = "인터넷 문제로 못 보냈어요"; }
        done(msg, true);
      }).start();
    }
  }

  String sendNow() {
    int hr = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
    if (hr >= 8 && hr < 21) { try { Api.run(getApplicationContext()); } catch (Exception ignore) {} return "보냈어요"; }
    return "아침 8시에 보내요";
  }

  void act(String what, String text) {
    if (busy) return; busy = true; send.setAlpha(0.4f);
    final String sec = Api.sp(this).getString("sec", ""), id = th.optString("id");
    new Thread(() -> {
      String msg;
      try {
        JSONObject r = Api.post(new JSONObject().put("act", "msgact").put("sec", sec).put("id", id).put("do", what).put("text", text));
        if (!r.optBoolean("ok")) msg = "처리 못 함: " + r.optString("err");
        else if (r.optBoolean("already")) msg = "이미 처리된 건이에요";
        else if ("skip".equals(what)) msg = "무시했어요";
        else msg = id.startsWith("s:") ? sendNow() : "답변 올렸어요";
      } catch (Exception e) { msg = "인터넷 문제로 못 했어요. 다시 눌러 주세요"; }
      done(msg, !msg.startsWith("처리") && !msg.startsWith("인터넷"));
    }).start();
  }

  /** 결과 알리고, 같은 대화를 새로 받아 다시 그림 */
  void done(String msg, boolean ok) {
    JSONObject fresh = null;
    if (ok) try {
      JSONObject r = Api.post(new JSONObject().put("act", "msgbox").put("sec", Api.sp(this).getString("sec", "")));
      if (r.optBoolean("ok")) {
        Api.sp(this).edit().putString("box", r.toString()).apply();
        JSONArray L = r.optJSONArray("list");
        for (int i = 0; L != null && i < L.length(); i++) if (th.optString("k").equals(L.optJSONObject(i).optString("k"))) { fresh = L.optJSONObject(i); break; }
      }
    } catch (Exception ignore) {}
    final JSONObject f = fresh;
    h.post(() -> {
      busy = false; send.setAlpha(1f);
      Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
      if (ok) ed.setText("");
      if (f != null) { th = f; draw(); }
    });
  }
}
