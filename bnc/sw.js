// 설치용 최소 서비스워커: 항상 네트워크 우선(최신 데이터), 오프라인이면 캐시된 화면
const C='bnc-v21';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok&&!u.pathname.endsWith('data.json')){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});

// 손님 요청 알림 (2026-12-16): push.json 중 grp 'bnc' 항목만
self.addEventListener('push',e=>e.waitUntil((async()=>{const c=await caches.open('bnc-me');let seen=[];try{seen=await (await c.match('/__seen')).json()}catch(x){}
 let L=[];try{L=await (await fetch('https://api.github.com/repos/davidy0508-source/lumora-settle/contents/push.json?ref=main&t='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}})).json()}catch(x){try{L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json()}catch(y){}}
 const all=L.filter(x=>x.grp==='bnc'),fresh=all.filter(x=>!seen.includes(x.id));const show=x=>self.registration.showNotification(x.title,{body:x.body,icon:'/bnc/icon-192.png',badge:'/bnc/icon-192.png',tag:''+x.id,data:'/bnc/#cust'});
 if(!fresh.length){const l=all[all.length-1];return l?show(l):self.registration.showNotification('비앤씨 정비관리',{body:'새 손님 요청이 있어요',icon:'/bnc/icon-192.png',data:'/bnc/#cust'})}
 for(const x of fresh.slice(-3))await show(x);await c.put('/__seen',new Response(JSON.stringify(seen.concat(fresh.map(x=>x.id)).slice(-200))));})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){if(new URL(w.url).pathname.startsWith('/bnc/')&&'focus' in w){w.navigate('/bnc/#cust').catch(()=>{});return w.focus()}}return clients.openWindow('/bnc/#cust')}))});
