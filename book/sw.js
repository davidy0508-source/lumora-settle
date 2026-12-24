// 독서기록 앱: 화면은 저장본으로 바로 열고(빠른 시작), 뒤에서 새 버전을 받아 다음에 반영
const C='readlog-v21';
const SHELL=['/book/','/book/manifest.webmanifest','/book/icon-192.png','/book/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('readlog'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // 로그인·기록 저장(Supabase), 책 검색(카카오)은 항상 네트워크
  if(u.hostname.endsWith('supabase.co')||u.hostname==='dapi.kakao.com')return;
  // 버전이 고정된 라이브러리·글꼴만 저장
  const lib=u.hostname==='cdn.jsdelivr.net'&&/@\d|@v\d/.test(u.pathname)&&!/tesseract|traineddata/.test(u.pathname);
  const shell=u.origin===location.origin&&u.pathname.startsWith('/book/');
  if(!lib&&!shell)return;
  const key=shell&&(u.pathname==='/book/'||u.pathname==='/book/index.html')?'/book/':r;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(key);
    if(hit&&lib)return hit;
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone());return res}).catch(()=>hit);
    if(hit){e.waitUntil(net);return hit}
    return net;
  }));
});
