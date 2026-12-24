// 루모라 브리핑: 껍데기는 저장본 먼저(바로 열림) + 뒤에서 새것 받기. 암호화 데이터는 페이지가 직접 관리
const C='news-v6',SHELL=['/news/','/news/manifest.webmanifest','/news/icon-192.png','/news/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^news-v/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const p=u.pathname==='/news/index.html'?'/news/':u.pathname;if(!SHELL.includes(p))return;
  const n=fetch(p,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();return caches.open(C).then(c=>c.put(p,cp)).then(()=>r)}return r});
  e.waitUntil(n.catch(()=>{}));
  e.respondWith(caches.match(p,{cacheName:C}).then(r=>r||n));});
