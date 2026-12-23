// 루모라 바이크노트(고객 정비 앱) 서비스워커: 네트워크 우선 + 답변·완료 알림
const C='bnc-m-v38';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/m/','/m/index.html','/m/bn-192.png','/m/manifest.webmanifest'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bnc-m-v')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 빠른 실행: 화면 파일은 저장본을 바로 보여주고 뒤에서 새 버전을 받아 둠(다음 실행에 반영). 배달 기록(kmd.json)만 네트워크 우선
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/m/'))return;
 const net=()=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r});
 if(u.pathname==='/m/kmd.json'||u.search){e.respondWith(net().catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:false}).then(h=>{const n=net().catch(()=>h);if(h){e.waitUntil(n.then(()=>{}).catch(()=>{}));return h}return n}))});
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const c=await caches.open('bnc-m-me');let me={hs:[]},seen=[];
 try{me=await (await c.match('/__me')).json()}catch(x){} try{seen=await (await c.match('/__seen')).json()}catch(x){}
 let L=[];try{L=await (await fetch('https://api.github.com/repos/davidy0508-source/lumora-settle/contents/push.json?ref=main&t='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}})).json()}catch(x){try{L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json()}catch(y){}}
 const mineAll=L.filter(x=>Array.isArray(x.to)&&x.to.some(h=>(me.hs||[]).includes(h)));
 const fresh=mineAll.filter(x=>!seen.includes(x.id));const show=x=>self.registration.showNotification(x.title,{body:x.body,icon:'/m/bn-192.png',badge:'/m/bn-192.png',tag:''+x.id,data:x.url||'/m/'});
 if(!fresh.length){const last=mineAll[mineAll.length-1];return last?show(last):self.registration.showNotification('바이크노트',{body:'새 알림이 있어요. 눌러서 확인해 주세요.',icon:'/m/bn-192.png',data:'/m/#req'})}
 for(const x of fresh.slice(-3))await show(x);
 await c.put('/__seen',new Response(JSON.stringify(seen.concat(fresh.map(x=>x.id)).slice(-200))));
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data||'/m/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){if(new URL(w.url).pathname.startsWith('/m/')&&'focus' in w){w.navigate(new URL(u,self.location.origin).href).catch(()=>{});return w.focus()}}return clients.openWindow(new URL(u,self.location.origin).href)}))});
