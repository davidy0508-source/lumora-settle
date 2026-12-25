/* 정비 검색 (바이크노트 · 기사 앱 정비 탭 공용, 2026-12-22)
   - 차종 + 부품으로 검색 → 교체 주기, 예상 비용(출처 있는 가격만, 최신순), 내 기록
   - 정비소: 전국 시·도 → 지도 검색, 제휴 정비소, 수원 목록
   가격을 고칠 때: P 배열에 [차종, 부품, 확인한 날, 내용, 종류, 가격, '~'여부, 곳, 출처 이름, 출처 주소] 한 줄 추가 */
(()=>{
const T='2026-12-22',G='2026-10-29';
const S1=['금성오토바이 (당근)','https://daangn.com/kr/local-profile/%EA%B8%88%EC%84%B1%EC%98%A4%ED%86%A0%EB%B0%94%EC%9D%B4-2u67hg9tnhtj/'],
 S2=['리율몰 PCX 전문 (당근)','https://www.daangn.com/kr/local-profile/%EB%A6%AC%EC%9C%A8%EB%AA%B0-1j211yu4o4yt/'];
const P=[
 ['pcx','oil',G,'엔진오일 교환 (합성유)','shop',10000,1,'경남 양산',...S1],
 ['nmax','oil',G,'엔진오일 교환 (합성유)','shop',10000,1,'경남 양산',...S1],
 ['forza','oil',G,'엔진오일 교환 (오일필터 별도)','shop',13000,1,'경남 양산',...S1],
 ['xmax','oil',G,'엔진오일 교환 (오일필터 별도)','shop',13000,1,'경남 양산',...S1],
 ['adv','oil',G,'엔진오일 교환 (오일필터 별도)','shop',13000,1,'경남 양산',...S1],
 ['pcx','pf',G,'앞·뒤 브레이크 패드 교환','shop',12000,1,'경남 양산',...S1],
 ['nmax','pf',G,'앞·뒤 브레이크 패드 교환','shop',12000,1,'경남 양산',...S1],
 ['forza','pf',G,'앞·뒤 브레이크 패드 교환','shop',20000,1,'경남 양산',...S1],
 ['pcx','drv',T,'구동계 기본 교체 (할인가, 원래 150,000원)','shop',100000,0,'인천 계양',...S2],
 ['pcx','mis',T,'미션오일 교환','shop',15000,0,'인천 계양',...S2],
 ['pcx','air',T,'에어필터 교환 (호환품)','shop',20000,0,'인천 계양',...S2],
 ['pcx','drv',T,'드리븐 풀리 ASSY (21~22년식)','part',118000,0,'온라인','11번가','https://www.11st.co.kr/products/5790262892'],
 ['pcx','air',T,'순정 에어필터 (21~24년식)','part',11700,0,'온라인','11번가','https://www.11st.co.kr/products/3607918409'],
 ['pcx','air',T,'에어필터 (21년식~)','part',6830,0,'온라인','11번가','https://m.11st.co.kr/products/3659464671'],
 ['pcx','plug',T,'순정 점화플러그 (21~24년식)','part',13800,0,'온라인','11번가','https://www.11st.co.kr/products/3607918409'],
 ['pcx','tf',T,'CST 타이어 앞·뒤 세트 (19~20년식)','part',94200,0,'온라인','11번가','https://m.11st.co.kr/products/374801341'],
 ['pcx','pr',T,'뒤 브레이크 디스크 (21~25년식)','part',15470,0,'온라인','11번가','https://m.11st.co.kr/products/3800365895'],
 ['nmax','pf',T,'앞 브레이크 패드','part',14000,0,'온라인','11번가','https://www.11st.co.kr/products/2494976376'],
 ['nmax','pr',T,'뒤 브레이크 패드','part',12800,0,'온라인','11번가','https://www.11st.co.kr/products/2494976376'],
 ['nmax','air',T,'순정 에어필터 (15~20년식)','part',9700,0,'온라인','11번가','https://www.11st.co.kr/products/2393756571'],
 ['nmax','air',T,'에어필터 수입품 (16~20년식)','part',8500,0,'온라인','11번가','https://www.11st.co.kr/products/1692093588'],
 ['nmax','plug',T,'순정 점화플러그','part',3900,0,'온라인','11번가','https://www.11st.co.kr/products/2494976376'],
 ['forza','of',T,'오일필터 (포르자 300·350 공용)','part',9400,0,'온라인','쿠팡','https://www.coupang.com/vp/products/8829929772']];
const M=[['pcx','PCX125',['pcx','피씨엑스','피시엑스','pcx125'],'125'],['nmax','NMAX125',['nmax','엔맥스','n맥스','nmax125'],'125'],['forza','포르자 350',['포르자','forza','포르자350','포르자300'],'350'],['xmax','XMAX 300',['xmax','엑스맥스','x맥스','xmax300'],'350'],['adv','ADV350',['adv','adv350'],'350']];M.forEach(m=>{m[4]=m[0]==='nmax'||m[0]==='xmax'?'야마하':'혼다';m[5]=1});
// 부품: 이름, 찾는 말, 같이 묶는 칸, 점검할 때
const K={oil:['엔진오일',['엔진오일','엔오','오일교환','오일'],['oil','of'],['계기판에 오일 교환 표시가 뜰 때','엔진 소리가 거칠어졌을 때','배달용은 1,000~1,500km마다 가는 기사님이 많아요']],
 of:['오일필터',['오일필터','오필'],['of'],['엔진오일 3번 갈 때 1번']],
 air:['에어필터',['에어필터','에어크리너','에어'],['air'],['속도가 잘 안 붙고 연비가 나빠졌을 때','먼지 많은 길을 자주 달릴 때 더 일찍']],
 drv:['구동계 세트',['구동계','구동벨트','벨트','무브볼','웨이트롤러','풀리','클러치'],['drv'],['출발할 때 떨리거나 쇠 갈리는 소리','rpm만 오르고 속도가 안 붙음','벨트 갈라짐 (정비소에서 덮개 열고 확인)']],
 mis:['미션오일',['미션오일','미션','기어오일'],['mis'],['구동계 정비할 때 같이 갈면 공임이 줄어요']],
 tf:['타이어',['타이어','앞타이어','뒤타이어','펑크'],['tf','tr'],['홈 속 마모 표시까지 닳았을 때','옆면이 갈라지거나 부풀었을 때','공기압은 주 1회 확인']],
 pf:['브레이크 패드',['브레이크패드','패드','브레이크','라이닝'],['pf','pr'],['브레이크 잡을 때 끽 소리','레버가 전보다 깊게 들어갈 때']],
 dsk:['브레이크 디스크',['브레이크디스크','디스크','로터'],['dsk'],['패드 갈 때 디스크 두께·휨도 같이 확인','브레이크 잡을 때 핸들이 떨릴 때']],
 bf:['브레이크액',['브레이크액','브레이크오일'],['bf'],['2년마다 또는 레버가 물렁할 때']],
 plug:['점화플러그',['점화플러그','플러그'],['plug'],['시동이 잘 안 걸리거나 떨릴 때']],
 cool:['냉각수',['냉각수','부동액'],['cool'],['온도 경고가 뜨거나 양이 줄었을 때']],
 bat:['배터리',['배터리','밧데리'],['bat'],['시동 걸 때 힘이 없을 때','겨울에 오래 세워 둘 때']]};
let CAT=null,CATP=null,MSORT=null;const catLoad=()=>CATP||(CATP=fetch('/m/tb/cat.json').then(r=>r.ok?r.json():null).then(d=>{if(d){CAT=d;d.f.forEach(f=>{const x=M.find(m=>m[0]===f[0]);const cc=f[3]>=600?'750':f[3]>=250?'350':'125';if(x){x[2]=[...new Set([...x[2],...f[4]])];x[6]=f[5];x[7]=f[3];}else M.push([f[0],f[1],f[4],cc,f[2],f[6],f[5],f[3]]);});MSORT=null;}return d}).catch(()=>{CATP=null;return null}));
const mAl=()=>{if(MSORT)return MSORT;const KO={};M.forEach(m=>{const l=m[2].find(a=>/^[a-z]+$/.test(a));if(l&&!KO[l])KO[l]=m[2].filter(a=>/[가-힣]/.test(a))});const A=M.flatMap(m=>m[2].flatMap(a=>{const r=[[a,m[0]]],g=a.match(/^([a-z]+)(\d{2,4})$/);if(g&&KO[g[1]])KO[g[1]].forEach(k=>r.push([k+g[2],m[0]]));return r}));const S=new Set(),U=A.filter(x=>!S.has(x[0])&&S.add(x[0]));return MSORT=U.sort((a,b)=>b[0].length-a[0].length)};
const hasD=k=>{const m=M.find(x=>x[0]===k);return !!(m&&m[5])};const TBK={includes:hasD};const TB={},TBP={};const tbLoad=mk=>TBP[mk]||(TBP[mk]=!TBK.includes(mk)?Promise.resolve(TB[mk]=null):fetch('/m/tb/'+mk+'.json').then(r=>r.ok?r.json():null).then(d=>{TB[mk]=d;return d}).catch(()=>{TB[mk]=null;return null}));
const TM={'110/70-14':[['IRC SCT-006','순정',80000],['신코 SR616','',80000],['팀선 TS660','',86000],['맥시스 S98ST','',95000],['안라스 투어니2','',100000],['피렐리 엔젤스쿠터','',115000],['미쉐린 씨티그립','',125000]],
'130/70-13':[['엑셀링크 XL-710','',70000],['IRC SCT-007','PCX 순정',85000],['IRC SS-560R','NMAX 순정',85000],['신코 SR616','',90000],['맥시스 S98ST','',96000],['던롭 스쿠트스마트2','',100000],['미쉐린 파일럿스트리트2','',115000],['브릿지스톤 SC','',123000],['피렐리 엔젤스쿠터','',125000],['미쉐린 씨티그립','',135000]],
'110/70-13':[['엑셀링크 XL-710F','',67000],['팀선 TS660','',70000],['신코 SR615','',75000],['IRC SS570F','순정',85000],['맥시스 S98ST','',90000],['안라스 투어니2','',100000],['미쉐린 파일럿스트리트2','',105000],['피렐리 엔젤스쿠터','',115000],['미쉐린 씨티그립2','',135000]],
'120/70-15':[['소벡 S1140','',80000],['엑셀링크 GM-FR','',80000],['던롭 스쿠트스마트2','',95000],['신코 SR617','',110000],['안라스 투어니2','',110000],['피렐리 엔젤스쿠터','',125000],['메첼러 로드텍','',128000],['브릿지스톤 SC','',133000],['미쉐린 씨티그립2','',140000]],
'140/70-14':[['소벡 S1118','',80000],['엑셀링크 GM-R1','',95000],['던롭 스쿠트스마트2','',110000],['IRC SCT-004R','XMAX 순정',110000],['신코 SR617','',115000],['안라스 투어니2','',119000],['피렐리 엔젤스쿠터','',140000],['브릿지스톤 SC','',142000],['미쉐린 씨티그립2','',155000],['메첼러 로드텍','',155000]],
'100/80-14':[['소벡 S1135','',65000],['엑셀링크 GM-FR','',67000],['신코 SR616','',75000],['IRC SCT-006','순정',80000],['맥시스 S98ST','',90000],['미쉐린 파일럿스트리트','',100000],['피렐리 엔젤','',105000],['미쉐린 씨티그립','',115000]],
'120/70-14':[['팀선 TS689','',72000],['엑셀링크 GM-FR','',72000],['IRC SCT-007','순정',85000],['신코 SR616','',85000],['맥시스 S98ST','',95000],['미쉐린 파일럿스트리트','',110000],['피렐리 엔젤스쿠터','',115000],['미쉐린 씨티그립','',125000]],
'90/90-14':[['IRC SS-560F','순정',75000]],
'100/90-14':[['IRC SST-004','순정',80000],['피렐리 엔젤스쿠터','',110000],['미쉐린 씨티그립2','',115000]]};
const tOem=(mk,lb,Y)=>{if(Y&&Y[4]!==undefined&&!['pcx','forza','adv'].includes(mk))return Y[4]||'';const y=+((lb||'').match(/20(\d\d)/)||[])[1]||99;return mk==='pcx'?(y>=19?'IRC':''):mk==='forza'?(y<=18?'피렐리':'IRC'):mk==='adv'?'메첼러':'';};
const tSize=(mk,lb,Y)=>{if(Y&&Y[3]&&Y[3][0]&&!['pcx','nmax','forza','xmax','adv'].includes(mk))return Y[3];const y=+((lb||'').match(/20(\d\d)/)||[])[1]||99;if(mk==='pcx')return y<=17?['90/90-14','100/90-14']:y<=20?['100/80-14','120/70-14']:['110/70-14','130/70-13'];if(mk==='nmax')return ['110/70-13','130/70-13'];return ['forza','xmax','adv'].includes(mk)?['120/70-15','140/70-14']:['',''];};
const AL={},ALP={};const alLoad=mk=>ALP[mk]||(ALP[mk]=!TBK.includes(mk)?Promise.resolve(AL[mk]=null):fetch('/m/tb/all/'+mk+'.json').then(r=>r.ok?r.json():null).then(d=>{if(d)d.p.forEach(r=>{r[6]=nq(r[0]+' '+d.g[r[4]])});AL[mk]=d;return d}).catch(()=>{AL[mk]=null;return null}));
const SY={'백미러':'미러','사이드미러':'미러','거울':'미러','전조등':'헤드라이트|헤드 라이트|프론트 콤비','헤드라이트':'헤드라이트|헤드 라이트|프론트 콤비','헤드램프':'헤드라이트|프론트 콤비','깜빡이':'윙커|플래셔','방향지시등':'윙커|플래셔','윙카':'윙커|플래셔','윙커':'윙커|플래셔','마후라':'머플러','배기구':'머플러','후미등':'테일|리어 콤비','브레이크등':'테일|리어 콤비','테일램프':'테일|리어 콤비','계기판':'메타|미터','속도계':'미터','쇼바':'쿠션|포크|쇽','쇽업쇼바':'쿠션|포크','휀다':'펜더|휀더','흙받이':'펜더|휀더','펜더':'펜더|휀더','발판':'스텝|스탭','스텝':'스텝|스탭','안장':'시트','번호판':'라이선스|넘버','카울':'커버|카울','셀모터':'스타터 모터|스타팅 모터','캘리퍼':'캘리퍼|켈리퍼','바람막이':'스크린|윈드|바이저','윈드스크린':'스크린|윈드','핸들바':'핸들 파이프','클락션':'혼','경적':'혼','트렁크':'레기지|러기지|트렁크','수납함':'레기지|러기지','연료탱크':'퓨얼 탱크|연료 탱크','기름통':'퓨얼 탱크','악셀':'스로틀','엑셀':'스로틀','라이트':'라이트|램프','휀더':'펜더|휀더','펜다':'펜더|휀더','앞휀다':'프론트 펜더','뒤휀다':'리어 펜더','카울링':'커버|카울','앞카울':'프론트 커버|프론트 가니쉬|카울','옆카울':'사이드 커버|플로어 사이드','사이드카울':'사이드 커버|플로어 사이드'};
const alFind=(mk,q)=>{const D=AL[mk];if(!D)return null;const al=mAl().map(a=>a[0]);
 const mn=nq(mName(mk)),W=q.trim().split(/\s+/).map(w=>{w=nq(w);if(mn.includes(w))return '';for(const a of al)if(w.includes(a)){w=w.replace(a,'');break;}return w}).filter(Boolean).map(w=>(SY[w]?w+'|'+SY[w]:w).split('|').map(nq));
 if(!W.length)return [];return D.p.filter(r=>W.every(A=>A.some(a=>r[6].includes(a))));};
const KO=new Intl.Collator('ko'),hk=t=>/^[가-힣]/.test(t)?0:1,kcmp=i=>(x,y)=>hk(x[i])-hk(y[i])||KO.compare(x[i],y[i]);const SHR=['서울','경기','인천','부산','대구','대전','광주·전남','울산','세종','강원','충북','충남','전북','경북','경남','제주'];let SHP=null,SHPP=null;const shLoad=()=>SHPP||(SHPP=fetch('/m/shops.json').then(r=>r.ok?r.json():null).then(d=>{SHP=d?d.s.map(r=>(r[7]=nq(r[0]+r[1]+r[2]+r[3]),r)).sort(kcmp(2)):[];return SHP}).catch(()=>{SHPP=null;SHP=[];return SHP}));
// 정비소 후기·별점 (12/25): 요약은 누구나 읽음(중앙 서버). 이름은 띄어쓰기 빼고 맞춤
const RVU='https://lumora-hub.lumora-kr.workers.dev/rv',RVT={ok:'가격 적정',ex:'설명 잘해요',fa:'빨라요',ki:'친절해요',re:'다시 갈래요',hi:'가격 비쌌어요',sl:'오래 걸렸어요'},rvK=n=>String(n||'').replace(/\s/g,'').slice(0,40);let RVS=null,RVP=null,RVN=null;
const rvLoad=f=>(!f&&RVP)||(RVP=fetch(RVU,{credentials:'omit',cache:f?'no-store':'default'}).then(r=>r.ok?r.json():null).then(j=>{RVS=j&&j.ok&&j.s||{}}).catch(()=>{RVS=RVS||{}}));
const rvTop=x=>{const c=[];if(x.q>=3)c.push(RVT.ok+' '+Math.round(x.qo/x.q*100)+'%');const t=Object.entries(x.t||{}).filter(([g,v])=>!['ok','hi','sl'].includes(g)&&v>=2).sort((a,b)=>b[1]-a[1])[0];if(t)c.push(RVT[t[0]]);return c};
const rvStar=(x,none)=>x?`<em class="rvst">★ ${x.s.toFixed(1)} <i>(${x.n})</i></em>`:(none?'<em class="rvno">후기 아직 없음</em>':'');
const lab=(h,k)=>h>0?Math.round(h*45000):(k==='tf'?25000:15000);const vat=(p,h,k)=>Math.round(p+lab(h,k)*1.1);
const FAV=['oil','tf','drv','pf','mis','air','bat'];
const RG=['서울','경기','인천','부산','대구','대전','광주','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];
const MAPK={'엔진오일':'oil','오일필터':'of','에어필터':'air','미션오일':'mis','기어오일':'mis','앞 타이어':'tf','뒤 타이어':'tr','펑크 수리':'tf','앞 브레이크 패드':'pf','뒤 브레이크 패드':'pr','뒤 브레이크 슈':'pr','브레이크액':'bf','구동계 세트 (벨트 포함)':'drv','구동벨트':'drv','웨이트 롤러':'drv','클러치':'drv','냉각수':'cool','점화플러그':'plug','배터리':'bat'};
const nq=x=>String(x||'').replace(/\s/g,'').toLowerCase();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const won=n=>Number(n||0).toLocaleString('ko-KR');
const md=d=>d?String(d).slice(5,10).replace('-','.'):'';
const ymd=d=>d?String(d).slice(0,10).replace(/-/g,'.'):'';
const mKey=s=>{const q=nq(s);if(!q)return '';const x=mAl().find(a=>q.includes(a[0]));return x?x[1]:''};
const mName=k=>(M.find(m=>m[0]===k)||[])[1]||'';const mMk=k=>(M.find(m=>m[0]===k)||[])[4]||'';
const yrSpan=m=>{const Y=(m[6]||[]).map(l=>+((l.match(/20(\d\d)/)||[])[1]||0)).filter(Boolean);if(!Y.length)return '';const a=Math.min(...Y),b=Math.max(...Y);return a===b?'20'+a+'년식':'20'+a+'~'+b+'년식'};
function pick(cur,cb,o){o=o||{};if(!document.getElementById('mscss')){const c=document.createElement('style');c.id='mscss';c.textContent=css;document.head.appendChild(c);}catLoad().then(()=>{if(o.name)cur=mKey(o.name)||cur;const w=document.createElement('div');w.className='msq mpk';const st={mk:'',q:''};
 w.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="차종 선택"><div class="gr"></div><div class="mph"><button type="button" class="bkb" style="visibility:hidden" aria-label="뒤로">‹</button><b>차종 선택</b><button type="button" class="x" aria-label="닫기">×</button></div><div class="pbx"><span aria-hidden="true">🔍</span><input type="search" enterkeyhint="search" autocomplete="off" placeholder="차종 이름 (예: 슈퍼커브, 버그만)" aria-label="차종 검색"></div><div class="pl"></div></div>`;
 document.body.appendChild(w);const pl=w.querySelector('.pl'),inp=w.querySelector('input'),bkb=w.querySelector('.bkb'),hb=w.querySelector('.mph b');
 const row=(m,mk)=>`<button type="button" class="pr2${m[0]===cur?' on':''}" data-pm="${m[0]}"><span><b>${esc(m[1])}</b><small>${esc([mk?m[4]:'',m[7]>=50?m[7]+'cc':'',yrSpan(m),m[5]?'':'부품 정보 준비 중'].filter(Boolean).join(' · '))}</small></span>${m[0]===cur?'<i>선택됨</i>':'<em>›</em>'}</button>`;
 const draw=()=>{const q=nq(st.q);bkb.style.visibility=!st.mk||q?'hidden':'';hb.textContent=st.mk&&!q?st.mk:'차종 선택';let h='';
  if(q){const L=M.filter(m=>m[2].some(a=>a.includes(q))||nq(m[1]+m[4]).includes(q)).sort((a,b)=>(nq(b[1]).startsWith(q)-nq(a[1]).startsWith(q))||(b[5]||0)-(a[5]||0)||KO.compare(a[1],b[1]));
   h=L.length?`<div class="pc">${L.slice(0,60).map(m=>row(m,1)).join('')}</div>`:`<p class="pe">'${esc(st.q)}' 차종이 없어요.<br>제조사로 찾아 보세요.</p>`;}
  else if(st.mk){const PO=(CAT&&CAT.pop)||[],po=k=>{const i=PO.indexOf(k);return i<0?99:i};const L=M.filter(m=>m[4]===st.mk).sort((a,b)=>po(a[0])-po(b[0])||(b[5]||0)-(a[5]||0)||hk(a[1])-hk(b[1])||KO.compare(a[1],b[1]));h=`<div class="pc">${L.map(m=>row(m,0)).join('')}</div>`;}
  else{const pop=[...new Set([cur,...((CAT&&CAT.pop)||[])].filter(k=>k&&M.some(m=>m[0]===k)))].slice(0,8);const C={};M.forEach(m=>C[m[4]]=(C[m[4]]||0)+1);const mks=((CAT&&CAT.mk)||Object.keys(C)).filter(k=>C[k]);
   h=`<div class="pt2">많이 타는 차종</div><div class="pg">${pop.map(k=>{const m=M.find(x=>x[0]===k);return `<button type="button" data-pm="${k}" class="${k===cur?'on':''}"><b>${esc(m[1])}</b><small>${k===cur?'내 차':esc(m[4])}</small></button>`}).join('')}</div>
<div class="pt2">제조사 <span>${M.length}개 차종</span></div><div class="pg pm">${mks.map(k=>`<button type="button" data-pmk="${esc(k)}"><b>${esc(k)}</b><small>${C[k]}</small></button>`).join('')}</div>`;}
  if(o.free)h+=`<button type="button" class="pf2" data-pfree="1">목록에 없어요 · 직접 입력</button>`;
  pl.innerHTML=h;pl.scrollTop=0;};
 const x=()=>{w.remove();removeEventListener('keydown',kd);document.documentElement.style.overflow=''};const kd=e=>{if(e.key==='Escape')x()};addEventListener('keydown',kd);document.documentElement.style.overflow='hidden';
 w.querySelector('.bk').onclick=x;w.querySelector('.x').onclick=x;bkb.onclick=()=>{st.mk='';draw()};
 let tm=0;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=inp.value;draw()},100)});inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.blur()}});
 pl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.pmk){st.mk=d.pmk;inp.value='';st.q='';draw();}else if(d.pm){x();cb(d.pm,mName(d.pm));}else if(d.pfree){x();o.free();}};
 draw();});}
const grp=k=>Object.keys(K).find(g=>K[g][2].includes(k))||k;
function parse(q){let s=nq(q);let mk='';const x=mAl().find(a=>s.includes(a[0]));if(x){mk=x[1];s=s.replace(x[0],'');}
 let pk='';if(s){let best=0;for(const g in K)for(const a of K[g][1]){if(s.includes(a)&&a.length>best){best=a.length;pk=g}else if(!best&&a.startsWith(s)&&s.length>=1){pk=g}}}
 return {mk,pk,rest:s};}
const css=`.ms input::-webkit-search-cancel-button,.ms input::-webkit-search-decoration{-webkit-appearance:none;display:none}.ms{--k:light-dark(#17191B,#e9ecf1);--m:light-dark(#5E656B,#9aa3b2);--c:light-dark(#fff,#181c23);--s:light-dark(#F3F1EE,#222833);--l:light-dark(#ECEAE6,#2a303a);--g:light-dark(#127F57,#8fd3a9);--gb:light-dark(#EAF6F0,#16301f);--w:light-dark(#B35C00,#f0b46b);display:flex;flex-direction:column;gap:12px;color:var(--k);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.ms *{box-sizing:border-box}.ms .sr{position:sticky;top:var(--mstop,0px);z-index:5;background:var(--msbg,var(--bg,#F3F1EE));padding:2px 0 0;display:flex;flex-direction:column;gap:10px}
.ms .bx{display:flex;align-items:center;gap:8px;background:var(--c);border-radius:14px;padding:0 6px 0 14px;height:52px;border:1.5px solid var(--k)}
.ms .bx input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:var(--k);height:100%;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
.ms .bx input::placeholder{color:var(--m)}.ms .bx button{border:0;background:none;color:var(--m);font-size:20px;width:40px;height:40px;border-radius:10px;cursor:pointer}
.ms .sg{display:flex;background:var(--s);border-radius:12px;padding:3px;gap:2px}.ms .sg button{flex:1;border:0;background:transparent;height:40px;border-radius:10px;font:inherit;font-weight:700;font-size:14px;color:var(--m);cursor:pointer;white-space:nowrap}.ms .sg button[aria-pressed=true]{background:var(--c);color:var(--k);box-shadow:0 1px 3px #0000001a}
.ms .lb{font-size:13px;font-weight:800;color:var(--m);margin:2px 2px -4px}
.ms .yc{display:flex;flex-wrap:wrap;gap:6px;margin:10px -2px 2px;padding:2px;scrollbar-width:none}.ms .yc::-webkit-scrollbar{display:none}.ms .yc button{flex:none;border:1px solid var(--l);background:var(--s);color:var(--k);border-radius:99px;min-height:34px;padding:0 12px;font:inherit;font-size:13px;cursor:pointer}.ms .yc button.on{background:var(--g);border-color:var(--g);color:var(--c);font-weight:700}.ms .ks{display:block;font-size:11.5px;margin-top:1px}.ms .tn{font-size:12.5px;color:var(--m);line-height:1.6;margin:8px 0 0}.ms .rs{display:flex;flex-direction:column;gap:12px;min-width:0}
.ms .pr.pa{grid-template-columns:auto 1fr auto 40px}
.ms .pr .ca{width:36px;height:36px;border-radius:50%;border:1.5px solid var(--k);background:var(--c);color:var(--k);font:inherit;font-size:20px;font-weight:600;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;-webkit-tap-highlight-color:transparent}
.ms .pr .ca.on{background:var(--g);border-color:var(--g);color:#fff;font-size:16px}
.ms .cb{position:sticky;bottom:var(--mscb,calc(78px + env(safe-area-inset-bottom)));z-index:6;display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:16px;background:var(--k);color:var(--c);font:inherit;padding:0 16px;height:56px;cursor:pointer;box-shadow:0 6px 20px #0003;margin-top:4px}
.ms .cb[hidden]{display:none}
.ms .cb .n{background:var(--g);color:#fff;border-radius:99px;min-width:24px;height:24px;padding:0 7px;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}
.ms .cb .t{flex:1;text-align:left;font-size:15px;font-weight:700}
.ms .cb .s{font-size:17px;font-weight:800}
.msq.mcq .bd{max-height:86vh;display:flex;flex-direction:column}
.msq.mcq .ls{overflow:auto;margin:6px -16px 0;padding:0 16px;flex:1}
.msq.mcq .ci{display:grid;grid-template-columns:1fr auto 36px;gap:8px;align-items:center;padding:12px 0;border-top:1px solid light-dark(#ECEAE6,#2a303a);font-size:15px}
.msq.mcq .ci:first-child{border-top:0}
.msq.mcq .ci small{display:block;font-size:12px;color:light-dark(#5E656B,#9aa3b2);margin-top:2px}
.msq.mcq .ci b{font-size:15px;white-space:nowrap}
.msq.mcq .ci button{width:36px;height:36px;margin:0;padding:0;justify-content:center;border-radius:50%;font-size:16px;color:light-dark(#5E656B,#9aa3b2)}
.msq.mcq .sum{border-top:1.5px solid light-dark(#17191B,#e9ecf1);margin-top:4px;padding:10px 0 2px}
.msq.mcq .sum div{display:flex;justify-content:space-between;font-size:14px;padding:3px 0;color:light-dark(#5E656B,#9aa3b2)}
.msq.mcq .sum .tot{color:inherit;font-size:16px;font-weight:800;padding-top:8px}
.msq.mcq .sum .tot b{font-size:22px}
.msq.mcq .nt{font-size:12px;line-height:1.55;margin:8px 0 12px}
.msq.mcq .tl2{background:#127F57;border-color:#127F57;color:#fff;justify-content:center}
.msq.mcq .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.msq.mcq .row2 button{justify-content:center}
@media(min-width:700px){.msq.mcq .bd{bottom:auto;top:50%;transform:translateY(-50%);border-radius:22px}.msq.mcq .gr{display:none}}
.ms .ch{display:flex;gap:8px;flex-wrap:wrap}.ms .ch button{border:1px solid var(--l);background:var(--c);color:var(--k);border-radius:99px;min-height:40px;padding:0 15px;font:inherit;font-size:14.5px;cursor:pointer}.ms .ch button.on{background:var(--k);color:var(--c);border-color:var(--k);font-weight:700}
.ms .rgb{background:var(--c);border:1px solid var(--l);border-radius:18px;padding:12px 0 10px;display:flex;flex-direction:column;gap:8px}.ms .ch.hs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:0 12px;gap:6px;-webkit-overflow-scrolling:touch}.ms .ch.hs::-webkit-scrollbar{display:none}.ms .ch.hs button{flex:none;min-height:38px;padding:0 14px;font-size:14.5px}.ms .ch.sgc button{min-height:34px;padding:0 12px;font-size:13.5px;background:var(--s);border-color:transparent}.ms .ch.sgc button.on{background:var(--k);border-color:var(--k)}.ms .ch.sgc button i{font-style:normal;font-size:12px;color:var(--m);margin-left:4px}.ms .ch.sgc button.on i{color:inherit;opacity:.7}.ms .lh{display:flex;justify-content:space-between;align-items:baseline;margin:6px 4px -4px}.ms .lh b{font-size:17px}.ms .lh span{font-size:13.5px;color:var(--m);font-weight:700}.ms .lh .lk{border:0;background:none;color:var(--k);font:inherit;font-size:13.5px;font-weight:700;text-decoration:underline;cursor:pointer;padding:6px 0}.ms .mp.ns{height:48px;font-size:15.5px}.ms .sl{padding:4px 16px}.ms .shr{padding:12px 0}.ms .shr>span:first-child{min-width:0;flex:1}.ms .shr b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ms .shr small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ms .shr .bt a,.ms .shr .bt button{min-height:36px;padding:0 11px;font-size:13px}.ms .shr .bt a.tl{color:var(--g);border-color:var(--g)}.ms .rvk{all:unset;box-sizing:border-box;min-width:0;flex:1;cursor:pointer;display:block;-webkit-tap-highlight-color:transparent}.ms .rvk b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ms .rvk small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ms .rvk:focus-visible{outline:2px solid var(--g);outline-offset:2px;border-radius:8px}.ms .rvst{font-style:normal;font-weight:800;color:light-dark(#B87800,#f2c14e)}.ms .rvst i{font-style:normal;font-weight:500;color:var(--m)}.ms .rvno{font-style:normal;color:var(--m);opacity:.8}.ms .rvc{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.ms .rvc i{font-style:normal;font-size:11.5px;font-weight:700;color:var(--g);background:var(--gb);border-radius:6px;padding:2px 6px}.ms .dk{font-style:normal;font-weight:800;color:var(--k);margin-right:6px}
.ms .cd{background:var(--c);border-radius:18px;padding:16px;border:1px solid var(--l)}.ms .cd.hl{border:1.5px solid var(--g)}
.ms .tt{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ms .tt b{font-size:16.5px}.ms .tt span{font-size:12.5px;color:var(--m)}
.ms .sm{font-size:13px;color:var(--m)}.ms .bg{font-size:21px;font-weight:800;margin:2px 0 8px;letter-spacing:-.3px}
.ms .kv{display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-top:1px solid var(--l);font-size:15px}.ms .kv:first-of-type{border-top:0}.ms .kv span{color:var(--m)}.ms .kv b{text-align:right}
.ms .nx{background:var(--gb);border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.55;margin-top:4px}.ms .nx b{color:var(--g)}.ms .nx.w b{color:var(--w)}.ms .nx small{display:block;font-size:12.5px;color:var(--m)}
.ms .tw{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--s);border-radius:12px;padding:4px;margin:12px 0 4px}.ms .tw button{border:0;background:none;color:var(--m);border-radius:9px;min-height:40px;font:inherit;font-size:14px;cursor:pointer}.ms .tw button b{color:inherit;margin-left:3px}.ms .tw button.on{background:var(--c);color:var(--k);font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.ms .pr{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:12px 0;border-top:1px solid var(--l);font-size:15px}.ms .pr:first-of-type{border-top:0}
.ms .pr .d{font-size:11.5px;font-weight:800;background:var(--s);border-radius:6px;padding:3px 7px;color:var(--m)}.ms .pr .d.n{background:var(--k);color:var(--c)}.ms .pr .d.dc{background:#e9e6e1;color:#7a756c}.ms .pr b.dx{color:#9a948a;font-weight:700;font-size:14px;grid-column:3/-1;justify-self:end}.ms .pr small{display:block;font-size:12px;color:var(--m);margin-top:2px}.ms .pr b{white-space:nowrap}.ms .pr em.uk{font-style:normal;color:var(--w);font-weight:700}.ms .pr .ak{grid-column:3/-1}.ms .ak{justify-self:end;text-align:center;text-decoration:none;border:1.5px solid var(--g);color:var(--g);background:none;font:inherit;border-radius:10px;padding:5px 10px;line-height:1.15;cursor:pointer}.ms .ak small{display:block}.ms .ak b{font-size:13px;color:inherit}.ms .ak small{font-size:10.5px;margin:0;color:inherit;opacity:.8}
.ms details{margin-top:6px}.ms summary{list-style:none;font-size:13px;color:var(--m);text-align:center;padding:8px;cursor:pointer}.ms summary::-webkit-details-marker{display:none}
.ms .src{font-size:12.5px;line-height:1.7;color:var(--m)}.ms .src a{color:var(--g);text-decoration:none}
.ms ul{margin:6px 0 0;padding-left:18px;font-size:14.5px;line-height:1.7}
.ms .qcb{display:flex;gap:12px;align-items:center;background:var(--c);border-radius:16px;padding:14px 16px;margin-bottom:12px;color:var(--k)}.ms .qcb b{font-size:16px}.ms .qcb small{display:block;color:var(--m,#5E656B);font-size:13px;margin-top:2px}.ms .qcbb{height:44px;padding:0 14px;border-radius:12px;border:0;background:#1C1C1C;color:#fff;font-weight:700;font-size:14px;white-space:nowrap;cursor:pointer;font-family:inherit}.ms .rc{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--c);border:1px solid var(--l);border-radius:16px;padding:14px 16px;font-size:15px;width:100%;text-align:left;color:var(--k);font:inherit;cursor:pointer}.ms .rc small{display:block;color:var(--m);font-size:12.5px;margin-top:3px}.ms .rc>b{white-space:nowrap}
.ms .ra{display:flex;gap:6px;margin-top:10px}.ms .ra button{flex:1;height:38px;border-radius:10px;border:1px solid var(--l);background:var(--c);color:var(--k);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}
.ms .pt{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 0;border-top:1px solid var(--l);width:100%;border-left:0;border-right:0;border-bottom:0;background:none;font:inherit;color:var(--k);text-align:left;cursor:pointer}.ms .pt:first-of-type{border-top:0}.ms .pt small{display:block;color:var(--m);font-size:12.5px;margin-top:2px}.ms .pt>span:last-child{font-weight:700;white-space:nowrap}
.ms .mp{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:14px;border:0;background:var(--k);color:var(--c);font:inherit;font-size:16px;font-weight:800;width:100%;cursor:pointer}
.ms .sh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 0;border-top:1px solid var(--l)}.ms .sh:first-of-type{border-top:0}.ms .sh b{font-size:15.5px}.ms .sh small{display:block;color:var(--m);font-size:12.5px;margin-top:2px}
.ms .sh .bt{display:flex;gap:6px;flex:none}.ms .sh .bt a,.ms .sh .bt button{font:inherit;font-size:13.5px;font-weight:700;border:1px solid var(--l);background:var(--c);color:var(--k);border-radius:10px;min-height:38px;padding:0 12px;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}
.ms .tg{font-size:11px;font-weight:800;color:var(--g);background:var(--gb);border-radius:6px;padding:2px 6px;margin-left:6px;vertical-align:2px}
.ms .em{font-size:14px;color:var(--m);text-align:center;padding:18px 8px;line-height:1.6}.ms mark{background:var(--gb);color:inherit;border-radius:3px}
.msq{position:fixed;inset:0;z-index:500}.msq .bk{position:absolute;inset:0;background:#0007}.msq .bd{position:absolute;left:0;right:0;bottom:0;max-width:560px;margin:0 auto;background:light-dark(#fff,#181c23);color:light-dark(#17191B,#e9ecf1);border-radius:22px 22px 0 0;padding:10px 16px calc(14px + env(safe-area-inset-bottom))}
.msq .gr{width:40px;height:4px;border-radius:2px;background:light-dark(#E6E3DF,#2a303a);margin:0 auto 12px}.msq b{font-size:18px}.msq p{margin:4px 0 12px;font-size:13px;color:light-dark(#5E656B,#9aa3b2)}
.msq a,.msq button{display:flex;align-items:center;gap:12px;width:100%;height:52px;border:1px solid light-dark(#E6E3DF,#2a303a);border-radius:14px;background:none;color:inherit;font:inherit;font-size:15px;font-weight:700;text-decoration:none;padding:0 14px;margin:0 0 8px;cursor:pointer}
.msq .ic{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;flex:none}.msq .nv .ic{background:#03C75A;color:#fff}.msq .kk .ic{background:#FEE500;color:#191919}.msq .cl{border:0;justify-content:center;color:light-dark(#5E656B,#9aa3b2);font-weight:500}
.ms .ch.mch{padding:0 2px;margin:0 -2px 2px}.ms .ch .al{background:var(--c);color:var(--k);border:1.5px solid var(--k);font-weight:800}
.msq.mpk .bd{display:flex;flex-direction:column;height:min(86vh,760px);padding-bottom:0;--k:light-dark(#17191B,#e9ecf1);--m:light-dark(#5E656B,#9aa3b2);--l:light-dark(#ECEAE6,#2a303a);--s:light-dark(#F3F1EE,#222833);--g:light-dark(#127F57,#8fd3a9);--gb:light-dark(#EAF6F0,#16301f)}
.msq.mpk button{height:auto;margin:0;border-radius:0;border:0;padding:0;font-weight:inherit;-webkit-tap-highlight-color:transparent}
.msq.mpk .mph{display:grid;grid-template-columns:40px 1fr 40px;align-items:center;margin-bottom:10px}.msq.mpk .mph b{text-align:center;font-size:17px}
.msq.mpk .mph button{width:40px;height:40px;justify-content:center;font-size:26px;color:var(--m);border-radius:20px}.msq.mpk .mph .x{grid-column:3}.msq.mpk .mph .bkb{font-size:30px;color:var(--k)}
.msq.mpk .pbx{display:flex;align-items:center;gap:8px;height:46px;border-radius:14px;background:var(--s);padding:0 14px;flex:none}.msq.mpk .pbx input{flex:1;min-width:0;border:0;background:none;font:inherit;font-size:16px;color:inherit;outline:0}.msq.mpk .pbx input::-webkit-search-cancel-button{-webkit-appearance:none}
.msq.mpk .pl{flex:1;overflow-y:auto;overscroll-behavior:contain;margin:0 -16px;padding:4px 16px calc(18px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}
.msq.mpk .pt2{font-size:13px;font-weight:700;color:var(--m);margin:18px 2px 8px;display:flex;justify-content:space-between}.msq.mpk .pt2 span{font-weight:500}
.msq.mpk .pg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.msq.mpk .pg.pm{grid-template-columns:repeat(3,1fr)}
.msq.mpk .pg button{flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;min-height:62px;padding:10px 14px;border:1px solid var(--l);border-radius:14px;text-align:left;transition:transform .12s}
.msq.mpk .pg button:active{transform:scale(.97)}.msq.mpk .pg b{font-size:15px;line-height:1.25;word-break:keep-all}.msq.mpk .pg small{font-size:12px;color:var(--m)}
.msq.mpk .pg.pm button{min-height:54px;padding:8px 12px}.msq.mpk .pg.pm b{font-size:14px}
.msq.mpk .pg button.on{border-color:var(--g);background:var(--gb)}.msq.mpk .pg button.on small{color:var(--g);font-weight:700}
.msq.mpk .pc{margin-top:8px}.msq.mpk .pr2{justify-content:space-between;gap:10px;width:100%;min-height:60px;padding:10px 2px;border-top:1px solid var(--l);text-align:left}.msq.mpk .pr2:first-child{border-top:0}
.msq.mpk .pr2 b{font-size:15.5px;display:block}.msq.mpk .pr2 small{display:block;font-size:12.5px;color:var(--m);margin-top:2px}.msq.mpk .pr2 em{font-style:normal;color:var(--m);font-size:20px}.msq.mpk .pr2 i{font-style:normal;font-size:12px;font-weight:800;color:var(--g);background:var(--gb);border-radius:8px;padding:4px 8px;white-space:nowrap}
.msq.mpk .pe{text-align:center;color:var(--m);padding:28px 0;font-size:14px;line-height:1.6;margin:0}
.msq.mpk .pf2{justify-content:center;width:100%;height:48px;margin-top:16px;border:1px dashed var(--l);border-radius:14px;color:var(--m);font-size:14px}
@media(min-width:700px){.msq.mpk .bd{bottom:auto;top:50%;transform:translateY(-50%);border-radius:22px;height:min(80vh,720px)}.msq.mpk .gr{display:none}.msq.mpk .pg{grid-template-columns:repeat(3,1fr)}.msq.mpk .pg.pm{grid-template-columns:repeat(4,1fr)}}`;
function sheet(title,q){const o=document.createElement('div');o.className='msq';const e=encodeURIComponent(q);
 o.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="${esc(title)}"><div class="gr"></div><b>${esc(title)}</b><p>지도 앱에서 '${esc(q)}'(으)로 찾아요</p><a class="nv" href="https://map.naver.com/p/search/${e}" target="_blank" rel="noopener"><span class="ic">N</span>네이버 지도</a><a class="kk" href="https://map.kakao.com/link/search/${e}" target="_blank" rel="noopener"><span class="ic">K</span>카카오맵</a><button type="button" class="cl">닫기</button></div>`;
 document.body.appendChild(o);const x=()=>{o.remove();removeEventListener('keydown',kd)};const kd=ev=>{if(ev.key==='Escape')x()};addEventListener('keydown',kd);o.querySelector('.bk').onclick=x;o.querySelector('.cl').onclick=x;o.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(x,300)));}
const CK='ms_cart';const cGet=()=>{try{const a=JSON.parse(localStorage.getItem(CK)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};const cSet=a=>{try{localStorage.setItem(CK,JSON.stringify(a))}catch(e){}};
const cL=x=>x.l!=null?+x.l:lab(+x.h);const cTot=C=>{const P=C.reduce((n,x)=>n+(+x.p||0),0),L=C.reduce((n,x)=>n+cL(x),0),T=Math.round(P+L*1.1);return {P,L,V:T-P-L,T}};
function cartSheet(o,re){const x0=()=>{o2.remove();removeEventListener('keydown',kd);re()};const kd=ev=>{if(ev.key==='Escape')x0()};const o2=document.createElement('div');o2.className='msq mcq';
 const paint=()=>{const C=cGet(),t=cTot(C);if(!C.length){x0();return}
  o2.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="예상 정비 견적"><div class="gr"></div><b>예상 정비 견적</b><p>${C.length}개 · 정품 부품·공임·부가세 포함</p><div class="ls">${C.map((x,i)=>`<div class="ci"><span>${esc(x.nm)}<small>${esc(mName(x.mk))} · 부품 ${won(x.p)}원 · 공임 ${won(cL(x))}원</small></span><b>${won(Math.round(x.p+cL(x)*1.1))}원</b><button type="button" data-rm="${i}" aria-label="${esc(x.nm)} 빼기">✕</button></div>`).join('')}</div>
<div class="sum"><div><span>부품 (소비자가)</span><span>${won(t.P)}원</span></div><div><span>공임</span><span>${won(t.L)}원</span></div><div><span>공임 부가세 10%</span><span>${won(t.V)}원</span></div><div class="tot"><span>예상 합계</span><b>${won(t.T)}원</b></div></div>
<p class="nt">같이 작업하면 공임이 겹쳐 실제로는 더 적을 수 있어요. 정비소마다 금액이 다를 수 있어요.</p>${o.bnc&&o.bnc.tel?`<a class="tl2" href="tel:${esc(o.bnc.tel)}">${esc(o.bnc.name)}에 이 견적으로 문의</a>`:''}<div class="row2"><button type="button" data-clr="1">모두 비우기</button><button type="button" class="cl">닫기</button></div></div>`;
  o2.querySelector('.bk').onclick=x0;o2.querySelector('.cl').onclick=x0;};
 o2.onclick=e=>{const b=e.target.closest('[data-rm],[data-clr]');if(!b)return;if(b.dataset.clr){if(!confirm('담은 부품을 모두 뺄까요?'))return;cSet([]);x0();return}const C=cGet();C.splice(+b.dataset.rm,1);cSet(C);paint()};
 document.body.appendChild(o2);addEventListener('keydown',kd);paint();}
function mount(el,o){
 if(!document.getElementById('mscss')){const s=document.createElement('style');s.id='mscss';s.textContent=css;document.head.appendChild(s);}
 const st={seg:o.seg||'all',q:o.q||'',mk:'',rg:'',yr:{},tw:0};let my=mKey(o.model)||'';st.mk=my;catLoad().then(()=>{const k=mKey(o.model);if(k&&k!==my){if(st.mk===my)st.mk=k;my=k;}draw()});
 el.innerHTML=`<div class="ms"><div class="sr"><div class="bx"><span aria-hidden="true">🔍</span><input type="search" enterkeyhint="search" autocomplete="off" aria-label="정비 검색" placeholder="차종 + 부품 (예: 엔맥스 오일)"><button type="button" aria-label="지우기" hidden>×</button></div>
<div class="sg" role="group" aria-label="보기">${[['all','전체'],['rec','내 기록'],['price','부품·가격'],['shop','정비소']].map(x=>`<button type="button" data-sg="${x[0]}" aria-pressed="${st.seg===x[0]}">${x[1]}</button>`).join('')}</div></div><div class="rs"></div><button type="button" class="cb" hidden></button></div>`;
 const inp=el.querySelector('input'),clr=el.querySelector('.bx button'),rs=el.querySelector('.rs'),cb=el.querySelector('.cb');inp.value=st.q;
 const cIn=k=>cGet().some(x=>x.k===k);const cBtn=(mk,nm,p,h,g)=>{const k=mk+'|'+nm+'|'+p,on=cIn(k);return `<button type="button" class="ca${on?' on':''}" data-ca="${esc(JSON.stringify({k,mk,nm,p,h:h>0?h:0,l:lab(h,g)}))}" aria-label="${esc(nm)} ${on?'빼기':'견적에 담기'}">${on?'✓':'+'}</button>`};
 const cBar=()=>{const C=cGet();cb.hidden=!C.length;if(C.length)cb.innerHTML=`<span class="n">${C.length}</span><span class="t">예상 견적 보기</span><span class="s">${won(cTot(C).T)}원</span>`};
 cb.onclick=()=>cartSheet(o,()=>{draw()});clr.hidden=!st.q;
 const nav=[];const navGo=()=>{nav.push({q:inp.value,seg:st.seg,mk:st.mk,y:window.scrollY||0});if(o.histNav){try{history.pushState({msnav:nav.length},'')}catch(_){}}};
 const back=()=>{const v=nav.pop();if(!v)return false;inp.value=v.q;st.mk=v.mk;clr.hidden=!v.q;if(v.seg!==st.seg)setSeg(v.seg);else draw();requestAnimationFrame(()=>window.scrollTo(0,v.y));return true;};
 if(o.histNav){const onPop=e=>{if(!el.isConnected){removeEventListener('popstate',onPop);return;}const t=(e.state&&e.state.msnav)||0;while(nav.length>t&&back());};addEventListener('popstate',onPop);}
 const recs=()=>(o.recs()||[]).slice().sort((a,b)=>String(b.d||'').localeCompare(String(a.d||''))||(b.km||0)-(a.km||0));
 const recKeys=r=>new Set((r.items||[]).map(i=>grp(MAPK[i]||'')).filter(Boolean));
 const recCard=(r,q)=>{const h=t=>{t=esc(t);if(!q)return t;const k=esc(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return t.replace(new RegExp(k,'gi'),m=>'<mark>'+m+'</mark>')};
  return `<div class="cd" style="padding:14px 16px"><div class="tt"><b>${ymd(r.d)||'날짜 없음'}</b><span>${r.km?won(r.km)+'km':''}</span></div><div style="font-size:14.5px;margin-top:6px">${h((r.items||[]).join(' · ')||'정비')}</div><div class="sm" style="margin-top:3px">${h(r.shop||'정비소 미입력')}${r.cost?` · <b style="color:var(--k)">${won(r.cost)}원</b>`:''}${r.memo?' · '+h(r.memo):''}</div>${o.onEdit?`<div class="ra"><button type="button" data-ed="${esc(r.id)}">수정</button>${o.onDel?`<button type="button" data-dl="${esc(r.id)}">삭제</button>`:''}</div>`:''}</div>`};
 const rows=(mk,pk)=>P.filter(r=>r[0]===mk&&(!pk||K[pk][2].includes(r[1])||r[1]===pk)).sort((a,b)=>b[2].localeCompare(a[2])||a[5]-b[5]);
 const ival=(mk,pk)=>{const pl=o.plan(mName(mk)||o.model)||[];const ks=K[pk]?K[pk][2]:[pk];const r=pl.filter(x=>ks.includes(x[0])&&x[2]>0);if(!r.length)return '';const a=r[0];return a[3]&&/\d/.test(a[3])?a[3].replace(/\s*\(.+\)/,''):won(a[2])+'km마다'};
 const range=R=>{const s=R.filter(r=>r[4]==='shop');if(!s.length)return '';const lo=Math.min(...s.map(r=>r[5])),hi=Math.max(...s.map(r=>r[5]));return lo===hi?won(lo)+'원'+(s.some(r=>r[6])?'~':''):won(lo)+'~'+won(hi)+'원'};
 const prList=R=>R.length?R.map((r,i)=>`<div class="pr"><span class="d${i===0?' n':''}">${md(r[2])}</span><span>${esc(r[3])}<small>${r[4]==='shop'?'정비소':'부품'} · ${esc(r[7])}</small></span><b>${won(r[5])}원${r[6]?'~':''}</b></div>`).join('')+`<details><summary>출처 보기 ⌄</summary><div class="src">${[...new Map(R.map(r=>[r[9],r])).values()].map(r=>`<a href="${esc(r[9])}" target="_blank" rel="noopener">${esc(r[8])}</a> · ${ymd(r[2])} 확인`).join('<br>')}<br>가격은 연식·지역·정품 여부·오일 종류로 달라져요. 2026년 5월부터 엔진오일 값을 올린 정비소도 있어요.</div></details>`:'<p class="em" style="padding:8px">이 항목은 아직 확인된 가격이 없어요.</p><p style="text-align:center;margin:0 0 8px">'+ask()+'</p>';
 const nextDue=(mk,pk)=>{if(mk!==my)return '';const last=o.last()||{},km=o.km()||0,ks=K[pk]?K[pk][2]:[];const pl=o.plan(o.model)||[];
  for(const k of ks){const r=pl.find(x=>x[0]===k&&x[2]>0);if(!r||last[k]==null||last[k]==='')continue;const left=+last[k]+r[2]-km;const h=o.hist(k)[0];
   return `<div class="nx${left<=Math.max(300,r[2]*.1)?' w':''}">내 차는 ${left>0?`<b>약 ${won(left)}km 뒤</b> 교체 예정`:'<b>지금 교체할 때</b>예요'}<small>마지막 교체 ${h&&h.d?ymd(h.d)+' · ':''}${won(last[k])}km</small></div>`;}
  return km?`<div class="nx"><small>내 차는 아직 ${esc(K[pk]?K[pk][0]:'')} 교체 기록이 없어요. 내 오토바이에서 마지막 교체를 넣으면 다음 교체를 알려 드려요.</small></div>`:'';};
 const tbYear=mk=>{const D=TB[mk];if(!D||!D.y.length)return null;let i=st.yr[mk];if(i==null){i=D.y.length-1;const y=mk===my&&String(o.year||'').replace(/\D/g,'').slice(-2);if(y){const j=D.y.findIndex(x=>x[1].includes('('+y)||x[1].includes(y+')'));if(j>=0)i=j;else{const k=D.y.map((x,n)=>[n,+(x[1].match(/\((\d\d)/)||[])[1]||0]).filter(x=>x[1]&&x[1]<=+y).pop();if(k)i=k[0];}}st.yr[mk]=i;}return [i,D.y[i]];};
 const tbItems=(mk,pk)=>{const t=tbYear(mk);if(!t)return null;const ks=K[pk]?K[pk][2]:[pk];return ks.flatMap(k=>(t[1][2][k]||[]).map(x=>/롤러/.test(x[0])&&x[2]<6000?[x[0]+' (6개)',x[1],x[2]*6,x[3],k,x[4]||'']:[x[0],x[1],x[2],x[3],k,x[4]||'']));};
 const TG={pcx:[['2014~2017년',0],['2018~2020년',2],['2021년~',8]]};
const tireCard=(mk,D,t)=>{const G=TG[mk],yi=t?t[0]:D.y.length-1;let gi=-1,ri;
 if(G){const yy=+((D.y[yi][0].match(/20(\d\d)/)||[])[1]);gi=yy<=17?0:yy<=20?1:2;ri=G[gi][1];}
 else{ri=t?t[0]:D.y.length-1;const hasT=n=>(D.y[n][2].tf||[]).some(f=>f[2]>0);if(!hasT(ri))for(let n=D.y.length-1;n>=0;n--){if(hasT(n)){ri=n;break;}}}
 const Y=D.y[ri],lb=Y[0],z=tSize(mk,lb,Y),ob=tOem(mk,lb,Y),w=st.tw,og=(Y[2].tf||[]).find(f=>f[2]>0&&f[0].startsWith(w?'뒤':'앞'));
 const L=(TM[z[w]]||[]).filter(x=>!x[1]||x[1]==='순정'||x[1].toLowerCase().startsWith(mk));
 const same=D.y.every(y=>!y[3]||!y[3][0]||y[3].join()===z.join());const note=G?'':mk==='forza'?'전 연식 같은 사이즈 · 출고 타이어 2018년식 피렐리, 2019년식~ IRC':(!z[0]?'타이어 사이즈 정보 확인 중':same?'전 연식 같은 사이즈':esc(lb)+' 기준 · 연식마다 사이즈가 달라요')+(ob?' · 출고 타이어 '+ob:'');
 return `<div class="cd"><div class="tt"><b>${esc(mName(mk))} 타이어</b><span>부가세·장착 포함</span></div>
${G?`<div class="yc">${G.map((g,n)=>`<button type="button" data-yr="${mk}|${g[1]}" class="${n===gi?'on':''}">${g[0]}</button>`).join('')}</div>`:`<p class="tn" style="margin:4px 0 0">${note}</p>`}
${z[0]?`<div class="tw"><button type="button" data-tw="0" class="${w?'':'on'}">앞 <b>${z[0]}</b></button><button type="button" data-tw="1" class="${w?'on':''}">뒤 <b>${z[1]}</b></button></div>`:''}
${og&&og[2]?`<div class="pr"><span class="d n">정품</span><span>공식 정품${ob?' '+ob:''}<small>부품 ${won(og[2])} · 공임 ${og[3]>0?hT(og[3]):'시중 공임'}</small></span><b>${won(vat(og[2],og[3],'tf'))}원</b></div>`:''}
${L.map(x=>{const same=ob&&x[0].includes(ob);return `<div class="pr"><span class="d">${x[1]?'순정':same?'같은 브랜드':'사제'}</span><span>${esc(x[0])}</span><b>${won(x[2])}원</b></div>`}).join('')||(og&&og[2]?'':'<p class="em">가격 확인 중</p>')}
<p class="tn">${L.length?'정품은 공식 정비 기준, 나머지는 타이어 전문점 가격(12월 기준)이에요.':'공식 정품 기준이에요. 사제 타이어 가격은 주요 차종부터 넣고 있어요.'}</p></div>`};
 const yrs=(D,m)=>{const I=D.y.map((y,i)=>m>>i&1?i:-1).filter(i=>i>=0);if(I.length===D.y.length)return '전 연식';const f=D.y[I[0]].replace(/년.*$/,''),l=D.y[I[I.length-1]].replace(/년.*$/,'');return I.length===1?D.y[I[0]]:I[I.length-1]===D.y.length-1?f+'년~':f+'~'+l.replace(/^20/,'')+'년'};
 const ask=()=>'<button type="button" class="ak" data-ashop="1"><b>가격 문의</b><small>정비소 찾기</small></button>';
 const allView=(mk,q)=>{if(!TBP[mk])tbLoad(mk).then(()=>draw());if(AL[mk]===undefined){alLoad(mk).then(()=>draw());return `<p class="em">${esc(mName(mk))} 정품 부품 찾는 중…</p>`;}
  const D=AL[mk];if(!D)return '';const R=alFind(mk,q)||[];if(!R.length)return '';
  const seen=new Map();R.forEach(r=>{const nm=r[0].replace(/\s*\*[^*]+\*.*$/,'').replace(/\s+/g,' ').trim(),key=nm+'|'+r[2];const c=(r[0].match(/\*[^*]+\*\.*\s*(.*)$/)||[])[1];const e=seen.get(key);if(e){e.m|=r[5];if(c&&e.c.length<3&&!e.c.includes(c))e.c.push(c)}else seen.set(key,{nm,g:D.g[r[4]],p:r[2],h:r[3],m:r[5],c:c?[c]:[]})});
  const mn=nq(mName(mk)),W=q.trim().split(/\s+/).map(w=>nq(w)).filter(w=>w&&!mKey(w)&&!mn.includes(w)),hit=x=>W.filter(w=>(w+'|'+(SY[w]||'')).split('|').some(a=>a&&nq(x.nm).includes(nq(a)))).length,ty=(()=>{const t=TB[mk]&&tbYear(mk);return t?D.y.indexOf(t[1][0]):-1})(),mine=x=>ty>=0&&x.m>>ty&1?1:0;
  const L=[...seen.values()].sort((a,b)=>hit(b)-hit(a)||mine(b)-mine(a)||b.p-a.p),N=L.length,S=L.slice(0,st.alN||30);
  return `<div class="cd"><div class="tt"><b>${esc(mName(mk))} 정품 부품</b><span>${N}개 · 부가세 포함</span></div><div style="margin-top:4px">${S.map(x=>`<div class="pr pa"><span class="d n">정품</span><span>${esc(x.nm)}<small>${esc([x.g,yrs(D,x.m),x.c.length?x.c.join(', ').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()):''].filter(Boolean).join(' · '))}<br>${x.p>0?'부품 '+won(x.p):'<em class="uk">정품가 미공개</em>'}${x.h>0?' · 공임 '+x.h+'시간 '+won(lab(x.h))+'원':' · 공임 시중 '+won(lab(0))+'원'}</small></span>${x.p>0?`<b>${won(vat(x.p,x.h))}원</b>${cBtn(mk,x.nm,x.p,x.h)}`:ask()}</div>`).join('')}</div>${N>S.length?`<button type="button" class="rc" data-alm="1"><span><b>${N-S.length}개 더 보기</b><small>부품 이름을 더 자세히 쓰면 빨리 찾아요</small></span><b>›</b></button>`:''}<p class="tn">공식 정품 부품가에 마진·표준 공임(시간당 45,000원)·부가세를 더한 값이에요.</p></div>`};
 const sItems=(mk,pk,I)=>{I=(I||tbItems(mk,pk)||[]).filter(x=>pk!=='oil'||x[4]==='oil');const w=K[pk][0].split(' ').pop(),J=I.filter(x=>pk==='drv'?x[0].startsWith('구동계 세트'):x[0].includes(w));return (J.length?J:I).filter(x=>x[2]>0&&x[5]!=='X')};
 const partCard=(mk,pk)=>{const R=rows(mk,pk),iv=ival(mk,pk),k=K[pk];if(!hasD(mk))return noData(mk)+(k[3]&&k[3].length?`<div class="cd"><div class="tt"><b>${esc(k[0])} · 이럴 때 점검하세요</b></div><ul>${k[3].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:'');
  if(TB[mk]===undefined){tbLoad(mk).then(()=>draw());}
  const D=TB[mk],I=tbItems(mk,pk)||[],t=tbYear(mk);
  const S=sItems(mk,pk,I);const sum=S.length?(S.length===1?won(vat(S[0][2],S[0][3],S[0][4]))+'원':S.length<=2?S.map(x=>`${esc(x[0].replace(/ 브레이크| 패드$/g,'').replace(/^(앞|뒤) (.+)$/,'$1'))} ${won(vat(x[2],x[3],x[4]))}원`).join('<br>'):(()=>{const v=S.map(x=>vat(x[2],x[3],x[4]));return won(Math.min(...v))+'~'+won(Math.max(...v))+'원'})()):'';
  const yg=(()=>{if(pk==='tf'||!D)return [];const ks=k[2],G=[];let pv=null;D.y.forEach((y,n)=>{const v=JSON.stringify(ks.map(x=>y[2][x]||[]));if(v!==pv){G.push([n,n]);pv=v}else G[G.length-1][1]=n});return G})();
  const ylab=(a,b)=>{const f=D.y[a][0],l=D.y[b][0];return a===b?f:f.replace(/년.*$/,'')+'~'+(b===D.y.length-1?'':l.replace(/^20/,'').replace(/년.*$/,''))+'년'+(/ABS|CBS/.test(f)&&f.slice(-3)===l.slice(-3)?' '+f.slice(-3):'')};
  const yc=yg.length>1?`<div class="yc">${yg.map(g=>`<button type="button" data-yr="${mk}|${g[1]}" class="${t&&t[0]>=g[0]&&t[0]<=g[1]?'on':''}">${esc(ylab(g[0],g[1]))}</button>`).join('')}</div>`:(yg.length===1&&D.y.length>1?`<p class="tn" style="margin:6px 0 0">전 연식 같은 가격</p>`:'');
  const cg=t&&yg.find(g=>t[0]>=g[0]&&t[0]<=g[1]),curLab=pk==='tf'||yg.length===1?'':cg?ylab(cg[0],cg[1]):t?t[1][0]:'';
  const tbCard=I.length?`<div class="cd"><div class="tt"><b>정품 부품·표준 공임</b><span>${curLab?esc(curLab)+' · ':''}부가세 포함</span></div><div style="margin-top:4px">${I.map(x=>`<div class="pr pa"><span class="d n${x[5]?' dc':''}">${x[5]?'단종':'정품'}</span><span>${esc(x[0].replace(/ \(([^)]+)\)$/,''))}<small>${/ \(.+·.+\)$/.test(x[0])?esc(x[0].match(/\(([^)]+)\)$/)[1])+'<br>':''}${x[5]==='X'?'공식 판매 종료 · 가격 없음':(x[5]==='D'?'대체 품번 가격 · ':'')+(x[2]>0?'부품 '+won(x[2]):'<em class="uk">정품가 미공개</em>')+' · 공임 '+(x[3]>0?hT(x[3])+' '+won(lab(x[3])):'시중 '+won(lab(0,x[4])))+'원'}</small></span>${x[5]==='X'?'<b class="dx">단종</b>':!(x[2]>0)?ask():`<b>${won(vat(x[2],x[3],x[4]))}원</b>${cBtn(mk,x[0],x[2],x[3],x[4])}`}</div>`).join('')}</div></div>`
   :(D===undefined?'<div class="cd"><p class="em" style="padding:8px">정품 가격 불러오는 중…</p></div>':`<div class="cd"><div class="tt"><b>부품·공임 가격</b><span>최신순</span></div><div style="margin-top:4px">${prList(R)}</div></div>`);
  return `<div class="cd hl"><div class="sm">${esc(mName(mk))}${curLab?' '+esc(curLab):''}${mk===my?' · 내 차종':''}</div><div class="bg">${esc(k[0])}</div>${yc}${iv?`<div class="kv"><span>교체 주기 (배달)</span><b>${esc(iv)}</b></div>`:''}${sum?`<div class="kv"><span>정품 기준 예상<small class="ks">부품+공임, 부가세 포함</small></span><b>${sum}</b></div>`:''}${nextDue(mk,pk)}</div>
${tbCard}
${pk==='tf'&&D?tireCard(mk,D,t):''}
${k[3]&&k[3].length?`<div class="cd"><div class="tt"><b>이럴 때 점검하세요</b></div><ul>${k[3].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}`};
 const mChips=sel=>{const B=['pcx','nmax','forza','xmax','adv'],L=[...new Set([sel,my,...B].filter(k=>k&&M.some(m=>m[0]===k)))].slice(0,6);return `<div class="ch hs mch"><button type="button" class="al" data-mall="1">전체 차종 ›</button>${L.map(k=>`<button type="button" data-mk="${k}" class="${k===sel?'on':''}">${esc(mName(k))}${k===my?' (내 차)':''}</button>`).join('')}</div>`};
 const pChips=()=>`<div class="ch">${FAV.map(k=>`<button type="button" data-pk="${k}">${esc(K[k][0])}</button>`).join('')}</div>`;
 const noData=mk=>`<div class="cd"><div class="tt"><b>${esc(mName(mk))}</b><span>${esc(mMk(mk))}</span></div><p class="em" style="padding:12px 6px">이 차종은 정품 부품 자료를 준비 중이에요.<br>교체 주기와 정비소 찾기는 그대로 쓸 수 있어요.</p></div>`;
 const hT=h=>h<1?Math.round(h*60)+'분':(Math.round(h*10)/10)+'시간';
 const tbRange=(mk,k)=>{const I=sItems(mk,k);if(!I.length)return '';const v=I.map(x=>vat(x[2],x[3],x[4]));const a=Math.min(...v),b=Math.max(...v);return a===b?won(a)+'원':won(a)+'~'+won(b)+'원'};
 const modelList=mk=>{if(!hasD(mk))return noData(mk);if(TB[mk]===undefined)tbLoad(mk).then(()=>draw());return `<div class="cd"><div class="tt"><b>${esc(mName(mk))} 정비 한눈에</b><span>누르면 자세히</span></div><div style="margin-top:4px">${Object.keys(K).map(k=>{const R=rows(mk,k),iv=ival(mk,k),rg=tbRange(mk,k)||range(R)||(R.length?won(Math.min(...R.map(r=>r[5])))+'원~ (부품)':'');if(!iv&&!rg)return '';return `<button type="button" class="pt" data-go="${mk}|${k}"><span>${esc(K[k][0])}<small>${iv||'주기 정보 없음'}</small></span><span>${rg||'—'}</span></button>`}).join('')}</div></div>`};
 const recMatch=(q,pk)=>{const Q=nq(q);return recs().filter(r=>pk?recKeys(r).has(pk):nq([r.shop,r.memo,(r.items||[]).join(' ')].join(' ')).includes(Q))};
 const shopsView=q=>{const Q=nq(q);if(!SHP)shLoad().then(()=>draw());
  const km=d=>d<1?Math.round(d*1000)+'m':d.toFixed(1)+'km';
  if(!RVS)rvLoad().then(()=>draw());if(!RVN&&SHP){RVN={};SHP.forEach(r=>{const k=rvK(r[2]);RVN[k]=(RVN[k]||0)+1})}
  const rvOf=r=>{const k=rvK(r[2]);return RVS&&RVS[k]&&(r[1]==='수원시'||(RVN&&RVN[k]===1))?RVS[k]:null};
  const nm=(n,x)=>{const c=x?rvTop(x):[];const inner=`<b>${esc(n)}</b>`;return o.onShop?`<button type="button" class="rvk" data-rvs="${esc(n)}">${inner}`:`<span>${inner}`};
  const row=(r,f)=>{const x=rvOf(r),c=x?rvTop(x):[];return `<div class="sh shr">${nm(r[2],x)}<small>${rvStar(x,o.onShop&&r[1]==='수원시')}${x||(o.onShop&&r[1]==='수원시')?' · ':''}${r.d!=null?`<em class="dk">${km(r.d)}</em>`:''}${f&&r[0]!=='세종'?esc(r[0])+' ':''}${esc(r[1]==='세종시'?'세종':r[1])} ${esc(r[3])}</small>${c.length?`<span class="rvc">${c.map(t=>`<i>${esc(t)}</i>`).join('')}</span>`:''}${o.onShop?'</button>':'</span>'}<span class="bt">${r[4]?`<a class="tl" href="tel:${esc(r[4])}" aria-label="${esc(r[2])} 전화">전화</a>`:''}<button type="button" data-sp2="${esc(r[2]+'|'+r[1])}">위치</button></span></div>`};
  const bx=o.bnc&&RVS&&RVS[rvK(o.bnc.name)],bc=bx?rvTop(bx):[];
  const bncRow=o.bnc?`<div class="sh shr bn">${o.onShop?`<button type="button" class="rvk" data-rvs="${esc(o.bnc.name)}">`:'<span>'}<b>${esc(o.bnc.name)}<span class="tg">제휴</span></b><small>${rvStar(bx,o.onShop)}${bx||o.onShop?' · ':''}${esc(o.bnc.addr)}</small>${bc.length?`<span class="rvc">${bc.map(t=>`<i>${esc(t)}</i>`).join('')}</span>`:''}${o.onShop?'</button>':'</span>'}<span class="bt">${o.bnc.tel?`<a class="tl" href="tel:${esc(o.bnc.tel)}">전화</a>`:''}<button type="button" data-bnc="1">위치</button></span></div>`:'';
  const n=st.shN||30;
  const list=(L,f,top)=>(L.length||top)?`<div class="cd sl">${top||''}${L.slice(0,n).map(r=>row(r,f)).join('')}</div>${L.length>n?`<button type="button" class="rc" data-shm="1"><span><b>${L.length-n}곳 더 보기</b></span><b>›</b></button>`:''}`:`<p class="em">목록에 없어요. 지도에서 찾아 보세요.</p>`;
  const near=`<button type="button" class="mp ns" data-near2="1">📍 내 주변 정비소</button>`;
  if(!SHP)return near+`<p class="em">정비소 목록을 불러오는 중…</p>`;
  const off=`<div class="lb">공식 서비스센터</div><div class="cd sl"><div class="sh shr"><span><b>혼다 모터사이클</b><small>PCX·포르자·ADV</small></span><span class="bt"><button type="button" data-of="혼다 모터사이클">지도</button></span></div><div class="sh shr"><span><b>야마하 모터사이클</b><small>NMAX·XMAX</small></span><span class="bt"><button type="button" data-of="야마하 모터사이클">지도</button></span></div></div>`;
  if(Q){const W=q.trim().split(/\s+/).map(nq).filter(Boolean),L=SHP.filter(r=>W.every(w=>r[7].includes(w)));const bm=o.bnc&&W.every(w=>nq(o.bnc.name+o.bnc.addr).includes(w));
   return `<div class="lh"><b>'${esc(q)}' 정비소</b><span>${L.length+(bm?1:0)}곳</span></div>`+list(L,1,bm?bncRow:'')+`<button type="button" class="rc" data-mq="1"><span><b>'${esc(q)}' 지도에서 찾기</b><small>네이버 지도 · 카카오맵</small></span><b>›</b></button>`;}
  if(st.near)return `<div class="lh"><b>📍 내 주변 가까운 순</b><button type="button" class="lk" data-nearx="1">지역으로 보기</button></div>`+list(st.near,1);
  const sd=st.sd||'경기',SG={};SHP.forEach(r=>{if(r[0]===sd)SG[r[1]]=(SG[r[1]]||0)+1});const sgs=Object.keys(SG).sort(KO.compare);const sg=SG[st.sg]?st.sg:(sd==='경기'&&SG['수원시']?'수원시':sgs[0]);
  const L0=SHP.filter(r=>r[0]===sd&&r[1]===sg),isSw=sd==='경기'&&sg==='수원시',rvn=r=>{const x=rvOf(r);return x?x.n:0},anyR=L0.some(rvn);const L=anyR?L0.map((r,i)=>[r,i]).sort((a,b)=>rvn(b[0])-rvn(a[0])||a[1]-b[1]).map(x=>x[0]):L0;
  return near+`<div class="rgb"><div class="ch hs sdc">${SHR.map(r=>`<button type="button" data-sd="${r}"${r===sd?' class="on"':''}>${r}</button>`).join('')}</div><div class="ch hs sgc">${sgs.map(g=>`<button type="button" data-sgg="${esc(g)}"${g===sg?' class="on"':''}>${esc(g)}<i>${SG[g]}</i></button>`).join('')}</div></div>
<div class="lh"><b>${esc(sd==='세종'?'세종':sd+' '+sg)}</b><span>${L.length+(isSw&&o.bnc?1:0)}곳${anyR?' · 후기 많은 순':''}</span></div>`+list(L,0,isSw?bncRow:'')+off+`<p class="sm" style="text-align:center;margin:4px 0 0">검색칸에 이름이나 동네를 치면 전국에서 찾아요</p>`};
 const nearGo=()=>{if(!navigator.geolocation){sheet('내 주변 오토바이 정비소','오토바이 수리');return}inp.blur();navigator.geolocation.getCurrentPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude,k=Math.cos(la*Math.PI/180);st.near=SHP.filter(r=>r[5]).map(r=>{const x=Object.assign([],r);x.d=Math.hypot(r[5]-la,(r[6]-lo)*k)*111.2;return x}).sort((a,b)=>a.d-b.d).slice(0,100);st.shN=30;draw()},()=>sheet('내 주변 오토바이 정비소','오토바이 수리'),{timeout:8000,maximumAge:300000})};
 const NOM='<p class="em">차종을 먼저 골라 주세요.<br>위 버튼을 누르거나 차종을 같이 치면 돼요 (예: 엔맥스 오일)</p>';
 const draw=()=>{const q=inp.value.trim();const ph=st.seg==='shop'?'정비소 이름·동네 (예: 해운대)':'차종 + 부품 (예: 엔맥스 오일)';if(inp.placeholder!==ph)inp.placeholder=ph;if(q!==st.q){st.alN=0;st.shN=30;}st.q=q;clr.hidden=!q;const {mk,pk}=parse(q);let h='';
  if(st.seg==='shop')h=shopsView(q);
  else if(st.seg==='rec'){const L=q?recMatch(q,pk):recs(),tot=L.reduce((n,r)=>n+(+r.cost||0),0);
   h=(o.addLabel?`<button type="button" class="mp" data-add="1">＋ ${esc(o.addLabel)}</button>`:'')+(L.length?`<p class="sm" style="margin:0 2px">${q?`'${esc(q)}' `:''}${L.length}건${tot?' · 합계 '+won(tot)+'원':''}</p>`+L.map(r=>recCard(r,pk?'':q)).join(''):`<p class="em">${q?`'${esc(q)}' 기록이 없어요.`:'아직 정비 기록이 없어요.'}</p>`);}
  else if(st.seg==='price'){const m=mk||st.mk;st.mk=m;h=(o.onQuote&&!q?`<div class="qcb"><span aria-hidden="true" style="font-size:30px">📄</span><span style="flex:1"><b>받은 견적서, 비싼지 확인해 보세요</b><small>견적서 사진 한 장 → 항목마다 공식 소비자가·보통 공임과 비교</small></span><button type="button" class="qcbb" data-qcmp="1">사진 찍기</button></div>`:'')+(!m?mChips('')+NOM:mChips(m)+(pk?partCard(m,pk):/\D/.test(parse(q).rest)?(allView(m,q)||`<p class="em">'${esc(q)}' 정품 부품이 없어요.</p>`):modelList(m)));}
  else{ if(!q){const R=recs().slice(0,3);h=`<div class="lb">차종</div>${mChips('')}<div class="lb">자주 찾는 정비</div>${pChips()}<div class="lb">최근 내 기록</div>${R.length?R.map(r=>`<button type="button" class="rc" data-sg2="rec"><span><b>${esc((r.items||[]).join(' · ')||'정비')}</b><small>${[md(r.d),r.km?won(r.km)+'km':'',r.shop].filter(Boolean).map(esc).join(' · ')}</small></span><b>${r.cost?won(r.cost)+'원':''}</b></button>`).join(''):'<p class="em" style="padding:6px">아직 기록이 없어요.</p>'}${o.addLabel?`<button type="button" class="mp" data-add="1">＋ ${esc(o.addLabel)}</button>`:''}`;}
   else if(pk&&!(mk||my))h=mChips('')+NOM;
   else if(pk){const m=mk||my,R=recMatch(q,pk);h=partCard(m,pk)+(R.length?`<div class="lb">내 기록 ${R.length}건</div>`+R.slice(0,5).map(r=>`<button type="button" class="rc" data-sg2="rec"><span><b>${ymd(r.d)}</b><small>${[r.km?won(r.km)+'km':'',r.shop].filter(Boolean).map(esc).join(' · ')}</small></span><b>${r.cost?won(r.cost)+'원':''}</b></button>`).join(''):'');}
   else if(mk&&!/\D/.test(parse(q).rest))h=modelList(mk);
   else if(!(mk||my)&&/\D/.test(q)&&!recMatch(q,'').length)h=mChips('')+NOM;
   else if((()=>{const m=mk||my,v=m&&allView(m,q);if(!v)return false;const R=recMatch(q,'');h=(mk?'':mChips(m).replace('class="ch hs mch"','class="ch hs mch" style="margin-bottom:10px"'))+v+(R.length?`<div class="lb">내 기록 ${R.length}건</div>`+R.slice(0,5).map(r=>recCard(r,q)).join(''):'');return true})());
   else{const R=recMatch(q,'');h=(R.length?`<div class="lb">내 기록 ${R.length}건</div>`+R.slice(0,10).map(r=>recCard(r,q)).join(''):'')+`<p class="em">'${esc(q)}'에 맞는 정비 정보가 없어요.<br>차종과 부품으로 찾아 보세요 (예: PCX 타이어)</p>`+`<button type="button" class="rc" data-mq="1"><span><b>'${esc(q)}' 정비소 지도에서 찾기</b><small>네이버 지도 · 카카오맵</small></span><b>›</b></button>`;}}
  rs.innerHTML=h;cBar();const yo=rs.querySelector('.yc .on');if(yo)yo.parentNode.scrollLeft=yo.offsetLeft-yo.parentNode.offsetLeft-40;rs.querySelectorAll('.hs .on').forEach(b=>{const p=b.parentNode;p.scrollLeft+=b.getBoundingClientRect().left-p.getBoundingClientRect().left-(p.clientWidth-b.offsetWidth)/2});};
 let tm=0;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(draw,120)});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(tm);draw();inp.blur()}});
 clr.onclick=()=>{inp.value='';draw();inp.focus()};
 el.querySelector('.sg').onclick=e=>{const b=e.target.closest('[data-sg]');if(!b)return;setSeg(b.dataset.sg)};
 const setSeg=s=>{st.seg=s;el.querySelectorAll('[data-sg]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.sg===s));if(o.onSeg)o.onSeg(s);draw();};
 rs.onclick=e=>{const t=e.target.closest('button,[data-go]');if(!t)return;const d=t.dataset;
  if(d.ca){let v;try{v=JSON.parse(d.ca)}catch(_){return}const C=cGet(),i=C.findIndex(x=>x.k===v.k);if(i>=0)C.splice(i,1);else C.push(v);cSet(C);const on=i<0;t.classList.toggle('on',on);t.textContent=on?'✓':'+';t.setAttribute('aria-label',v.nm+(on?' 빼기':' 견적에 담기'));cBar();return;}
  if(d.qcmp){if(o.onQuote)o.onQuote();return;}
  if(d.yr){const [m,i]=d.yr.split('|');st.yr[m]=+i;draw();}
  if(d.tw){st.tw=+d.tw;draw();}
  if(d.alm){st.alN=(st.alN||30)+50;draw();}
  else if(d.mall){pick(st.mk||my,k=>{const cur=parse(inp.value),rest=inp.value.trim().split(/\s+/).filter(w=>w&&!mKey(w)&&!/^\d+$/.test(w)).join(' ');inp.value=mName(k)+(cur.pk?' '+K[cur.pk][0]:rest?' '+rest:'');st.mk=k;if(st.seg==='rec'||st.seg==='shop')setSeg('price');else draw();});}
  else if(d.mk){navGo();const cur=parse(inp.value),rest=inp.value.trim().split(/\s+/).filter(w=>w&&!mKey(w)&&!/^\d+$/.test(w)).join(' ');inp.value=mName(d.mk)+(cur.pk?' '+K[cur.pk][0]:rest?' '+rest:'');st.mk=d.mk;draw();}
  else if(d.pk){navGo();const cur=parse(inp.value);inp.value=(cur.mk?mName(cur.mk)+' ':'')+K[d.pk][0];draw();}
  else if(d.go){navGo();const [m,k]=d.go.split('|');inp.value=mName(m)+' '+K[k][0];if(st.seg!=='price')setSeg('all');else draw();window.scrollTo(0,0);}
  else if(d.sg2){setSeg(d.sg2);}
  else if(d.add){o.onAdd&&o.onAdd();}
  else if(d.ed){o.onEdit&&o.onEdit(d.ed);}
  else if(d.dl){o.onDel&&o.onDel(d.dl,draw);}
  else if(d.near)sheet('내 주변 오토바이 정비소','오토바이 수리');
  else if(d.ashop){inp.value='';setSeg('shop');el.scrollIntoView({block:'start'});}else if(d.near2){if(SHP)nearGo();}
  else if(d.nearx){st.near=null;st.shN=30;draw();}
  else if(d.sd){st.sd=d.sd;st.sg='';st.near=null;st.shN=30;draw();}
  else if(d.sgg){st.sg=d.sgg;st.shN=30;draw();}
  else if(d.shm){st.shN=(st.shN||30)+50;draw();}
  else if(d.rvs){o.onShop&&o.onShop(d.rvs);}
  else if(d.sp2){const [nm,ad]=d.sp2.split('|');sheet(nm,ad+' '+nm);}
  else if(d.rg)sheet(d.rg+' 오토바이 정비소',d.rg+' 오토바이 수리');
  else if(d.of)sheet(d.of,d.of+' 서비스센터');
  else if(d.mq)sheet('정비소 찾기',inp.value.trim()+(st.seg==='shop'?'':' 오토바이'));
  else if(d.bnc)o.onMap&&o.onMap(o.bnc.name);
  else if(d.sp)o.onMap&&o.onMap(d.sp);};
 draw();
 return {draw,setSeg,input:inp,back};}

// 견적서 사진 비교 (12/25): 항목마다 보통 가격 범위. 손님 화면에는 정확한 기준 금액 대신 범위·판정만
const r1k=v=>Math.round(v/1000)*1000;
const qYr=(mk,yr)=>{const D=TB[mk];if(!D||!D.y.length)return null;const y=String(yr||'').replace(/\D/g,'').slice(-2);let i=D.y.length-1;if(y){const j=D.y.findIndex(x=>x[1].includes('('+y)||x[1].includes(y+')'));if(j>=0)i=j;}return D.y[i];};
const qParts=(mk,k,yr)=>{const Y=qYr(mk,yr);if(!Y)return [];const ks=K[k]?K[k][2]:[k];let I=ks.flatMap(kk=>(Y[2][kk]||[]).map(x=>[/롤러/.test(x[0])&&x[2]<6000?x[2]*6:x[2],x[3],kk,x[0],x[4]])).filter(x=>x[0]>0&&x[4]!=='X');
 if(k==='oil')I=I.filter(x=>x[2]==='oil');if(k==='drv'){const J=I.filter(x=>x[3].startsWith('구동계 세트'));if(J.length)I=J;}return I;};
async function qref(mk,L,yr){try{await catLoad();}catch(_){}if(mk&&hasD(mk))try{await tbLoad(mk);}catch(_){}
 const m=M.find(x=>x[0]===mk),br=m&&m[4]?m[4]+' ':'',sep=L.some(x=>x.k==='labor');let hrs=0;
 const out=L.map(x=>{if(x.k==='labor'||x.k==='etc'||!mk)return null;const I=qParts(mk,x.k,yr);
  const v=I.flatMap(i=>sep?[i[0],vat(i[0],i[1],i[2])]:[vat(i[0],i[1],i[2])]),R=P.filter(r=>r[0]===mk&&K[x.k]&&K[x.k][2].includes(r[1]));
  if(I.length)hrs+=Math.min(...I.map(i=>i[1]||0));
  const all=[...v.map(a=>[a*.85,a*1.15]),...R.map(r=>[r[5]*.85,r[5]*(r[6]?1.5:1.15)])];if(!all.length)return null;
  const lo=r1k(Math.min(...all.map(a=>a[0]))),hi=r1k(Math.max(...all.map(a=>a[1])));
  const src=v.length?br+'공식 가격 기준':R.some(r=>r[4]==='part')?'온라인 판매가 · 12월 확인':'정비소 가격 · 12월 확인';return {lo,hi,src};});
 return L.map((x,i)=>{if(x.k!=='labor')return out[i];if(!hrs)return {lo:10000,hi:30000,src:'보통 공임 기준'};const n=Math.max(10000,hrs*45000*1.1),mn=Math.round(hrs*60);
  return {lo:r1k(n*.6),hi:r1k(n*1.5+5000),src:'보통 작업시간 약 '+(mn<60?Math.max(10,Math.round(mn/10)*10)+'분':(Math.round(mn/30)/2)+'시간')};});}
window.MS={mount,parse,K,P,M,MAPK,grp,pick,catLoad,mKey,mName,qref,rvRe:()=>{RVS=null;RVP=null;rvLoad(1)}};
})();
