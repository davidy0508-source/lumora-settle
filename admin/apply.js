/* 기사 지원 탭 (2026-12-17): lumora.ai.kr/apply 지원서 목록 — 대표·이민주 둘 다 보고 전화·상태 처리(누가 언제 했는지 기록).
   서버: 저장창구 act aplist / apset (시트 '지원' 탭). 새 지원 알림은 서버가 대표·이민주 관리자 앱으로 보냄. */
(()=>{if(window.__apTab)return;window.__apTab=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ft=x=>x?new Date(x).toLocaleString('ko-KR',{month:'numeric',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit'}):'';
const ph=p=>{p=String(p||'').replace(/\D/g,'');return p.length===11?p.slice(0,3)+'-'+p.slice(3,7)+'-'+p.slice(7):p.length===10?p.slice(0,3)+'-'+p.slice(3,6)+'-'+p.slice(6):p;};
const ST=['새 지원','연락 완료','보류','채용','안 맞음'],CLS={'새 지원':'n','연락 완료':'d','보류':'h','채용':'g','안 맞음':'x'};
let L=null,ERR='',flt='open',busy=0,VER='';
document.head.insertAdjacentHTML('beforeend',`<style>
body.smode #hint,body.smode #app>.bar,body.smode #cards,body.smode #ext,body.smode section.tw,body.smode #det,body.smode #qsec,body.smode #qsend,body.smode #segwd,body.smode #vsec,body.smode #asec,body.smode #csec{display:none!important}
#ssec{display:none}body.smode #ssec{display:block}
#ssec .sh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 10px}#ssec .sh h2{font-size:17px;margin:0}
#ssec .sf{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}#ssec .sf button{height:34px;padding:0 14px;border:1px solid var(--line);border-radius:17px;background:var(--card);font:inherit;font-size:13px;font-weight:700;color:var(--sub);cursor:pointer}#ssec .sf button[aria-pressed=true]{background:#111827;color:#fff;border-color:#111827}
#ssec .lks{display:grid;gap:8px;margin:4px 0 14px}#ssec .lk{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:var(--card)}#ssec .lt{flex:1;min-width:0}#ssec .lt small{display:block;font-size:12px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ssec .lt b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ssec .lk .btn{flex:0 0 auto;text-decoration:none;display:inline-flex;align-items:center}#ssec .lk .dk{background:#2563eb;color:#fff;border-color:#2563eb}#ssec .lk .btn{padding:0 10px}
#ssec .sl{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:10px}
#ssec .sc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
#ssec .sc.n{border-color:#fca5a5;box-shadow:0 0 0 1px #fecaca inset}
#ssec .st{display:flex;align-items:center;gap:6px;flex-wrap:wrap}#ssec .st b{font-size:17px}
#ssec .pl{font-size:11.5px;font-weight:800;border-radius:6px;padding:2px 7px;background:#f3f4f6;color:#4b5563}
#ssec .pl.n{background:#fee2e2;color:#dc2626}#ssec .pl.d{background:#dbeafe;color:#1d4ed8}#ssec .pl.h{background:#fef9c3;color:#a16207}#ssec .pl.g{background:#dcfce7;color:#15803d}#ssec .pl.x{background:#f3f4f6;color:#6b7280}
#ssec .tm{margin-left:auto;font-size:12px;color:var(--sub)}
#ssec .in{display:flex;flex-wrap:wrap;gap:4px 6px;margin:8px 0 0}#ssec .in span{font-size:12.5px;background:var(--soft);border-radius:6px;padding:3px 8px}
#ssec .mm{margin:8px 0 0;font-size:14px;line-height:1.5;white-space:pre-wrap;background:#f8fafc;border-radius:8px;padding:8px 10px}
#ssec .by{font-size:12px;color:var(--sub);margin:8px 0 0}
#ssec .ac{display:flex;gap:6px;margin:10px 0 0}#ssec .ac a,#ssec .ac button{flex:1;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font:inherit;font-size:14px;font-weight:800;text-decoration:none;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink)}
#ssec .ac a.call{flex:1.6;white-space:nowrap;background:#111827;color:#fff;border-color:#111827}#ssec .ac button.ok{background:#1d4ed8;color:#fff;border-color:#1d4ed8}
#ssec .ac button[data-op]{flex:0 0 48px}
#ssec .sl{grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))}
#ssec .more{display:none;margin:8px 0 0;gap:6px;flex-wrap:wrap}#ssec .sc.op .more{display:flex}
#ssec .more button{height:34px;padding:0 12px;border-radius:9px;border:1px solid var(--line);background:var(--card);font:inherit;font-size:13px;font-weight:700;cursor:pointer}
#ssec .more textarea{width:100%;min-height:56px;border:1px solid var(--line);border-radius:9px;padding:8px;font:inherit;font-size:14px}
#ssec .nt{font-size:13px;color:#92400e;background:#fffbeb;border-radius:8px;padding:6px 9px;margin:8px 0 0}
</style>`);
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
function count(){const n=(L||[]).filter(x=>x.st==='새 지원').length+(+window.__nrWait||0);const b=document.getElementById('t-s');if(b)b.textContent=n?`지원 ${n}`:'지원';
  window.__mbadge=Object.assign(window.__mbadge||{},{'t-s':n});if(window.__mobPaint)window.__mobPaint();}
function draw(){const el=document.getElementById('ssec');if(!el)return;
  if(ERR){el.innerHTML='<p class="mut">'+E(ERR)+' <button class="btn" type="button" id="srl">다시 불러오기</button></p>';const b=document.getElementById('srl');if(b)b.onclick=load;return;}
  if(L===null){el.innerHTML='<p class="mut">불러오는 중…</p>';return;}
  const c={open:0,all:L.length};ST.forEach(s=>c[s]=0);L.forEach(x=>{c[x.st]=(c[x.st]||0)+1;if(x.st==='새 지원'||x.st==='보류')c.open++;});
  const V=flt==='all'?L:flt==='open'?L.filter(x=>x.st==='새 지원'||x.st==='보류'):L.filter(x=>x.st===flt);
  el.innerHTML=`<div class="sh"><h2>기사 지원</h2><button class="btn" type="button" id="srl">새로고침</button></div>
  <div class="lks"><div class="lk"><div class="lt"><small>기사 지원 양식 링크</small><b>lumora.ai.kr/apply</b></div><a class="btn" href="https://lumora.ai.kr/apply" target="_blank" rel="noopener">열기</a><button class="btn dk" type="button" data-lk="https://lumora.ai.kr/apply">링크 복사</button></div><div class="lk"><div class="lt"><small>근무 등록 (주민번호·계좌)</small><b>lumora.ai.kr/rr</b></div><a class="btn" href="https://lumora.ai.kr/rr" target="_blank" rel="noopener">열기</a><button class="btn dk" type="button" data-lk="https://lumora.ai.kr/rr">링크 복사</button></div></div>
  <div class="sf">${[['open','처리할 것',c.open],['새 지원','새 지원',c['새 지원']],['연락 완료','연락 완료',c['연락 완료']],['채용','채용',c['채용']],['all','전체',c.all]].map(([k,t,n])=>`<button type="button" data-f="${k}" aria-pressed="${flt===k}">${t} ${n}</button>`).join('')}</div>
  <div class="sl">${V.map(x=>`<div class="sc ${x.st==='새 지원'?'n':''}" data-no="${x.no}">
   <div class="st"><b>${E(x.name)}</b>${x.br?`<span class="pl" style="background:#eef3ff;color:#1d4ed8">${E(x.br)}</span>`:''}<span class="pl ${CLS[x.st]||''}">${E(x.st)}</span><span class="tm">${ft(x.t)}</span></div>
   <div class="in">${[x.exp&&'경험 '+x.exp,x.bike&&'오토바이 '+x.bike,x.pay&&x.pay,x.time&&'연락 '+x.time,x.src&&'유입 '+x.src].filter(Boolean).map(t=>`<span>${E(t)}</span>`).join('')}</div>
   ${x.memo?`<div class="mm">${E(x.memo)}</div>`:''}
   ${x.note?`<div class="nt">📝 ${E(x.note)}</div>`:''}
   ${x.by?`<div class="by">${E(x.st)} · ${E(x.by)} · ${ft(x.at)}</div>`:''}
   <div class="ac"><a class="call" href="tel:${E(String(x.phone).replace(/\D/g,''))}">📞 ${E(ph(x.phone))}</a>${x.st==='새 지원'?`<button type="button" class="ok" data-s="연락 완료">연락 완료</button>`:''}<button type="button" data-op>⋯</button></div>
   <div class="more">${ST.filter(s=>s!==x.st).map(s=>`<button type="button" data-s="${s}">${s}</button>`).join('')}<textarea placeholder="관리 메모 (통화 내용 등)" data-nt>${E(x.note)}</textarea><button type="button" data-sv>메모 저장</button></div>
  </div>`).join('')||'<p class="mut">해당 지원서가 없어요.</p>'}</div>`;
  el.querySelector('#srl').onclick=load;el.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const u=b.dataset.lk,ok=()=>{const t=b.textContent;b.textContent='복사됨 ✓';setTimeout(()=>b.textContent=t,1500);};const fb=()=>{const a=document.createElement('textarea');a.value=u;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok();}catch(e){prompt('복사해서 쓰세요',u);}a.remove();};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,fb);else fb();});
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw();});
  el.querySelectorAll('.sc').forEach(card=>{const no=+card.dataset.no,x=L.find(y=>y.no===no);
    card.querySelector('[data-op]').onclick=()=>card.classList.toggle('op');
    card.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>set(x,b.dataset.s,null,b));
    card.querySelector('[data-sv]').onclick=e=>set(x,x.st,card.querySelector('[data-nt]').value,e.target);});
}
async function set(x,st,note,btn){if(busy)return;busy=1;const t=btn.textContent;btn.disabled=true;btn.textContent='저장 중…';
  try{const o={act:'apset',no:x.no,st};if(note!=null)o.note=note;const j=await api(o);
    if(!j.ok)throw new Error(j.err||'저장하지 못했어요');x.st=st;x.by=j.by;x.at=j.at;if(note!=null)x.note=note;}
  catch(e){alert(e.message||'연결이 불안정해요. 다시 시도해 주세요');btn.disabled=false;btn.textContent=t;busy=0;return;}
  busy=0;count();draw();}
