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
const M=[['pcx','PCX125',['pcx','피씨엑스','피시엑스','pcx125'],'125'],['nmax','NMAX125',['nmax','엔맥스','n맥스','nmax125'],'125'],['forza','포르자 350',['포르자','forza','포르자350','포르자300'],'350'],['xmax','XMAX 300',['xmax','엑스맥스','x맥스','xmax300'],'350'],['adv','ADV350',['adv','adv350'],'350'],['zontes','존테스',['존테스','zontes'],'125']];
// 부품: 이름, 찾는 말, 같이 묶는 칸, 점검할 때
const K={oil:['엔진오일',['엔진오일','엔오','오일교환','오일'],['oil','of'],['계기판에 오일 교환 표시가 뜰 때','엔진 소리가 거칠어졌을 때','배달용은 1,000~1,500km마다 가는 기사님이 많아요']],
 of:['오일필터',['오일필터','오필'],['of'],['엔진오일 2~3번 갈 때 1번']],
 air:['에어필터',['에어필터','에어크리너','에어'],['air'],['속도가 잘 안 붙고 연비가 나빠졌을 때','먼지 많은 길을 자주 달릴 때 더 일찍']],
 drv:['구동계 세트',['구동계','구동벨트','벨트','무브볼','웨이트롤러','풀리','클러치'],['drv'],['출발할 때 떨리거나 쇠 갈리는 소리','rpm만 오르고 속도가 안 붙음','벨트 갈라짐 (정비소에서 덮개 열고 확인)']],
 mis:['미션오일',['미션오일','미션','기어오일'],['mis'],['구동계 정비할 때 같이 갈면 공임이 줄어요']],
 tf:['타이어',['타이어','앞타이어','뒤타이어','펑크'],['tf','tr'],['홈 속 마모 표시까지 닳았을 때','옆면이 갈라지거나 부풀었을 때','공기압은 주 1회 확인']],
 pf:['브레이크 패드',['브레이크패드','패드','브레이크','라이닝'],['pf','pr'],['브레이크 잡을 때 끽 소리','레버가 전보다 깊게 들어갈 때']],
 bf:['브레이크액',['브레이크액','브레이크오일'],['bf'],['2년마다 또는 레버가 물렁할 때']],
 plug:['점화플러그',['점화플러그','플러그'],['plug'],['시동이 잘 안 걸리거나 떨릴 때']],
 cool:['냉각수',['냉각수','부동액'],['cool'],['온도 경고가 뜨거나 양이 줄었을 때']],
 bat:['배터리',['배터리','밧데리'],[],['시동 걸 때 힘이 없을 때','겨울에 오래 세워 둘 때']]};
