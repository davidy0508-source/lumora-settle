package kr.ai.lumora.sms;

import android.app.Activity;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import org.json.JSONArray;

/**
 * 알림 '자세히' 화면 (1.6, 12/23 대표 승인 시안).
 * 답장(auto/draft/owner)과 요청(req = 승인 필요, done = 처리 끝)을 같은 틀로 보여 줌:
 * 위 제목줄 + 상태 꼬리표 / 기사 카드(받은 글) / 할 일·확인한 사실 / 보낼 답장 / 아래 버튼
 */
public class ReadActivity extends Activity {
  LinearLayout box; float dp; boolean dark;
  static final int PURPLE = 0xFF6D4AFF;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    dp = getResources().getDisplayMetrics().density;
    dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    draw(getIntent());
  }
  @Override protected void onNewIntent(Intent in) { super.onNewIntent(in); setIntent(in); draw(in); }

  int px(int v) { return (int) (v * dp); }
  int fg() { return dark ? 0xFFEDEBF5 : 0xFF1D1B26; }
  int sub() { return dark ? 0xFFA19DB8 : 0xFF8A86A0; }
  int bg() { return dark ? 0xFF14121C : 0xFFF6F5FB; }
  int cardBg() { return dark ? 0xFF1F1C2B : Color.WHITE; }
  int line() { return dark ? 0xFF2E2A3E : 0xFFECEAF4; }

  GradientDrawable round(int color, int r) { GradientDrawable g = new GradientDrawable(); g.setColor(color); g.setCornerRadius(px(r)); return g; }

  TextView text(String s, float size, boolean bold, int color) {
    TextView t = new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color); t.setLineSpacing(0, 1.3f);
    if (bold) t.setTypeface(Typeface.DEFAULT_BOLD); return t;
  }
  LinearLayout card() {
    LinearLayout c = new LinearLayout(this); c.setOrientation(LinearLayout.VERTICAL); c.setPadding(px(16), px(14), px(16), px(14));
    GradientDrawable g = round(cardBg(), 16); g.setStroke(px(1), line()); c.setBackground(g);
    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    lp.bottomMargin = px(10); box.addView(c, lp); return c;
  }
  void label(LinearLayout c, String s) { TextView t = text(s, 12, true, sub()); t.setPadding(0, 0, 0, px(6)); c.addView(t); }

  /** 꼬리표 색: o=주황(판단·돈), g=초록(자동·완료), p=보라(확인) */
  TextView pill(String s, char kind) {
    int b, f;
    if (kind == 'g') { b = dark ? 0xFF16331F : 0xFFE8F8EE; f = dark ? 0xFF6FD69A : 0xFF1F8A4C; }
    else if (kind == 'o') { b = dark ? 0xFF3A2414 : 0xFFFFF1E6; f = dark ? 0xFFFFA45C : 0xFFC4580E; }
    else { b = dark ? 0xFF2A2350 : 0xFFEFEAFF; f = dark ? 0xFFB9A6FF : 0xFF5A37E0; }
    TextView t = text(s, 12, true, f); t.setBackground(round(b, 12)); t.setPadding(px(10), px(4), px(10), px(4)); return t;
  }

  TextView btn(LinearLayout row, String s, int b, int f, float w) {
    TextView x = text(s, 16, true, f); x.setGravity(Gravity.CENTER); x.setBackground(round(b, 14));
    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, px(52), w); lp.setMargins(px(4), 0, px(4), 0);
    row.addView(x, lp); return x;
  }

  void draw(Intent in) {
    final String id = in.getStringExtra("id"), kind = s(in.getStringExtra("kind"));
    final int nid = in.getIntExtra("nid", 0);
    String name = s(in.getStringExtra("name")), ch = s(in.getStringExtra("ch")), q = s(in.getStringExtra("q"));
    final String d = s(in.getStringExtra("draft"));
    String why = s(in.getStringExtra("why")), rtype = s(in.getStringExtra("rtype")), time = s(in.getStringExtra("t"));
    boolean money = in.getBooleanExtra("money", false), undo = in.getBooleanExtra("undo", false);
    if (id == null) { startActivity(new Intent(this, InboxActivity.class)); finish(); return; }

    final boolean req = "req".equals(kind), done = "done".equals(kind), auto = "auto".equals(kind);
    final boolean readOnly = auto || done;

    // 전체 틀: 위 제목줄 / 가운데 스크롤 / 아래 버튼
    LinearLayout root = new LinearLayout(this); root.setOrientation(LinearLayout.VERTICAL); root.setBackgroundColor(bg());
    setContentView(root);
    getWindow().setStatusBarColor(cardBg());
    if (!dark) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);

    LinearLayout top = new LinearLayout(this); top.setOrientation(LinearLayout.HORIZONTAL); top.setGravity(Gravity.CENTER_VERTICAL);
    top.setPadding(px(10), px(12), px(16), px(12)); top.setBackgroundColor(cardBg());
    TextView back = text("‹", 28, false, PURPLE); back.setPadding(px(8), 0, px(10), px(4));
    back.setOnClickListener(v -> finish()); top.addView(back);
    String head = (req || done ? "요청 · " + (rtype.isEmpty() ? "기사 요청" : rtype) : "답장 · " + (ch.isEmpty() ? "기사 문의" : ch));
    TextView tt = text(head, 18, true, fg()); tt.setSingleLine(true);
    top.addView(tt, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
    String tag; char tk;
    if (req) { tag = money ? "승인 필요 · 돈 걸림" : "승인 필요"; tk = 'o'; }
    else if (done) { tag = "완료"; tk = 'g'; }
    else if (auto) { tag = "자동 보냄"; tk = 'g'; }
    else if ("owner".equals(kind)) { tag = "대표 판단"; tk = 'o'; }
    else { tag = "답장 확인"; tk = 'p'; }
    top.addView(pill(tag, tk));
    root.addView(top);
    View hr = new View(this); hr.setBackgroundColor(line()); root.addView(hr, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, px(1)));

    ScrollView sv = new ScrollView(this);
    box = new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); box.setPadding(px(14), px(12), px(14), px(12));
    sv.addView(box); root.addView(sv, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

    // 1. 기사 카드
    LinearLayout c1 = card();
    LinearLayout who = new LinearLayout(this); who.setOrientation(LinearLayout.HORIZONTAL); who.setGravity(Gravity.CENTER_VERTICAL);
    String nm = name.isEmpty() ? "모르는 번호" : name;
    TextView av = text(nm.substring(0, 1), 16, true, dark ? 0xFFB9A6FF : 0xFF5A37E0); av.setGravity(Gravity.CENTER);
    GradientDrawable ag = new GradientDrawable(); ag.setShape(GradientDrawable.OVAL); ag.setColor(dark ? 0xFF2A2350 : 0xFFE4DCFF); av.setBackground(ag);
    who.addView(av, new LinearLayout.LayoutParams(px(40), px(40)));
    LinearLayout nmBox = new LinearLayout(this); nmBox.setOrientation(LinearLayout.VERTICAL); nmBox.setPadding(px(10), 0, 0, 0);
    nmBox.addView(text(nm, 16, true, fg()));
    String line2 = ch + (time.isEmpty() ? "" : (ch.isEmpty() ? "" : " · ") + time);
    if (!line2.isEmpty()) nmBox.addView(text(line2, 12, false, sub()));
    who.addView(nmBox); c1.addView(who);
    if (!q.isEmpty()) {
      TextView qv = text(q, 15, false, fg()); qv.setTextIsSelectable(true); qv.setPadding(px(12), px(9), px(12), px(9));
      GradientDrawable qg = new GradientDrawable(); qg.setColor(dark ? 0xFF2A2638 : 0xFFF1EFFA);
      qg.setCornerRadii(new float[]{px(12), px(12), px(12), px(12), px(12), px(12), px(4), px(4)}); qv.setBackground(qg);
      LinearLayout.LayoutParams ql = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT); ql.topMargin = px(10);
      c1.addView(qv, ql);
    }

    // 2. 할 일 / 한 일 / 확인한 사실 (서버가 steps 목록을 주면 그대로, 없으면 이유 한 줄)
    JSONArray steps = null;
    try { String sj = in.getStringExtra("steps"); if (sj != null && !sj.isEmpty()) steps = new JSONArray(sj); } catch (Exception ignore) {}
    if ((steps != null && steps.length() > 0) || (!why.isEmpty() && !auto)) {
      LinearLayout c2 = card();
      label(c2, req ? "승인하면 자동으로 하는 일" : done ? "한 일" : "봇이 확인한 사실");
      if (steps != null && steps.length() > 0) for (int i = 0; i < steps.length(); i++) row(c2, done ? "✓" : String.valueOf(i + 1), steps.optString(i), i > 0, done);
      if (!why.isEmpty() && !done) row(c2, (steps == null ? 1 : steps.length() + 1) + "", (req ? "확인할 점: " : "판단 이유: ") + why, steps != null && steps.length() > 0, false);
    }

    // 3. 답장
    final EditText ed = new EditText(this);
    if (!d.isEmpty() || !readOnly) {
      LinearLayout c3 = card();
      label(c3, readOnly ? "보낸 답장" : "기사에게 보낼 답장");
      ed.setText(d); ed.setTextSize(15); ed.setTextColor(readOnly ? Color.WHITE : fg()); ed.setLineSpacing(0, 1.35f);
      ed.setPadding(px(12), px(10), px(12), px(10)); ed.setHint("보낼 답장을 써 주세요"); ed.setHintTextColor(sub());
      if (readOnly) { ed.setKeyListener(null); ed.setFocusable(false); ed.setTextIsSelectable(true); }
      if (readOnly) ed.setBackground(round(PURPLE, 12));
      else { GradientDrawable dg = round(dark ? 0xFF221D33 : 0xFFFAF8FF, 12); dg.setStroke(px(2), dark ? 0xFF7E66D9 : 0xFFA58BFF, px(6), px(4)); ed.setBackground(dg); }
      c3.addView(ed);
    }

    // 4. 아래 버튼
    LinearLayout bar = new LinearLayout(this); bar.setOrientation(LinearLayout.HORIZONTAL);
    bar.setPadding(px(10), px(10), px(10), px(16)); bar.setBackgroundColor(cardBg());
    View hr2 = new View(this); hr2.setBackgroundColor(line()); root.addView(hr2, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, px(1)));
    root.addView(bar);
    int redB = dark ? 0xFF3A1C1C : 0xFFFDECEA, redF = dark ? 0xFFFF8A80 : 0xFFD9473F;
    int subB = dark ? 0xFF2A2350 : 0xFFEFEAFF, subF = dark ? 0xFFB9A6FF : 0xFF5A37E0;
    if (readOnly) {
      if (undo) btn(bar, "되돌리기", subB, subF, 1f).setOnClickListener(v -> { fire(id, "undo", nid, ""); finish(); });
      btn(bar, "닫기", PURPLE, Color.WHITE, 2f).setOnClickListener(v -> { cancel(nid); finish(); });
      return;
    }
    btn(bar, req ? "거절" : "무시", redB, redF, 1f).setOnClickListener(v -> { fire(id, req ? "reject" : "skip", nid, edited(ed, d)); finish(); });
    btn(bar, "고쳐서", subB, subF, 1f).setOnClickListener(v -> {
      ed.requestFocus(); ed.setSelection(ed.getText().length());
      getSystemService(InputMethodManager.class).showSoftInput(ed, InputMethodManager.SHOW_IMPLICIT);
    });
    btn(bar, req ? "승인하고 실행" : "보내기", PURPLE, Color.WHITE, 2f).setOnClickListener(v -> {
      String t = ed.getText().toString().trim();
      if (!req && t.isEmpty()) { ed.setError("보낼 글을 써 주세요"); return; }
      fire(id, req ? "approve" : "send", nid, edited(ed, d)); finish();
    });
  }

  /** 할 일 한 줄: 동그라미 번호(완료면 초록 ✓) + 내용 */
  void row(LinearLayout c, String n, String s, boolean dash, boolean ok) {
    LinearLayout r = new LinearLayout(this); r.setOrientation(LinearLayout.HORIZONTAL); r.setPadding(0, px(7), 0, px(7));
    if (dash) { View h = new View(this); h.setBackgroundColor(line()); c.addView(h, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, px(1))); }
    TextView b = text(n, 11, true, Color.WHITE); b.setGravity(Gravity.CENTER);
    GradientDrawable g = new GradientDrawable(); g.setShape(GradientDrawable.OVAL); g.setColor(ok ? 0xFF22A35A : PURPLE); b.setBackground(g);
    LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(px(22), px(22)); bl.rightMargin = px(10); bl.topMargin = px(1);
    r.addView(b, bl);
    TextView t = text(s, 14, false, fg()); t.setTextIsSelectable(true);
    r.addView(t, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
    c.addView(r);
  }

  static String s(String v) { return v == null ? "" : v; }
  /** 고치지 않았으면 빈칸(서버가 초안 그대로 보냄) */
  static String edited(EditText ed, String d) { String t = ed.getText().toString().trim(); return t.equals(d.trim()) ? "" : t; }

  void cancel(int nid) { getSystemService(NotificationManager.class).cancel(nid); }

  /** 알림 버튼과 같은 길(ActReceiver)로 처리 */
  void fire(String id, String what, int nid, String text) {
    sendBroadcast(new Intent(this, ActReceiver.class).setPackage(getPackageName())
      .putExtra("id", id).putExtra("do", what).putExtra("nid", nid).putExtra("text", text));
  }
}
