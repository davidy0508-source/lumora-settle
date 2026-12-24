package kr.ai.lumora.sms;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import org.json.JSONArray;
import org.json.JSONObject;

/** 문자함 (1.5, 12/23): 기사별 대화 목록 — 확인 대기 / 자동 보냄 / 전체 / 무시 */
public class InboxActivity extends Activity {
  static final int PUR = 0xFF534AB7, ORG = 0xFFE8833A, TEAL = 0xFF1D9E75, GREY = 0xFF9A9AA0;
  float dp; boolean dark; int tab = 0; JSONObject data;
  LinearLayout list, tabs; TextView sub, pill;
  final Handler h = new Handler(Looper.getMainLooper());
  boolean loading = false, visible = false;
  final Runnable tick = new Runnable() { public void run() { if (visible) { load(); h.postDelayed(this, 30000); } } };
  // 1.8: 중앙 서버가 "문자함 바뀜"을 알리면 0.3초 뒤 바로 새로 불러옴 (30초 기다리지 않음)
  boolean again = false;
  final Runnable soon = () -> { if (visible) { if (loading) again = true; else load(); } };
  final Hub hub = new Hub(() -> { h.removeCallbacks(soon); h.postDelayed(soon, 300); });

  int px(float v) { return (int) (v * dp); }
  int bg() { return dark ? 0xFF121214 : 0xFFF7F7FA; }
  int card() { return dark ? 0xFF1C1C20 : 0xFFFFFFFF; }
  int fg() { return dark ? 0xFFEDEDF0 : 0xFF17171C; }
  int sub2() { return dark ? 0xFF9B9BA3 : 0xFF6E6E78; }
  int line() { return dark ? 0xFF2A2A30 : 0xFFECECF1; }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    dp = getResources().getDisplayMetrics().density;
    dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    getWindow().setStatusBarColor(bg());
    if (!dark) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
    LinearLayout root = new LinearLayout(this); root.setOrientation(LinearLayout.VERTICAL); root.setBackgroundColor(bg());
    root.setFitsSystemWindows(true);

    // 머리
    LinearLayout head = new LinearLayout(this); head.setGravity(Gravity.CENTER_VERTICAL); head.setPadding(px(20), px(14), px(10), px(6));
    LinearLayout tt = new LinearLayout(this); tt.setOrientation(LinearLayout.VERTICAL);
    TextView title = t("문자함", 26, true, fg()); tt.addView(title);
    sub = t("불러오는 중…", 13, false, sub2()); tt.addView(sub);
    head.addView(tt, new LinearLayout.LayoutParams(0, -2, 1f));
    pill = t("", 13, true, 0xFFFFFFFF); pill.setPadding(px(12), px(7), px(12), px(7));
    pill.setOnClickListener(v -> toggleAuto()); head.addView(pill);
    TextView re = icon("⟳"); re.setOnClickListener(v -> { sub.setText("새로 고치는 중…"); load(); }); head.addView(re);
    TextView set = icon("⚙"); set.setOnClickListener(v -> startActivity(new Intent(this, MainActivity.class))); head.addView(set);
    root.addView(head);

    tabs = new LinearLayout(this); tabs.setPadding(px(12), px(6), px(12), 0);
    root.addView(tabs);
    View hr = new View(this); hr.setBackgroundColor(line()); root.addView(hr, new LinearLayout.LayoutParams(-1, px(1)));

