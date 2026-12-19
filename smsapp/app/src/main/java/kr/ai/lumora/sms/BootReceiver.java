package kr.ai.lumora.sms;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** 폰을 껐다 켜거나 앱을 업데이트하면 바로 보내기를 다시 켬 */
public class BootReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context c, Intent i) { SmsService.start(c); }
}
