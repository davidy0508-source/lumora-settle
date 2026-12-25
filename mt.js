// 루모라 기사 앱 정비 탭 (index.html에서 분리, 12/22)
(()=>{const st=document.createElement('style');st.textContent='/* 정비 탭 개편 12/22 */\n#mtpg{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}#mtpg input,#mtpg textarea{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}\n#mtpg .zs{display:flex;align-items:center;gap:10px;width:100%;background:var(--paper);border-radius:14px;padding:0 14px;height:52px;border:1.5px solid var(--ink);font:inherit;font-size:15.5px;color:var(--sub);text-align:left;margin:0 0 12px;cursor:pointer}\n#mtpg .zc{background:var(--paper);border-radius:18px;padding:14px 16px;border:1px solid var(--line);margin:0 0 12px}\n#mtpg .zb{display:flex;justify-content:space-between;align-items:center;gap:10px}#mtpg .zb small{display:block;color:var(--sub);font-size:12.5px}#mtpg .zb b{font-size:19px;display:block;margin:2px 0}\n#mtpg .zbtn{height:44px;padding:0 15px;border-radius:12px;border:0;background:var(--ink);color:var(--paper);font:inherit;font-weight:700;font-size:14.5px;flex:none;cursor:pointer}\n#mtpg .zt{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:700;margin-bottom:2px}#mtpg .zt button{border:0;background:none;font:inherit;font-size:13.5px;color:var(--sub);font-weight:500;padding:8px 0 8px 12px;cursor:pointer}\n#mtpg .zp{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 0;border-top:1px solid var(--line);font-size:15px;list-style:none;cursor:pointer;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;font-family:inherit;color:inherit;text-align:left}\n#mtpg .zp::-webkit-details-marker{display:none}#mtpg .zl>:first-child .zp,#mtpg .zl>.zp:first-child{border-top:0}\n#mtpg .zp small{display:block;color:var(--sub);font-size:12.5px;margin-top:2px;font-weight:400}#mtpg .zp .r{text-align:right;font-weight:700;white-space:nowrap}#mtpg .zp .r em{display:block;font-style:normal;font-size:12px;color:var(--sub);font-weight:500;margin-top:2px}\n#mtpg .w{color:light-dark(#B35C00,#f0a54a)}#mtpg .o{color:light-dark(#127F57,#6fd3a3)}#mtpg .n{color:var(--sub);font-weight:500}\n#mtpg details[open] .ar{display:inline-block;transform:rotate(180deg)}\n#mtpg .zx{background:light-dark(#F6F5F3,#1c2129);border-radius:12px;padding:2px 12px;margin:0 0 10px}#mtpg .zx>div{display:flex;justify-content:space-between;gap:10px;padding:10px 0;font-size:13.5px;border-top:1px solid var(--line)}#mtpg .zx>div:first-child{border-top:0}#mtpg .zx small{color:var(--sub);display:block}\n#mtpg .zx .zk{display:flex;gap:8px;padding:10px 0}#mtpg .zx .zk button{flex:1;height:42px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-weight:700;font-size:14px;cursor:pointer}#mtpg .zx .zk button.p{background:var(--ink);color:var(--paper);border-color:var(--ink)}\n#mtpg .zsh{display:flex;align-items:center;gap:10px}#mtpg .zsh .lg{width:40px;height:40px;border-radius:11px;background:#127F57;color:#fff;font-weight:800;font-size:12px;display:grid;place-items:center;flex:none}#mtpg .zsh>div{flex:1;min-width:0}#mtpg .zsh small{display:block;color:var(--sub);font-size:12.5px}\n#mtpg .zsh a,#mtpg .zsh button{font:inherit;font-size:13.5px;font-weight:600;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:10px;height:40px;padding:0 11px;display:inline-flex;align-items:center;flex:none;cursor:pointer;text-decoration:none}\n#mtpg .zbk{display:flex;align-items:center;gap:6px;border:0;background:none;font:inherit;font-size:16px;font-weight:700;color:var(--ink);height:44px;padding:0 4px;margin:0 0 6px;cursor:pointer}\n.zsht{position:fixed;inset:0;z-index:90}.zsht .bk{position:absolute;inset:0;background:#0008}.zsht .bd{position:absolute;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;background:var(--paper);color:var(--ink);border-radius:22px 22px 0 0;padding:12px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px}\n.zsht h2{margin:4px 0 0;font-size:18px}.zsht label{font-size:13px;color:var(--sub)}.zsht input{width:100%;height:50px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:17px;padding:0 14px;box-sizing:border-box}\n.zsht .bt{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:4px}.zsht .bt button{height:50px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-weight:700;font-size:16px}.zsht .bt button.p{background:#169C6B;color:#fff;border:0}.zsht .er{color:var(--neg);font-size:13px;min-height:16px}\n';document.head.appendChild(st)})();
const MTM=[['PCX125','125'],['NMAX125','125'],['존테스 125','125'],['포르자 350','350'],['ADV350','350'],['XMAX 300','350'],['존테스 350','350'],['포르자 750','750'],['기타','125']];
const MT125=[['oil','엔진오일',1000],['air','에어필터',4500],['tf','앞 타이어',10000],['tr','뒤 타이어',10000],['pf','앞 브레이크 패드',6000],['pr','뒤 브레이크 패드',6000],['drv','구동계 세트',20000],['mis','미션오일',10000],['cool','냉각수',10000],['plug','점화플러그',10000],['bf','브레이크액',10000]];
const MT350=[['oil','엔진오일',1000],['of','오일필터',4500],['air','에어필터',4500],['tf','앞 타이어',8000],['tr','뒤 타이어',8000],['pf','앞 브레이크 패드',6000],['pr','뒤 브레이크 패드',6000],['drv','구동계 세트',25000],['mis','미션오일',10000],['plug','점화플러그',30000],['cool','냉각수',10000],['bf','브레이크액',10000]];
const MT750=[['oil','엔진오일',1000],['of','오일필터',4500],['chain','체인 점검',1000],['tf','앞 타이어',8000],['tr','뒤 타이어',8000],['pf','앞 브레이크 패드',6000],['pr','뒤 브레이크 패드',6000],['dct','DCT 오일',20000],['cool','냉각수',10000],['bf','브레이크액',10000]];
const MTX=['엔진오일','오일필터','에어필터','미션오일','기어오일','DCT 오일','앞 타이어','뒤 타이어','펑크 수리','앞 브레이크 패드','뒤 브레이크 패드','브레이크액','구동계 세트 (벨트 포함)','구동벨트','웨이트 롤러','클러치','냉각수','점화플러그','배터리','체인 윤활·장력 점검','체인·스프라켓','사이드 스탠드','앞 쇼바','전구·램프','미러','종합 점검'];
const MTMAP={'엔진오일':'oil','오일필터':'of','에어필터':'air','미션오일':'mis','기어오일':'mis','DCT 오일':'dct','앞 타이어':'tf','뒤 타이어':'tr','앞 브레이크 패드':'pf','뒤 브레이크 패드':'pr','브레이크액':'bf','구동계 세트 (벨트 포함)':'drv','구동벨트':'drv','냉각수':'cool','점화플러그':'plug','체인 윤활·장력 점검':'chain','사이드 스탠드':'ss'};
const MTURL={grp:'https://groups.google.com/g/lumora-bnc-app/about?hl=ko',test:'https://play.google.com/apps/testing/kr.ai.lumora.bncm?hl=ko',
  inst:/android/i.test(navigator.userAgent)?'intent://lumora.ai.kr/m/#Intent;scheme=https;package=kr.ai.lumora.bncm;S.browser_fallback_url='+encodeURIComponent('https://play.google.com/store/apps/details?id=kr.ai.lumora.bncm')+';end':'https://lumora.ai.kr/m/'};
