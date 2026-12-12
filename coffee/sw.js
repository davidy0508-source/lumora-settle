// 기사 커피 앱: 화면 파일은 인터넷 우선, 끊기면 저장본. 데이터(저장창구)는 저장하지 않음
const C='coffee-v1',SHELL=['/coffee/','/coffee/manifest.webmanifest','/coffee/icon-192.png','/coffee/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/coffee/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request.url.split('?')[0],cp));}return r;})
    .catch(()=>caches.match(e.request.url.split('?')[0]).then(r=>r||caches.match('/coffee/'))));});
