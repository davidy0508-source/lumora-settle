/* ===== 과태료 안내 (12/22 대표 승인) — fn.json(기사별 암호화)·fn/*.bin(사진 암호화), 로그인한 본인만 열 수 있음 ===== */
(function(){const C=window.__fnc;if(!C||window.__fnOn)return;window.__fnOn=1;
const FCSS=`.fnc{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:light-dark(#fff1f1,#2a1517);border:1.5px solid light-dark(#f3b9b9,#6b2a2a);border-radius:20px;padding:14px 16px;margin:0 0 12px;font:inherit;color:inherit;cursor:pointer}
.fnc .ic{width:44px;height:44px;border-radius:14px;background:#e53935;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:800;flex:none}
.fnc b{display:block;font-size:16px;color:light-dark(#c62828,#ff8a80)}.fnc span{font-size:13px;color:var(--sub)}.fnc .ar{margin-left:auto;color:light-dark(#c62828,#ff8a80);font-size:22px}.fnc.ck{background:var(--paper);border-color:var(--line)}.fnc.ck .ic{background:#f59e0b}
.fnbdg{position:absolute;top:-4px;right:-4px;background:#e53935;color:#fff;font-style:normal;font-size:11px;font-weight:700;border-radius:99px;padding:1px 6px;line-height:1.4;pointer-events:none}
#fsheet{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9000;display:flex;align-items:flex-end;justify-content:center}
#fsheet .fsb{background:var(--bg);width:100%;max-width:520px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:10px 16px calc(24px + env(safe-area-inset-bottom));overscroll-behavior:contain}
@media (min-width:700px){#fsheet{align-items:center}#fsheet .fsb{border-radius:22px;max-height:88vh}}
.fsb .gr{width:40px;height:5px;border-radius:9px;background:var(--line);margin:0 auto 10px}
.fsb .hd{display:flex;justify-content:space-between;align-items:center;font-size:18px;font-weight:800;margin-bottom:10px}.fsb .hd button{border:0;background:none;font-size:26px;color:var(--sub);padding:0 4px;line-height:1;cursor:pointer}
.fsb .bx{background:var(--paper);border-radius:18px;padding:16px;margin-bottom:12px}
.fsb .tg{display:inline-block;background:light-dark(#fdecec,#3a1c1e);color:light-dark(#c62828,#ff8a80);font-weight:700;font-size:12px;padding:4px 10px;border-radius:99px}.fsb .tg.ck{background:light-dark(#fff4e0,#3a2a10);color:light-dark(#b45309,#fbbf24)}
.fsb .tt{font-size:18px;font-weight:800;margin-top:8px}.fsb .am{font-size:28px;font-weight:800;color:light-dark(#c62828,#ff8a80);margin:4px 0}.fsb .ds{font-size:13px;color:var(--sub)}
.fsb table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.fsb td{padding:7px 0;border-top:1px solid var(--line);vertical-align:top;word-break:keep-all;overflow-wrap:anywhere}.fsb td:first-child{color:var(--sub);width:76px}.fsb td small{font-size:12.5px;color:var(--sub)}
.fsb .ph{display:flex;gap:8px;margin-top:10px}.fsb .ph button{border:0;padding:0;background:light-dark(#e9ebef,#232833);border-radius:12px;height:150px;overflow:hidden;cursor:pointer;flex:1;min-width:0}.fsb .ph button:first-child{flex:0 0 112px}.fsb .ph img{width:100%;height:100%;object-fit:cover;display:block}
.fsb [hidden]{display:none!important}.fsb .ac .rw{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:14px}.fsb .ac b{letter-spacing:.2px;font-variant-numeric:tabular-nums}.fsb .cp{border:0;background:none;color:var(--ac);font:inherit;font-weight:700;margin-left:8px;font-size:13px;padding:4px 2px;cursor:pointer}
.fsb .mr{border:0;background:none;width:100%;color:var(--ac);font:inherit;font-size:14px;padding:8px 0;border-top:1px solid var(--line);cursor:pointer}
.fsb .b1{display:block;width:100%;border:0;background:#2563eb;color:#fff;font:inherit;font-weight:700;font-size:16px;padding:15px;border-radius:14px;margin-top:12px;cursor:pointer}.fsb .b1:disabled{opacity:.6}
.fsb .b2{display:block;width:100%;border:0;background:var(--acbg);color:var(--ac);font:inherit;font-weight:700;font-size:15px;padding:13px;border-radius:14px;margin-top:8px;cursor:pointer}
.fsb .nt{font-size:12.5px;color:var(--sub);line-height:1.55;margin-top:10px}.fsb .er{color:var(--neg);font-size:13px;margin-top:8px}
.fsb .up{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.fsb .up img{width:64px;height:64px;object-fit:cover;border-radius:8px}
#fpv{position:fixed;inset:0;background:#000;z-index:9100;color:#fff;display:flex;flex-direction:column;touch-action:pan-y}
#fpv .tp{display:flex;justify-content:space-between;align-items:center;padding:calc(12px + env(safe-area-inset-top)) 16px 12px;font-size:15px}#fpv .tp button{border:0;background:none;color:#fff;font-size:28px;line-height:1;cursor:pointer}
#fpv .im{flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}#fpv .im img{max-width:100%;max-height:100%}
#fpv .nv{position:absolute;top:50%;transform:translateY(-50%);border:0;background:rgba(255,255,255,.15);color:#fff;width:40px;height:40px;border-radius:99px;font-size:22px;cursor:pointer}#fpv .nv.l{left:10px}#fpv .nv.r{right:10px}
#fpv .dt{display:flex;justify-content:center;gap:6px;padding:8px}#fpv .dt i{width:7px;height:7px;border-radius:9px;background:#666}#fpv .dt i.on{background:#fff}
#fpv .in{background:#1b1d22;border-radius:18px 18px 0 0;padding:16px 18px calc(22px + env(safe-area-inset-bottom));font-size:14px;line-height:1.6}
#fpv .in .v{font-size:17px;font-weight:800;color:#ff8a80}#fpv .in .r{display:flex;gap:10px}#fpv .in .r span:first-child{color:#9aa0aa;width:64px;flex:none}`;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));const E=v=>C.esc(v);
const won=n=>Number(n).toLocaleString('ko-KR')+'원';const sha=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const hex=u=>Array.from(u,x=>x.toString(16).padStart(2,'0')).join('');
let FN=[],FP=null,CUR=null,IMGS={},UP=[];
const ckKey=()=>'lm_fnck_'+(C.P()&&C.P().name||'');const ckGet=()=>{try{return JSON.parse(localStorage.getItem(ckKey())||'{}');}catch(e){return {};}};
const ckSet=id=>{try{const o=ckGet();o[id]=Date.now();localStorage.setItem(ckKey(),JSON.stringify(o));}catch(e){}};
const short=x=>{const a=String(x.place).split(/\s+/);return a.length>1?a[a.length-2]:x.place;};
async function load(me){
  if(!me||!me.atok||!(crypto&&crypto.subtle))return;
  let J;try{J=await (await fetch('fn.json?t='+Date.now(),{cache:'no-store'})).json();}catch(e){return;}
  const ix=hex(await sha('lumora|fnidx|'+me.atok)).slice(0,16);const L=J&&J[ix];if(C.P()!==me)return;if(!L){FN=[];paint();return;}
  const k=await crypto.subtle.importKey('raw',await sha('lumora|fn|'+me.atok),'AES-GCM',false,['decrypt']);const out=[];
  for(const e of L){try{out.push(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(e.i)},k,b64(e.c)))));}catch(x){}}
  if(C.P()!==me)return;FN=out.filter(x=>x.st!=='paid').sort((a,b)=>String(b.at).localeCompare(String(a.at)));paint();
  if(location.hash==='#fine'&&FN.length){history.replaceState(null,'',location.pathname+location.search);open(FN[0].id);}
}
async function img(x,i){const f=x.ph[i];if(IMGS[f])return IMGS[f];const p=(async()=>{const b=new Uint8Array(await (await fetch('fn/'+f+'.bin')).arrayBuffer());
  const k=await crypto.subtle.importKey('raw',b64(x.pk),'AES-GCM',false,['decrypt']);const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12));return URL.createObjectURL(new Blob([d],{type:'image/jpeg'}));})();
  IMGS[f]=p;p.catch(()=>{delete IMGS[f];});return p;}