function mtLS(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null}}
function mtMe(){let m=null;try{m=JSON.parse(mtLS('lm_bn')||'null')}catch(e){}
  if(!m&&mtLS('bm_tok')&&mtLS('bm_phone'))m={name:mtLS('bm_name')||P.name,phone:mtLS('bm_phone'),tok:mtLS('bm_tok')};   // 같은 브라우저의 바이크노트 로그인 그대로 사용
  const rp=mtRph();if(rp&&(!m||mtDig(m.phone)!==rp)){m={name:(P.rent&&P.rent.user)||P.name,phone:rp,tok:(mtDig(mtLS('bm_phone'))===rp&&mtLS('bm_tok'))||''};mtLS('lm_bn',JSON.stringify(m));['lm_bnbike','lm_bnpend','lm_bnseen'].forEach(k=>mtLS(k,null));MTV.bk=null;}   // 렌탈 기사는 렌탈 등록 번호로 자동 연결 (12/22 대표: 연결하기 없이)
  return m&&m.phone&&(m.tok||rp)?m:null;}
function mtRph(){const r=P&&P.rent,d=r?String(r.ph||'').replace(/\D/g,''):'';return d.length>=10?d:'';}
function mtRt(){const b=MTV.bk,me=MTV.me;if(!b||!me)return false;const r=P&&P.rent,rp=mtRph();
  if(r&&r.plate&&!rp)return false;if(rp&&mtDig(me.phone)!==rp)return false;   // 렌탈인데 번호가 없으면 건드리지 않음
  if(rtApply(b,r&&r.plate?{plate:r.plate,model:r.model,year:r.year}:null)){mtSave();return true;}return false;}
async function mtApi(o,me,keep){me=me||MTV.me;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);
  try{const r=await fetch(PUSHX,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...o,phone:me.phone,cname:me.name,tok:me.tok||'',rn:typeof LK==='string'?LK:'',rb:typeof LB==='string'?LB:'',rt:(P&&P.atok)||''}),signal:ac.signal,keepalive:!!keep});const j=await r.json();
    if(j&&j.relogin){mtLS('lm_bn',null);MTV.me=null;}return j;}finally{clearTimeout(tm)}}
function mtBkLocal(){try{return JSON.parse(mtLS('lm_bnbike')||'null')}catch(e){return null}}
async function mtLoad(force){const me=MTV.me;if(!me)return;MTV.loading=true;try{await mtLoad0(force)}finally{MTV.loading=false}}
async function mtLoad0(force){const me=MTV.me;if(!me)return;
  const loc=mtBkLocal();if(loc&&!MTV.bk)MTV.bk=loc;if(mtLS('lm_bnpend')==='1')mtPush();
  const before=JSON.stringify(MTV.bk||null),e0=MTV.err;
  try{const r=await mtApi({act:'cu_login'});if(r&&r.ok){if(mtLS('lm_bnpend')!=='1')MTV.syncAt=Date.now();MTV.me.tok=r.tok;mtLS('lm_bn',JSON.stringify(MTV.me));mtBnBack();let s={};try{s=JSON.parse(r.bike||'{}')||{}}catch(e){}
    const cur=MTV.bk||{};if(mtLS('lm_bnpend')!=='1'&&(force||!MTV.bk||(+s.upd||0)>=(+cur.upd||0))){MTV.bk=s;mtLS('lm_bnseen',JSON.stringify((s.hist||[]).map(h=>h.id)));}mtLS('lm_bnbike',JSON.stringify(MTV.bk));MTV.err='';mtRt();}else MTV.err=(r&&r.err)||'연결하지 못했어요';}
  catch(e){MTV.err='인터넷 연결을 확인해 주세요';}
  if(MTV.on&&(force||JSON.stringify(MTV.bk||null)!==before||MTV.err!==e0||MTV.v!=='main'))mtDraw();}
// 저장은 폰에 먼저 → 바로 화면 넘김, 서버(바이크노트)로는 뒤에서 보냄·실패하면 다시 (12/18 대표: 저장 중이 너무 오래 걸림)
const MTQ={busy:false,again:false};
function bkMerge(L,S,seen){L=L||{};S=S||{};const del=[...new Set([...(L.del||[]),...(S.del||[])])].slice(-300),dz=new Set(del),M=new Map(),sv=new Set((S.hist||[]).map(h=>h&&h.id)),sn=new Set(seen||[]);   // 두 앱이 따로 고쳐도 기록이 사라지지 않게 합치기 (12/18)
  (L.hist||[]).forEach(h=>{if(!h||!h.id)return;if(!sv.has(h.id)&&sn.has(h.id))return;M.set(h.id,h);});   // 서버에 있던 기록이 서버에서 없어졌으면 = 다른 앱(예전 버전 포함)에서 지운 것
  (S.hist||[]).forEach(h=>{if(!h||!h.id)return;const o=M.get(h.id);if(!o||(+h.u||0)>=(+o.u||0))M.set(h.id,h);});   // 같으면 서버 쪽(다른 앱에서 고친 것) 우선, 이 폰에서 고친 건 u(고친 시각)가 더 커서 이김
  const base=(+L.upd||0)>=(+S.upd||0)?Object.assign({},S,L):Object.assign({},L,S);const last=Object.assign({},S.last||{});Object.entries(L.last||{}).forEach(([k,v])=>{if(!(+last[k]>=+v))last[k]=v;});
  const km=Math.max(+L.km||0,+S.km||0),o=Object.assign(base,{hist:[...M.values()].filter(h=>!dz.has(h.id)),plog:[...new Map([...(L.plog||[]),...(S.plog||[])].filter(p=>p&&p.id&&!dz.has(p.id)).map(p=>[p.id,p])).values()].slice(-300),del,last,km,kmAt:(+L.km||0)>=(+S.km||0)?L.kmAt:S.kmAt,upd:Math.max(+L.upd||0,+S.upd||0)});
  if((L.rp||'')!==(S.rp||'')){const W=(+L.upd||0)>=(+S.upd||0)?L:S;Object.assign(o,{rp:W.rp||'',model:W.model||'',year:W.year||'',plate:W.plate||'',km:+W.km||0,kmAt:W.kmAt||'',last:W.last||{},cars:W.cars||{}});}   // 렌탈 차가 바뀐 쪽은 차량 정보를 통째로 (12/22)
  return o;}
// 관리자 렌탈 배정 → 내 오토바이 자동 연동 (12/22 대표). 차량마다 km·교체기록을 cars에 따로 보관, 정비 이력은 h.pl(번호판, 없으면 내 차)로 구분. 반납하면 잠금 풀림
const rpN=s=>String(s||'').replace(/\s/g,'');
const rpOn=(B,h)=>(h&&h.pl||'own')===((B&&B.rp)||'own');
function rtApply(B,rt){if(!B)return false;const tgt=rt&&rt.plate?rpN(rt.plate):'',cur=B.rp||'';
  const setF=()=>{let ch=false;[['model',rt.model],['year',String(rt.year||'').replace(/\D/g,'').slice(0,4)],['plate',rt.plate]].forEach(([k,v])=>{v=String(v||'').trim();if(v&&B[k]!==v){B[k]=v;ch=true}});return ch;};
  if(cur===tgt)return tgt?setF():false;
  B.cars=Object.assign({},B.cars||{});const snap=()=>({model:B.model||'',year:B.year||'',plate:B.plate||'',km:+B.km||0,kmAt:B.kmAt||'',last:B.last||{}});
  const put=k=>{Object.assign(B,{model:'',year:'',plate:'',km:0,kmAt:'',last:{}},B.cars[k]||{});delete B.cars[k];};
  const mn=s=>rpN(s).toUpperCase().replace(/[^A-Z0-9가-힣]/g,'');
  if(!cur){const a=mn(B.model),r=mn(rt.model),same=rpN(B.plate)===tgt||(!rpN(B.plate)&&(!a||(r&&(a.startsWith(r)||r.startsWith(a)))));
    if(same){const t=Date.now();B.hist=(B.hist||[]).map(h=>h&&!h.pl?Object.assign({},h,{pl:tgt,u:t}):h);}   // 등록해 둔 차가 이 렌탈 차 → 그대로 이어 씀
    else{B.cars.own=snap();put(tgt);}}
  else{B.cars[cur]=snap();put(tgt||'own');}
  B.rp=tgt;if(tgt)setF();return true;}