const FAV=['oil','tf','drv','pf','mis','air','bat'];
const RG=['서울','경기','인천','부산','대구','대전','광주','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];
const MAPK={'엔진오일':'oil','오일필터':'of','에어필터':'air','미션오일':'mis','기어오일':'mis','앞 타이어':'tf','뒤 타이어':'tr','펑크 수리':'tf','앞 브레이크 패드':'pf','뒤 브레이크 패드':'pr','브레이크액':'bf','구동계 세트 (벨트 포함)':'drv','구동벨트':'drv','웨이트 롤러':'drv','클러치':'drv','냉각수':'cool','점화플러그':'plug','배터리':'bat'};
const nq=x=>String(x||'').replace(/\s/g,'').toLowerCase();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const won=n=>Number(n||0).toLocaleString('ko-KR');
const md=d=>d?String(d).slice(5,10).replace('-','.'):'';
const ymd=d=>d?String(d).slice(0,10).replace(/-/g,'.'):'';
const mKey=s=>{const q=nq(s);const x=M.find(m=>m[2].some(a=>q.includes(a)));return x?x[0]:''};
const mName=k=>(M.find(m=>m[0]===k)||[])[1]||'';
const grp=k=>Object.keys(K).find(g=>K[g][2].includes(k))||k;
function parse(q){let s=nq(q);let mk='';for(const m of M)for(const a of m[2].slice().sort((x,y)=>y.length-x.length))if(s.includes(a)){mk=m[0];s=s.replace(a,'');break;}
 let pk='';if(s){let best=0;for(const g in K)for(const a of K[g][1]){if(s.includes(a)&&a.length>best){best=a.length;pk=g}else if(!best&&a.startsWith(s)&&s.length>=1){pk=g}}}
 return {mk,pk,rest:s};}
const css=`.ms input::-webkit-search-cancel-button,.ms input::-webkit-search-decoration{-webkit-appearance:none;display:none}.ms{--k:light-dark(#17191B,#e9ecf1);--m:light-dark(#5E656B,#9aa3b2);--c:light-dark(#fff,#181c23);--s:light-dark(#F3F1EE,#222833);--l:light-dark(#ECEAE6,#2a303a);--g:light-dark(#127F57,#8fd3a9);--gb:light-dark(#EAF6F0,#16301f);--w:light-dark(#B35C00,#f0b46b);display:flex;flex-direction:column;gap:12px;color:var(--k);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.ms *{box-sizing:border-box}.ms .sr{position:sticky;top:var(--mstop,0px);z-index:5;background:var(--msbg,var(--bg,#F3F1EE));padding:2px 0 0;display:flex;flex-direction:column;gap:10px}
.ms .bx{display:flex;align-items:center;gap:8px;background:var(--c);border-radius:14px;padding:0 6px 0 14px;height:52px;border:1.5px solid var(--k)}
.ms .bx input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:var(--k);height:100%;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
.ms .bx input::placeholder{color:var(--m)}.ms .bx button{border:0;background:none;color:var(--m);font-size:20px;width:40px;height:40px;border-radius:10px;cursor:pointer}
.ms .sg{display:flex;background:var(--s);border-radius:12px;padding:3px;gap:2px}.ms .sg button{flex:1;border:0;background:transparent;height:40px;border-radius:10px;font:inherit;font-weight:700;font-size:14px;color:var(--m);cursor:pointer;white-space:nowrap}.ms .sg button[aria-pressed=true]{background:var(--c);color:var(--k);box-shadow:0 1px 3px #0000001a}
.ms .lb{font-size:13px;font-weight:800;color:var(--m);margin:2px 2px -4px}
.ms .ch{display:flex;gap:8px;flex-wrap:wrap}.ms .ch button{border:1px solid var(--l);background:var(--c);color:var(--k);border-radius:99px;min-height:40px;padding:0 15px;font:inherit;font-size:14.5px;cursor:pointer}.ms .ch button.on{background:var(--k);color:var(--c);border-color:var(--k);font-weight:700}
.ms .cd{background:var(--c);border-radius:18px;padding:16px;border:1px solid var(--l)}.ms .cd.hl{border:1.5px solid var(--g)}
.ms .tt{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ms .tt b{font-size:16.5px}.ms .tt span{font-size:12.5px;color:var(--m)}
.ms .sm{font-size:13px;color:var(--m)}.ms .bg{font-size:21px;font-weight:800;margin:2px 0 8px;letter-spacing:-.3px}
.ms .kv{display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-top:1px solid var(--l);font-size:15px}.ms .kv:first-of-type{border-top:0}.ms .kv span{color:var(--m)}.ms .kv b{text-align:right}
.ms .nx{background:var(--gb);border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.55;margin-top:4px}.ms .nx b{color:var(--g)}.ms .nx.w b{color:var(--w)}.ms .nx small{display:block;font-size:12.5px;color:var(--m)}
.ms .pr{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:12px 0;border-top:1px solid var(--l);font-size:15px}.ms .pr:first-of-type{border-top:0}
.ms .pr .d{font-size:11.5px;font-weight:800;background:var(--s);border-radius:6px;padding:3px 7px;color:var(--m)}.ms .pr .d.n{background:var(--k);color:var(--c)}.ms .pr small{display:block;font-size:12px;color:var(--m);margin-top:2px}.ms .pr b{white-space:nowrap}
.ms details{margin-top:6px}.ms summary{list-style:none;font-size:13px;color:var(--m);text-align:center;padding:8px;cursor:pointer}.ms summary::-webkit-details-marker{display:none}
.ms .src{font-size:12.5px;line-height:1.7;color:var(--m)}.ms .src a{color:var(--g);text-decoration:none}
.ms ul{margin:6px 0 0;padding-left:18px;font-size:14.5px;line-height:1.7}
.ms .rc{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--c);border:1px solid var(--l);border-radius:16px;padding:14px 16px;font-size:15px;width:100%;text-align:left;color:var(--k);font:inherit;cursor:pointer}.ms .rc small{display:block;color:var(--m);font-size:12.5px;margin-top:3px}.ms .rc>b{white-space:nowrap}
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
.msq .ic{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;flex:none}.msq .nv .ic{background:#03C75A;color:#fff}.msq .kk .ic{background:#FEE500;color:#191919}.msq .cl{border:0;justify-content:center;color:light-dark(#5E656B,#9aa3b2);font-weight:500}`;
function sheet(title,q){const o=document.createElement('div');o.className='msq';const e=encodeURIComponent(q);
 o.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="${esc(title)}"><div class="gr"></div><b>${esc(title)}</b><p>지도 앱에서 '${esc(q)}'(으)로 찾아요</p><a class="nv" href="https://map.naver.com/p/search/${e}" target="_blank" rel="noopener"><span class="ic">N</span>네이버 지도</a><a class="kk" href="https://map.kakao.com/link/search/${e}" target="_blank" rel="noopener"><span class="ic">K</span>카카오맵</a><button type="button" class="cl">닫기</button></div>`;
 document.body.appendChild(o);const x=()=>{o.remove();removeEventListener('keydown',kd)};const kd=ev=>{if(ev.key==='Escape')x()};addEventListener('keydown',kd);o.querySelector('.bk').onclick=x;o.querySelector('.cl').onclick=x;o.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(x,300)));}
function mount(el,o){
 if(!document.getElementById('mscss')){const s=document.createElement('style');s.id='mscss';s.textContent=css;document.head.appendChild(s);}
 const st={seg:o.seg||'all',q:o.q||'',mk:'',rg:''};const my=mKey(o.model)||'pcx';st.mk=my;
 el.innerHTML=`<div class="ms"><div class="sr"><div class="bx"><span aria-hidden="true">🔍</span><input type="search" enterkeyhint="search" autocomplete="off" aria-label="정비 검색" placeholder="차종 + 부품 (예: 엔맥스 오일)"><button type="button" aria-label="지우기" hidden>×</button></div>
<div class="sg" role="group" aria-label="보기">${[['all','전체'],['rec','내 기록'],['price','부품·가격'],['shop','정비소']].map(x=>`<button type="button" data-sg="${x[0]}" aria-pressed="${st.seg===x[0]}">${x[1]}</button>`).join('')}</div></div><div class="rs"></div></div>`;
 const inp=el.querySelector('input'),clr=el.querySelector('.bx button'),rs=el.querySelector('.rs');inp.value=st.q;clr.hidden=!st.q;
 const recs=()=>(o.recs()||[]).slice().sort((a,b)=>String(b.d||'').localeCompare(String(a.d||''))||(b.km||0)-(a.km||0));
 const recKeys=r=>new Set((r.items||[]).map(i=>grp(MAPK[i]||'')).filter(Boolean));
 const recCard=(r,q)=>{const h=t=>{t=esc(t);if(!q)return t;const k=esc(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return t.replace(new RegExp(k,'gi'),m=>'<mark>'+m+'</mark>')};
  return `<div class="cd" style="padding:14px 16px"><div class="tt"><b>${ymd(r.d)||'날짜 없음'}</b><span>${r.km?won(r.km)+'km':''}</span></div><div style="font-size:14.5px;margin-top:6px">${h((r.items||[]).join(' · ')||'정비')}</div><div class="sm" style="margin-top:3px">${h(r.shop||'정비소 미입력')}${r.cost?` · <b style="color:var(--k)">${won(r.cost)}원</b>`:''}${r.memo?' · '+h(r.memo):''}</div>${o.onEdit?`<div class="ra"><button type="button" data-ed="${esc(r.id)}">수정</button>${o.onDel?`<button type="button" data-dl="${esc(r.id)}">삭제</button>`:''}</div>`:''}</div>`};
 const rows=(mk,pk)=>P.filter(r=>r[0]===mk&&(!pk||K[pk][2].includes(r[1])||r[1]===pk)).sort((a,b)=>b[2].localeCompare(a[2])||a[5]-b[5]);
 const ival=(mk,pk)=>{const pl=o.plan(mName(mk)||o.model)||[];const ks=K[pk]?K[pk][2]:[pk];const r=pl.filter(x=>ks.includes(x[0])&&x[2]>0);if(!r.length)return '';const a=r[0];return a[3]&&/\d/.test(a[3])?a[3].replace(/\s*\(.+\)/,''):won(a[2])+'km마다'};
 const range=R=>{const s=R.filter(r=>r[4]==='shop');if(!s.length)return '';const lo=Math.min(...s.map(r=>r[5])),hi=Math.max(...s.map(r=>r[5]));return lo===hi?won(lo)+'원'+(s.some(r=>r[6])?'~':''):won(lo)+'~'+won(hi)+'원'};
 const prList=R=>R.length?R.map((r,i)=>`<div class="pr"><span class="d${i===0?' n':''}">${md(r[2])}</span><span>${esc(r[3])}<small>${r[4]==='shop'?'정비소':'부품'} · ${esc(r[7])}</small></span><b>${won(r[5])}원${r[6]?'~':''}</b></div>`).join('')+`<details><summary>출처 보기 ⌄</summary><div class="src">${[...new Map(R.map(r=>[r[9],r])).values()].map(r=>`<a href="${esc(r[9])}" target="_blank" rel="noopener">${esc(r[8])}</a> · ${ymd(r[2])} 확인`).join('<br>')}<br>가격은 연식·지역·정품 여부·오일 종류로 달라져요. 2026년 5월부터 엔진오일 값을 올린 정비소도 있어요.</div></details>`:'<p class="em" style="padding:8px">이 항목은 아직 확인된 가격이 없어요.</p>';
 const nextDue=(mk,pk)=>{if(mk!==my)return '';const last=o.last()||{},km=o.km()||0,ks=K[pk]?K[pk][2]:[];const pl=o.plan(o.model)||[];
  for(const k of ks){const r=pl.find(x=>x[0]===k&&x[2]>0);if(!r||last[k]==null||last[k]==='')continue;const left=+last[k]+r[2]-km;const h=o.hist(k)[0];
   return `<div class="nx${left<=Math.max(300,r[2]*.1)?' w':''}">내 차는 ${left>0?`<b>약 ${won(left)}km 뒤</b> 교체 예정`:'<b>지금 교체할 때</b>예요'}<small>마지막 교체 ${h&&h.d?ymd(h.d)+' · ':''}${won(last[k])}km</small></div>`;}
  return km?`<div class="nx"><small>내 차는 아직 ${esc(K[pk]?K[pk][0]:'')} 교체 기록이 없어요. 내 오토바이에서 마지막 교체를 넣으면 다음 교체를 알려 드려요.</small></div>`:'';};
 const partCard=(mk,pk)=>{const R=rows(mk,pk),iv=ival(mk,pk),rg=range(R),k=K[pk];
  return `<div class="cd hl"><div class="sm">${esc(mName(mk))}${mk===my?' · 내 차종':''}</div><div class="bg">${esc(k[0])}</div>${iv?`<div class="kv"><span>교체 주기 (배달)</span><b>${esc(iv)}</b></div>`:''}${rg?`<div class="kv"><span>정비소 예상 비용</span><b>${rg}</b></div>`:''}${nextDue(mk,pk)}</div>
<div class="cd"><div class="tt"><b>부품·공임 가격</b><span>최신순</span></div><div style="margin-top:4px">${prList(R)}</div></div>
${k[3]&&k[3].length?`<div class="cd"><div class="tt"><b>이럴 때 점검하세요</b></div><ul>${k[3].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}`};
 const mChips=sel=>`<div class="ch">${M.map(m=>`<button type="button" data-mk="${m[0]}" class="${m[0]===sel?'on':''}">${esc(m[1])}${m[0]===my?' (내 차)':''}</button>`).join('')}</div>`;
 const pChips=()=>`<div class="ch">${FAV.map(k=>`<button type="button" data-pk="${k}">${esc(K[k][0])}</button>`).join('')}</div>`;
 const modelList=mk=>`<div class="cd"><div class="tt"><b>${esc(mName(mk))} 정비 한눈에</b><span>누르면 자세히</span></div><div style="margin-top:4px">${Object.keys(K).map(k=>{const R=rows(mk,k),iv=ival(mk,k),rg=range(R)||(R.length?won(Math.min(...R.map(r=>r[5])))+'원~ (부품)':'');if(!iv&&!rg)return '';return `<button type="button" class="pt" data-go="${mk}|${k}"><span>${esc(K[k][0])}<small>${iv||'주기 정보 없음'}</small></span><span>${rg||'—'}</span></button>`}).join('')}</div></div>`;
 const recMatch=(q,pk)=>{const Q=nq(q);return recs().filter(r=>pk?recKeys(r).has(pk):nq([r.shop,r.memo,(r.items||[]).join(' ')].join(' ')).includes(Q))};
 const shopsView=q=>{const Q=nq(q),L=(o.shops||[]).filter(s=>!Q||nq(s[1]+s[0]+(s[2]||'')).includes(Q)).slice(0,Q?40:8);
  return `<button type="button" class="mp" data-near="1">📍 내 주변 정비소 지도로 보기</button>
${o.bnc?`<div class="cd"><div class="sh"><span><b>${esc(o.bnc.name)}</b><span class="tg">제휴</span><small>${esc(o.bnc.addr)}</small></span><span class="bt"><button type="button" data-bnc="1">위치</button>${o.bnc.tel?`<a href="tel:${esc(o.bnc.tel)}">전화</a>`:''}</span></div></div>`:''}
<div class="lb">지역을 누르면 그 지역 정비소를 지도로 찾아요</div><div class="ch">${RG.map(r=>`<button type="button" data-rg="${r}">${r}</button>`).join('')}</div>
<div class="lb">공식 서비스</div><div class="cd"><div class="sh"><span><b>혼다 모터사이클</b><small>PCX·포르자·ADV 판매점·서비스</small></span><span class="bt"><button type="button" data-of="혼다 모터사이클">지도</button></span></div><div class="sh"><span><b>야마하 모터사이클</b><small>NMAX·XMAX 판매점·서비스</small></span><span class="bt"><button type="button" data-of="야마하 모터사이클">지도</button></span></div></div>
${(o.shops||[]).length?`<div class="lb">수원 정비소${Q?` · '${esc(q)}' ${L.length}곳`:''}</div><div class="cd">${L.length?L.map(s=>`<div class="sh"><span><b>${esc(s[1])}</b><small>수원 ${esc(s[0])} ${esc(s[2]||'')}</small></span><span class="bt"><button type="button" data-sp="${esc(s[1])}">위치</button></span></div>`).join(''):`<p class="em">목록에 없어요. 지도에서 찾아 보세요.</p>`}${!Q?`<p class="sm" style="margin:8px 0 0;text-align:center">위 검색칸에 이름을 치면 더 찾아요 (${(o.shops||[]).length}곳)</p>`:''}</div>`:''}
${Q?`<button type="button" class="rc" data-mq="1"><span><b>'${esc(q)}' 지도에서 찾기</b><small>네이버 지도 · 카카오맵</small></span><b>›</b></button>`:''}`};
 const draw=()=>{const q=inp.value.trim();st.q=q;clr.hidden=!q;const {mk,pk}=parse(q);let h='';
  if(st.seg==='shop')h=shopsView(q);
  else if(st.seg==='rec'){const L=q?recMatch(q,pk):recs(),tot=L.reduce((n,r)=>n+(+r.cost||0),0);
   h=(o.addLabel?`<button type="button" class="mp" data-add="1">＋ ${esc(o.addLabel)}</button>`:'')+(L.length?`<p class="sm" style="margin:0 2px">${q?`'${esc(q)}' `:''}${L.length}건${tot?' · 합계 '+won(tot)+'원':''}</p>`+L.map(r=>recCard(r,pk?'':q)).join(''):`<p class="em">${q?`'${esc(q)}' 기록이 없어요.`:'아직 정비 기록이 없어요.'}</p>`);}
  else if(st.seg==='price'){const m=mk||st.mk;st.mk=m;h=mChips(m)+(pk?partCard(m,pk):modelList(m));}
  else{ if(!q){const R=recs().slice(0,3);h=`<div class="lb">차종</div>${mChips('')}<div class="lb">자주 찾는 정비</div>${pChips()}<div class="lb">최근 내 기록</div>${R.length?R.map(r=>`<button type="button" class="rc" data-sg2="rec"><span><b>${esc((r.items||[]).join(' · ')||'정비')}</b><small>${[md(r.d),r.km?won(r.km)+'km':'',r.shop].filter(Boolean).map(esc).join(' · ')}</small></span><b>${r.cost?won(r.cost)+'원':''}</b></button>`).join(''):'<p class="em" style="padding:6px">아직 기록이 없어요.</p>'}${o.addLabel?`<button type="button" class="mp" data-add="1">＋ ${esc(o.addLabel)}</button>`:''}`;}
   else if(pk){const m=mk||my,R=recMatch(q,pk);h=partCard(m,pk)+(R.length?`<div class="lb">내 기록 ${R.length}건</div>`+R.slice(0,5).map(r=>`<button type="button" class="rc" data-sg2="rec"><span><b>${ymd(r.d)}</b><small>${[r.km?won(r.km)+'km':'',r.shop].filter(Boolean).map(esc).join(' · ')}</small></span><b>${r.cost?won(r.cost)+'원':''}</b></button>`).join(''):'');}
   else if(mk)h=modelList(mk);
   else{const R=recMatch(q,'');h=(R.length?`<div class="lb">내 기록 ${R.length}건</div>`+R.slice(0,10).map(r=>recCard(r,q)).join(''):'')+`<p class="em">'${esc(q)}'에 맞는 정비 정보가 없어요.<br>차종과 부품으로 찾아 보세요 (예: PCX 타이어)</p>`+`<button type="button" class="rc" data-mq="1"><span><b>'${esc(q)}' 정비소 지도에서 찾기</b><small>네이버 지도 · 카카오맵</small></span><b>›</b></button>`;}}
  rs.innerHTML=h;};
 let tm=0;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(draw,120)});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(tm);draw();inp.blur()}});
 clr.onclick=()=>{inp.value='';draw();inp.focus()};
 el.querySelector('.sg').onclick=e=>{const b=e.target.closest('[data-sg]');if(!b)return;setSeg(b.dataset.sg)};
 const setSeg=s=>{st.seg=s;el.querySelectorAll('[data-sg]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.sg===s));if(o.onSeg)o.onSeg(s);draw();};
 rs.onclick=e=>{const t=e.target.closest('button,[data-go]');if(!t)return;const d=t.dataset;
  if(d.mk){const cur=parse(inp.value);inp.value=mName(d.mk)+(cur.pk?' '+K[cur.pk][0]:'');st.mk=d.mk;draw();}
  else if(d.pk){const cur=parse(inp.value);inp.value=(cur.mk?mName(cur.mk)+' ':'')+K[d.pk][0];draw();}
  else if(d.go){const [m,k]=d.go.split('|');inp.value=mName(m)+' '+K[k][0];if(st.seg!=='price')setSeg('all');else draw();window.scrollTo(0,0);}
  else if(d.sg2){setSeg(d.sg2);}
  else if(d.add){o.onAdd&&o.onAdd();}
  else if(d.ed){o.onEdit&&o.onEdit(d.ed);}
  else if(d.dl){o.onDel&&o.onDel(d.dl,draw);}
  else if(d.near)sheet('내 주변 오토바이 정비소','오토바이 수리');
  else if(d.rg)sheet(d.rg+' 오토바이 정비소',d.rg+' 오토바이 수리');
  else if(d.of)sheet(d.of,d.of+' 서비스센터');
  else if(d.mq)sheet('정비소 찾기',inp.value.trim()+(st.seg==='shop'?'':' 오토바이'));
  else if(d.bnc)o.onMap&&o.onMap(o.bnc.name);
  else if(d.sp)o.onMap&&o.onMap(d.sp);};
 draw();
 return {draw,setSeg,input:inp};}
window.MS={mount,parse,K,P,M,MAPK,grp};
})();