function paint(){
  const home=document.getElementById('home');if(!home)return;let box=document.getElementById('fnbox');
  if(!box){box=document.createElement('div');box.id='fnbox';home.insertBefore(box,home.firstChild);}
  const dd=x=>x&&x.due?`${+x.due.slice(5,7)}/${+x.due.slice(8,10)}까지`:'';const ck=ckGet();const need=FN.filter(x=>!ck[x.id]);const sum=need.reduce((a,x)=>a+Number(x.amt||0),0);
  let h='';if(need.length){const x=need[0];h=`<button type="button" class="fnc" data-fn="${E(x.id)}"><div class="ic">!</div><div><b>과태료 ${need.length}건 · ${won(sum)}</b><span>${E(x.at.slice(5,10).replace('-','/'))} ${E(short(x))} ${E(x.kind)}${need.length>1?' 외 '+(need.length-1)+'건':''}${need.some(y=>y.due)?' · '+dd(need.map(y=>y).filter(y=>y.due).sort((a,b)=>a.due<b.due?-1:1)[0])+' 납부':' · 납부해 주세요'}</span></div><div class="ar">›</div></button>`;}
  else if(FN.length){const x=FN[0];h=`<button type="button" class="fnc ck" data-fn="${E(x.id)}"><div class="ic">✓</div><div><b>과태료 납부 확인 중</b><span>관리자가 확인하면 이 안내가 사라져요</span></div><div class="ar">›</div></button>`;}
  if(box.__h!==h){box.__h=h;box.innerHTML=h;}
  const hb=document.querySelectorAll('#hic .hbtn');const bell=hb[hb.length-1];if(bell){let d=bell.querySelector('.fnbdg');
    if(need.length){if(!d){if(getComputedStyle(bell).position==='static')bell.style.position='relative';d=document.createElement('i');d.className='fnbdg';bell.appendChild(d);}d.textContent=need.length;}else if(d)d.remove();}
}
function sheetHtml(x){
  const ck=ckGet()[x.id];const A=x.acct||[];const top=A.filter(a=>/국민|신한|농협/.test(a[0]));const rest=A.filter(a=>top.indexOf(a)<0);
  const row=a=>`<div class="rw"><span>${E(a[0])}</span><span><b>${E(a[1])}</b><button type="button" class="cp" data-cp="${E(a[1])}">복사</button></span></div>`;
  return `<div class="fsb" role="dialog" aria-modal="true" aria-label="과태료 안내"><div class="gr"></div><div class="hd">과태료 안내<button type="button" data-x aria-label="닫기">×</button></div>
<div class="bx"><span class="tg${ck?' ck':''}">${ck?'납부 확인 중':'납부 필요'}</span><div class="tt">${E(x.kind)}</div><div class="am">${won(x.amt)}</div><div class="ds">기사님이 렌탈 차량을 사용하던 시간에 나온 과태료예요.</div>
<table><tr><td>위반 내용</td><td><b>${E(x.kind)}</b>${x.sub?'<br><small>'+E(x.sub)+'</small>':''}</td></tr><tr><td>차량</td><td>${E(x.plate)}${x.model?' ('+E(x.model)+')':''}</td></tr><tr><td>위반일시</td><td>${E(x.at)}</td></tr>${x.due?`<tr><td>납부기한</td><td><b style="color:#e5484d">${E(x.due)}</b><br><small>기한이 지나면 가산금이 붙어요</small></td></tr>`:''}<tr><td>장소</td><td>${E(x.place)}</td></tr><tr><td>고지번호</td><td>${E(x.no)}</td></tr><tr><td>관할</td><td>${E(x.police)} <a href="tel:${E(x.tel)}">${E(x.tel)}</a></td></tr></table>
<div class="ph">${(x.ph||[]).slice(0,2).map((_,i)=>`<button type="button" data-pv="${i}" aria-label="단속 사진 ${i+1} 크게 보기"><img alt="" data-im="${i}"></button>`).join('')}</div><div class="ds" style="font-size:12px;margin-top:6px">단속 사진 ${(x.ph||[]).length}장 · 누르면 크게 보기</div></div>
<div class="bx"><b style="font-size:16px">가상계좌로 바로 납부</b><div class="ds" style="margin:4px 0 6px">아무 은행 하나로 ${won(x.amt)}을 보내면 돼요 (01:00~22:50)${x.due?'<br><b style="color:#e5484d">'+E(x.due)+'까지</b> 납부해 주세요':''}</div>
<div class="ac">${top.map(row).join('')}<div class="more" hidden>${rest.map(row).join('')}</div>${rest.length?`<button type="button" class="mr" data-mr>${E(rest.map(a=>a[0]).join('·'))} 더 보기 ▾</button>`:''}</div>
<input type="file" accept="image/*" multiple hidden data-f><div class="up"></div><div class="er" role="alert"></div>
<button type="button" class="b1" data-pay>${ck?'납부 화면 다시 올리기':'납부했어요 (납부 화면 올리기)'}</button><button type="button" class="b2" data-q>문의하기</button>
<div class="nt">기한이 지나면 가산금이 붙고, 가산금도 기사님 부담이에요. 납부 화면을 올리면 관리자가 확인한 뒤 '납부 완료'로 바뀝니다.</div></div></div>`;
}
function close(){const s=document.getElementById('fsheet');if(s)s.remove();CUR=null;UP=[];document.documentElement.style.overflow='';}
function open(id){const x=FN.find(v=>v.id===id);if(!x)return;close();CUR=x;UP=[];
  const s=document.createElement('div');s.id='fsheet';s.innerHTML=sheetHtml(x);document.body.appendChild(s);document.documentElement.style.overflow='hidden';
  s.querySelectorAll('img[data-im]').forEach(im=>img(x,+im.dataset.im).then(u=>{im.src=u;}).catch(()=>{}));
  const f=s.querySelector('[data-f]');
  s.addEventListener('click',async e=>{const t=e.target;if(t===s||t.closest('[data-x]')){close();return;}
    const cp=t.closest('[data-cp]');if(cp){const v=cp.dataset.cp.replace(/-/g,'');try{await navigator.clipboard.writeText(v);}catch(er){const a=document.createElement('textarea');a.value=v;document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(z){}a.remove();}if(typeof toast==='function')toast('계좌번호를 복사했어요');return;}
    if(t.closest('[data-mr]')){s.querySelector('.more').hidden=false;t.closest('[data-mr]').remove();return;}
    const pv=t.closest('[data-pv]');if(pv){viewer(x,+pv.dataset.pv);return;}
    if(t.closest('[data-q]')){close();C.qGo('');return;}
    if(t.closest('[data-pay]')){if(UP.length)send(x,s);else f.click();}});
  f.addEventListener('change',async()=>{const er=s.querySelector('.er');er.textContent='';const fs=Array.from(f.files||[]).slice(0,3);f.value='';if(!fs.length)return;
    try{UP=[];for(const fl of fs)UP.push(C.rs?await C.rs(fl):await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(fl);}));}catch(z){er.textContent='사진을 읽지 못했어요. 다른 사진으로 다시 해 주세요.';UP=[];return;}
    s.querySelector('.up').innerHTML=UP.map((u,i)=>`<img src="${u}" alt="납부 화면 ${i+1}">`).join('');s.querySelector('[data-pay]').textContent='이 사진으로 보내기';});
}
async function send(x,s){const b=s.querySelector('[data-pay]'),er=s.querySelector('.er');b.disabled=true;b.textContent='보내는 중…';er.textContent='';
  try{const hs=await C.ph();
    const r=await C.call({act:'qask',cat:'과태료 납부',msg:`과태료 납부했습니다. ${x.plate} · ${x.at} · ${x.kind} · ${won(x.amt)} · 고지번호 ${x.no}`,ids:(C.P().ids||[]).join(','),hs,imgs:UP});
    if(!r||!r.ok)throw new Error(r&&r.err||'');ckSet(x.id);close();paint();if(typeof toast==='function')toast('보냈어요. 관리자가 확인할게요');}
  catch(e){b.disabled=false;b.textContent='이 사진으로 보내기';er.textContent=(e&&e.message&&/[가-힣]/.test(e.message))?e.message:'보내지 못했어요. 인터넷 연결을 확인하고 다시 보내 주세요.';}}
