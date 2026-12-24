/* 중앙 실시간 서버 연결 (12/24 대표 "총 서버 → 가지치기")
   관리자 앱 렌탈 배정이 바뀌면 중앙 서버로 올리고, 서버가 비앤씨 정비관리에 1초 안에 내려보냄.
   서버가 안 되면 예전 방식(저장창구 20초 확인)이 그대로 돈다. */
(()=>{const H='wss://lumora-hub.lumora-kr.workers.dev/ws',P=location.pathname;
 const app=P.startsWith('/admin')?'admin':P.startsWith('/bnc')?'bnc':'';
 if(!app||!('WebSocket' in window)||window.BNC_DEMO)return;
 const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
 let ws=null,wait=2000,tm=0,last='',bad='',pg=0;
 const S_=x=>String(x==null?'':x);
 function L(){const B=(window.__BKget&&window.__BKget())||[];let free=[];try{free=typeof apOpts==='function'?apOpts():[]}catch(e){}
  return {list:B.map(b=>({k:S_(b.plate).replace(/\s/g,''),p:S_(b.plate),u:S_(b.user),ph:S_(b.phone).replace(/\D/g,''),s:S_(b.start).slice(0,10),m:S_(b.model),y:S_(b.year)})).filter(x=>x.k),free}}
 function cred(){if(app==='admin'){const a=window.__ADMget&&window.__ADMget();return a&&window.ROLE==='admin'?{adm:a}:null}
  const n=ls('bnc_me'),p=ls('bnc_pin');return n&&p?{name:n,pin:p}:null}
 const later=ms=>{clearTimeout(tm);tm=setTimeout(open,ms)};
 function open(){if(ws||document.hidden)return;const c=cred();if(!c)return later(3000);
  const ck=JSON.stringify(c);if(ck===bad)return later(10000);   // 로그인 실패한 정보로는 다시 안 붙음 (잠금 방지)
  if(app==='admin'&&!L().list.length)return later(2000);
  try{ws=new WebSocket(H+'?app='+app)}catch(e){ws=null;return later(wait)}
  ws.onopen=()=>{const m={t:'auth',app,...c};if(app==='admin'){const x=L();m.list=x.list;m.free=x.free;last=JSON.stringify(x)}ws.send(JSON.stringify(m))};
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
   if(m.t==='err'&&/로그인/.test(m.err||'')){bad=ck;return}
   if(m.t!=='state')return;wait=2000;window.__HUBOK=true;
   if(app==='bnc'&&window.__rentHub){try{window.__rentHub(m.list)}catch(x){}}};
  ws.onclose=()=>{ws=null;window.__HUBOK=false;if(window.__rentHubOff)window.__rentHubOff();later(wait);wait=Math.min(wait*2,60000)};
  ws.onerror=()=>{}}
 // 관리자: 2초마다 바뀐 게 있으면 바로 올림 / 50초마다 연결 유지
 setInterval(()=>{if(!ws||ws.readyState!==1||document.hidden)return;
  if(app==='admin'){const x=L(),h=JSON.stringify(x);if(h!==last&&x.list.length){last=h;ws.send(JSON.stringify({t:'list',list:x.list,free:x.free,skipGas:true}))}}
  if(++pg>=25){pg=0;ws.send('{"t":"ping"}')}},2000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){wait=2000;later(300)}});
 later(app==='admin'?1500:800);
})();
