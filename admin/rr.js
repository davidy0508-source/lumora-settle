/* 원천징수 탭 (2026-12-19, 공용 링크 방식): lumora.ai.kr/rr 로 기사가 직접 낸 정보를 대표가 확인.
   서버: 저장창구 act rilist/riimg/rinum/riok/ridel (시트 '기사정보', 사진은 드라이브 비공개 폴더 → 확인 완료·삭제 때 지움).
   대표(ROLE admin, 직원 아님)만 보임. 확인 완료 → 기사 정보(관리자 수정 내역, 암호화)에 주민번호 저장 + 빈 칸(휴대폰·계좌·정산구분) 채움.
   기존 계좌와 다르면 '계좌도 바꾸기'를 대표가 체크했을 때만 바꿈. 실제 배달자가 따로 있으면 tax_name/tax_rrn 에 저장 → 원천세 탭(whtCalc)이 그 이름·번호로 신고. */
(()=>{if(window.__rrTab)return;window.__rrTab=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=s=>String(s||'').replace(/\D/g,'');
const ph=p=>{p=D(p);return p.length===11?p.slice(0,3)+'-'+p.slice(3,7)+'-'+p.slice(7):p;};
const ft=x=>x?new Date(x).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const rrnF=n=>n?n.slice(0,6)+'-'+n.slice(6):'';
let L=null,ERR='',flt='todo',busy=0;const PICK={};
document.head.insertAdjacentHTML('beforeend',`<style>
body.jmode #hint,body.jmode #app>.bar,body.jmode #cards,body.jmode #ext,body.jmode section.tw,body.jmode #det,body.jmode #qsec,body.jmode #qsend,body.jmode #segwd,body.jmode #vsec,body.jmode #asec,body.jmode #csec,body.jmode #ssec,body.jmode #ksec{display:none!important}
#jsec{display:none}body.jmode #jsec{display:block}
#jsec h2{font-size:17px;margin:4px 0 4px}#jsec .hint{font-size:13px;color:var(--sub);margin:0 0 12px;line-height:1.6}
#jsec .sf{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}#jsec .sf button{height:34px;padding:0 14px;border:1px solid var(--line);border-radius:17px;background:var(--card);font:inherit;font-size:13px;font-weight:700;color:var(--sub);cursor:pointer}#jsec .sf button[aria-pressed=true]{background:#111827;color:#fff;border-color:#111827}
#jsec .sl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(360px,100%),1fr));gap:10px}
#jsec .sc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}#jsec .sc.n{border-color:#fca5a5;box-shadow:0 0 0 1px #fecaca inset}
#jsec .st{display:flex;align-items:center;gap:6px;flex-wrap:wrap}#jsec .st b{font-size:16px}#jsec .tm{margin-left:auto;font-size:12px;color:var(--sub)}
#jsec .pl{font-size:11.5px;font-weight:800;border-radius:6px;padding:2px 7px;background:#f3f4f6;color:#4b5563}
#jsec .pl.n{background:#fee2e2;color:#dc2626}#jsec .pl.g{background:#dcfce7;color:#15803d}#jsec .pl.w{background:#ffedd5;color:#c2410c}#jsec .pl.b{background:#dbeafe;color:#1d4ed8}
#jsec table{width:100%;border-collapse:collapse;margin:8px 0 0;font-size:13px}#jsec td{padding:4px 2px;border-top:1px solid var(--line);vertical-align:top}#jsec td:first-child{color:var(--sub);width:86px;white-space:nowrap}
#jsec .alt{background:#fffbeb;border-radius:8px;padding:7px 9px;margin:8px 0 0;font-size:13px}
#jsec .ap{background:#f8fafc;border-radius:10px;padding:9px 10px;margin:10px 0 0;font-size:13px;line-height:1.6}#jsec .ap select{font:inherit;font-size:13px;padding:4px;border-radius:7px;border:1px solid var(--line);max-width:100%}
#jsec .ap .df{color:#c2410c}#jsec .ap label{display:flex;gap:6px;align-items:center;margin-top:4px;font-weight:700}
#jsec .ac{display:flex;gap:6px;margin:10px 0 0;flex-wrap:wrap}#jsec .ac button{flex:1 1 auto;min-height:38px;padding:0 12px;border-radius:10px;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink)}
#jsec .ac button.p{background:#1d4ed8;color:#fff;border-color:#1d4ed8}#jsec .ac button:disabled{opacity:.5}
#jsec .im img{width:100%;border-radius:10px;border:1px solid var(--line);margin-top:10px}#jsec .num{margin:8px 0 0;font-size:17px;font-weight:800;letter-spacing:1px}
</style>`);
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
const riders=()=>{try{return Array.isArray(R)?R:[];}catch(e){return [];}};
const keyOf=r=>{try{return rkey(r);}catch(e){return r.name+'|'+(r.ids||[]).join(',');}};
const birthOf=r=>String(r.key||'').split('|')[1]||'';
function match(x){if(PICK[x.no])return riders().find(r=>keyOf(r)===PICK[x.no])||null;
  const R0=riders(),byPh=R0.filter(r=>{const p=D((r.info||{}).phone);return p&&(p===x.cp||p===x.real);});if(byPh.length===1)return byPh[0];
  const byNB=R0.filter(r=>r.name===x.name&&birthOf(r)===x.birth);if(byNB.length===1)return byNB[0];
  const byN=R0.filter(r=>r.name===x.name);return byN.length===1?byN[0]:null;}
function plan(x,r){const i=(r&&r.info)||{},P=[];
  P.push(['주민번호',i.rrn?'제출한 번호로 바꿈 (기존 있음)':'새로 저장','rrn',!!i.rrn]);
  if(!D(i.phone))P.push(['휴대폰','새로 저장 '+ph(x.real),'phone',false]);else if(D(i.phone)!==x.real)P.push(['휴대폰',`기존 ${ph(i.phone)} 그대로 (제출 ${ph(x.real)})`,'',true]);
  if(!i.kind)P.push(['정산구분','새로 저장 '+x.pay,'kind',false]);else if(i.kind!==x.pay)P.push(['정산구분',`기존 ${i.kind} 그대로 (제출 ${x.pay})`,'',true]);
  const ac=D(i.acct);if(!ac)P.push(['계좌','새로 저장','acct',false]);else if(ac!==D(x.acct)||(i.bank||'')!==x.bank)P.push(['계좌',`기존 ${i.bank||''} ${ac} 와 달라요`,'acct?',true]);
  if(x.alt)P.push(['소득신고',`실제 배달자 ${x.alt} 번호로 따로 저장`,'tax',false]);
  return P;}
function count(){const n=(L||[]).filter(x=>x.st==='확인 대기').length;const b=document.getElementById('t-j');if(b)b.textContent=n?`원천징수 ${n}`:'원천징수';
  window.__mbadge=Object.assign(window.__mbadge||{},{'t-j':n});if(window.__mobPaint)window.__mobPaint();}
function draw(){const el=document.getElementById('jsec');if(!el)return;
  if(ERR){el.innerHTML='<p class="mut">'+E(ERR)+' <button class="btn" type="button" id="jrl">다시 불러오기</button></p>';el.querySelector('#jrl').onclick=load;return;}
  if(L===null){el.innerHTML='<p class="mut">불러오는 중…</p>';return;}
  const c={todo:L.filter(x=>x.st==='확인 대기').length,done:L.filter(x=>x.st==='확인 완료').length,all:L.length};
  const V=flt==='todo'?L.filter(x=>x.st==='확인 대기'):flt==='done'?L.filter(x=>x.st==='확인 완료'):L;
  const opts=riders().map(r=>[keyOf(r),r.name+' · '+(r.ids||[]).join(',')]).sort((a,b)=>a[1].localeCompare(b[1],'ko'));
  el.innerHTML=`<h2>원천징수 · 기사 정보 <span class="mut" style="font-size:13px;font-weight:400">대표만 보여요</span></h2>
  <p class="hint">기사가 lumora.ai.kr/rr 에 낸 정보예요. 사진과 번호가 같으면 '맞아요 · 확인 완료' → 기사 정보에 저장되고 사진은 지워져요. 링크 보내기는 '정보 링크' 탭.</p>
  <div class="sf">${[['todo','확인할 것',c.todo],['done','확인 완료',c.done],['all','전체',c.all]].map(([k,t,n])=>`<button type="button" data-f="${k}" aria-pressed="${flt===k}">${t} ${n}</button>`).join('')}<button type="button" id="jrl">새로고침</button></div>
  <div class="sl">${V.map(x=>{const r=match(x),warn=/다름/.test(x.chk),P=x.st==='확인 대기'?plan(x,r):[];
    return `<div class="sc ${x.st==='확인 대기'?'n':''}" data-no="${x.no}">
    <div class="st"><b>${E(x.name)}</b><span class="pl ${x.st==='확인 대기'?'n':'g'}">${E(x.st)}</span>${x.chk?`<span class="pl ${warn?'w':'g'}">${E(x.chk)}</span>`:''}${x.alt?'<span class="pl b">실제 배달자 따로</span>':''}<span class="tm">${ft(x.t)}</span></div>
    <table><tr><td>쿠팡 전화</td><td>${E(ph(x.cp))}</td></tr><tr><td>실사용 전화</td><td>${E(ph(x.real))}</td></tr><tr><td>생년월일</td><td>${E(x.birth)}</td></tr>
    <tr><td>주민번호</td><td>${E(x.n7)}****** · ${E(x.doc)}</td></tr><tr><td>계좌</td><td>${E(x.bank)} ${E(x.acct)} · ${E(x.holder)}</td></tr><tr><td>정산·지점</td><td>${E(x.pay)} · ${E(x.br)}</td></tr></table>
    ${x.alt?`<div class="alt">실제 배달자: <b>${E(x.alt)}</b> ${E(x.alt7)}****** (사진 없음, 입력만)</div>`:''}
    ${x.st==='확인 대기'?`<div class="ap">${r?`기사 정보: <b>${E(r.name)}</b> ${E((r.ids||[]).join(','))} `:'<b style="color:#dc2626">기사 정보에서 못 찾았어요.</b> '}
      <select data-pk><option value="">${r?'다른 기사로 바꾸기':'기사 고르기'}</option>${opts.map(([k,t])=>`<option value="${E(k)}">${E(t)}</option>`).join('')}</select>
      ${r?P.map(([a,b,k,d])=>`<div class="${d?'df':''}">· ${E(a)}: ${E(b)}</div>`).join('')+(P.some(p=>p[2]==='acct?')?`<label><input type="checkbox" data-ac> 계좌도 제출한 걸로 바꾸기</label>`:''):''}</div>
     <div class="ac">${x.img?'<button type="button" data-im>사진 보기</button>':''}<button type="button" data-nm>번호 보기</button><button type="button" class="p" data-ok ${r?'':'disabled'}>맞아요 · 확인 완료</button><button type="button" data-dl>삭제</button></div>`:
     `<div class="mut" style="font-size:12px;margin-top:8px">${E(x.by)} · ${ft(x.at)}</div>`}<div class="im"></div></div>`;}).join('')||'<p class="mut">해당 내역이 없어요.</p>'}</div>`;
  el.querySelector('#jrl').onclick=load;el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw();});
  el.querySelectorAll('.sc').forEach(card=>{const x=L.find(y=>y.no===+card.dataset.no);if(!x)return;const box=card.querySelector('.im'),on=(s,f)=>{const b=card.querySelector(s);if(b)b.onclick=()=>f(b);};
    const pk=card.querySelector('[data-pk]');if(pk)pk.onchange=()=>{if(pk.value){PICK[x.no]=pk.value;draw();}};
    on('[data-im]',async b=>{b.disabled=true;b.textContent='불러오는 중…';try{const j=await api({act:'riimg',no:x.no});if(!j.ok)throw new Error(j.err);box.insertAdjacentHTML('beforeend',`<img alt="신분증 사진" src="data:${E(j.mime)};base64,${j.b64}">`);b.textContent='사진 보는 중';}catch(e){alert(e.message||'사진을 열지 못했어요');b.disabled=false;b.textContent='사진 보기';}});
    on('[data-nm]',async b=>{b.disabled=true;try{const j=await api({act:'rinum',no:x.no});if(!j.ok)throw new Error(j.err);box.insertAdjacentHTML('afterbegin',`<div class="num">${E(rrnF(j.n))}</div>${j.alt?`<div class="num" style="font-size:14px">실제 배달자 ${E(x.alt)} ${E(rrnF(j.alt))}</div>`:''}`);b.textContent='번호 보는 중';}catch(e){alert(e.message||'번호를 열지 못했어요');b.disabled=false;}});
    on('[data-ok]',b=>ok(x,b,!!(card.querySelector('[data-ac]')||{}).checked));
    on('[data-dl]',async b=>{if(!confirm(x.name+' 제출 내용을 삭제할까요? 사진과 번호가 지워져요.'))return;busy=1;b.disabled=true;try{const j=await api({act:'ridel',no:x.no});if(!j.ok)throw new Error(j.err);}catch(e){alert(e.message||'삭제하지 못했어요');}busy=0;load();});});
}
async function ok(x,b,acChange){if(busy)return;const r=match(x);if(!r){alert('기사를 먼저 골라 주세요');return;}
  if(/다름/.test(x.chk)&&!confirm('자동 확인: '+x.chk+'\n사진과 번호가 맞는 걸 확인했나요?'))return;
  busy=1;b.disabled=true;b.textContent='저장 중…';
  try{const j=await api({act:'riok',no:x.no});if(!j.ok||!j.n)throw new Error(j.err||'확인하지 못했어요');
    const k=keyOf(r),prev=EDITS.r[k],at=nowStr(),i=r.info||{};
    const f=prev?Object.assign({},prev.fields):Object.fromEntries(EF.map(([q])=>[q,String(i[q]??'')]));
    f.rrn=rrnF(j.n);if(!D(f.phone))f.phone=ph(x.real);if(!f.kind)f.kind=x.pay;
    if(!D(f.acct)||acChange){f.bank=x.bank;f.acct=D(j.acct||x.acct);f.holder=x.holder;}
    if(x.alt&&j.alt){f.tax_name=x.alt;f.tax_rrn=rrnF(j.alt);}
    EDITS.r[k]={fields:f,at};
    try{await saveEdits();r.info=Object.assign({},r.info,f);r.edited=at;}
    catch(e){if(prev)EDITS.r[k]=prev;else delete EDITS.r[k];busy=0;alert('확인은 됐지만 기사 정보 저장이 안 됐어요: '+(e.message||'')+'\n주민번호 '+rrnF(j.n)+' — 기사 정보에서 직접 넣어 주세요.');await load();return;}
    busy=0;await load();try{render();}catch(e){}}
  catch(e){alert(e.message||'연결이 불안정해요');b.disabled=false;b.textContent='맞아요 · 확인 완료';busy=0;}}
