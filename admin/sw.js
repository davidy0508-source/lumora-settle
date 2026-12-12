// 정산 관리자 앱 설치용 서비스워커: 화면만 네트워크 우선 캐시(오프라인 시 마지막 화면), 데이터(json)는 캐시하지 않음
const C='lumora-admin-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/admin/','/admin/icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 if(!(u.pathname==='/admin/'||u.pathname==='/admin/index.html'||u.pathname.startsWith('/admin/icon-')))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});

// 대표 알림 (문의·쿠팡 로그인 풀림 등): /push.json 에서 대표 해시 항목 중 안 본 것 표시
const OWNER0=['3b4873ef7ef7e6bd'];
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const c=await caches.open('lumora-me');let seen=[],OWNER=OWNER0;try{seen=await (await c.match('/__seen_admin')).json()}catch(x){}try{OWNER=(await (await c.match('/__me_admin')).json()).hs||OWNER0}catch(x){}
 let L=[];try{L=await (await fetch('https://api.github.com/repos/davidy0508-source/lumora-settle/contents/push.json?ref=main&t='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}})).json()}catch(x){try{L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json()}catch(y){}}
 const mine=L.filter(x=>!seen.includes(x.id)&&Array.isArray(x.to)&&x.to.some(h=>OWNER.includes(h)));
 if(!mine.length)return self.registration.showNotification('루모라 관리자',{body:'새 알림이 있습니다.',icon:'/admin/icon-192.png',data:'/admin/'});
 for(const x of mine.slice(-3))await self.registration.showNotification(x.title,{body:x.body,icon:'/admin/icon-192.png',tag:'adm-'+x.id,data:'/admin/'});
 await c.put('/__seen_admin',new Response(JSON.stringify(seen.concat(mine.map(x=>x.id)).slice(-200))));
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){if(w.url.includes('/admin')&&'focus' in w)return w.focus()}return clients.openWindow('/admin/')}))});