async function mtPush(keep){if(!MTV.me||mtLS('lm_bnpend')!=='1')return;if(MTQ.busy){MTQ.again=true;return;}MTQ.busy=true;
  for(let i=0;i<3;i++){let b=mtBkLocal();if(!b)break;try{if(!keep&&Date.now()-(MTV.syncAt||0)>20000){const g=await mtApi({act:'cu_login'});if(g&&g.ok){MTV.syncAt=Date.now();if(g.tok)MTV.me.tok=g.tok;let sv={};try{sv=JSON.parse(g.bike||'{}')||{}}catch(e){}const cur=mtBkLocal()||b;let seen=[];try{seen=JSON.parse(mtLS('lm_bnseen')||'[]')}catch(e){}b=bkMerge(cur,sv,seen);mtLS('lm_bnbike',JSON.stringify(b));MTV.bk=b;}}const r=await mtApi({act:'cu_bike',bike:b},null,keep);
      if(r&&r.ok){mtLS('lm_bnseen',JSON.stringify((b.hist||[]).map(h=>h.id)));if((+(mtBkLocal()||{}).upd||0)===(+b.upd||0))mtLS('lm_bnpend',null);MTV.err='';break;}MTV.err=(r&&r.err)||'바이크노트로 보내지 못했어요';if(r&&r.relogin)break;}
    catch(e){MTV.err='인터넷이 느려서 아직 못 보냈어요 · 다시 보낼게요';}if(keep)break;await new Promise(r=>setTimeout(r,1500*(i+1)));}
  MTQ.busy=false;if(MTQ.again&&mtLS('lm_bnpend')==='1'){MTQ.again=false;return mtPush();}MTQ.again=false;if(MTV.on&&MTV.v==='main')mtDraw();}
// 같은 폰·같은 브라우저면 바이크노트가 폰에 저장한 기록을 서버 거치지 않고 바로 가져옴 (12/18 대표: 더 빠르게)
const mtDig=x=>String(x||'').replace(/\D/g,'');
function mtPeek(){try{if(!MTV.me)return false;if(mtDig(mtLS('bm_phone'))!==mtDig(MTV.me.phone))return false;const o=JSON.parse(mtLS('bm_bike')||'null');if(!o)return false;
  const cur=MTV.bk||{};if((+o.upd||0)<=(+cur.upd||0))return false;let seen=[];try{seen=JSON.parse(mtLS('lm_bnseen')||'[]')}catch(e){}
  const nb=mtLS('lm_bnpend')==='1'?bkMerge(cur,o,seen):o;MTV.bk=nb;mtLS('lm_bnbike',JSON.stringify(nb));if(MTV.on&&MTV.v==='main')mtDraw();return true;}catch(e){return false}}
addEventListener('storage',e=>{if(e.key==='bm_bike'&&P&&mtOk(P))mtPeek();});
function mtBurst(){clearTimeout(mtBurst._t);let n=0;const go=()=>{if(!MTV.on||document.visibilityState!=='visible')return;mtPeek();if(MTV.v==='main'&&!MTV.loading)mtLoad();if(++n<5)mtBurst._t=setTimeout(go,3000);};go();}   // 앱으로 돌아오면 바로 + 3초마다 4번 더 확인 (12/18 대표: 바이크노트에서 지운 게 늦게 없어짐)
document.addEventListener('visibilitychange',()=>{if(!P||!mtOk(P))return;if(document.visibilityState==='hidden')mtPush(true);else{mtPush();mtBurst();}});
setInterval(()=>{if(MTV.on&&MTV.v==='main'&&document.visibilityState==='visible'&&!MTQ.busy&&!MTV.loading)mtLoad();},15000);   // 정비 탭 보고 있을 때 15초마다 바이크노트 기록 확인
let mtSaveT=null;
function mtSave(){const b=MTV.bk;b.upd=Date.now();mtLS('lm_bnbike',JSON.stringify(b));mtLS('lm_bnpend','1');mtPush();return Promise.resolve(true);}
function mtPlan(m){m=m||'PCX125';const x=MTM.find(a=>a[0]===m);const c=x?x[1]:(()=>{const n=Math.max(0,...(String(m).match(/\d{3,4}/g)||[]).map(Number));return n>=600?'750':n>=250?'350':'125'})();return c==='750'?MT750:c==='350'?MT350:MT125;}
function mtKm(){const b=MTV.bk||{};const base=+b.km||0;if(!base||!b.kmAt)return {km:base,est:0};
  const d0=String(b.kmAt).slice(0,10);let n=0;for(const x of (P.daily||[]))if(String(x.work||'')>d0)n+=(+x.n||0);return {km:Math.round(base+n*MT_KM),est:Math.round(n*MT_KM)};}
function mtStat(){const b=MTV.bk||{},km=mtKm().km,last=b.last||{};
  return mtPlan(b.model).map(([k,n,iv])=>{const known=last[k]!=null&&last[k]!=='';const from=+last[k]||0,left=from+iv-km,pct=known?Math.max(0,Math.min(100,(km-from)/iv*100)):0;
    return {k,n,iv,left,pct,known,st:!known?'na':left<=0?'dn':left<=Math.max(300,iv*.15)?'wa':'ok'}}).sort((a,c)=>(c.known-a.known)||(a.left-c.left));}
