// 루모라 공부 앱: 화면 파일은 인터넷 우선, 끊기면 저장본. 기록(data.enc.json)은 저장하지 않음
const C='study-v19',SHELL=['/study/','/study/manifest.webmanifest','/study/icon-192.png','/study/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('study-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/study/')||u.pathname.endsWith('data.enc.json'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request.url.split('?')[0],cp));}return r;})
    .catch(()=>caches.match(e.request.url.split('?')[0]).then(r=>r||caches.match('/study/'))));});
