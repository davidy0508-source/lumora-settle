package kr.ai.lumora.rider;

import android.content.Context;
import android.os.Build;

/** 안드로이드 14 미만 폰에서 헬스 커넥트 클래스를 건드리지 않게 감싼 입구 */
final class Steps {
  private Steps() {}
  static boolean supported(Context c) { return Build.VERSION.SDK_INT >= 34 && StepsHC.supported(c); }
  static boolean granted(Context c) { return Build.VERSION.SDK_INT >= 34 && StepsHC.granted(c); }
  static void read(Context c, StepsHC.Cb cb) { if (Build.VERSION.SDK_INT >= 34) StepsHC.read(c, cb); else cb.done(-1); }
  static void samsung(Context c, StepsHC.Cb cb) { if (Build.VERSION.SDK_INT >= 34) StepsHC.samsung(c, cb); else cb.done(-1); }
  static String today() { return new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(new java.util.Date()); }
}
