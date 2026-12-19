// 기사 커피 앱: 화면 파일은 인터넷 우선, 끊기면 저장본. 데이터(저장창구)는 저장하지 않음
const C='coffee-v10',SHELL=['/coffee/','/coffee/manifest.webmanifest','/coffee/icon-192.png','/coffee/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
/* 인터넷 우선, 단 1.5초 넘게 걸리면 저장본으로 먼저 열고 뒤에서 새로 받아 둠 (2026-12-18) */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/coffee/'))return;
  const key=e.request.url.split('?')[0];
  const net=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp));}return r;});
  e.respondWith(new Promise(res=>{let done=false;const fin=r=>{if(!done&&r){done=true;res(r);}};
    net.then(fin,()=>caches.match(key).then(r=>r||caches.match('/coffee/')).then(r=>fin(r||Response.error())));
    setTimeout(()=>{if(!done)caches.match(key).then(r=>{if(r)fin(r);});},1500);}));});
// 답변 알림: 내용 없는 푸시 → lumora.ai.kr/push.json 에서 매장 몫(c0ffee5b0c0ffee1)만 골라 표시
self.addEventListener('push',e=>{e.waitUntil((async()=>{let t='☕ 루모라 답변 도착',b='관리자 문의에 답변이 등록됐습니다.';
  try{const L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json();
    const x=(L||[]).filter(i=>Array.isArray(i.to)&&i.to.includes('c0ffee5b0c0ffee1')).pop();if(x){t=x.title||t;b=x.body||b;}}catch(err){}
  await self.registration.showNotification(t,{body:b,icon:'/coffee/icon-192.png',badge:'/coffee/icon-192.png',tag:'coffee-chat',renotify:true,data:{url:'/coffee/#chat'}});})());});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const u=(e.notification.data&&e.notification.data.url)||'/coffee/';
  const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){if(c.url.includes('/coffee/')){await c.focus();c.postMessage({chat:1});return;}}await self.clients.openWindow(u);})());});