function viewer(x,i){const n=(x.ph||[]).length;if(!n)return;let v=document.getElementById('fpv');if(v)v.remove();v=document.createElement('div');v.id='fpv';
  v.innerHTML=`<div class="tp"><span data-c></span><button type="button" data-x aria-label="닫기">×</button></div><div class="im"><img alt="단속 사진">${n>1?'<button type="button" class="nv l" data-p aria-label="이전 사진">‹</button><button type="button" class="nv r" data-n aria-label="다음 사진">›</button>':''}</div><div class="dt">${Array.from({length:n},()=>'<i></i>').join('')}</div>
<div class="in"><div class="v">${E(x.kind)} · ${won(x.amt)}</div>${x.sub?`<div style="color:#ccc;margin-bottom:8px">${E(x.sub)}</div>`:''}<div class="r"><span>위반일시</span><span>${E(x.at)}</span></div>${x.due?`<div class="r"><span>납부기한</span><span>${E(x.due)}</span></div>`:''}<div class="r"><span>장소</span><span>${E(x.place)}</span></div><div class="r"><span>차량</span><span>${E(x.plate)}${x.model?' ('+E(x.model)+')':''}</span></div><div class="r"><span>고지번호</span><span>${E(x.no)}</span></div></div>`;
  document.body.appendChild(v);const im=v.querySelector('.im img');
  const go=k=>{i=(k+n)%n;v.querySelector('[data-c]').textContent=`단속 사진 ${i+1} / ${n}`;v.querySelectorAll('.dt i').forEach((d,j)=>d.classList.toggle('on',j===i));im.removeAttribute('src');const want=i;img(x,i).then(u=>{if(want===i)im.src=u;}).catch(()=>{});};go(i);
  v.addEventListener('click',e=>{if(e.target.closest('[data-x]'))v.remove();else if(e.target.closest('[data-p]'))go(i-1);else if(e.target.closest('[data-n]'))go(i+1);});
  let sx=null;v.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});v.addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)go(i+(d<0?1:-1));},{passive:true});}
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const v=document.getElementById('fpv');if(v){v.remove();return;}if(document.getElementById('fsheet'))close();});
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.fnc[data-fn]');if(c)open(c.dataset.fn);});
const st=document.createElement('style');st.textContent=FCSS;document.head.appendChild(st);
function tick(){if(typeof C.P()==='undefined'||!C.P()){if(FP){FP=null;FN=[];IMGS={};close();const b=document.getElementById('fnbox');if(b)b.remove();}return;}
  if(FP!==C.P()){FP=C.P();FN=[];const me=C.P();(window.requestIdleCallback||setTimeout)(()=>load(me),{timeout:1500});return;}if(FN.length)paint();}
setInterval(tick,1500);addEventListener('hashchange',()=>{if(location.hash==='#fine'&&FN.length){history.replaceState(null,'',location.pathname+location.search);open(FN[0].id);}});
window.__fn={open,list:()=>FN};
})();
