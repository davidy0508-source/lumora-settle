package kr.ai.lumora.rider;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;

/** 헬스 커넥트 권한 화면의 '개인정보처리방침' 링크 (구글 필수). 걸음 수 안내가 있는 처리방침 페이지를 연다. */
public class StepsInfoActivity extends Activity {
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://lumora.ai.kr/privacy/#steps"))); } catch (Exception e) { }
    finish();
  }
}
