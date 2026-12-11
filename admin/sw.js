// 정산 관리자 앱 설치용 서비스워커: 화면만 네트워크 우선 캐시(오프라인 시 마지막 화면), 데이터(json)는 캐시하지 않음
const C='lumora-admin-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/admin/','/admin/icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 if(!(u.pathname==='/admin/'||u.pathname==='/admin/index.html'||u.pathname.startsWith('/admin/icon-')))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
