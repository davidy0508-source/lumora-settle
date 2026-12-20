package kr.ai.lumora.probe;
import android.accessibilityservice.AccessibilityService;
import android.view.accessibility.*;
import java.io.*;import java.text.SimpleDateFormat;import java.util.*;import java.util.regex.*;
/** 시험용 v0.2: 쿠팡 관련 앱 화면의 금액·배달 관련 줄만 기록 (주소·전화번호 제외) + 진단 줄 */
public class ProbeService extends AccessibilityService {
  static final Pattern KEEP=Pattern.compile("(원|건|배달|완료|수익|정산|프로모션|할증|미션|오늘|주문|픽업|거리|km|\\d{1,3}(,\\d{3})+)");
  static final Pattern DROP=Pattern.compile("(01[0-9][- ]?\\d{3,4}[- ]?\\d{4}|\\d{2,3}-\\d{3,4}-\\d{4}|[가-힣]+(로|길|동|읍|면|리)\\s*\\d|아파트|호$|번지|빌라|오피스텔)");
  static volatile long lastEvent=0; static volatile boolean on=false; static volatile String lastPkg="";
  String last="";String lastSeenPkg="";
  @Override protected void onServiceConnected(){on=true;log("[시작] 접근성 연결됨");}
  @Override public boolean onUnbind(android.content.Intent i){on=false;return super.onUnbind(i);}
  String now(){return new SimpleDateFormat("MM-dd HH:mm:ss",Locale.KOREA).format(new Date());}
  void log(String s){try(FileWriter w=new FileWriter(new File(getFilesDir(),"log.txt"),true)){w.write(now()+" "+s+"\n");}catch(Exception x){}}
  @Override public void onAccessibilityEvent(AccessibilityEvent e){
    lastEvent=System.currentTimeMillis();
    CharSequence pk=e.getPackageName();if(pk==null)return;String p=pk.toString();lastPkg=p;
    boolean cp=p.toLowerCase().contains("coupang");
    if(!p.equals(lastSeenPkg)&&e.getEventType()==AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED){lastSeenPkg=p;if(cp)log("[앱 열림] "+p);}
    if(!cp)return;
    List<AccessibilityNodeInfo> roots=new ArrayList<>();
    AccessibilityNodeInfo r=getRootInActiveWindow();if(r!=null)roots.add(r);
    try{for(AccessibilityWindowInfo w:getWindows()){AccessibilityNodeInfo wr=w.getRoot();if(wr!=null&&wr.getPackageName()!=null&&wr.getPackageName().toString().equals(p))roots.add(wr);}}catch(Exception x){}
    List<String> L=new ArrayList<>();for(AccessibilityNodeInfo n:roots)walk(n,L,0);
    LinkedHashSet<String> keep=new LinkedHashSet<>();for(String s:L){if(KEEP.matcher(s).find()&&!DROP.matcher(s).find())keep.add(s);}
    String snap=String.join(" | ",keep);
    String key=snap.isEmpty()?("EMPTY"+L.size()):snap;if(key.equals(last))return;last=key;
    if(snap.isEmpty())log("["+p+"] 화면 글자 "+L.size()+"개 읽음, 금액·배달 관련 줄 없음");
    else log("["+p+"] "+snap);
  }
  void walk(AccessibilityNodeInfo n,List<String> L,int d){if(n==null||d>60)return;CharSequence t=n.getText();if(t==null)t=n.getContentDescription();
    if(t!=null){String s=t.toString().replace('\n',' ').trim();if(!s.isEmpty()&&s.length()<80)L.add(s);}
    for(int i=0;i<n.getChildCount();i++)walk(n.getChild(i),L,d+1);}
  @Override public void onInterrupt(){}
}
