package kr.ai.lumora.sms;

import android.content.Context;
import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

/** 15분마다 저장창구에 보낼 문자가 있는지 확인 */
public class SmsWorker extends Worker {
  public SmsWorker(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }
  @NonNull @Override public Result doWork() {
    try { CpScan.run(getApplicationContext()); } catch (Exception ignore) {}
    try { Api.run(getApplicationContext()); return Result.success(); }
    catch (Exception e) { Api.log(getApplicationContext(), "연결 오류: " + e.getMessage()); return Result.retry(); }
  }
}
