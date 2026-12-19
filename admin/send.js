/* 기사 정보 링크 보내기 탭 (2026-12-19): 공용 링크 lumora.ai.kr/rr 을 휴대폰 문자 앱으로 보내기.
   모든 관리자 계정(대표·이민주·직원)이 사용. 누가 언제 보냈는지 서버에 남겨 다른 관리자도 봄(act risent/rimark).
   주민번호 등 제출 내용은 여기 안 보임(대표 전용 '원천징수' 탭). 문자는 휴대폰 문자 앱이 열리고 직접 '보내기'를 누름(자동 발송 없음). */
(()=>{if(window.__sdTab)return;window.__sdTab=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const LINK='https://lumora.ai.kr/rr';
const MSG=n=>`[루모라] ${n?n+' ':''}기사님, 정산·소득신고에 필요한 정보 입력 부탁드려요. 2분이면 돼요.\n${LINK}`;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=s=>String(s||'').replace(/\D/g,'');
const ph=p=>{p=D(p);return p.length===11?p.slice(0,3)+'-'+p.slice(3,7)+'-'+p.slice(7):p;};
const ft=x=>x?new Date(x).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const IOS=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document;
const smsUrl=(num,body)=>'sms:'+D(num)+(IOS?'&':'?')+'body='+encodeURIComponent(body);
let S=null,ERR='',flt='todo',all=false,busy=0;
document.head.insertAdjacentHTML('beforeend',`<style>
body.kmode #hint,body.kmode #app>.bar,body.kmode #cards,body.kmode #ext,body.kmode section.tw,body.kmode #det,body.kmode #qsec,body.kmode #qsend,body.kmode #segwd,body.kmode #vsec,body.kmode #asec,body.kmode #csec,body.kmode #ssec,body.kmode #jsec{display:none!important}
#ksec{display:none}body.kmode #ksec{display:block}
#ksec h2{font-size:17px;margin:4px 0 6px}#ksec .lk{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin:0 0 12px}
#ksec .lk .u{font-size:15px;font-weight:800;word-break:break-all}#ksec .lk .m{font-size:13px;color:var(--sub);white-space:pre-wrap;margin:6px 0 10px;line-height:1.5}
#ksec .bt{display:flex;gap:6px;flex-wrap:wrap}#ksec .bt a,#ksec .bt button{flex:1 1 auto;min-height:42px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink);display:flex;align-items:center;justify-content:center;text-decoration:none}
#ksec .bt .p{background:#1d4ed8;color:#fff;border-color:#1d4ed8}
#ksec .sf{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap;align-items:center}#ksec .sf button{height:34px;padding:0 14px;border:1px solid var(--line);border-radius:17px;background:var(--card);font:inherit;font-size:13px;font-weight:700;color:var(--sub);cursor:pointer}#ksec .sf button[aria-pressed=true]{background:#111827;color:#fff;border-color:#111827}
#ksec .sf label{font-size:13px;color:var(--sub);display:flex;gap:5px;align-items:center;margin-left:auto}
#ksec .ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:8px}
#ksec .it{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px 12px;display:flex;align-items:center;gap:10px}
#ksec .it.nx{border-color:#1d4ed8;box-shadow:0 0 0 2px #bfdbfe}
#ksec .it .a{flex:1;min-width:0}#ksec .it b{font-size:15px}#ksec .it .s{font-size:12px;color:var(--sub);margin-top:2px}
#ksec .it .s.g{color:#15803d;font-weight:700}#ksec .it .s.y{color:#a16207}
#ksec .it a.sm{flex:0 0 auto;height:40px;padding:0 14px;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;text-decoration:none}
#ksec .it a.sm.again{background:var(--card);color:#1d4ed8;border:1px solid #bfdbfe}
#ksec .mut2{font-size:13px;color:var(--sub);margin:10px 0 0;line-height:1.6}
</style>`);
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
const riders=()=>{try{return Array.isArray(R)?R:[];}catch(e){return [];}};
const lastWork=r=>{let m='';for(const x of (r.daily||[]))if(x.work&&x.work>m)m=x.work;for(const s of Object.values(r.settle||{}))for(const k of ['payday','end','to','week'])if(s&&s[k]&&String(s[k])>m)m=String(s[k]);return m;};
const recent=r=>{const m=lastWork(r);if(!m)return true;return (Date.now()-new Date(m.slice(0,10)).getTime())/864e5<=21;};
function rows(){const sub=new Map(),log=new Map();
  for(const x of (S&&S.sub)||[]){if(x.cp)sub.set(x.cp,x);if(x.real)sub.set(x.real,x);}
  for(const x of (S&&S.log)||[])if(x.ph)log.set(x.ph,x);  // 최신 기록이 뒤에 있어 덮어씀
  const out=[],seen=new Set();
  for(const r of riders()){const p=D((r.info||{}).phone);if(!all&&!recent(r))continue;const k=p||('n:'+r.name);if(seen.has(k))continue;seen.add(k);
    out.push({name:r.name,ids:(r.ids||[]).join(', '),phone:p,sub:p?sub.get(p):null,log:p?log.get(p):null});}
  return out;}
function count(rs){const n=rs.filter(x=>x.phone&&!x.sub).length;const b=document.getElementById('t-k');if(b)b.textContent='정보 링크';return n;}
function draw(){const el=document.getElementById('ksec');if(!el)return;
  const rs=rows(),todo=rs.filter(x=>x.phone&&!x.sub),done=rs.filter(x=>x.sub),nop=rs.filter(x=>!x.phone);count(rs);
  const V=flt==='todo'?todo:flt==='done'?done:flt==='nop'?nop:rs;const nx=todo.find(x=>!x.log);
  el.innerHTML=`<h2>기사 정보 링크 보내기</h2>
  <div class="lk"><div class="u">${LINK}</div><div class="m">${E(MSG(''))}</div>
   <div class="bt"><a class="p" href="${E(smsUrl('',MSG('')))}" id="kall">문자 앱 열기 (받는 사람 직접 고르기)</a><button type="button" id="kcp">문구 복사</button></div></div>
  ${ERR?`<p class="mut2">${E(ERR)} <button class="btn" type="button" id="krl">다시 불러오기</button></p>`:''}
  <div class="sf">${[['todo','안 낸 기사',todo.length],['done','낸 기사',done.length],['nop','번호 없음',nop.length],['all','전체',rs.length]].map(([k,t,n])=>`<button type="button" data-f="${k}" aria-pressed="${flt===k}">${t} ${n}</button>`).join('')}
   <label><input type="checkbox" id="kall2" ${all?'checked':''}>3주 넘게 안 탄 기사도</label></div>
  ${flt==='todo'&&todo.length?`<p class="mut2" style="margin:0 0 8px">한 명씩 '문자 보내기' → 문자 앱에서 보내기 → 돌아오면 다음 사람이 파랗게 표시돼요.</p>`:''}
  <div class="ls">${V.map(x=>{const st=x.sub?`<div class="s g">✅ 제출함 · ${ft(x.sub.t)}${x.sub.st==='확인 완료'?' · 확인 완료':''}</div>`:x.log?`<div class="s y">보냄 · ${E(x.log.by)} ${ft(x.log.t)}</div>`:x.phone?'<div class="s">아직 안 보냄</div>':'<div class="s">휴대폰 번호 없음 → 위 \'문자 앱 열기\'로 직접 보내기</div>';
    return `<div class="it ${nx&&x===nx?'nx':''}"><div class="a"><b>${E(x.name)}</b> <span class="mut" style="font-size:12px">${E(ph(x.phone))}</span>${st}</div>
    ${x.phone&&!x.sub?`<a class="sm ${x.log?'again':''}" href="${E(smsUrl(x.phone,MSG(x.name)))}" data-ph="${E(x.phone)}" data-nm="${E(x.name)}">${x.log?'다시 보내기':'문자 보내기'}</a>`:''}</div>`;}).join('')||'<p class="mut2">해당 기사가 없어요.</p>'}</div>
  <p class="mut2">문자는 대표님·관리자 휴대폰 문자 앱에서 나가요(요금은 휴대폰 요금제대로). 누가 보냈는지는 모든 관리자에게 같이 보여요.</p>`;
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw();});
  el.querySelector('#kall2').onchange=e=>{all=e.target.checked;draw();};
  const rl=el.querySelector('#krl');if(rl)rl.onclick=load;
  el.querySelector('#kcp').onclick=async e=>{try{await navigator.clipboard.writeText(MSG(''));e.target.textContent='복사됐어요';}catch(x){prompt('복사해 주세요',MSG(''));}};
  el.querySelectorAll('a.sm').forEach(a=>a.addEventListener('click',()=>{const p=a.dataset.ph,n=a.dataset.nm;
    S.log=(S.log||[]).concat([{ph:p,name:n,by:'나',t:new Date().toISOString()}]);setTimeout(draw,400);
    api({act:'rimark',name:n,phone:p}).then(j=>{if(j&&j.ok){const L=S.log;L[L.length-1].by=j.by;}}).catch(()=>{});}));
}
async function load(){try{const j=await api({act:'risent'});if(j&&j.ok){S=j;ERR='';}else{S=S||{sub:[],log:[]};ERR=(j&&j.err)||'제출 기록을 불러오지 못했어요';}}catch(e){S=S||{sub:[],log:[]};ERR='제출 기록을 불러오지 못했어요';}draw();}
function mount(){const tb=document.querySelector('.tabs');if(!tb||document.getElementById('t-k'))return false;
  tb.insertAdjacentHTML('beforeend','<button type="button" role="tab" id="t-k" aria-selected="false" style="flex:0 0 auto">정보 링크</button>');
  (document.getElementById('qsec')||tb).insertAdjacentHTML('afterend','<section id="ksec"></section>');
  const off=()=>{document.body.classList.remove('kmode');const a=document.getElementById('t-k');if(a)a.setAttribute('aria-selected','false');};
  const hook=()=>{for(const b of tb.querySelectorAll('[role=tab]'))if(b.id!=='t-k'&&!b.__km){b.__km=1;b.addEventListener('click',off);}};hook();
  new MutationObserver(hook).observe(tb,{childList:true});
  document.getElementById('t-k').addEventListener('click',()=>{document.body.classList.remove('qmode','amode','cmode','vmode','smode','jmode');document.body.classList.add('kmode');
    for(const b of tb.querySelectorAll('[role=tab]'))b.setAttribute('aria-selected',b.id==='t-k');S=S||{sub:[],log:[]};draw();load();window.scrollTo(0,0);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.body.classList.contains('kmode'))load();});
  return true;}
const iv=setInterval(()=>{if(window.ROLE&&window.QADM&&document.getElementById('t-q')&&mount())clearInterval(iv);},600);
})();
