// 기사 정산조회 설치용 서비스워커: 네트워크 우선, 데이터(json)는 캐시하지 않음
const C='lumora-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 if(!(u.pathname==='/'||u.pathname==='/index.html'||u.pathname.startsWith('/icon-')))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});

// 푸시 알림: 내용 없는 알림이 오면 /push.json에서 내 것(또는 전체 공지) 중 아직 안 본 것을 띄움
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const c=await caches.open('lumora-me');let me={hs:[],grp:''},seen=[];
 try{me=await (await c.match('/__me')).json()}catch(x){} try{seen=await (await c.match('/__seen')).json()}catch(x){}
 let L=[];try{L=await (await fetch('https://api.github.com/repos/davidy0508-source/lumora-settle/contents/push.json?ref=main&t='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}})).json()}catch(x){try{L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json()}catch(y){}}
 const mine=L.filter(x=>!seen.includes(x.id)&&(x.to==='all'||(x.grp&&x.grp===me.grp)||(Array.isArray(x.to)&&x.to.some(h=>me.hs.includes(h)))));
 if(!mine.length)return self.registration.showNotification('루모라 정산',{body:'새 안내가 있습니다. 눌러서 확인해 주세요.',icon:'/icon-192.png',data:'/index.html'});
 for(const x of mine.slice(-3))await self.registration.showNotification(x.title,{body:x.body,icon:'/icon-192.png',badge:'/icon-192.png',tag:x.id,data:'/index.html'});
 await c.put('/__seen',new Response(JSON.stringify(seen.concat(mine.map(x=>x.id)).slice(-200))));
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){if('focus' in w)return w.focus()}return clients.openWindow('/index.html')}))});