async function load(){try{const j=await api({act:'rilist'});if(j&&j.ok){L=j.list;ERR='';}else ERR=(j&&j.err)||'불러오지 못했어요';}catch(e){ERR='불러오지 못했어요';}count();draw();}
function mount(){const tb=document.querySelector('.tabs');if(!tb||document.getElementById('t-j'))return false;
  tb.insertAdjacentHTML('beforeend','<button type="button" role="tab" id="t-j" aria-selected="false" style="flex:0 0 auto">원천징수</button>');
  (document.getElementById('qsec')||tb).insertAdjacentHTML('afterend','<section id="jsec"></section>');
  const off=()=>{document.body.classList.remove('jmode');const a=document.getElementById('t-j');if(a)a.setAttribute('aria-selected','false');};
  const hook=()=>{for(const b of tb.querySelectorAll('[role=tab]'))if(b.id!=='t-j'&&!b.__jm){b.__jm=1;b.addEventListener('click',off);}};hook();
  new MutationObserver(hook).observe(tb,{childList:true});
  document.getElementById('t-j').addEventListener('click',()=>{document.body.classList.remove('qmode','amode','cmode','vmode','smode','kmode');document.body.classList.add('jmode');
    for(const b of tb.querySelectorAll('[role=tab]'))b.setAttribute('aria-selected',b.id==='t-j');draw();load();window.scrollTo(0,0);});
  return true;}
const iv=setInterval(()=>{if(!window.ROLE)return;if(window.ROLE!=='admin'||window.STAFF){clearInterval(iv);return;}
  if(window.QADM&&document.getElementById('t-q')&&mount()){clearInterval(iv);load();setInterval(()=>{if(!document.hidden)load();},180000);}},600);
})();
