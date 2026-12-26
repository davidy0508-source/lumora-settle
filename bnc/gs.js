/* 비앤씨 단가·부품 통합 검색 (2026-12-24 분리, 필요할 때 불러옴) */
(()=>{const s=document.createElement('style');s.textContent=`.gsCh{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:10px -14px 0;padding:0 14px 2px;-webkit-overflow-scrolling:touch}.gsCh::-webkit-scrollbar{display:none}
.gsCh .chip{flex:none;min-height:34px;padding:5px 13px;font-size:14px}
#gsOut{margin-top:4px}
#gsOut .gf{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:12px -14px 4px;padding:0 14px}#gsOut .gf::-webkit-scrollbar{display:none}
#gsOut .gf button{flex:none;border:0;background:var(--soft);color:var(--mute);border-radius:8px;padding:6px 10px;font-size:13px;font-weight:600;cursor:pointer;min-height:32px}
#gsOut .gf button b{color:var(--ink);margin-left:3px}#gsOut .gf button.on{background:var(--ink);color:var(--bg)}#gsOut .gf button.on b{color:var(--bg)}
#gsOut .gs{margin-top:12px}
#gsOut .gh{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--ink);margin:0 0 2px;padding-bottom:6px;border-bottom:2px solid var(--line)}
#gsOut .gh i{width:8px;height:8px;border-radius:2px;flex:none}#gsOut .gh em{font-style:normal;color:var(--mute);font-weight:500;margin-left:auto;white-space:nowrap}
#gsOut .gh small{font-weight:500;color:var(--mute);font-size:12px;flex-basis:auto}
#gsOut .gr{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}
#gsOut .gn{flex:1;min-width:0}#gsOut .gn b{font-weight:600;font-size:15px;line-height:1.35}#gsOut .gn div{font-size:12.5px;color:var(--mute);margin-top:3px;line-height:1.45;word-break:keep-all}
#gsOut .gn code{font:inherit;white-space:nowrap;font-variant-numeric:tabular-nums;background:var(--soft);border-radius:4px;padding:0 4px;color:var(--ink)}
#gsOut .gv{flex:none;max-width:46%;text-align:right;font-weight:700;font-size:16px;font-variant-numeric:tabular-nums;white-space:nowrap}#gsOut .gv div{font-size:12px;color:var(--mute);font-weight:500;margin-top:3px}
#gsOut .gv.na{font-size:13px;color:var(--mute);font-weight:500}
#gsOut .gv.w{white-space:normal;max-width:52%;font-size:15px;line-height:1.35;word-break:keep-all}
#gsOut .gm{width:100%;margin-top:8px;min-height:40px}
#gsOut .gq{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}#gsOut .gq button{border:1px dashed var(--line);background:none;color:var(--ink);border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;min-height:34px}
#gsOut .ge{color:var(--mute);font-size:14px;margin:12px 0 0;line-height:1.5}
@media(min-width:1000px){#gsCard{padding:18px 20px}.gsCh{margin:10px 0 0;padding:0;flex-wrap:wrap}#gsOut .gf{margin:14px 0 4px;padding:0}#gsOut .gw{display:grid;grid-template-columns:1fr 1fr;gap:0 28px;align-items:start}#gsOut .gw .gs.full{grid-column:1/-1}}`;document.head.appendChild(s)})();
(()=>{const I=document.getElementById('gq');if(!I||!window.__GS)return;const {P,tierOf,tbGet,tbRows,esc,won}=window.__GS;const O=document.getElementById('gsOut'),C=document.getElementById('gsChips');
const CH=[['pcx','PCX'],['nmax','NMAX125'],['f02badcb','NMAX155'],['forza','포르자 350'],['xmax','XMAX'],['adv','ADV'],['fba4b992','슈퍼커브'],['fe7d9dde','포르자 750']];
let sel='',mkS='',yr='',CAT=null,MP=null,MAN={},AP={},more={},tm=0,seq=0;
const MF={pcx:['pcx21','pcx18'],nmax:['nmax21'],forza:['forza350'],xmax:['xmax300'],adv:['adv350'],fba4b992:['supercub'],fe7d9dde:['forza750']};
const MSK={pcx:'pcx',nmax:'nmax',forza:'forza',xmax:'xmax',adv:'adv'};
const AL={'앞':['앞','프론트'],'뒤':['뒤','리어'],'프론트':['프론트','앞'],'리어':['리어','뒤'],'브레이크패드':['패드'],'패드':['패드','라이닝','슈'],'밧데리':['배터리'],'빽미러':['미러'],'백미러':['미러'],'미러':['미러'],'구동계':['구동','벨트','롤러','슬라이드','클러치','풀리'],'엔진오일':['엔진오일','오일'],'미션오일':['미션오일','기어오일','미션'],'기어오일':['기어오일','미션오일'],'타이어':['타이어'],'라이트':['라이트','램프','전구'],'전구':['전구','램프','라이트'],'깜빡이':['윙커','방향지시'],'윙커':['윙커','방향지시'],'플러그':['플러그'],'키':['키','열쇠'],'오일필터':['오일필터','오일클리너','오일엘리먼트','오일엘레먼트','오일엘러먼트','오일스트레이너'],'에어필터':['에어필터','에어클리너엘리먼트','에어크리너엘리먼트','에어클리너','에어크리너'],'에어클리너':['에어클리너','에어크리너','에어필터']};
for(const [k,v] of Object.entries({"백미러": "미러", "사이드미러": "미러", "거울": "미러", "전조등": "헤드라이트|헤드 라이트|프론트 콤비", "헤드라이트": "헤드라이트|헤드 라이트|프론트 콤비", "헤드램프": "헤드라이트|프론트 콤비", "깜빡이": "윙커|플래셔", "방향지시등": "윙커|플래셔", "윙카": "윙커|플래셔", "윙커": "윙커|플래셔", "마후라": "머플러", "배기구": "머플러", "후미등": "테일|리어 콤비", "브레이크등": "테일|리어 콤비", "테일램프": "테일|리어 콤비", "계기판": "메타|미터", "속도계": "미터", "쇼바": "쿠션|포크|쇽", "쇽업쇼바": "쿠션|포크", "휀다": "펜더|휀더", "흙받이": "펜더|휀더", "펜더": "펜더|휀더", "발판": "스텝|스탭", "스텝": "스텝|스탭", "안장": "시트", "번호판": "라이선스|넘버", "카울": "커버|카울", "셀모터": "스타터 모터|스타팅 모터", "캘리퍼": "캘리퍼|켈리퍼", "바람막이": "스크린|윈드|바이저", "윈드스크린": "스크린|윈드", "핸들바": "핸들 파이프", "클락션": "혼", "경적": "혼", "트렁크": "레기지|러기지|트렁크", "수납함": "레기지|러기지", "연료탱크": "퓨얼 탱크|연료 탱크", "기름통": "퓨얼 탱크", "악셀": "스로틀", "엑셀": "스로틀", "라이트": "라이트|램프", "휀더": "펜더|휀더", "펜다": "펜더|휀더", "앞휀다": "프론트 펜더", "뒤휀다": "리어 펜더", "카울링": "커버|카울", "앞카울": "프론트 커버|프론트 가니쉬|카울", "옆카울": "사이드 커버|플로어 사이드", "사이드카울": "사이드 커버|플로어 사이드"}))if(!AL[k])AL[k]=v.split('|');
const n0=s=>(s||'').toLowerCase().replace(/\s/g,'');
const j=u=>fetch(u).then(r=>r.ok?r.json():null).catch(()=>null);
const catP=()=>CAT?Promise.resolve(CAT):j('/m/tb/cat.json').then(d=>CAT=d);
const allP=id=>AP[id]||(AP[id]=j('/m/tb/all/'+id+'.json').then(d=>{if(!d)delete AP[id];return d}));
const manP=f=>MAN[f]||(MAN[f]=j('/manual/'+f+'.json'));
const msP=()=>MP||(MP=new Promise(r=>{if(window.MS)return r(window.MS);const s=document.createElement('script');s.src='/m/mnt.js';s.onload=()=>r(window.MS||null);s.onerror=()=>{MP=null;r(null)};document.head.appendChild(s)}));
const drawChips=()=>{syncSel();C.innerHTML=CH.map(([i,n])=>`<button type="button" class="chip${i===sel?' on':''}" data-gs="${i}">${esc(n)}</button>`).join('')+(CH.some(c=>c[0]===sel)||!CAT?'':`<button type="button" class="chip on" data-gs="${sel}">${esc((CAT.f.find(f=>f[0]===sel)||[])[1]||'')}</button>`)};

const MK=document.getElementById('gsMk'),MD=document.getElementById('gsMd'),YR=document.getElementById('gsYr');
function syncSel(){if(!MK||!CAT)return;const f=CAT.f.find(x=>x[0]===sel);const mk=f?f[2]:mkS;mkS=mk;
 MK.innerHTML='<option value="">제조사</option>'+CAT.mk.filter(m=>CAT.f.some(x=>x[2]===m)).map(m=>`<option${m===mk?' selected':''}>${esc(m)}</option>`).join('');
 MD.innerHTML='<option value="">차종 선택</option>'+(mk?CAT.f:CAT.f.filter(x=>(CAT.pop||[]).includes(x[0]))).filter(x=>!mk||x[2]===mk).map(x=>`<option value="${x[0]}"${x[0]===sel?' selected':''}>${esc(x[1])}</option>`).join('');
 const Y=(f&&f[5])||[];YR.innerHTML='<option value="">연식 전체</option>'+Y.map(y=>`<option${y===yr?' selected':''}>${esc(y)}</option>`).join('');YR.disabled=!Y.length}
const pick=id=>{sel=id;yr='';more={};flt='';drawChips();const on=C.querySelector('.on');on&&on.scrollIntoView({block:'nearest',inline:'nearest'});go()};
MK&&MK.addEventListener('change',()=>{mkS=MK.value;const f=CAT&&CAT.f.find(x=>x[0]===sel);if(f&&f[2]!==mkS){sel='';yr=''}drawChips();go();if(mkS)MD.focus()});
MD&&MD.addEventListener('change',()=>{if(MD.value)pick(MD.value);else{sel='';yr='';drawChips();go()}});
YR&&YR.addEventListener('change',()=>{yr=YR.value;more={};go()});
C.addEventListener('click',e=>{const b=e.target.closest('[data-gs]');if(!b)return;sel=b.dataset.gs;yr='';more={};flt='';drawChips();b.scrollIntoView({block:'nearest',inline:'nearest'});go()});
O.addEventListener('click',e=>{const m=e.target.closest('[data-more]');if(m){more[m.dataset.more]=1;go();return}const f=e.target.closest('[data-flt]');if(f){flt=f.dataset.flt;go();return}const q=e.target.closest('[data-gsq]');if(q){I.value=q.dataset.gsq;flt='';more={};go()}});
/* 검색어에서 차종 찾기: 가장 긴 이름이 맞는 차종 */
const KO={nmax:['엔맥스','n맥스','엔맥스125'],f02badcb:['엔맥스155','n맥스155'],pcx:['피씨엑스','피시엑스'],forza:['포르자','포르자350','포르자300'],fe7d9dde:['포르자750'],xmax:['엑스맥스','x맥스','엑스맥스300'],fba4b992:['슈퍼커브','커브'],adv:['에이디브이']};
const names=f=>[f[1],...(f[4]||[]),...(KO[f[0]]||[])].map(n0).filter(k=>k.length>=3);
const findModel=q=>{if(!CAT)return null;const t=n0(q);let best=null,bl=0,bk='';for(const f of CAT.f)for(const k of names(f))if(k.length>bl&&t.includes(k)){best=f;bl=k.length;bk=k}return best?{f:best,k:bk}:null};
const toks=(q,fm)=>{let t=q.toLowerCase();if(fm){const raw=t.replace(/\s/g,'');const i=raw.indexOf(fm.k);if(i>=0){/* 공백 무시하고 차종 이름 부분 지우기 */let c=0,st=-1,en=-1;for(let j=0;j<t.length;j++){if(/\s/.test(t[j]))continue;if(c===i)st=j;c++;if(c===i+fm.k.length){en=j+1;break}}if(st>=0&&en>0)t=t.slice(0,st)+' '+t.slice(en)}}
 t=t.replace(/20\d\d년?/g,' ');
 return t.split(/\s+/).filter(Boolean).map(w=>AL[w]||(w.endsWith('패드')&&w.length>2?[w,'패드']:[w]))};
const hit=(txt,T)=>{const x=n0(txt);return T.every(a=>a.some(w=>x.includes(n0(w))))};
const yrs=(D,m)=>{const L=D.y.filter((y,i)=>m&(1<<i)).map(y=>(y.match(/20\d\d/)||[''])[0]).filter(Boolean);const u=[...new Set(L)];if(!u.length)return '';return u.length>2?u[0]+'~'+u[u.length-1]:u.join('·')};
const COL={iv:'#2F7D5B',our:'var(--acc)',tb:'#2f7de1',all:'#7a5af5',sj:'#1f9d6b',mn:'#c98a12'},NM={iv:'교체 시기',our:'우리',tb:'토비스',all:'정품',sj:'시중가',mn:'매뉴얼'};let flt='';
const row=(name,sub,val,vsub,na)=>`<div class="gr"><div class="gn"><b>${esc(name)}</b>${sub?`<div>${sub}</div>`:''}</div><div class="gv${na?' na':''}">${val}${vsub?`<div>${vsub}</div>`:''}</div></div>`;
const grp=(k,title,rows,lim,note)=>{if(!rows.length)return '';const m=more[k]||flt?rows.length:lim;return `<div class="gs${k==='all'?' full':''}" data-k="${k}"><div class="gh"><i style="background:${COL[k]}"></i>${title}${note?` <small>${note}</small>`:''}<em>${rows.length}건</em></div>`+rows.slice(0,m).join('')+(rows.length>m?`<button type="button" class="btn gm" data-more="${k}">${rows.length-m}건 더 보기</button>`:'')+'</div>'};
/* 교체 시기: 배달용 권장 = 바이크노트 m/index.html D125·D350·D750 과 같은 값 (12/26 대표 승인) */
const DV={'125':[['엔진오일',1000,'1,000~1,500km (합성유)'],['에어필터',4500,'월 1회 정도'],['앞 타이어',10000],['뒤 타이어',10000],['앞 브레이크 패드',6000],['뒤 브레이크 패드',6000],['구동계 세트 (벨트 포함)',20000,'20,000~30,000km'],['미션오일',10000],['냉각수',10000],['점화플러그',10000],['브레이크액',10000],['사이드 스탠드',25000]],
'350':[['엔진오일',1000,'1,000~1,500km'],['오일필터',4500,'오일 3번에 1번'],['에어필터',4500,'오일 3번에 1번 ~ 7,000km'],['앞 타이어',8000,'8,000~12,000km'],['뒤 타이어',8000,'8,000~12,000km'],['앞 브레이크 패드',6000,'6,000~11,000km'],['뒤 브레이크 패드',6000,'6,000~11,000km'],['구동계 세트 (벨트 포함)',25000,'25,000~30,000km'],['미션오일',10000],['점화플러그',30000],['냉각수',10000],['브레이크액',10000]],
'750':[['엔진오일',1000,'1,000~1,500km'],['오일필터',4500,'오일 3번에 1번'],['체인 윤활·장력 점검',1000],['앞 타이어',8000],['뒤 타이어',8000],['앞 브레이크 패드',6000],['뒤 브레이크 패드',6000],['DCT 오일',20000],['냉각수',10000],['브레이크액',10000]]};
const dcls=n=>{const x=Math.max(0,...(String(n||'').match(/\d{3,4}/g)||[]).map(Number));return x>=600?'750':x>=250?'350':'125'};
const days=t=>{if(!/km/.test(t)||/번|월|년/.test(t))return '';const a=(t.replace(/\([^)]*\)/g,'').match(/[\d,]+/g)||[]).map(v=>+v.replace(/,/g,'')).filter(v=>v>=500);if(!a.length)return '';const d=a.map(v=>Math.round(v/100));return '약 '+(d.length>1&&d[0]!==d[d.length-1]?d[0]+'~'+d[d.length-1]:d[0])+'일'};
const QS=['엔진오일','브레이크패드','구동계','앞 타이어','배터리','오일필터','점화플러그'];
const OURA={'벨트':'구동계','롤러':'구동계','무브볼':'구동계','클러치':'구동계','슬라이드':'구동계','풀리':'구동계','브레이크패드':'패드','라이닝':'패드','타이어':'타이어','오일':'오일'};
const hitOur=(n,q)=>{const x=n0(n);return q.split(/\s+/).filter(Boolean).every(w=>{w=n0(w);return x.includes(w)||(OURA[w]&&x.includes(n0(OURA[w])))||(w.endsWith('패드')&&x.includes('패드'))})};
const msg=(t,quick)=>`<p class="ge">${t}</p>`+(quick?`<div class="gq">${QS.map(x=>`<button type="button" data-gsq="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:'');
async function go(){const my=++seq;const q=I.value.trim();if(!q){await catP();if(my!==seq)return;syncSel();const f0=CAT&&CAT.f.find(x=>x[0]===sel);O.innerHTML=f0?msg(`<b>${esc(f0[1])}</b>${yr?' '+esc(yr):''} 선택됨 — 부품·정비 이름을 치세요.`,1):msg('차종을 고르고 부품·정비 이름을 치세요. 차종을 같이 쳐도 됩니다 (예: 포르자 750 오일필터).');return}
 await catP();if(my!==seq)return;const fm=findModel(q);if(fm&&fm.f[0]!==sel){sel=fm.f[0];yr='';more={};drawChips();const on=C.querySelector('.on');on&&on.scrollIntoView({block:'nearest',inline:'nearest'})}
 if(!sel){O.innerHTML=msg('<b>차종을 먼저 고르세요.</b> 위 칸에서 고르거나 차종을 같이 치면 됩니다 (예: PCX '+esc(q)+').');return}
 const mf=(CAT&&CAT.f.find(x=>x[0]===sel))||[sel,sel];const mname=mf[1];const T=toks(q,fm);if(!T.length){O.innerHTML=msg(`<b>${esc(mname)}</b> — 찾을 부품이나 정비를 눌러 보세요.`,1);return}
 if(!O.querySelector('.gw'))O.innerHTML='<p class="ge">찾는 중…</p>';
 const [D,TB,MS,...MN]=await Promise.all([allP(sel),['pcx','nmax','f02badcb','forza','xmax','adv','fe7d9dde','f881d6e0'].includes(sel)?tbGet(sel):null,msP(),...(MF[sel]||[]).map(manP)]);if(my!==seq)return;
 const p=P();const t=tierOf(mname);const G={};
 /* 1. 우리 단가 */
 const qq=T.map(a=>a[0]).join(' ');const OM=new Map();for(const [lab,src] of [['g',p.gen],['r',p.tiers]])for(const r of (src?.[t]||[]))if(r.p&&(hit(r.n,T)||hitOur(r.n,qq))){const k=n0(r.n);const o=OM.get(k)||{n:r.n};o[lab]=r.p;OM.set(k,o)}
 const our=[...OM.values()].map(o=>row(o.n,t+' · 공임 포함',won(o.g||o.r)+'원',o.g&&o.r?'렌탈 '+won(o.r)+'원':'',0).replace('<div class="gv','<div class="gv').replace(/(<div class="gv[^"]*">)/,'$1'+'<span style="font-size:11px;color:var(--mute);font-weight:500;margin-right:4px">'+(o.g?'일반':'렌탈')+'</span>'));
 G.our=[our,'우리 단가','',10];
 /* 2. 토비스 정비 항목 */
 if(TB){const yk=(yr.match(/20\d\d/)||[''])[0];let yi=TB.y.length-1;if(yr){let k=TB.y.findIndex(y=>y[0]===yr);if(k<0&&yk)k=TB.y.findIndex(y=>String(y[0]).includes(yk));if(k>=0)yi=k}const R=tbRows(TB,yi).filter(r=>hit(r.n+' '+r.k,T));G.tb=[R.map(r=>row(r.n,`부품 ${won(r.p)} + 공임 ${won(r.l)}${r.code?` · <code>${esc(r.code)}</code>`:''}`,won(r.v)+'원','부품+공임')),'토비스 기준가',esc(TB.y[yi][1]||'')+' · 부가세 포함',6]}
 /* 3. 정품 부품 전체 */
 if(D){const RW=q.toLowerCase().split(/\s+/).map(n0).filter(w=>w.length>1&&!(fm&&fm.k.includes(w))&&!/^20\d\d/.test(w));const HW=/볼트|너트|와셔|스크류|칼라|클립|러버|핀|그로메트|부싱|스프링|셋팅|픽싱|씰|가스켓|오링|o링/;const nm=x=>T.every(a=>a.some(w=>n0(x[0]).includes(n0(w))));const lit=x=>(RW.some(w=>n0(x[0]).includes(w))?4:0)+(nm(x)?2:0)+(HW.test(x[0])?0:1);const g=D.g||[];const yb=yr?D.y.indexOf(yr):-1;const R=D.p.filter(x=>(yb<0||x[5]&(1<<yb))&&hit(x[0]+' '+(g[x[4]]||'')+' '+x[1],T)).sort((a,b)=>lit(b)-lit(a)||(b[2]>0)-(a[2]>0)||(b[5]>a[5]?1:-1)||b[2]-a[2]).map(x=>{const lab=x[3]>0?Math.round(x[3]*45000*1.1):0;const y=yrs(D,x[5]);
  return row(x[0],`<code>${esc(x[1])}</code> · ${esc(g[x[4]]||'')}${y?' · '+y+'년':''}${lab?` · 공임 ${x[3]}시간`:''}`,x[2]>0?won(x[2])+'원':'가격 없음',x[2]>0?(lab?'공임 포함 '+won(x[2]+lab):'부품만'):'',!(x[2]>0))});
  G.all=[R,'정품 부품',esc(mname)+(yr?' '+esc(yr):'')+' 전체 '+D.p.length.toLocaleString()+'개 중',12]}
 /* 4. 시중가 */
 const mk=MSK[sel];if(MS&&MS.P&&mk){const R=MS.P.filter(x=>x[0]===mk&&hit(x[3]+' '+((MS.K[x[1]]||[])[0]||'')+' '+((MS.K[x[1]]||[])[1]||[]).join(' '),T)).sort((a,b)=>String(b[2]).localeCompare(String(a[2])))
  .map(x=>row(x[3],`${esc(x[7]||'')} · ${esc(x[8]||'')} · ${esc(String(x[2]||'').slice(2).replace(/-/g,'.'))} 확인`,won(x[5])+'원'+(x[6]?'~':''),x[4]==='shop'?'공임':'부품'));G.sj=[R,'시중가','출처 있는 것만',5]}
 /* 5. 정비 매뉴얼 */
 const mr=[],seen=new Set();MN.forEach(m=>{if(!m)return;for(const [k,v] of [...(m.cap||[]),...(m.lim||[])]){const key=k+v;if(seen.has(key))continue;if(hit(k+' '+v,T)||T.some(a=>a.some(w=>n0(k).includes(n0(w))))){seen.add(key);mr.push(`<div class="gr"><div class="gn"><b>${esc(k)}</b><div>${esc(v)}</div></div><div class="gv na">${esc(m.n)}<div>${esc(m.y||'')}</div></div></div>`)}}});
 G.mn=[mr,'정비 매뉴얼','오일량·규격·한계값',6];
 /* 0. 교체 시기 (제조사 매뉴얼 정기점검표 + 배달용 권장) */
 {const QW=q.toLowerCase().split(/\s+/).map(n0).filter(w=>w&&!(fm&&fm.k.includes(w))&&!/^20\d\d/.test(w));const SW=QW.flatMap(w=>[w,...(AL[w]||[]).map(n0).filter(x=>x.length>=2&&!['오일','라이트','램프','미러'].includes(x))]);const main=k=>SW.some(w=>n0(k).includes(w));
  const yk=+((yr.match(/20\d\d/)||[0])[0]);const ML=MN.filter(m=>m&&(m.per||[]).some(x=>!/확인 중/.test(x[1]))).filter((m,i,A)=>{if(!yk||A.length<2)return i===0||!yk&&false;const a=+((String(m.y).match(/20\d\d/g)||[0])[0]),b=+((String(m.y).match(/20\d\d/g)||[])[1]||9999);return yk>=a&&yk<=b});
  const M=ML[0];const per=M?(M.per||[]).filter(([k,v])=>hit(k+' '+v,T)||T.some(a=>a.some(w=>n0(k).includes(n0(w))))):[];let pm=per.filter(x=>main(x[0]));if(!pm.length)pm=per;const pr=per.filter(x=>!pm.includes(x));
  const dl=DV[dcls(mname)].filter(x=>hit(x[0],T));let dm=dl.filter(x=>main(x[0]));if(!dm.length)dm=dl;
  const R=[];const src='제조사 정기점검표 · 일반 주행 기준';
  pm.forEach(([k,v])=>R.push(row(pm.length>1?'제조사 매뉴얼 · '+k:'제조사 매뉴얼',src,esc(v),'',0).replace('class="gv"','class="gv w"')));
  dm.forEach(x=>{const t=x[2]||won(x[1])+'km';R.push(row(dm.length>1?'배달용 권장 · '+x[0]:'배달용 권장','하루 100km 넘게 타는 배달 기준'+(/합성유/.test(t)?' · 합성유':''),esc(t.replace(/\s*\(합성유\)/,'')),days(t),0).replace('class="gv"','class="gv w"'))});
  if(pr.length)R.push(`<div class="gr"><div class="gn"><b>같이 보면 좋은 것</b><div>${pr.map(([k,v])=>esc(k)+' <code>'+esc(v)+'</code>').join(' · ')}</div></div></div>`);
  G.iv=[R,'교체 시기',M&&pm.length?esc(M.n+' '+(M.y||'')):'매뉴얼 주기표 준비 중',8];}
 const ks=['iv','our','tb','all','sj','mn'].filter(k=>G[k]&&G[k][0].length);const tot=ks.reduce((a,k)=>a+G[k][0].length,0);
 if(!tot){O.innerHTML=msg(`<b>${esc(mname)}</b>에서 "${esc(q)}"에 맞는 것이 없습니다. 다른 이름으로 쳐 보세요.`,1);return}
 if(flt&&!ks.includes(flt))flt='';
 const bar=`<div class="gf"><button type="button" data-flt="" class="${flt?'':'on'}">전체<b>${tot}</b></button>${ks.map(k=>`<button type="button" data-flt="${k}" class="${flt===k?'on':''}">${NM[k]}<b>${G[k][0].length}</b></button>`).join('')}</div>`;
 O.innerHTML=bar+'<div class="gw">'+ks.filter(k=>!flt||k===flt).map(k=>grp(k,G[k][1],G[k][0],G[k][3],G[k][2])).join('')+'</div>'}
I.addEventListener('input',()=>{more={};flt='';clearTimeout(tm);tm=setTimeout(go,180)});
const pre=()=>{catP().then(drawChips);msP()};if(document.activeElement===I)pre();else I.addEventListener('focus',pre,{once:true});
drawChips();catP().then(drawChips);go();})();
