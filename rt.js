/* 중앙 실시간 서버 연결 (12/24 대표 "총 서버 → 가지치기")
   관리자 앱 렌탈 배정이 바뀌면 중앙 서버로 올리고, 서버가 비앤씨 정비관리에 1초 안에 내려보냄.
   서버가 안 되면 예전 방식(저장창구 20초 확인)이 그대로 돈다. */
(()=>{const H='wss://lumora-hub.lumora-kr.workers.dev/ws',HF='https://lumora-hub.lumora-kr.workers.dev/f/',P=location.pathname;
 const app=P.startsWith('/admin')?'admin':P.startsWith('/bnc')?'bnc':'';
 if(!('WebSocket' in window)||window.BNC_DEMO||P.startsWith('/money'))return;
 /* 12/24 모든 데이터: 중앙 서버가 저장소 데이터 파일(암호 그대로)을 들고 있다가, 바뀌면 열린 앱 전부에 바로 알림.
    앱이 데이터 파일을 부르면 중앙 서버의 최신본을 먼저 받고, 안 되면 예전처럼 사이트에서 받음. */
 let HUBF=null;const OF=window.fetch.bind(window);
 window.fetch=function(i,o){try{if(HUBF&&(!o||!o.method||o.method==='GET')){const u=new URL(typeof i==='string'?i:i&&i.url||'',location.href);
   if(u.origin===location.origin){const p=decodeURIComponent(u.pathname.replace(/^\//,'')),h=HUBF[p];
    if(h){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),4000);
     return OF(HF+encodeURIComponent(p).replace(/%2F/g,'/')+'?h='+h,{signal:ac.signal,credentials:'omit'}).then(r=>{clearTimeout(t);if(!r.ok)throw 0;return r}).catch(()=>OF(i,o))}}}}catch(e){}return OF(i,o)};
 function onFile(c){for(const x of c){if(!HUBF)break;if(x.h)HUBF[x.p]=x.h;else delete HUBF[x.p]}
  for(const x of c){try{window.dispatchEvent(new CustomEvent('hubfile',{detail:x}))}catch(e){}
   if(x.p==='version.json'&&typeof window.verChk==='function'){try{window.verChk()}catch(e){}}
   if(window.__hubOn){try{window.__hubOn(x.p)}catch(e){}}}}
 window.__HUBF=()=>HUBF;
 const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
 const TK='hub_tok_'+app,tokFor=ck=>{try{const j=JSON.parse(ls(TK)||'{}');return j.c===ck?j.t:''}catch(e){return ''}},tokSave=(ck,t)=>{try{localStorage.setItem(TK,JSON.stringify({c:ck,t}))}catch(e){}};   // 12/24 빠른 재접속 열쇠 (3일, 같은 로그인 정보일 때만)
 let ws=null,wait=2000,tm=0,last='',bad='',pg=0;
 const S_=x=>String(x==null?'':x);
 function L(){const B=(window.__BKget&&window.__BKget())||[];let free=[];try{free=typeof apOpts==='function'?apOpts():[]}catch(e){}
  return {list:B.map(b=>({k:S_(b.plate).replace(/\s/g,''),p:S_(b.plate),u:S_(b.user),ph:S_(b.phone).replace(/\D/g,''),s:S_(b.start).slice(0,10),m:S_(b.model),y:S_(b.year)})).filter(x=>x.k),free}}
 function cred(){if(app==='admin'){const a=window.__ADMget&&window.__ADMget();return a&&window.ROLE==='admin'?{adm:a}:null}
  const n=ls('bnc_me'),p=ls('bnc_pin');return n&&p?{name:n,pin:p}:null}
 const later=ms=>{clearTimeout(tm);tm=setTimeout(open,ms)};
 // 비앤씨에서 대표가 바꾼 배정 → 중앙 서버 대기함 → 관리자 렌탈 탭 (12/24 대표 "2번, 충돌 시 문의"). 끊겨 있으면 폰에 모아 뒀다가 붙으면 보냄
 const QK='hub_q_'+app,qGet=()=>{try{return JSON.parse(ls(QK)||'[]')}catch(e){return []}},qSet=q=>{try{localStorage.setItem(QK,JSON.stringify(q.slice(-50)))}catch(e){}};
 function flushQ(){const q=qGet();if(!q.length||!ws||ws.readyState!==1||!window.__HUBOK)return;for(const m of q){try{ws.send(JSON.stringify(m))}catch(e){return}}qSet([])}
 window.__hubFile=(p,d)=>{if(!ws||ws.readyState!==1||!window.__HUBOK)return false;try{ws.send(JSON.stringify({t:'file',p,d}));return true}catch(e){return false}};   // 12/24 관리자 수정 파일을 바로 서버로 (안 붙어 있으면 예전처럼 1분 뒤 워크플로)
 window.__hubSend=m=>{const q=qGet();q.push(m);qSet(q);flushQ()};
 let wo=0;function watchOnly(){later(app==='admin'?250:500);if(wo)return;wo=1;   // 로그인 전에도 파일 알림은 받음 (로그인되면 다시 붙음)
  let w;try{w=new WebSocket(H+'?app=watch')}catch(e){wo=0;return}
  w.onopen=()=>w.send('{"t":"watch"}');w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t==='fl')HUBF=m.f||{};else if(m.t==='f')onFile(m.c||[])};
  w.onclose=()=>{wo=0;window.__HUBW=null};window.__HUBW=w}
 function open(){if(ws||document.hidden)return;const c=app?cred():{};if(!c)return watchOnly();
  const ck=JSON.stringify(c);if(ck===bad)return later(10000);   // 로그인 실패한 정보로는 다시 안 붙음 (잠금 방지)
  if(app==='admin'&&!L().list.length)return watchOnly();
  try{ws=new WebSocket(H+'?app='+app)}catch(e){ws=null;return later(wait)}
  ws.onopen=()=>{ws.send('{"t":"watch"}');if(!app)return;const m={t:'auth',app,...c},tk=tokFor(ck);if(tk)m.tok=tk;if(app==='admin'){const x=L();m.list=x.list;m.free=x.free;last=JSON.stringify(x)}ws.send(JSON.stringify(m))};
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
   if(m.t==='fl'){HUBF=m.f||{};wait=2000;return}if(m.t==='f'){onFile(m.c||[]);return}
   if(m.t==='err'&&/로그인/.test(m.err||'')){bad=ck;try{localStorage.removeItem(TK)}catch(x){}return}
   if(m.t!=='state')return;wait=2000;window.__HUBOK=true;if(window.__HUBW){try{window.__HUBW.close()}catch(x){}}if(m.tok)tokSave(ck,m.tok);
   if(app==='bnc'&&window.__rentHub){try{window.__rentHub(m.list,m.pend||[])}catch(x){}}
   if(app==='admin'&&window.__pendHub){try{window.__pendHub(m.pend||[])}catch(x){}}
   flushQ()};
  ws.onclose=()=>{ws=null;window.__HUBOK=false;if(window.__rentHubOff)window.__rentHubOff();later(wait);wait=Math.min(wait*2,60000)};
  ws.onerror=()=>{}}
 // 관리자: 0.25초마다 바뀐 게 있으면 바로 올림 / 50초마다 연결 유지
 setInterval(()=>{if(!ws||ws.readyState!==1||document.hidden)return;
  if(app==='admin'){const x=L(),h=JSON.stringify(x);if(h!==last&&x.list.length){last=h;ws.send(JSON.stringify({t:'list',list:x.list,free:x.free,skipGas:true}))}}
  if(++pg>=200){pg=0;ws.send('{"t":"ping"}')}},250);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){wait=2000;later(300)}});
 later(0);
})();
