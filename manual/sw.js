// 정비 매뉴얼 서비스워커: 저장본 먼저 보여 주고 뒤에서 새로 받기
const C='lm-manual-v12';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/manual/','/manual/pcx21.json?v=2','/manual/pcx18.json?v=2','/manual/forza750.json?v=2','/manual/supercub.json?v=2','/manual/nmax21.json?v=2','/manual/xmax300.json?v=2','/manual/forza350.json?v=2','/manual/adv350.json?v=2'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lm-manual-v')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/manual/'))return;
 const net=()=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r});
 e.respondWith(caches.match(e.request).then(h=>{const n=net().catch(()=>h);if(h){e.waitUntil(n.then(()=>{}).catch(()=>{}));return h}return n}))});