    ScrollView sv = new ScrollView(this);
    list = new LinearLayout(this); list.setOrientation(LinearLayout.VERTICAL); list.setPadding(0, px(4), 0, px(24));
    sv.addView(list); root.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1f));
    setContentView(root);

    String c = Api.sp(this).getString("box", "");
    if (!c.isEmpty()) try { data = new JSONObject(c); } catch (Exception ignore) {}
    render();
  }

  @Override protected void onResume() {
    super.onResume();
    if (Api.sp(this).getString("sec", "").isEmpty()) { startActivity(new Intent(this, MainActivity.class)); finish(); return; }
    SmsService.start(this);
    visible = true; h.removeCallbacks(tick); h.post(tick); hub.start();
  }
  @Override protected void onPause() { super.onPause(); visible = false; h.removeCallbacks(tick); h.removeCallbacks(soon); hub.stop(); }

  TextView t(String s, float size, boolean bold, int color) {
    TextView x = new TextView(this); x.setText(s); x.setTextSize(size); x.setTextColor(color);
    if (bold) x.setTypeface(Typeface.DEFAULT_BOLD); return x;
  }
  TextView icon(String s) {
    TextView x = t(s, 22, false, sub2()); x.setGravity(Gravity.CENTER);
    x.setLayoutParams(new LinearLayout.LayoutParams(px(44), px(44))); return x;
  }
  GradientDrawable round(int color, float r) { GradientDrawable g = new GradientDrawable(); g.setColor(color); g.setCornerRadius(px(r)); return g; }

  void load() {
    if (loading) return; loading = true;
    final String sec = Api.sp(this).getString("sec", "");
    new Thread(() -> {
      JSONObject r = null;
      try { r = Api.post(new JSONObject().put("act", "msgbox").put("sec", sec)); } catch (Exception ignore) {}
      final JSONObject rr = r;
      h.post(() -> {
        loading = false;
        if (again) { again = false; h.postDelayed(soon, 100); }
        if (rr != null && rr.optBoolean("ok")) { data = rr; Api.sp(this).edit().putString("box", rr.toString()).apply(); render(); }
        else sub.setText(rr == null ? "인터넷 연결을 확인해 주세요" : "불러오지 못함: " + rr.optString("err"));
      });
    }).start();
  }

  void toggleAuto() {
    if (data == null) return;
    final boolean on = data.optBoolean("auto");
    new AlertDialog.Builder(this)
      .setTitle(on ? "자동 답장을 끌까요?" : "자동 답장을 켤까요?")
      .setMessage(on ? "끄면 모든 답장을 대표님이 확인한 뒤에 보내요." : "켜면 확인이 필요 없는 문의는 바로 답장해요.\n돈·계약·정책 문의는 계속 대표님께 물어봐요.")
      .setPositiveButton(on ? "끄기" : "켜기", (d, w) -> {
        final String sec = Api.sp(this).getString("sec", "");
        new Thread(() -> {
          try { Api.post(new JSONObject().put("act", "msgauto").put("sec", sec).put("auto", on ? "0" : "1")); } catch (Exception ignore) {}
          h.post(this::load);
        }).start();
        try { data.put("auto", !on); } catch (Exception ignore) {}
        render();
      }).setNegativeButton("취소", null).show();
  }

  static boolean inTab(String st, int tab) {
    switch (tab) {
      case 0: return "owner".equals(st) || "draft".equals(st);
      case 1: return "auto".equals(st);
      case 3: return "skip".equals(st);
      default: return true;
    }
  }

  void render() {
    JSONArray L = data == null ? new JSONArray() : data.optJSONArray("list");
    if (L == null) L = new JSONArray();
    if (data != null) {
      sub.setText("오늘 " + data.optInt("today") + "건 · 자동 답장 " + data.optInt("autoToday") + "건");
      boolean on = data.optBoolean("auto");
      pill.setText(on ? "⚡ 자동 켜짐" : "자동 꺼짐");
      pill.setTextColor(on ? 0xFFFFFFFF : sub2());
      pill.setBackground(round(on ? PUR : (dark ? 0xFF2A2A30 : 0xFFEDEDF2), 20));
    }
    int[] cnt = new int[4];
    for (int i = 0; i < L.length(); i++) { String st = L.optJSONObject(i).optString("state"); for (int k = 0; k < 4; k++) if (inTab(st, k)) cnt[k]++; }
    tabs.removeAllViews();
    String[] names = {"확인 대기", "자동 보냄", "전체", "무시"};
    for (int k = 0; k < 4; k++) {
      final int kk = k; boolean sel = k == tab;
      LinearLayout cell = new LinearLayout(this); cell.setOrientation(LinearLayout.VERTICAL); cell.setGravity(Gravity.CENTER_HORIZONTAL);
      TextView x = t(names[k] + (k == 0 && cnt[0] > 0 ? " " + cnt[0] : ""), 14.5f, sel, sel ? (k == 0 && cnt[0] > 0 ? PUR : fg()) : sub2());
      x.setPadding(px(6), px(8), px(6), px(9)); x.setGravity(Gravity.CENTER); cell.addView(x);
      View u = new View(this); u.setBackground(round(sel ? PUR : 0, 2));
      cell.addView(u, new LinearLayout.LayoutParams(-1, px(3)));
      cell.setOnClickListener(v -> { tab = kk; render(); });
      tabs.addView(cell, new LinearLayout.LayoutParams(0, -2, 1f));
    }
    list.removeAllViews();
    int shown = 0;
    String today = data == null ? "" : data.optString("at");
    today = today.length() >= 10 ? today.substring(0, 10) : today;
    for (int i = 0; i < L.length(); i++) {
      JSONObject x = L.optJSONObject(i);
      if (!inTab(x.optString("state"), tab)) continue;
      list.addView(row(x, today)); shown++;
    }
    if (shown == 0) {
      TextView e = t(data == null ? "불러오는 중…" : (tab == 0 ? "확인할 문자가 없어요" : "문자가 없어요"), 15, false, sub2());
      e.setGravity(Gravity.CENTER); e.setPadding(0, px(80), 0, 0); list.addView(e);
    }
  }

  static int dotColor(String st) {
    switch (st) { case "owner": return ORG; case "draft": return PUR; case "auto": return TEAL; default: return 0; }
  }

  View row(final JSONObject x, String today) {
    String st = x.optString("state"), name = x.optString("name"), ch = x.optString("ch"), cls = x.optString("cls");
    if (name.isEmpty()) name = fmtPhone(x.optString("dig"));
    boolean grey = "skip".equals(st) || ("none".equals(st) && !"기사".equals(cls));
    LinearLayout r = new LinearLayout(this); r.setGravity(Gravity.CENTER_VERTICAL); r.setPadding(px(18), px(12), px(16), px(12));
    r.setBackgroundResource(android.R.drawable.list_selector_background);

    // 얼굴
    FrameLayout av = new FrameLayout(this);
    TextView ini = t(name.isEmpty() ? "?" : name.substring(0, 1), 18, true, grey ? (dark ? 0xFFB0B0B8 : 0xFF7A7A84) : PUR);
    ini.setGravity(Gravity.CENTER);
    GradientDrawable c = new GradientDrawable(); c.setShape(GradientDrawable.OVAL);
    c.setColor(grey ? (dark ? 0xFF2A2A30 : 0xFFEDEDF1) : (dark ? 0xFF2C2950 : 0xFFEEEDFE)); ini.setBackground(c);
    av.addView(ini, new FrameLayout.LayoutParams(px(48), px(48)));
    int dc = dotColor(st);
    if (dc != 0) {
      View dot = new View(this); GradientDrawable g = new GradientDrawable(); g.setShape(GradientDrawable.OVAL); g.setColor(dc);
      g.setStroke(px(2.5f), bg()); dot.setBackground(g);
      FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(px(15), px(15)); lp.gravity = Gravity.BOTTOM | Gravity.END; av.addView(dot, lp);
    }
    r.addView(av, new LinearLayout.LayoutParams(px(50), px(50)));

    // 가운데
    LinearLayout mid = new LinearLayout(this); mid.setOrientation(LinearLayout.VERTICAL); mid.setPadding(px(13), 0, px(8), 0);
    TextView nm = t(name + ("앱 문의".equals(ch) ? "  · 앱 문의" : ""), 16, true, grey ? sub2() : fg());
    nm.setSingleLine(true); nm.setEllipsize(TextUtils.TruncateAt.END); mid.addView(nm);
    JSONArray ms = x.optJSONArray("msgs"); JSONObject last = ms != null && ms.length() > 0 ? ms.optJSONObject(ms.length() - 1) : null;
    String pv = last == null ? "" : (last.optInt("me") == 1 ? "↳ " : "") + last.optString("text").replace('\n', ' ');
    TextView p = t(pv, 14, false, sub2()); p.setSingleLine(true); p.setEllipsize(TextUtils.TruncateAt.END); p.setPadding(0, px(2), 0, 0);
    mid.addView(p);
    String sl; int sc;
    switch (st) {
      case "owner": sl = "대표님 판단" + (x.optString("why").isEmpty() ? "" : " · " + x.optString("why")); sc = ORG; break;
      case "draft": sl = "초안 준비됨"; sc = PUR; break;
      case "auto": sl = "자동으로 보냄"; sc = TEAL; break;
      case "sent": sl = "답장함"; sc = sub2(); break;
      case "skip": sl = (cls.isEmpty() || "기사".equals(cls) ? "무시함" : cls + " · 답장 안 함"); sc = GREY; break;
      default: sl = cls.isEmpty() || "기사".equals(cls) ? "" : cls + " · 답장 안 함"; sc = GREY;
    }
    if (!sl.isEmpty()) { TextView s = t(sl, 12.5f, "owner".equals(st) || "draft".equals(st), sc); s.setSingleLine(true); s.setEllipsize(TextUtils.TruncateAt.END); s.setPadding(0, px(3), 0, 0); mid.addView(s); }
    r.addView(mid, new LinearLayout.LayoutParams(0, -2, 1f));

    // 오른쪽
    LinearLayout rt = new LinearLayout(this); rt.setOrientation(LinearLayout.VERTICAL); rt.setGravity(Gravity.END);
    rt.addView(t(when(x.optString("t"), today), 12, false, sub2()));
    int n = x.optInt("n");
    if (n > 0 && ("owner".equals(st) || "draft".equals(st))) {
      TextView b = t(n > 99 ? "99+" : String.valueOf(n), 11.5f, true, 0xFFFFFFFF); b.setGravity(Gravity.CENTER);
      b.setMinWidth(px(22)); b.setPadding(px(6), px(2), px(6), px(2)); b.setBackground(round(PUR, 11));
      LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-2, -2); lp.topMargin = px(6); rt.addView(b, lp);
    }
    r.addView(rt);
    r.setOnClickListener(v -> startActivity(new Intent(this, ChatActivity.class).putExtra("t", x.toString())));
    return r;
  }

  static String when(String t, String today) {
    if (t.length() < 16) return t;
    if (t.startsWith(today)) return t.substring(11, 16);
    try { return Integer.parseInt(t.substring(5, 7)) + "/" + Integer.parseInt(t.substring(8, 10)); } catch (Exception e) { return t.substring(5, 10); }
  }
  static String fmtPhone(String d) {
    if (d.length() == 11) return d.substring(0, 3) + "-" + d.substring(3, 7) + "-" + d.substring(7);
    if (d.length() == 10) return d.substring(0, 3) + "-" + d.substring(3, 6) + "-" + d.substring(6);
    return d;
  }
}