const mtWon=n=>Number(n||0).toLocaleString('ko-KR');
const mtIco='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#14171d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h5l3-6h-4l-2-3H8"/><path d="M14.5 7.5h3l1 3"/></svg>';
function mtDraw(){const pg=$('mtpg');if(!pg)return;if(MTV.v!=='add')document.body.classList.remove('mfon');const me=MTV.me,b=MTV.bk;
  const rl=!!(me&&b&&b.rp&&mtRph()),tag=rl?'<span class="mtlk on">● 렌탈 차량 자동 연결</span>':me?'<span class="mtlk on">● 바이크노트 연결됨</span>':'<span class="mtlk off">● 연결 전</span>';
  if(!me){const steps=[['테스터 그룹 가입','구글 그룹 \'루모라 바이크노트\' · 1번만',`<a class="mtgo" href="${MTURL.grp}" target="_blank" rel="noopener">가입</a>`],['테스터 참여 누르기','구글 플레이에서 \'테스터 되기\'',`<a class="mtgo" href="${MTURL.test}" target="_blank" rel="noopener">참여하기</a>`],['바이크노트 설치','플레이스토어에서 설치',`<a class="mtgo l" href="${MTURL.inst}">설치</a>`]];
    pg.innerHTML=`<div class="mth"><b>정비</b>${tag}</div>
<div class="mthero"><div class="lg"><img src="/m/bn-192.png" alt="" width="40" height="40" decoding="async"><div><b>루모라 바이크노트</b><small>내 오토바이 정비 기록 · 교체 알림</small></div></div><h2>바이크노트를 깔면<br>정비 기록이 자동으로 연결돼요</h2><p>어느 앱에 기록해도 두 앱에 똑같이 보여요. 오일·타이어 교체 시기도 알려 드려요.</p></div>
<div class="mtstp">${steps.map((s,i)=>`<div class="mtst"><div class="n">${i+1}</div><div class="c"><b>${s[0]}</b><span>${s[1]}</span></div>${s[2]}</div>`).join('')}
<form class="mtst mtcn" id="mtcf"><div class="n">4</div><div class="c"><b>연결하기</b><span>바이크노트에 쓰는(쓸) 이름·전화번호</span><div class="mtcr"><input id="mtcn" value="${esc(P.name)}" autocomplete="name" aria-label="이름"><input id="mtcp" inputmode="numeric" placeholder="010-0000-0000" autocomplete="tel" aria-label="전화번호"></div><div class="mterr" id="mtce">${esc(MTV.err||'')}</div></div><button class="mtgo" ${MTV.busy?'disabled':''}>${MTV.busy?'연결 중…':'연결'}</button></form></div>
<p class="mtwhy">1~3은 구글 정책상 기사님이 직접 눌러야 해요. 설치하지 않아도 4번만 하면 여기서 바로 기록할 수 있어요.</p>`;
    $('mtcf').onsubmit=async e=>{e.preventDefault();const nm=$('mtcn').value.trim(),ph=$('mtcp').value.replace(/\D/g,'');
      if(nm.length<2){$('mtce').textContent='이름을 입력해 주세요';return}if(!/^01\d{8,9}$/.test(ph)){$('mtce').textContent='전화번호를 확인해 주세요';return}
      MTV.busy=true;mtDraw();const m={name:nm,phone:ph,tok:''};
      try{const r=await mtApi({act:'cu_login'},m);if(!r||!r.ok)throw new Error((r&&r.err)||'연결하지 못했어요');m.tok=r.tok;MTV.me=m;mtLS('lm_bn',JSON.stringify(m));mtBnBack();let s={};try{s=JSON.parse(r.bike||'{}')||{}}catch(x){}MTV.bk=s;mtLS('lm_bnbike',JSON.stringify(s));MTV.err='';}
      catch(x){MTV.err=x.message||'연결하지 못했어요';}MTV.busy=false;mtDraw();};
    return;}
  if(MTV.v==='add'){if(MTV.f&&MTV.f.eid===(MTV.eid||'')){if(!MTV.pick)mtFormRead();mtFormPaint();}else mtForm();return;}
  if(MTV.v==='srch'){pg.innerHTML=`<button type="button" class="zbk" id="mtbk">‹ 정비</button><div id="mtms"><p class="small" style="text-align:center;padding:24px 0">불러오는 중…</p></div>`;
    $('mtbk').onclick=()=>{MTV.v='main';mtDraw();window.scrollTo(0,0)};
    mtMsLoad().then(()=>{const el=$('mtms');if(!el||MTV.v!=='srch')return;const bk2=MTV.bk||{};
      const m=MS.mount(el,{model:bk2.model||(P.rent&&P.rent.model)||'',year:bk2.year||(P.rent&&P.rent.year)||'',seg:MTV.sg||'all',recs:()=>(MTV.bk.hist||[]).filter(h=>rpOn(MTV.bk,h)),plan:x=>mtPlan(x),last:()=>MTV.bk.last||{},km:()=>mtKm().km,hist:k=>mtPh(k),
        shops:MTSHOPS,bnc:{name:MTBNC.name,addr:'수원시 '+MTBNC.gu+' '+MTBNC.addr,tel:MTBNC.tel},onMap:n=>mtMap(n),addLabel:'정비 기록 추가',
        onAdd:()=>{MTV.v='add';MTV.eid='';MTV.sel=new Set();mtDraw();window.scrollTo(0,0)},
        onEdit:id=>{const h=(MTV.bk.hist||[]).find(y=>y.id===id);if(!h)return;MTV.v='add';MTV.eid=h.id;MTV.sel=new Set(h.items||[]);mtDraw();window.scrollTo(0,0)},onSeg:x=>{MTV.sg=x}});MTV.ms=m;
      if(MTV.foc){MTV.foc=0;setTimeout(()=>m.input.focus(),60)}}).catch(()=>{const el=$('mtms');if(el)el.innerHTML='<p class="small">정비 정보를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>'});return;}
  const r=P.rent||{},k=mtKm(),bk=b||{},S=mtStat(),H=(bk.hist||[]).filter(h=>rpOn(bk,h)).slice().sort((a,c)=>String(c.d).localeCompare(String(a.d)));
  const md=d=>d?String(d).slice(5,10).replace('-','.'):'',ymd=d=>d?String(d).slice(0,10).replace(/-/g,'.'):'날짜 없음';
  const SP=MTV.allp?S:S.slice(0,5),HS=MTV.allh?H.slice(0,40):H.slice(0,3);
  const prow=s=>{const X=mtPh(s.k),h0=X[0],cl=!s.known?'n':s.st==='ok'?'o':'w';
    const head=`<span>${esc(s.n)}<small>${s.known?'마지막 '+(h0&&h0.d&&h0.km===(+bk.last[s.k])?md(h0.d)+' · ':'')+mtWon(bk.last[s.k])+'km':'교체 기록 없음'}</small></span><span class="r ${cl}">${!s.known?'기록 넣기 ›':s.left<=0?'지금 교체':mtWon(s.left)+'km 남음'}${s.known?`<em>${X.length?'기록 '+X.length+'건 <span class="ar">⌄</span>':'기록 넣기 ⌄'}</em>`:''}</span>`;
    if(!s.known)return `<div><button type="button" class="zp" data-pk="${s.k}">${head}</button></div>`;
    return `<details><summary class="zp">${head}</summary><div class="zx">${X.map((h,n)=>{const nx=X[n+1];return `<div><span>${ymd(h.d)} · ${mtWon(h.km)}km<small>${esc(h.shop||(h.p?'직접 기록':'정비소 미입력'))}</small></span><span style="text-align:right">${h.cost?mtWon(h.cost)+'원':''}<small>${nx&&nx.km&&h.km>nx.km?mtWon(h.km-nx.km)+'km 사용':n===X.length-1?'첫 기록':''}</small></span></div>`}).join('')}<div class="zk"><button type="button" data-pk="${s.k}">km 입력</button><button type="button" class="p" data-pd="${s.k}">방금 교체함</button></div></div></details>`};
  pg.innerHTML=`<div class="mth"><b>정비</b>${tag}</div>
<button type="button" class="zs" id="mtsr"><span aria-hidden="true">🔍</span>정비 검색 (예: PCX 구동계, 엔맥스 오일)</button>
<div class="zc zb"><span><small>내 오토바이${rl?' · 렌탈':r.plate?' · 렌탈':''}</small><b>${esc((rl&&bk.plate)||r.plate||bk.name||bk.model||'내 오토바이')}</b><small>${esc([bk.model||r.model||'',bk.year?bk.year+'년식':'',k.km?(k.est?'약 ':'')+mtWon(k.km)+'km':'주행거리 입력 전'].filter(Boolean).join(' · '))}</small></span><button type="button" class="zbtn" id="mtkm">km 입력</button></div>
${rl?'<div class="mtlock">🔒 번호판·차종·연식은 회사 렌탈 배정에 맞춰 자동으로 바뀌어요.</div>':''}
<button type="button" class="mtadd" id="mtadd">＋ 정비 기록 추가</button>
${MTV.err?`<div class="mterr2">${esc(MTV.err)}</div>`:''}
<div class="zc"><div class="zt"><span>교체 시기</span>${S.length>5?`<button type="button" id="mtap">${MTV.allp?'접기':'전체 '+S.length+'개 ›'}</button>`:''}</div><div class="zl">${k.km?SP.map(prow).join(''):'<p class="small" style="margin:8px 0">위 \'km 입력\'으로 지금 주행거리를 넣으면 교체 시기를 알려 드려요.</p>'}</div></div>
<div class="zc"><div class="zt"><span>최근 정비 <span class="small" style="font-weight:500">${H.length?H.length+'건':''}</span></span>${H.length>3?`<button type="button" id="mtah">${MTV.allh?'접기':'전체 '+H.length+'건 ›'}</button>`:''}</div><div class="zl">${H.length?HS.map(h=>`<button type="button" class="zp" data-mte="${esc(h.id)}"><span>${esc((h.items||[]).join(' · ')||'정비')}<small>${[md(h.d),h.km?mtWon(h.km)+'km':'',h.shop||'정비소 미입력'].filter(Boolean).map(esc).join(' · ')}</small></span><span class="r">${h.cost?mtWon(h.cost)+'원':''}</span></button>`).join(''):'<p class="small" style="margin:8px 0">아직 정비 기록이 없어요.</p>'}</div></div>
<div class="zc zsh"><span class="lg">B&amp;C</span><div><b>${MTBNC.name}</b><small>제휴 정비소 · 수원 ${MTBNC.gu} ${MTBNC.addr}</small></div><button type="button" data-map="${MTBNC.name}">길찾기</button><a href="tel:${MTBNC.tel}">전화</a></div>
<div class="mtsyn"><span>바이크노트 앱과 기록이 함께 저장돼요</span><a href="${MTURL.inst}">바이크노트 열기 ›</a></div>`;
  pg.querySelectorAll('[data-map]').forEach(x=>x.onclick=()=>mtMap(x.dataset.map));
  $('mtsr').onclick=()=>{MTV.v='srch';MTV.sg='all';MTV.foc=1;mtDraw();window.scrollTo(0,0)};
  $('mtkm').onclick=()=>mtSheet('지금 주행거리',false,k.km,(n)=>{MTV.bk.km=n;MTV.bk.kmAt=new Date().toISOString();mtSave();mtDraw();mtToast('주행거리를 저장했어요')});
  const ap=$('mtap');if(ap)ap.onclick=()=>{MTV.allp=!MTV.allp;mtDraw()};const ah=$('mtah');if(ah)ah.onclick=()=>{MTV.allh=!MTV.allh;mtDraw()};
  pg.querySelectorAll('[data-pk]').forEach(x=>x.onclick=()=>{const s=S.find(y=>y.k===x.dataset.pk);mtSheet(s.n+' 교체 기록',true,+((bk.last||{})[s.k])||'',(n,d)=>{const B=MTV.bk;B.last=B.last||{};if(!(+B.last[s.k]>n))B.last[s.k]=n;mtPlogAdd(s.k,n,d);mtSave();mtDraw();mtToast('교체 기록을 남겼어요')})});
  pg.querySelectorAll('[data-pd]').forEach(x=>x.onclick=()=>{const kk=x.dataset.pd,km=mtKm().km;if(!km){mtToast('먼저 km를 입력해 주세요');return}const B=MTV.bk;B.last=B.last||{};B.last[kk]=km;mtPlogAdd(kk,km,new Date(Date.now()+9*36e5).toISOString().slice(0,10));mtSave();mtDraw();mtToast('오늘 '+mtWon(km)+'km 교체로 남겼어요')});
  $('mtadd').onclick=()=>{MTV.v='add';MTV.eid='';MTV.sel=new Set();mtDraw();window.scrollTo(0,0);};
  pg.querySelectorAll('[data-mte]').forEach(x=>x.onclick=()=>{const h=(MTV.bk.hist||[]).find(y=>y.id===x.dataset.mte);if(!h)return;MTV.v='add';MTV.eid=h.id;MTV.sel=new Set(h.items||[]);mtDraw();window.scrollTo(0,0);});}
