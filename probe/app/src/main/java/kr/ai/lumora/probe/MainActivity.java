package kr.ai.lumora.probe;
import android.app.Activity;import android.content.*;import android.net.Uri;import android.os.*;import android.provider.*;import android.widget.*;import android.view.*;
import java.io.*;import java.nio.file.*;
public class MainActivity extends Activity {
  TextView tv;
  @Override protected void onCreate(Bundle b){super.onCreate(b);
    LinearLayout l=new LinearLayout(this);l.setOrientation(LinearLayout.VERTICAL);l.setPadding(40,60,40,40);
    TextView h=new TextView(this);h.setTextSize(18);h.setText("루모라 기록 시험 v0.2\n1) [접근성 켜기] → 설치된 앱 → '루모라 기록 시험' 켜기\n2) 쿠팡이츠 배달 앱에서 평소처럼 배달·수익 화면 보기\n3) [기록 내보내기] → 다운로드 폴더에 파일 저장");l.addView(h);
    Button a=new Button(this);a.setText("접근성 켜기");a.setOnClickListener(v->startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)));l.addView(a);
    Button x=new Button(this);x.setText("기록 내보내기 (다운로드 폴더)");x.setOnClickListener(v->export());l.addView(x);
    Button c=new Button(this);c.setText("기록 지우기");c.setOnClickListener(v->{new File(getFilesDir(),"log.txt").delete();show();});l.addView(c);
    tv=new TextView(this);tv.setTextSize(12);ScrollView sv=new ScrollView(this);sv.addView(tv);l.addView(sv);setContentView(l);show();}
  @Override protected void onResume(){super.onResume();show();}
  String read(){try{return new String(Files.readAllBytes(new File(getFilesDir(),"log.txt").toPath()),"UTF-8");}catch(Exception e){return "";}}
  void show(){String s=read();String st=ProbeService.on?("● 접근성 작동 중"+(ProbeService.lastEvent>0?(" · 마지막 신호 "+((System.currentTimeMillis()-ProbeService.lastEvent)/1000)+"초 전 ("+ProbeService.lastPkg+")"):" · 아직 신호 없음")):"○ 접근성 꺼짐 (켜기 필요)";tv.setText("v0.2  "+st+"\n\n"+(s.isEmpty()?"(아직 기록 없음)":s.substring(Math.max(0,s.length()-6000))));}
  void export(){try{ContentValues cv=new ContentValues();cv.put(MediaStore.Downloads.DISPLAY_NAME,"lumora_probe_"+System.currentTimeMillis()+".txt");cv.put(MediaStore.Downloads.MIME_TYPE,"text/plain");
      Uri u=getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI,cv);try(OutputStream o=getContentResolver().openOutputStream(u)){o.write(read().getBytes("UTF-8"));}
      Toast.makeText(this,"다운로드 폴더에 저장했어요",Toast.LENGTH_LONG).show();}catch(Exception e){Toast.makeText(this,"저장 실패: "+e.getMessage(),Toast.LENGTH_LONG).show();}}
}
