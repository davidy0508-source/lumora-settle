// 기사 정산조회 설치용 서비스워커: 네트워크 우선, 데이터(json)는 캐시하지 않음
const C='lumora-v12';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 if(!(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/mt.js'||u.pathname.startsWith('/icon-')))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});

// 푸시 알림: 내용 없는 알림이 오면 /push.json에서 내 것(또는 전체 공지) 중 아직 안 본 것을 띄움
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const c=await caches.open('lumora-me');let me={hs:[],grp:''},seen=[];
 try{me=await (await c.match('/__me')).json()}catch(x){} try{seen=await (await c.match('/__seen')).json()}catch(x){}
 let L=[];try{L=await (await fetch('https://api.github.com/repos/davidy0508-source/lumora-settle/contents/push.json?ref=main&t='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}})).json()}catch(x){try{L=await (await fetch('/push.json?t='+Date.now(),{cache:'no-store'})).json()}catch(y){}}
 L=L.filter(x=>!/^(a:|q:n)/.test(x.id));  // 관리자 전용 알림은 기사앱에서 안 보임
 const mine=L.filter(x=>!seen.includes(x.id)&&(x.to==='all'||(x.grp&&x.grp===me.grp)||(Array.isArray(x.to)&&x.to.some(h=>me.hs.includes(h)))));
 const save=async xs=>{let ib=[];try{ib=await (await c.match('/__inbox')).json()}catch(x){}const now=new Date().toISOString();for(const x of xs)if(!ib.some(y=>y.id===x.id))ib.push({id:x.id,title:x.title,body:x.body,at:now});await c.put('/__inbox',new Response(JSON.stringify(ib.slice(-40))));};
 const show=x=>self.registration.showNotification(x.title,{body:x.body,icon:'/icon-192.png',badge:'/icon-192.png',tag:''+x.id,data:'/index.html#noti='+encodeURIComponent(x.id)});
 if(!mine.length){const all=L.filter(x=>x.to==='all'||(x.grp&&x.grp===me.grp)||(Array.isArray(x.to)&&x.to.some(h=>me.hs.includes(h))));const last=all[all.length-1];if(last){await save([last]);return show(last);}return self.registration.showNotification('루모라 정산',{body:'새 안내가 있습니다. 눌러서 확인해 주세요.',icon:'/icon-192.png',data:'/index.html'});}
 await save(mine.slice(-3));
 for(const x of mine.slice(-3))await show(x);
 await c.put('/__seen',new Response(JSON.stringify(seen.concat(mine.map(x=>x.id)).slice(-200))));
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data||'/index.html',id=(u.split('#noti=')[1]||'');e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const w of L){const pth=new URL(w.url).pathname;if((pth==='/'||pth==='/index.html')&&'focus' in w){  /* 기사앱 창만 (수입·지출·커피 등 다른 앱 창 X) */w.postMessage({noti:decodeURIComponent(id)});return w.focus();}}return clients.openWindow(new URL(u,self.location.origin).href)}))});

// 폰·브라우저가 알림 등록을 새로 바꾸면(만료) 자동으로 다시 등록해서 서버에 알림 (2026-12-13)
self.addEventListener('pushsubscriptionchange',e=>e.waitUntil((async()=>{try{
 const X='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';const c=await caches.open('lumora-me');let me={hs:[],grp:''};try{me=Object.assign(me,await (await c.match('/__me')).json());}catch(x){}
 if(!me.hs||!me.hs.length)return;let key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
 if(!key){const k=(await (await fetch(X,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({act:'vapid'})})).json()).key;key=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4)),ch=>ch.charCodeAt(0));}
 const s=e.newSubscription||await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
 await fetch(X,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({act:'sub',sub:s.toJSON(),hs:me.hs,grp:me.grp})});
}catch(x){}})()));