function mtPh(k){const B=MTV.bk||{},out=[];(B.hist||[]).filter(h=>rpOn(B,h)).forEach(h=>{const its=h.items||[];if(its.some(i=>MTMAP[i]===k))out.push({d:h.d||'',km:+h.km||0,shop:h.shop||'',cost:its.length===1?(+h.cost||0):0})});
  (B.plog||[]).filter(p=>p.k===k&&rpOn(B,p)).forEach(p=>{if(!out.some(o=>o.km&&o.km===+p.km))out.push({d:p.d||'',km:+p.km||0,shop:'',cost:0,p:1})});
  return out.sort((a,c)=>(c.km-a.km)||String(c.d).localeCompare(String(a.d)));}
function mtPlogAdd(k,km,d){const B=MTV.bk;B.plog=[...(B.plog||[]),Object.assign({id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k,km,d:d||'',u:Date.now()},B.rp?{pl:B.rp}:{})].slice(-300);}
let MTMSP=null;function mtMsLoad(){return MTMSP||(MTMSP=new Promise((ok,no)=>{if(window.MS)return ok();const x=document.createElement('script');x.src='/m/mnt.js?v=45';x.onload=ok;x.onerror=()=>{MTMSP=null;no()};document.head.appendChild(x)}))}
function mtSheet(t,withDate,val,done){const o=document.createElement('div');o.className='zsht';const today=new Date(Date.now()+9*36e5).toISOString().slice(0,10),km=mtKm().km;
  o.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="${esc(t)}"><h2>${esc(t)}</h2>${withDate?`<label for="zsd">교체한 날 (모르면 비워 두세요)</label><input id="zsd" type="date" max="${today}">`:''}<label for="zsk">${withDate?'그때 주행거리 (km)':'계기판 주행거리 (km)'}</label><input id="zsk" inputmode="numeric" placeholder="예) 12400" value="${val||''}"><div class="er" id="zse"></div><div class="bt"><button type="button" id="zsc">취소</button><button type="button" class="p" id="zss">저장</button></div></div>`;
  document.body.appendChild(o);const close=()=>o.remove();o.querySelector('.bk').onclick=close;o.querySelector('#zsc').onclick=close;
  o.querySelector('#zss').onclick=()=>{const n=Number(String(o.querySelector('#zsk').value).replace(/\D/g,''));if(!n||(withDate&&km&&n>km)){o.querySelector('#zse').textContent='주행거리를 확인해 주세요';return}const d=withDate?o.querySelector('#zsd').value:'';close();done(n,d)};
  setTimeout(()=>o.querySelector('#zsk').focus(),50);}
const MTSHOP_BNC='비앤씨모터스';
const MTSHOPS='권선구|날개바이크|덕영대로 973,권선구|엔바이크|동수원로146번길 125,권선구|아이올 바이크|경수대로 349,권선구|아띠모 수원|매송고색로793번길 4,권선구|오토바이가게|상탑로 36,권선구|광운오토바이|정조로 356-1,권선구|에이치엠모터스|금호로 190-1,권선구|티티바이크|세권로 143,권선구|와이에스팩토리|세지로 110,권선구|와리가리바이크|매실로53번길 11,권선구|경기모터스|정조로 593,권선구|리바이크|권광로109번길 8,권선구|바이크루|곡반정로85번길 8,권선구|바이크놀자&차놀자 호매실점|매실로7번길 9,권선구|탑동오토바이샵|금호로 190-1,권선구|퓨전바이크|권광로109번길 46,권선구|시우|일월천로10번길 29,권선구|바이크뱅크 수원점|일월천로10번길 29,권선구|올드바이크|장다리로 98,권선구|EZN바이크 수원점|경수대로309번길 14-30,권선구|영동오토바이|서둔로 200,권선구|SYM 수원점 에스모터스|권선로 762-1,권선구|광명모터샵|곡반정로 109,권선구|미래모터스|권광로 81-1,권선구|권선바이크|경수대로 334,권선구|진흥모터샵|매송고색로 646,권선구|중앙모터샵|정조로 546,권선구|진바이크 곡반정동점|동수원로146번길 192-4,권선구|바이크파크|매송고색로 646,권선구|한강바이크모터스|일월천로10번길 33,권선구|BZIT|매송고색로 875,권선구|투스타일|호매실로90번길 24,권선구|세류모터스|세지로4번길 3,권선구|히어로모터바이크|구운로73번길 26-9,권선구|퓨전라이더|권광로109번길 46,권선구|바이탈모토|권선로 490,권선구|미케닉|세권로 218,권선구|오바이크|세권로 105,권선구|바이크박스|권광로 87,권선구|한국중고이륜차수리조합|고색동 533-7,권선구|혼다모터사이클 권선점|고색동,권선구|프리라이더 수원점|세류동,영통구|용쓰모터게러지|신원로283번길 36,영통구|바이크놀자&차놀자|동수원로 498,영통구|제이제이모터스|청명로 47-1,영통구|동수원모터스|인계로 287,영통구|라이더피크|대학로 6,영통구|진바이크 원천점|신원로 276,영통구|수원 오토샵 매탄점|매봉로35번길 38-22,영통구|미래바이크|매영로 219-27,영통구|디엔에이모터스 백산대리점|권선로 806,영통구|디앤티이바이크|매여울로57번길 37,영통구|OK오토바이상사|중부대로256번길 17,영통구|리바이크 매탄점|매여울로 31-1,영통구|동수원 오토바이|인계로 287,영통구|한성오토바이|산남로 101-1,영통구|곽오토바이|영일로 29,영통구|삼성바이크샵|권선로 800-1,영통구|OK오토바이총판|매여울로57번길 2,영통구|KR모터스 수원대리점|동수원로 510,영통구|레어어스|신원로250번길 53,영통구|녹스아머|신원로250번길 13,영통구|에이치에스코리아|신원로250번길 13,영통구|오토샵진바이크 수원매탄점|매봉로35번길 38-22,장안구|금탑오토바이|월드컵로 425-1,장안구|바이크픽스|정조로 988,장안구|스타모터스|장안로7번길 18,장안구|북문오토바이|수성로364번길 2,장안구|프로바이크|정자로 138,장안구|동문모토월드|경수대로 777,장안구|어반게러지|경수대로 820,장안구|아사모터스|장안로 88-1,장안구|행운오토바이|파장로 62,장안구|에이스오토바이 (진바이크)|송정로 30,장안구|이알(ER)모터스|대평로142번길 23-14,장안구|중앙모터스|광교산로 46,장안구|오더바이크|장안로30번길 5,장안구|스즈키 수원전문점|경수대로 854,장안구|강화오토바이|팔달로 289,장안구|지에스케이|정조로 918,장안구|가족오토바이|경수대로 843-1,장안구|SF게러지|조원로24번길 17,장안구|DS모터스|장안로 78,팔달구|바이크마켓|세지로 352,팔달구|서울오토바이총판|중부대로 53-1,팔달구|제이크루|장다리로 167,팔달구|에이치투모토|정조로709번길 69,팔달구|동문모터스|수원천로 303,팔달구|디앤에이모터스|효원로193번길 12,팔달구|어반모터스|팔달로 158,팔달구|유오토바이|팔달로 145,팔달구|디앤에이모터스 수원대리점|정조로 737,팔달구|월드바이크 우만점|세지로 440,팔달구|오거리오토바이|동말로37번길 2,팔달구|역전오토바이상사|매산로 64,팔달구|제이투피테크|월드컵로345번길 2,팔달구|대림판매서비스 리더점|팔달로 78,팔달구|수원종합오토바이|팔달로 78,팔달구|이지바이크|동말로 57,팔달구|디엔에이모터스 수원직영점|매산로 74,팔달구|에이렌탈앤서비스 수원직영점|매산로 74,팔달구|RPM모터스|화양로 62,팔달구|홍진오토바이 부속상사|매산로116번길 33,팔달구|DNA모터스 수원대림대리점|정조로 737,팔달구|에스케이와이|행궁로 53-4,팔달구|대림|효원로193번길 12,팔달구|창조오토바이|경수대로704번길 32-1,팔달구|라웰바이크|장다리로271번길 5,팔달구|올드바이크|세지로234번길 22,팔달구|MMX 수원점|창룡대로 26,팔달구|명작오토바이|권광로364번길 7-1,팔달구|대림오토바이센터|고등동 139-22'.split(',').map(x=>x.split('|')).sort((a,b)=>a[1].localeCompare(b[1],'ko'));
const MTCH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const mtCho=s=>[...s].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?MTCH[Math.floor(k/588)]:c.toLowerCase()}).join('');
// 이름 n에서 q 찾기 → [시작, 길이] 또는 null. 초성만 친 경우 초성끼리, 아니면 글자로 (띄어쓰기 무시)
function mtHit(n,q){q=(q||'').replace(/\s/g,'').toLowerCase();if(!q)return null;const ix=[],ch=[];[...n].forEach((c,i)=>{if(c!==' '){ix.push(i);ch.push(c.toLowerCase())}});
  const Q=[...q];for(let i=0;i+Q.length<=ch.length;i++){let ok=true;for(let j=0;j<Q.length;j++){const c=ch[i+j],x=Q[j];if(c!==x&&!(MTCH.includes(x)&&mtCho(c)===x)){ok=false;break}}if(ok)return [ix[i],ix[i+Q.length-1]-ix[i]+1];}return null;}   // 글자마다 그대로 또는 초성으로 맞춰 봄 (섞어 쳐도 됨, 12/18)
function mtMark(n,h){return h?esc(n.slice(0,h[0]))+'<b>'+esc(n.slice(h[0],h[0]+h[1]))+'</b>'+esc(n.slice(h[0]+h[1])):esc(n)}
const mtIni=n=>{const c=mtCho(n[0]);const d='ㄲㄸㅃㅆㅉ'.indexOf(c);return d>=0?'ㄱㄷㅂㅅㅈ'[d]:(MTCH.includes(c)?c:'A')};
const MTFAV=['엔진오일','오일필터','에어필터','앞 타이어','뒤 타이어','앞 브레이크 패드','뒤 브레이크 패드','구동벨트','종합 점검'];

// 정비소 위치·전화 (12/18) — 길찾기는 네이버/카카오 선택
const MTBNC={name:'비앤씨모터스',gu:'권선구',addr:'세류동 1111-8',tel:'010-9453-8975'};
const MTPIN='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',MTTEL='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
function mtShopInfo(n){if(n===MTBNC.name)return MTBNC;const s=MTSHOPS.find(x=>x[1]===n);return s&&s[2]?{name:s[1],gu:s[0],addr:s[2],tel:s[3]||''}:null;}
function mtMap(n){const I=mtShopInfo(n);if(!I)return;mtMapClose();const q=encodeURIComponent('수원시 '+I.gu+' '+I.addr),full='수원시 '+I.gu+' '+I.addr;
  const o=document.createElement('div');o.id='mtmap';o.className='mtmap';o.innerHTML=`<div class="bk"></div><div class="sh"><div class="gr"></div><b>${esc(I.name)}</b><p>${esc(full)}</p>
<a class="mo nv" href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener"><span class="ic">N</span>네이버 지도로 보기</a>
<a class="mo kk" href="https://map.kakao.com/link/search/${q}" target="_blank" rel="noopener"><span class="ic">K</span>카카오맵으로 보기</a>
${I.tel?`<a class="mo tl" href="tel:${I.tel}"><span class="ic">${MTTEL}</span>전화 걸기</a>`:''}
<button type="button" class="mo cp"><span class="ic">⧉</span>주소 복사</button><button type="button" class="cl">닫기</button></div>`;
  document.body.appendChild(o);o.querySelector('.bk').onclick=mtMapClose;o.querySelector('.cl').onclick=mtMapClose;
  o.querySelector('.cp').onclick=async()=>{try{await navigator.clipboard.writeText(full);mtToast('주소를 복사했어요')}catch(e){mtToast(full)}};}
function mtMapClose(){const o=document.getElementById('mtmap');if(o){o.remove();return true}return false;}
function mtActs(n){const I=mtShopInfo(n);if(!I)return '';return `<div class="mfacts"><button type="button" class="mfab" data-map="${esc(n)}">${MTPIN}위치 보기</button>${I.tel?`<a class="mfab" href="tel:${I.tel}">${MTTEL}전화</a>`:''}</div>`;}
function mtBackR(){if(mtMapClose())return true;if(!MTV.on)return false;if(MTV.pick){MTV.pick=0;MTV.sq='';mtFormPaint();return true;}if(MTV.v==='srch'&&MTV.ms&&MTV.ms.back())return true;if(MTV.v==='srch'){MTV.v='main';mtDraw();window.scrollTo(0,0);return true;}if(MTV.v==='add'){MTV.v='main';MTV.f=null;mtDraw();window.scrollTo(0,0);return true;}if(typeof v2Go==='function'){v2Go('home');return true;}return false;}
function mtForm(){const b=MTV.bk||{},E=MTV.eid?(b.hist||[]).find(h=>h.id===MTV.eid):null,k=mtKm();
  MTV.f={E,d:E?(E.d||''):v2ymd(new Date()),km:E?(E.km||''):(k.km||''),shop:E?(E.shop||''):MTSHOP_BNC,cost:E&&E.cost?E.cost:'',memo:E?(E.memo||''):'',q:'',eid:MTV.eid||''};MTV.pick=0;
  mtFormPaint();window.scrollTo(0,0);}
function mtFormRead(){const f=MTV.f;if(!f||!$('mfd'))return;f.d=$('mfd').value;f.km=$('mfk').value;f.cost=$('mfc').value;f.memo=$('mfm').value;}
function mtItemList(q){const sel=MTV.sel;if(!q)return '';const r=MTX.map(x=>[x,mtHit(x,q)]).filter(x=>x[1]).slice(0,6);
  const exact=MTX.includes(q.trim());
  return `<div class="mfdd">${r.map(([x,h])=>`<button type="button" data-ai="${esc(x)}" class="${sel.has(x)?'on':''}"><span>${mtMark(x,h)}</span><i>${sel.has(x)?'✓ 선택됨':'＋'}</i></button>`).join('')}${!exact&&!/^[ㄱ-ㅎ]+$/.test(q.trim())?`<button type="button" data-ai="${esc(q.trim().slice(0,20))}" class="add"><span>'${esc(q.trim().slice(0,20))}' 직접 추가</span><i>＋</i></button>`:''}${!r.length&&/^[ㄱ-ㅎ]+$/.test(q.trim())?'<div class="none">맞는 항목이 없어요</div>':''}</div>`;}
function mtFormPaint(){document.body.classList.add('mfon');const pg=$('mtpg'),f=MTV.f,E=f.E,today=v2ymd(new Date());
  if(MTV.pick)return mtPickPaint();
  const sel=[...MTV.sel],bnc=f.shop===MTSHOP_BNC,sh=MTSHOPS.find(s=>s[1]===f.shop);
  pg.innerHTML=`<div class="mfhd"><button type="button" class="mtbk" id="mtback" aria-label="뒤로">‹</button><b>${E?'정비 기록 고치기':'정비 기록 추가'}</b></div>
<form id="mtf" class="mfw" autocomplete="off">
<section class="mfs"><div class="mft">정비 항목 <small>${sel.length?sel.length+'개 선택':'여러 개 고를 수 있어요'}</small></div>
${sel.length?`<div class="mftok">${sel.map(x=>`<button type="button" data-rm="${esc(x)}">${esc(x)}<i>✕</i></button>`).join('')}</div>`:''}
<div class="mfsr"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="mfq" placeholder="항목 검색 · 초성도 돼요 (예: ㅇㅇ)" value="${esc(f.q)}" enterkeyhint="done"></div><div id="mfac">${mtItemList(f.q)}</div>
<div class="mfsub">자주 하는 정비</div><div class="mtchips" id="mfi">${MTFAV.map(x=>`<button type="button" data-i="${esc(x)}" class="${MTV.sel.has(x)?'on':''}">${esc(x)}</button>`).join('')}<button type="button" class="more" id="mfall">전체 ${MTX.length}개 보기</button></div></section>
<section class="mfs"><div class="mft">정비소</div>
<button type="button" class="mfshop${bnc?' bnc':''}" id="mfsp">${bnc?'<span class="lg">B&amp;C</span>':'<span class="lg o">🔧</span>'}<span class="c"><b>${esc(f.shop||'정비소 고르기')}${bnc?'<em>제휴</em>':''}</b><small>${bnc?'세류동 · 루모라 제휴 정비소':sh?esc(sh[0]):f.shop?'직접 입력한 정비소':'목록에서 찾거나 직접 입력'}</small></span><span class="ch">바꾸기</span></button>${mtActs(f.shop)}</section>
<section class="mfs"><div class="mfr2"><label>정비한 날<input class="in" id="mfd" type="date" max="${today}" value="${esc(f.d)}"></label><label>그때 주행거리<span class="mfu"><input class="in" id="mfk" inputmode="numeric" placeholder="15400" value="${esc(String(f.km))}"><i>km</i></span></label></div>
<div class="mfr2"><label>비용<span class="mfu"><input class="in" id="mfc" inputmode="numeric" placeholder="35000" value="${esc(String(f.cost))}"><i>원</i></span></label><label>메모<input class="in" id="mfm" placeholder="예) 합성유" value="${esc(f.memo)}"></label></div></section>
<div class="mterr" id="mfe"></div>
${E?'<button type="button" class="mtdel" id="mfdel">이 기록 지우기</button>':''}
<div class="mfbar"><button class="mtadd" id="mfsv">${E?'고치기':'저장하기'}${sel.length?` · ${sel.length}개`:''}</button><p>저장하면 바이크노트에도 똑같이 보여요</p></div></form>`;
  const tog=v=>{mtFormRead();MTV.sel.has(v)?MTV.sel.delete(v):MTV.sel.add(v);};
  $('mtback').onclick=()=>mtBack();
  $('mfi').onclick=e=>{if(e.target.id==='mfall'){mtFormRead();MTV.pick='item';mtFormPaint();return;}const x=e.target.closest('[data-i]');if(!x)return;tog(x.dataset.i);mtFormPaint();};
  pg.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{tog(x.dataset.rm);mtFormPaint();});
  const q=$('mfq');q.oninput=()=>{f.q=q.value;$('mfac').innerHTML=mtItemList(f.q);};
  q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const fst=$('mfac').querySelector('[data-ai]');if(fst)fst.click();}};
  $('mfac').onclick=e=>{const x=e.target.closest('[data-ai]');if(!x)return;const v=x.dataset.ai;mtFormRead();if(!MTV.sel.has(v))MTV.sel.add(v);f.q='';mtFormPaint();const n=$('mfq');if(n)n.focus();};
  pg.querySelectorAll('.mfacts [data-map]').forEach(x=>x.onclick=()=>{mtFormRead();mtMap(x.dataset.map)});
  $('mfsp').onclick=()=>{mtFormRead();MTV.pick='shop';MTV.sq='';mtFormPaint();};
  if($('mfdel'))$('mfdel').onclick=async()=>{if(!confirm('이 정비 기록을 지울까요?'))return;const b=MTV.bk;b.hist=(b.hist||[]).filter(h=>h.id!==E.id);b.del=[...(b.del||[]),E.id];MTV.v='main';MTV.f=null;mtDraw();await mtSave();};
  $('mtf').onsubmit=async e=>{e.preventDefault();mtFormRead();const b=MTV.bk||{},d=f.d,km=+String(f.km).replace(/\D/g,'')||0,items=[...MTV.sel];
    if(!d||d>today){$('mfe').textContent='날짜를 확인해 주세요';return}if(!items.length){$('mfe').textContent='정비 항목을 하나 이상 골라 주세요';$('mfq').focus();return}
    const h={id:E?E.id:Date.now().toString(36),d,km,shop:String(f.shop||'').trim().slice(0,40),items,cost:+String(f.cost).replace(/\D/g,'')||0,memo:String(f.memo).trim().slice(0,200),u:Date.now()};if(!E)h.src='rider';else if(E.src)h.src=E.src;if(!E&&b.rp)h.pl=b.rp;
    b.hist=E?(b.hist||[]).map(x=>x.id===E.id?Object.assign({},x,h):x):[...(b.hist||[]),h];
    if(km){b.last=b.last||{};items.forEach(x=>{const kk=MTMAP[x];if(kk&&!(+b.last[kk]>km))b.last[kk]=km});if(km>(+b.km||0)){b.km=km;b.kmAt=new Date().toISOString()}}
    MTV.bk=b;$('mfsv').disabled=true;$('mfsv').textContent='저장 중…';const ok=await mtSave();MTV.v='main';MTV.f=null;mtDraw();window.scrollTo(0,0);mtToast(ok?(E?'정비 기록을 고쳤어요':'정비 기록을 저장했어요'):'저장하지 못했어요. 다시 시도해 주세요');};}
function mtPickPaint(only){const pg=$('mtpg'),f=MTV.f,isS=MTV.pick==='shop',q=(MTV.sq||'').trim();
  let body='';
  if(isS){const hit=q?MTSHOPS.map(s=>[s,mtHit(s[1],q)]).filter(x=>x[1]):null;
    const bh=q?mtHit(MTSHOP_BNC,q)||mtHit('비엔씨 B&C',q):1;
    body=(bh?`<div class="mfgh">제휴</div><div class="mfrw bnc"><button type="button" class="mfit bnc${f.shop===MTSHOP_BNC?' on':''}" data-s="${MTSHOP_BNC}"><span>${q?mtMark(MTSHOP_BNC,mtHit(MTSHOP_BNC,q)):MTSHOP_BNC}<em>제휴</em></span><i>세류동</i></button><button type="button" class="mfpn" data-map="${MTSHOP_BNC}" aria-label="위치">${MTPIN}</button><a class="mfpn" href="tel:${MTBNC.tel}" aria-label="전화">${MTTEL}</a></div>`:'');
    if(hit){body+=hit.length?`<div class="mfgh">검색 결과 ${hit.length}곳</div>`+hit.map(([s,h])=>`<div class="mfrw"><button type="button" class="mfit${f.shop===s[1]?' on':''}" data-s="${esc(s[1])}"><span>${mtMark(s[1],h)}</span><i>${s[0]}</i></button>${s[2]?`<button type="button" class="mfpn" data-map="${esc(s[1])}" aria-label="위치">${MTPIN}</button>`:''}</div>`).join(''):'';
      if(!/^[ㄱ-ㅎ]+$/.test(q))body+=`<button type="button" class="mfit add" data-s="${esc(q.slice(0,40))}"><span>'${esc(q.slice(0,40))}' 직접 입력</span><i>＋</i></button>`;}
    else{const ks=[...new Set(MTSHOPS.map(s=>mtIni(s[1])))];body+=`<div class="mfidx">${ks.map(k=>`<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`;let last='';
      MTSHOPS.forEach(s=>{const k=mtIni(s[1]);if(k!==last){body+=`<div class="mfgh" id="mfk_${k}">${k}</div>`;last=k}body+=`<div class="mfrw"><button type="button" class="mfit${f.shop===s[1]?' on':''}" data-s="${esc(s[1])}"><span>${esc(s[1])}</span><i>${s[0]}</i></button>${s[2]?`<button type="button" class="mfpn" data-map="${esc(s[1])}" aria-label="위치">${MTPIN}</button>`:''}</div>`;});
      body+=`<p class="mfnote">수원 정비소 ${MTSHOPS.length}곳 · 목록에 없으면 위에 이름을 쳐서 직접 입력하세요</p>`;}}
  else{const L=q?MTX.map(x=>[x,mtHit(x,q)]).filter(x=>x[1]):MTX.map(x=>[x,null]);
    body=L.map(([x,h])=>`<button type="button" class="mfit${MTV.sel.has(x)?' on':''}" data-x="${esc(x)}"><span>${mtMark(x,h)}</span><i class="ck">${MTV.sel.has(x)?'✓':''}</i></button>`).join('')+(q&&!MTX.includes(q)&&!/^[ㄱ-ㅎ]+$/.test(q)?`<button type="button" class="mfit add" data-x="${esc(q.slice(0,20))}"><span>'${esc(q.slice(0,20))}' 직접 추가</span><i>＋</i></button>`:'');}
  if(only&&$('mfpl')){$('mfpl').innerHTML=body;$('mfpl').scrollTop=0;return;}   // 글자 칠 때는 목록만 다시 그림 — 입력칸을 새로 만들면 한글 조합(ㄱ+ㅏ→가)이 깨짐 (12/19 대표 제보)
  pg.innerHTML=`<div class="mfhd"><button type="button" class="mtbk" id="mtback" aria-label="뒤로">‹</button><b>${isS?'정비소 고르기':'정비 항목 고르기'}</b>${isS?'':`<button type="button" class="mfok" id="mfok">완료${MTV.sel.size?' '+MTV.sel.size:''}</button>`}</div>
<div class="mfsr big"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="mfpq" placeholder="${isS?'정비소 이름 · 초성 (예: ㄴㄱ)':'항목 이름 · 초성'}" value="${esc(MTV.sq||'')}" enterkeyhint="search"></div><div class="mfpl" id="mfpl">${body}</div>`;
  $('mtback').onclick=()=>mtBack();if($('mfok'))$('mfok').onclick=()=>mtBack();
  const inp=$('mfpq');inp.oninput=()=>{MTV.sq=inp.value;mtPickPaint(true);};
  $('mfpl').onclick=e=>{const mp=e.target.closest('[data-map]');if(mp){mtMap(mp.dataset.map);return;}const k=e.target.closest('[data-k]');if(k){const t=$('mfk_'+k.dataset.k);if(t)t.scrollIntoView({block:'start',behavior:'smooth'});return;}
    const s=e.target.closest('[data-s]');if(s){f.shop=s.dataset.s;MTV.sq='';mtBack();return;}
    const x=e.target.closest('[data-x]');if(x){const v=x.dataset.x;MTV.sel.has(v)?MTV.sel.delete(v):MTV.sel.add(v);mtPickPaint();}};
  window.scrollTo(0,0);}

