// 루모라 브리핑: 화면·암호화 데이터는 인터넷 우선, 끊기면 저장본(내용은 암호화 상태로만 저장)
const C='news-v1',SHELL=['/news/','/news/manifest.webmanifest','/news/icon-192.png','/news/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('news-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/news/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(u.origin+u.pathname,cp));}return r;})
    .catch(()=>caches.match(u.origin+u.pathname).then(r=>r||caches.match('/news/'))));});
