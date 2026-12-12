// 정산 관리자 앱 설치용 서비스워커: 화면만 네트워크 우선 캐시(오프라인 시 마지막 화면), 데이터(json)는 캐시하지 않음
const C='lumora-admin-v5';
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
 const save=async xs=>{let ib=[];try{ib=await (await c.match('/__inbox_admin')).json()}catch(x){}const now=new Date().toISOString();for(const x of xs)if(!ib.some(y=>y.id===x.id))ib.push({id:x.id,title:x.title,body:x.body,at:now});await c.put('/__inbox_admin',new Response(JSON.stringify(ib.slice(-40))));};
 const show=x=>self.registration.showNotification(x.title,{body:x.body,icon:'/admin/icon-192.png',badge:'/admin/icon-192.png',tag:'adm-'+x.id,data:'/admin/#noti='+encodeURIComponent(x.id)});
 if(!mine.length){const all=L.filter(x=>Array.isArray(x.to)&&x.to.some(h=>OWNER.includes(h)));const last=all[all.length-1];if(last){await save([last]);return show(last);}return self.registration.showNotification('루모라 관리자',{body:'새 알림이 있습니다.',icon:'/admin/icon-192.png',data:'/admin/'});}
 await save(mine.slice(-3));
 for(const x of mine.slice(-3))await show(x);
 await c.put('/__seen_admin',new Response(JSON.stringify(seen.concat(mine.map(x=>x.id)).slice(-200))));
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data||'/admin/',id=(u.split('#noti=')[1]||'');e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){if(w.url.includes('/admin')&&'focus' in w){w.postMessage({noti:decodeURIComponent(id)});return w.focus();}}return clients.openWindow(u)}))});