/* 12/24 대표 "연락완료 누르면 바로 전부 반영": 10초마다 서버 변경 번호(apver)만 보고, 바뀌면 지원 목록·신규 등록 카드 다시 받음. 메모 쓰는 중이면 닫을 때까지 기다림 */
let ck=0;async function chk(){if(document.hidden||busy||ck)return;ck=1;try{const j=await api({act:'apver',v:VER});if(j&&j.ok&&String(j.v)!==VER){const el=document.getElementById('ssec'),a=document.activeElement;if(!(el&&(el.querySelector('.sc.op')||(a&&el.contains(a)&&a.tagName==='TEXTAREA')))){try{window.dispatchEvent(new Event('lm:apv'));}catch(e){}if(j.list){take(j);count();draw();}else{VER=String(j.v);await load();}}}}catch(e){}ck=0;}  /* 12/24 대표 "아주빠르게": 3초마다, 바뀌었으면 목록까지 한 번에 받음 */
window.__apCount=()=>count();
function take(j){if(j.v)VER=String(j.v);L=j.list.map(x=>{const m=String(x.memo||'').match(/^지원 지점: (.+)(\n|$)/);if(m){x.br=m[1];x.memo=x.memo.slice(m[0].length);}return x;});ERR='';}
async function load(){try{const j=await api({act:'aplist'});if(j&&j.ok)take(j);else ERR=(j&&j.err)||'불러오지 못했어요';}catch(e){ERR='불러오지 못했어요';}count();draw();}
function mount(){const tb=document.querySelector('.tabs');if(!tb||document.getElementById('t-s'))return false;
  tb.insertAdjacentHTML('beforeend','<button type="button" role="tab" id="t-s" aria-selected="false" style="flex:0 0 auto">지원</button>');
  (document.getElementById('qsec')||tb).insertAdjacentHTML('afterend','<section id="ssec"></section>');
  const put=()=>{const q=document.getElementById('t-q'),b=document.getElementById('t-s');if(q&&b&&q.nextSibling!==b)q.after(b);};
  const o=window.tabOrd;if(typeof o==='function')window.tabOrd=()=>{o();put();};[900,2100,5100,7000].forEach(t=>setTimeout(put,t));put();
  for(const b of tb.querySelectorAll('[role=tab]'))if(b.id!=='t-s'&&(b.__sm=1))b.addEventListener('click',()=>{document.body.classList.remove('smode');const a=document.getElementById('t-s');if(a)a.setAttribute('aria-selected','false');});
  new MutationObserver(()=>{for(const b of tb.querySelectorAll('[role=tab]'))if(b.id!=='t-s'&&!b.__sm){b.__sm=1;b.addEventListener('click',()=>{document.body.classList.remove('smode');const a=document.getElementById('t-s');if(a)a.setAttribute('aria-selected','false');});}}).observe(tb,{childList:true});
  document.getElementById('t-s').addEventListener('click',()=>{document.body.classList.remove('qmode','amode','cmode','vmode');document.body.classList.add('smode');for(const b of tb.querySelectorAll('[role=tab]'))b.setAttribute('aria-selected',b.id==='t-s');draw();load();window.scrollTo(0,0);});
  return true;}
const iv=setInterval(()=>{if(window.ROLE&&window.QADM&&document.getElementById('t-q')){if(mount()){clearInterval(iv);load();setInterval(chk,3000);/* 12/24 1초 안 반영: 서버가 변경 번호를 Firebase(apv)에 올리면 바로 알림 받음, 3초 확인은 예비 */try{let f=1,pd=0;const es=new EventSource('https://lumora-rider-default-rtdb.asia-southeast1.firebasedatabase.app/apv.json');es.addEventListener('put',()=>{if(f){f=0;return;}if(ck){if(!pd){pd=1;setTimeout(()=>{pd=0;chk();},600);}}else chk();});}catch(e){}document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk();});addEventListener('focus',chk);/* 12/24 중앙 서버 'sig/ap' 신호 받으면 바로 확인 */addEventListener('hubfile',e=>{if(e.detail&&e.detail.p==='sig/ap')chk();});}}},40);
})();
