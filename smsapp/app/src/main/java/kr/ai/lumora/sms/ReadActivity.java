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
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** 알림을 누르면 여는 화면: 받은 글·초안을 크게 보여 주고, 초안을 고쳐서 보내기/무시 (12/23) */
public class ReadActivity extends Activity {
  LinearLayout box; float dp; boolean dark;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    dp = getResources().getDisplayMetrics().density;
    dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    draw(getIntent());
  }
  @Override protected void onNewIntent(Intent in) { super.onNewIntent(in); setIntent(in); draw(in); }

  int px(int v) { return (int) (v * dp); }
  int fg() { return dark ? 0xFFEDEDED : 0xFF1A1A1A; }
  int sub() { return dark ? 0xFFA8A8A8 : 0xFF666666; }

  TextView tv(String s, float size, boolean bold, int color) {
    TextView t = new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color);
    if (bold) t.setTypeface(Typeface.DEFAULT_BOLD); t.setLineSpacing(0, 1.25f); t.setTextIsSelectable(true);
    box.addView(t); return t;
  }
  LinearLayout card(int bg) {
    LinearLayout c = new LinearLayout(this); c.setOrientation(LinearLayout.VERTICAL); c.setPadding(px(16), px(14), px(16), px(14));
    GradientDrawable g = new GradientDrawable(); g.setColor(bg); g.setCornerRadius(px(14)); c.setBackground(g);
    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    lp.topMargin = px(10); box.addView(c, lp); return c;
  }
  TextView into(LinearLayout c, String s, float size, boolean bold, int color) {
    TextView t = new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color); t.setLineSpacing(0, 1.3f);
    if (bold) t.setTypeface(Typeface.DEFAULT_BOLD); t.setTextIsSelectable(true); c.addView(t); return t;
  }
  Button btn(LinearLayout row, String s, int bg, int fgc) {
    Button x = new Button(this); x.setText(s); x.setTextSize(17); x.setTextColor(fgc); x.setAllCaps(false);
    GradientDrawable g = new GradientDrawable(); g.setColor(bg); g.setCornerRadius(px(12)); x.setBackground(g);
    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, px(54), 1f); lp.setMargins(px(4), 0, px(4), 0);
    row.addView(x, lp); return x;
  }

  void draw(Intent in) {
    final String id = in.getStringExtra("id"), kind = in.getStringExtra("kind");
    final int nid = in.getIntExtra("nid", 0);
    String name = in.getStringExtra("name"), ch = in.getStringExtra("ch"), q = in.getStringExtra("q"), d = in.getStringExtra("draft"), why = in.getStringExtra("why");
    if (id == null) { startActivity(new Intent(this, InboxActivity.class)); finish(); return; }
    boolean auto = "auto".equals(kind);
    ScrollView sv = new ScrollView(this); sv.setBackgroundColor(dark ? 0xFF121212 : 0xFFF4F5F7);
    box = new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); box.setPadding(px(18), px(22), px(18), px(28));
    sv.addView(box); setContentView(sv);

    String tag = auto ? "자동으로 보낸 답장" : "owner".equals(kind) ? "대표님 판단 필요" : "답장 초안";
    tv(tag, 14, true, "owner".equals(kind) ? 0xFFE5484D : 0xFF3B82F6);
    tv((name == null || name.isEmpty() ? "모르는 번호" : name) + (ch == null ? "" : "  ·  " + ch), 22, true, fg());

    LinearLayout c1 = card(dark ? 0xFF1F1F1F : Color.WHITE);
    into(c1, "받은 글", 13, true, sub());
    into(c1, q == null ? "" : q, 18, false, fg());

    LinearLayout c2 = card(dark ? 0xFF16263D : 0xFFE8F1FF);
    into(c2, auto ? "보낸 답" : "보낼 답 (눌러서 고칠 수 있어요)", 13, true, dark ? 0xFF9CC3FF : 0xFF2563EB);
    final EditText ed = new EditText(this); ed.setText(d == null ? "" : d); ed.setTextSize(18); ed.setTextColor(fg());
    ed.setLineSpacing(0, 1.3f); ed.setBackground(null); ed.setPadding(0, px(6), 0, 0); ed.setEnabled(!auto);
    c2.addView(ed);

    if (why != null && !why.isEmpty() && !auto) { TextView w = tv("왜 초안인지: " + why, 14, false, sub()); w.setPadding(px(4), px(12), px(4), 0); }

    LinearLayout row = new LinearLayout(this); row.setOrientation(LinearLayout.HORIZONTAL); row.setGravity(Gravity.CENTER);
    LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    rp.topMargin = px(22); box.addView(row, rp);
    if (auto) {
      btn(row, "닫기", dark ? 0xFF2A2A2A : 0xFFE5E7EB, fg()).setOnClickListener(v -> { cancel(nid); finish(); });
      return;
    }
    btn(row, "무시", dark ? 0xFF2A2A2A : 0xFFE5E7EB, fg()).setOnClickListener(v -> { fire(id, "skip", nid, ""); finish(); });
    btn(row, "보내기", 0xFF2563EB, Color.WHITE).setOnClickListener(v -> {
      String t = ed.getText().toString().trim();
      if (t.isEmpty()) { ed.setError("보낼 글을 써 주세요"); return; }
      fire(id, "send", nid, t.equals(d == null ? "" : d.trim()) ? "" : t); finish();
    });
  }

  void cancel(int nid) { getSystemService(NotificationManager.class).cancel(nid); }

  /** 알림 버튼과 같은 길(ActReceiver)로 처리 */
  void fire(String id, String what, int nid, String text) {
    sendBroadcast(new Intent(this, ActReceiver.class).setPackage(getPackageName())
      .putExtra("id", id).putExtra("do", what).putExtra("nid", nid).putExtra("text", text));
  }
}
