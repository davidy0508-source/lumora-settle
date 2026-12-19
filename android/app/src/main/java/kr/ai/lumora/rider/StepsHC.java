package kr.ai.lumora.rider;

import android.content.Context;
import android.content.pm.PackageManager;
import android.health.connect.AggregateRecordsRequest;
import android.health.connect.AggregateRecordsResponse;
import android.health.connect.HealthConnectException;
import android.health.connect.HealthConnectManager;
import android.health.connect.ReadRecordsRequestUsingFilters;
import android.health.connect.ReadRecordsResponse;
import android.health.connect.datatypes.DataOrigin;
import android.health.connect.TimeInstantRangeFilter;
import android.health.connect.datatypes.StepsRecord;
import android.os.Build;
import android.os.OutcomeReceiver;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;

/** 걸음 수 (12/19): 안드로이드 14 이상 헬스 커넥트(폰 기본 기능)에서 오늘 걸음 수를 읽는다. 폰 밖으로 보내지 않음. */
final class StepsHC {
  static final String PERM = "android.permission.health.READ_STEPS";
  interface Cb { void done(long steps); }   // -1 = 못 읽음

  private StepsHC() {}

  /** 기사앱(kr.ai.lumora.rider)이고 안드로이드 14 이상이며 헬스 커넥트가 있을 때만 */
  static boolean supported(Context c) {
    if (!"kr.ai.lumora.rider".equals(c.getPackageName())) return false;
    if (Build.VERSION.SDK_INT < 34) return false;
    try { return c.getSystemService(HealthConnectManager.class) != null; } catch (Throwable t) { return false; }
  }

  static boolean granted(Context c) {
    return supported(c) && c.checkSelfPermission(PERM) == PackageManager.PERMISSION_GRANTED;
  }

  static void read(Context c, Cb cb) {
    if (!granted(c)) { cb.done(-1); return; }
    try {
      HealthConnectManager m = c.getSystemService(HealthConnectManager.class);
      Instant start = LocalDate.now(ZoneId.systemDefault()).atStartOfDay(ZoneId.systemDefault()).toInstant();
      Instant end = Instant.now();
      if (!end.isAfter(start)) end = start.plusMillis(1);
      AggregateRecordsRequest<Long> req = new AggregateRecordsRequest.Builder<Long>(
          new TimeInstantRangeFilter.Builder().setStartTime(start).setEndTime(end).build())
          .addAggregationType(StepsRecord.STEPS_COUNT_TOTAL).build();
      m.aggregate(req, c.getMainExecutor(), new OutcomeReceiver<AggregateRecordsResponse<Long>, HealthConnectException>() {
        @Override public void onResult(AggregateRecordsResponse<Long> r) {
          Long v = null;
          try { v = r.get(StepsRecord.STEPS_COUNT_TOTAL); } catch (Throwable t) { }
          cb.done(v == null ? 0 : v);
        }
        @Override public void onError(HealthConnectException e) { cb.done(-1); }
      });
    } catch (Throwable t) { cb.done(-1); }
  }

  /** 12/19 대표 '2': 삼성 헬스가 넘긴 걸음 기록이 최근 3일 안에 있는지. 1 = 있음, 0 = 없음, -1 = 못 읽음 */
  static final String SH = "com.sec.android.app.shealth";
  static void samsung(Context c, Cb cb) {
    if (!granted(c)) { cb.done(-1); return; }
    try {
      HealthConnectManager m = c.getSystemService(HealthConnectManager.class);
      Instant end = Instant.now();
      Instant start = end.minusSeconds(3L * 24 * 3600);
      ReadRecordsRequestUsingFilters<StepsRecord> req = new ReadRecordsRequestUsingFilters.Builder<>(StepsRecord.class)
          .setTimeRangeFilter(new TimeInstantRangeFilter.Builder().setStartTime(start).setEndTime(end).build())
          .addDataOrigins(new DataOrigin.Builder().setPackageName(SH).build())
          .setPageSize(1).build();
      m.readRecords(req, c.getMainExecutor(), new OutcomeReceiver<ReadRecordsResponse<StepsRecord>, HealthConnectException>() {
        @Override public void onResult(ReadRecordsResponse<StepsRecord> r) {
          int k = 0;
          try { k = r.getRecords().isEmpty() ? 0 : 1; } catch (Throwable t) { k = -1; }
          cb.done(k);
        }
        @Override public void onError(HealthConnectException e) { cb.done(-1); }
      });
    } catch (Throwable t) { cb.done(-1); }
  }
}