function mtToast(t){let x=$('mttoast');if(!x){x=document.createElement('div');x.id='mttoast';document.body.appendChild(x);}x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(()=>x.classList.remove('on'),2400);}
function mtShowR(on){MTV.on=on;if(!on){MTV.f=null;MTV.pick=0;document.body.classList.remove('mfon');}document.body.classList.toggle('v2mt',on);let pg=$('mtpg');
  if(on){if(!pg){pg=document.createElement('div');pg.id='mtpg';$('view').appendChild(pg);}MTV.me=mtMe();if(!MTV.bk)MTV.bk=mtBkLocal();mtRt();MTV.v='main';mtDraw();if(MTV.me)mtBurst();}
  const nb=$('bnav');if(nb)for(const b of nb.children)b.setAttribute('aria-current',on?(b.dataset.k==='mt'?'page':'false'):b.getAttribute('aria-current'));}


window.mtShowR=mtShowR;window.mtBackR=mtBackR;
// 바이크노트 '기사앱 계정으로 로그인' (12/25): 정비 연결이 끝나면 바이크노트로 돌아감
function mtBnBack(){try{if(sessionStorage.getItem('bn_back')==='1'&&MTV.me&&MTV.me.tok){sessionStorage.removeItem('bn_back');setTimeout(()=>{location.href='/m/?rl=1'},150)}}catch(e){}}
