/* 보낸 문자 기록 — '루모라 문자' 앱(smsq)으로 대표 번호에서 나간 문자 목록·전문 보기 (2026-12-19 대표 요청: 알림 누르면 내용이 보이게)
   - 렌탈 탭 위쪽 줄(할 일·계약서·입금·차량) 끝에 '💬 문자' 버튼 → 전체 화면 목록
   - '💬 문자 보냄' 알림(id a:sms<번호>_…)을 누르면 이 화면이 열리고 그 문자가 펼쳐짐 (window.__smsOpen)
   - 대표 계정만 (서버 smslist 도 대표만) */
(()=>{if(window.__smsLog)return;window.__smsLog=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const BOSS=()=>window.ROLE==='admin'&&!window.STAFF;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 시트 시간대가 미국 서부로 잡혀 있어 서버가 돌려주는 시각이 17시간 밀려 보임 → 그 시간대로 읽으면 실제 한국 시각과 같음
const tm=s=>{if(!s)return '';const d=new Date(s);if(isNaN(d))return String(s);const iso=/^\d{4}-\d\d-\d\dT/.test(String(s));
  const o={month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:iso?'Asia/Seoul':'America/Los_Angeles'};return d.toLocaleString('ko-KR',o).replace(/\.\s?/g,'/').replace(/\/\s*(\d\d:)/,' $1').replace(/\/$/,'');};
let L=null,ERR='',flt='all',openNo=null,busy=false;
document.head.insertAdjacentHTML('beforeend',`<style>
#smsv{position:fixed;inset:0;z-index:9000;background:var(--bg,#f6f7f9);display:flex;flex-direction:column}
#smsv .hd{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--card,#fff);border-bottom:1px solid var(--line,#e5e7eb)}
#smsv .hd b{flex:1;font-size:17px}#smsv .hd button{height:36px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#e5e7eb);background:var(--card,#fff);font:inherit;font-size:14px;font-weight:700;cursor:pointer}
#smsv .fl{display:flex;gap:6px;padding:10px 14px 4px;flex-wrap:wrap}
#smsv .fl button{height:32px;padding:0 13px;border-radius:16px;border:1px solid var(--line,#e5e7eb);background:var(--card,#fff);font:inherit;font-size:13px;font-weight:700;color:var(--sub,#6b7280);cursor:pointer}
#smsv .fl button[aria-pressed=true]{background:#111827;color:#fff;border-color:#111827}
#smsv .bd{flex:1;overflow:auto;padding:8px 14px 24px}
#smsv .ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(360px,100%),1fr));gap:8px;align-items:start}
#smsv .it{background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:12px 13px;cursor:pointer}
#smsv .it.on{border-color:#1d4ed8;box-shadow:0 0 0 2px #bfdbfe}
#smsv .r1{display:flex;align-items:center;gap:6px}#smsv .r1 b{font-size:15px}#smsv .r1 .ph{font-size:12px;color:var(--sub,#6b7280)}
#smsv .st{margin-left:auto;font-size:12px;font-weight:800;padding:3px 8px;border-radius:8px;white-space:nowrap}
#smsv .st.ok{background:#dcfce7;color:#15803d}#smsv .st.wait{background:#fef9c3;color:#a16207}#smsv .st.bad{background:#fee2e2;color:#b91c1c}
#smsv .r2{font-size:12px;color:var(--sub,#6b7280);margin-top:3px}
#smsv .pv{font-size:14px;margin-top:7px;color:var(--ink,#111827);white-space:pre-wrap;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#smsv .it.on .pv{-webkit-line-clamp:unset;display:block;background:#f8fafc;border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:10px 11px}
#smsv .ac{display:none;gap:6px;margin-top:8px}#smsv .it.on .ac{display:flex}
#smsv .ac button{flex:1;height:38px;border-radius:10px;border:1px solid var(--line,#e5e7eb);background:var(--card,#fff);font:inherit;font-size:14px;font-weight:800;cursor:pointer}
#smsv .mut{font-size:13px;color:var(--sub,#6b7280);padding:20px 4px;text-align:center}
.smsbar{display:flex;align-items:center;gap:8px;width:100%;margin:0 0 10px;padding:11px 14px;border-radius:12px;border:1px solid #bfdbfe;background:#eef3ff;font:inherit;cursor:pointer;text-align:left}.smsbar b{font-size:14px;color:#111827}.smsbar i{flex:1;font-style:normal;font-size:13px;color:#1d4ed8;font-weight:700}.smsbar i.bad{color:#b91c1c}.smsbar span{font-size:13px;color:#6b7280;white-space:nowrap}
</style>`);
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
async function load(){if(busy)return;busy=true;ERR='';try{const j=await api({act:'smslist'});if(j&&j.ok){L=(j.list||[]).slice().sort((a,b)=>(+b.no||0)-(+a.no||0));}else ERR=(j&&j.err)||'불러오지 못했어요';}catch(e){ERR='불러오지 못했어요 (인터넷 확인)';}busy=false;draw();}
const cls=s=>/보냄/.test(s)?'ok':/실패/.test(s)?'bad':'wait';
function draw(){const v=document.getElementById('smsv');if(!v)return;const bd=v.querySelector('.bd');
  const all=L||[];const cnt=k=>k==='all'?all.length:all.filter(x=>cls(x.st)===k).length;
  v.querySelector('.fl').innerHTML=[['all','전체'],['ok','보냄'],['wait','대기'],['bad','실패']].map(([k,t])=>`<button type="button" data-sf="${k}" aria-pressed="${flt===k}">${t} ${L?cnt(k):''}</button>`).join('');
  if(!L){bd.innerHTML=`<p class="mut">${ERR?E(ERR):'불러오는 중…'}</p>`;return;}
  const V=flt==='all'?all:all.filter(x=>cls(x.st)===flt);
  bd.innerHTML=(ERR?`<p class="mut">${E(ERR)}</p>`:'')+(V.length?`<div class="ls">${V.map(x=>`<div class="it ${String(openNo)===String(x.no)?'on':''}" data-no="${E(x.no)}">
    <div class="r1"><b>${E(x.name||'')}</b><span class="ph">${E(x.to||'')}</span><span class="st ${cls(x.st)}">${E(x.st||'')}</span></div>
    <div class="r2">#${E(x.no)} · 올림 ${E(tm(x.t))}${x.done?` · 처리 ${E(tm(x.done))}`:''}${x.by?` · ${E(x.by)}`:''}${x.res&&cls(x.st)==='bad'?` · ${E(x.res)}`:''}</div>
    <div class="pv">${E(x.text||'')}</div>
    <div class="ac"><button type="button" data-cp="${E(x.no)}">전문 복사</button></div></div>`).join('')}</div>`:'<p class="mut">보낸 문자가 없어요.</p>');
  const on=bd.querySelector('.it.on');if(on&&v.__scroll){v.__scroll=0;on.scrollIntoView({block:'center'});}}
// 12/20 대표: 보낸 문자 화면에서 휴대폰 뒤로가기 → 앱이 꺼지지 말고 전 화면으로
function close_(){const v=document.getElementById('smsv');if(!v)return;if(history.state&&history.state.smsv){history.back();return;}v.remove();}
addEventListener('popstate',()=>{const v=document.getElementById('smsv');if(v&&!(history.state&&history.state.smsv))v.remove();});
function show(no){if(!BOSS())return;let v=document.getElementById('smsv');
  if(!v){try{if(!(history.state&&history.state.smsv))history.pushState({smsv:1},'');}catch(e){}v=document.createElement('div');v.id='smsv';v.innerHTML=`<div class="hd"><b>💬 보낸 문자</b><button type="button" id="smsr">새로고침</button><button type="button" id="smsx">닫기</button></div><div class="fl"></div><div class="bd"></div>`;document.body.appendChild(v);
    v.addEventListener('click',async e=>{const t=e.target;
      if(t.id==='smsx'){close_();return;}if(t.id==='smsr'){L=null;draw();load();return;}
      const f=t.closest('[data-sf]');if(f){flt=f.dataset.sf;draw();return;}
      const c=t.closest('[data-cp]');if(c){const x=(L||[]).find(y=>String(y.no)===c.dataset.cp);try{await navigator.clipboard.writeText(x.text||'');c.textContent='복사됐어요';}catch(er){prompt('복사해 주세요',x.text||'');}return;}
      const it=t.closest('.it');if(it){if(window.getSelection&&String(window.getSelection()).length)return;openNo=String(openNo)===it.dataset.no?null:it.dataset.no;draw();}});}
  if(no!=null){openNo=String(no);flt='all';v.__scroll=1;}draw();load();}
window.__smsOpen=id=>{const m=String(id||'').match(/^a:sms(\d+)/);show(m?m[1]:null);};
// 렌탈 탭 위쪽(할 일·계약서… 줄 바로 위)에 '보낸 문자' 줄 붙이기 (렌탈 화면이 다시 그려질 때마다)
let CNT=null,CNTat=0;
const today=()=>new Date().toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});
const isToday=x=>{const d=new Date(x.t);if(isNaN(d))return false;const iso=/^\d{4}-\d\d-\d\dT/.test(String(x.t));return d.toLocaleDateString('ko-KR',{timeZone:iso?'Asia/Seoul':'America/Los_Angeles'})===today();};
async function count(){if(Date.now()-CNTat<60000)return;CNTat=Date.now();try{const j=await api({act:'smslist'});if(j&&j.ok){const a=j.list||[];CNT={t:a.filter(isToday).length,w:a.filter(x=>cls(x.st)==='wait').length,b:a.filter(x=>cls(x.st)==='bad').length};paint();}}catch(e){}}
const lab=()=>!CNT?'':`오늘 ${CNT.t}건`+(CNT.w?` · 대기 ${CNT.w}`:'')+(CNT.b?` · 실패 ${CNT.b}`:'');
function paint(){document.querySelectorAll('.smsbar i').forEach(i=>{i.textContent=lab();i.className=CNT&&CNT.b?'bad':'';});}
function addBtn(){if(!BOSS())return;document.querySelectorAll('.rseg').forEach(s=>{const p=s.previousElementSibling;if(p&&p.classList&&p.classList.contains('smsbar'))return;
  const b=document.createElement('button');b.type='button';b.className='smsbar';b.innerHTML='<b>💬 보낸 문자</b><i></i><span>보기 ›</span>';b.onclick=e=>{e.stopPropagation();show(null);};s.parentNode.insertBefore(b,s);paint();count();});}
new MutationObserver(addBtn).observe(document.body,{childList:true,subtree:true});addBtn();
/* 12/24 중앙 서버 'sig/sms' 신호 받으면 보낸 문자 줄·열린 목록 바로 다시 받음 (전엔 1분마다) */addEventListener('hubfile',e=>{if(!(e.detail&&e.detail.p==='sig/sms')||!BOSS())return;clearTimeout(window.__smsT);window.__smsT=setTimeout(()=>{CNTat=0;count();if(document.getElementById('smsv'))load();},300+Math.random()*700);});
if(window.__smsPending){const p=window.__smsPending;window.__smsPending=null;setTimeout(()=>window.__smsOpen(p),300);}
})();
