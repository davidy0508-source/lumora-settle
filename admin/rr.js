/* 원천징수 정보 탭 (2026-12-19): 주민번호 없는 기사에게 1회용 링크(7일)를 만들어 카톡으로 보내고, 들어온 서류 사진·번호를 대표가 확인.
   서버: 저장창구 act rrmk/rrlist/rrimg/rrnum/rrok/rrre/rrdel (시트 '원천징수', 사진은 드라이브 비공개 폴더 → 확인 완료 때 삭제).
   대표(ROLE admin, 직원 아님)만 보임. 확인 완료하면 기사 정보 주민번호 칸에 저장(관리자 수정 내역, 암호화). */
(()=>{if(window.__rrTab)return;window.__rrTab=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const LINK=t=>'https://lumora.ai.kr/rr/?t='+t;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ft=x=>x?new Date(x).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const MSG=(n,t)=>`[루모라] ${n} 기사님, 배달 수입 신고(원천징수)에 필요한 정보 입력 링크예요.\n신분증 사진 1장과 주민등록번호를 넣어 주세요. (7일 안에, 1번만 쓸 수 있어요)\n${LINK(t)}`;
const CLS={'확인 대기':'n','링크 보냄':'d','다시 요청':'h','확인 완료':'g','만료':'x','취소':'x'};
let L=null,ERR='',flt='todo',busy=0,q='';
document.head.insertAdjacentHTML('beforeend',`<style>
body.jmode #hint,body.jmode #app>.bar,body.jmode #cards,body.jmode #ext,body.jmode section.tw,body.jmode #det,body.jmode #qsec,body.jmode #qsend,body.jmode #segwd,body.jmode #vsec,body.jmode #asec,body.jmode #csec,body.jmode #ssec{display:none!important}
#jsec{display:none}body.jmode #jsec{display:block}
#jsec h2{font-size:17px;margin:4px 0 4px}#jsec .hint{font-size:13px;color:var(--sub);margin:0 0 12px;line-height:1.6}
#jsec .sf{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}#jsec .sf button{height:34px;padding:0 14px;border:1px solid var(--line);border-radius:17px;background:var(--card);font:inherit;font-size:13px;font-weight:700;color:var(--sub);cursor:pointer}#jsec .sf button[aria-pressed=true]{background:#111827;color:#fff;border-color:#111827}
#jsec .sl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr));gap:10px}
#jsec .sc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}#jsec .sc.n{border-color:#fca5a5;box-shadow:0 0 0 1px #fecaca inset}
#jsec .st{display:flex;align-items:center;gap:6px;flex-wrap:wrap}#jsec .st b{font-size:16px}#jsec .tm{margin-left:auto;font-size:12px;color:var(--sub)}
#jsec .pl{font-size:11.5px;font-weight:800;border-radius:6px;padding:2px 7px;background:#f3f4f6;color:#4b5563}
#jsec .pl.n{background:#fee2e2;color:#dc2626}#jsec .pl.d{background:#dbeafe;color:#1d4ed8}#jsec .pl.h{background:#fef9c3;color:#a16207}#jsec .pl.g{background:#dcfce7;color:#15803d}#jsec .pl.w{background:#ffedd5;color:#c2410c}
#jsec .in{display:flex;flex-wrap:wrap;gap:4px 6px;margin:8px 0 0}#jsec .in span{font-size:12.5px;background:var(--soft);border-radius:6px;padding:3px 8px}
#jsec .ac{display:flex;gap:6px;margin:10px 0 0;flex-wrap:wrap}#jsec .ac button{flex:1 1 auto;min-height:38px;padding:0 12px;border-radius:10px;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink)}
#jsec .ac button.p{background:#1d4ed8;color:#fff;border-color:#1d4ed8}#jsec .ac button.k{background:#111827;color:#fff;border-color:#111827}
#jsec .im{margin:10px 0 0}#jsec .im img{width:100%;border-radius:10px;border:1px solid var(--line)}
#jsec .num{margin:8px 0 0;font-size:18px;font-weight:800;letter-spacing:1px}
#jsec .nt{font-size:13px;color:#92400e;background:#fffbeb;border-radius:8px;padding:6px 9px;margin:8px 0 0}
#jsec input.sr{width:100%;max-width:320px;height:38px;border:1px solid var(--line);border-radius:10px;padding:0 12px;font:inherit;font-size:14px;margin:0 0 10px}
#jsec .mk{background:#f8fafc;border-radius:10px;padding:10px;margin:10px 0 0;font-size:12.5px;word-break:break-all;line-height:1.5;white-space:pre-wrap}
</style>`);
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
const riders=()=>{try{return Array.isArray(R)?R:[];}catch(e){return [];}};
const keyOf=r=>{try{return rkey(r);}catch(e){return r.name+'|'+(r.ids||[]).join(',');}};
const birthOf=r=>String(r.key||'').split('|')[1]||'';
function lastOf(k){return (L||[]).find(x=>x.key===k);}  // 최신 링크(목록은 최신순)
function missing(){return riders().filter(r=>!String((r.info||{}).rrn||'').trim());}
function count(){const n=(L||[]).filter(x=>x.st==='확인 대기').length;const b=document.getElementById('t-j');if(b)b.textContent=n?`원천징수 ${n}`:'원천징수';
  window.__mbadge=Object.assign(window.__mbadge||{},{'t-j':n});if(window.__mobPaint)window.__mobPaint();}
async function copy(t,btn){try{await navigator.clipboard.writeText(t);}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();}
  if(btn){const o=btn.textContent;btn.textContent='복사됐어요';setTimeout(()=>btn.textContent=o,1400);}}
function draw(){const el=document.getElementById('jsec');if(!el)return;
  if(ERR){el.innerHTML='<p class="mut">'+E(ERR)+' <button class="btn" type="button" id="jrl">다시 불러오기</button></p>';el.querySelector('#jrl').onclick=load;return;}
  if(L===null){el.innerHTML='<p class="mut">불러오는 중…</p>';return;}
  const M=missing(),wait=L.filter(x=>x.st==='확인 대기');
  const c={todo:wait.length,miss:M.length,sent:L.filter(x=>/링크 보냄|다시 요청|만료/.test(x.st)).length,done:L.filter(x=>x.st==='확인 완료').length};
  let body='';
  if(flt==='miss'){const V=M.filter(r=>!q||r.name.includes(q)||(r.ids||[]).join(',').includes(q));
    body=`<input class="sr" id="jq" placeholder="이름·쿠팡 아이디 검색" value="${E(q)}"><div class="sl">${V.map(r=>{const k=keyOf(r),x=lastOf(k),ph=String((r.info||{}).phone||'').replace(/\D/g,'');
      return `<div class="sc" data-k="${E(k)}"><div class="st"><b>${E(r.name)}</b>${x?`<span class="pl ${CLS[x.st]||''}">${E(x.st)}</span>`:''}<span class="tm">${E((r.info||{}).kind||'')}</span></div>
      <div class="in"><span>${E((r.ids||[]).join(', '))}</span><span>생년 ${E(birthOf(r)||'-')}</span><span>${ph?'휴대폰 '+E(ph.slice(-4)):'휴대폰 없음'}</span></div>
      ${x&&x.tok&&/링크 보냄|다시 요청/.test(x.st)?`<div class="mk">${E(LINK(x.tok))} · ${ft(x.exp)}까지</div>`:''}
      <div class="ac">${ph?`<button type="button" class="p" data-mk>${x&&/링크 보냄|다시 요청/.test(x.st)?'새 링크 만들기':'링크 만들기'}</button>`:'<span class="mut" style="font-size:13px">휴대폰 번호를 먼저 넣어 주세요 (뒷자리로 본인 확인)</span>'}
      ${x&&x.tok&&/링크 보냄|다시 요청/.test(x.st)?`<button type="button" data-cp="${E(x.tok)}">문자 복사</button>`:''}</div></div>`;}).join('')||'<p class="mut">해당 기사가 없어요.</p>'}</div>`;}
  else{const V=flt==='todo'?wait:flt==='sent'?L.filter(x=>/링크 보냄|다시 요청|만료/.test(x.st)):flt==='done'?L.filter(x=>x.st==='확인 완료'):L;
    body=`<div class="sl">${V.map(x=>{const warn=/다름/.test(x.chk);return `<div class="sc ${x.st==='확인 대기'?'n':''}" data-t="${E(x.tok)}">
      <div class="st"><b>${E(x.name)}</b><span class="pl ${CLS[x.st]||''}">${E(x.st)}</span>${x.chk?`<span class="pl ${warn?'w':'g'}">${E(x.chk)}</span>`:''}<span class="tm">${ft(x.sub||x.made)}</span></div>
      <div class="in">${[x.doc,x.birth&&'생년 '+x.birth,x.n7&&'번호 '+x.n7+'******',x.st==='확인 완료'&&x.ok&&'확인 '+ft(x.ok),/링크 보냄|다시 요청/.test(x.st)&&ft(x.exp)+'까지'].filter(Boolean).map(t=>`<span>${E(t)}</span>`).join('')}</div>
      ${x.memo&&x.st==='다시 요청'?`<div class="nt">다시 요청: ${E(x.memo)}</div>`:''}
      <div class="ac">${x.st==='확인 대기'?`${x.img?'<button type="button" data-im>사진 보기</button>':''}<button type="button" data-nm>번호 보기</button><button type="button" class="p" data-ok>맞아요 · 확인 완료</button><button type="button" data-re>다시 요청</button>`:''}
      ${/링크 보냄|다시 요청/.test(x.st)?`<button type="button" data-cp="${E(x.tok)}">문자 복사</button><button type="button" data-dl>링크 취소</button>`:''}</div><div class="im"></div></div>`;}).join('')||'<p class="mut">해당 내역이 없어요.</p>'}</div>`;}
  el.innerHTML=`<h2>원천징수 정보 <span class="mut" style="font-size:13px;font-weight:400">대표만 보여요</span></h2>
  <p class="hint">주민번호 없는 기사에게 링크를 만들어 카톡으로 보내요. 기사가 신분증 사진과 번호를 넣으면 '확인할 것'에 떠요. 사진과 번호가 같으면 '확인 완료' → 기사 정보 주민번호 칸에 저장되고 사진은 지워져요.</p>
  <div class="sf">${[['todo','확인할 것',c.todo],['miss','주민번호 없음',c.miss],['sent','링크 보냄',c.sent],['done','확인 완료',c.done],['all','전체',L.length]].map(([k,t,n])=>`<button type="button" data-f="${k}" aria-pressed="${flt===k}">${t} ${n}</button>`).join('')}<button type="button" id="jrl">새로고침</button></div>${body}`;
  el.querySelector('#jrl').onclick=load;el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw();});
  const sr=el.querySelector('#jq');if(sr)sr.oninput=()=>{q=sr.value.trim();const p=sr.selectionStart;draw();const s2=document.getElementById('jq');if(s2){s2.focus();s2.setSelectionRange(p,p);}};
  el.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const x=L.find(y=>y.tok===b.dataset.cp);if(x)copy(MSG(x.name,x.tok),b);});
  el.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>mk(b.closest('.sc').dataset.k,b));
  el.querySelectorAll('.sc[data-t]').forEach(card=>{const x=L.find(y=>y.tok===card.dataset.t);if(!x)return;const box=card.querySelector('.im');
    const on=(s,f)=>{const b=card.querySelector(s);if(b)b.onclick=()=>f(b);};
    on('[data-im]',async b=>{b.disabled=true;b.textContent='불러오는 중…';try{const j=await api({act:'rrimg',tok:x.tok});if(!j.ok)throw new Error(j.err);
      box.innerHTML=`<img alt="서류 사진" src="data:${E(j.mime)};base64,${j.b64}">`;b.textContent='사진 보는 중';}catch(e){alert(e.message||'사진을 열지 못했어요');b.disabled=false;b.textContent='사진 보기';}});
    on('[data-nm]',async b=>{b.disabled=true;try{const j=await api({act:'rrnum',tok:x.tok});if(!j.ok)throw new Error(j.err);
      box.insertAdjacentHTML('afterbegin',`<div class="num">${E(j.n.slice(0,6)+'-'+j.n.slice(6))}</div>`);b.textContent='번호 보는 중';}catch(e){alert(e.message||'번호를 열지 못했어요');b.disabled=false;}});
    on('[data-ok]',b=>ok(x,b));
    on('[data-re]',async b=>{const why=prompt('다시 요청하는 이유 (기사에게 보여요)','사진이 흐려요. 다시 찍어 주세요');if(why===null)return;
      await act(b,{act:'rrre',tok:x.tok,why},'다시 요청했어요. 문자 복사로 같은 링크를 다시 보내 주세요.');});
    on('[data-dl]',async b=>{if(!confirm(x.name+' 링크를 취소할까요? 이 링크는 더 이상 못 써요.'))return;await act(b,{act:'rrdel',tok:x.tok});});});
}
async function act(b,o,done){if(busy)return;busy=1;const t=b.textContent;b.disabled=true;b.textContent='처리 중…';
  try{const j=await api(o);if(!j.ok)throw new Error(j.err||'처리하지 못했어요');busy=0;if(done)alert(done);await load();}
  catch(e){alert(e.message||'연결이 불안정해요');b.disabled=false;b.textContent=t;busy=0;}}
async function mk(k,b){const r=riders().find(y=>keyOf(y)===k);if(!r||busy)return;const ph=String((r.info||{}).phone||'').replace(/\D/g,'');if(ph.length<10){alert('휴대폰 번호를 먼저 넣어 주세요');return;}
  busy=1;b.disabled=true;b.textContent='만드는 중…';
  try{const j=await api({act:'rrmk',list:[{name:r.name,phone:ph,birth:birthOf(r),key:k}]});const x=j.ok&&j.list&&j.list[0];if(!x||!x.tok)throw new Error((x&&x.err)||j.err||'만들지 못했어요');
    await copy(MSG(r.name,x.tok));busy=0;await load();alert(r.name+' 링크를 만들고 문자를 복사했어요. 카톡에 붙여 넣어 보내 주세요.');}
  catch(e){alert(e.message||'연결이 불안정해요');b.disabled=false;b.textContent='링크 만들기';busy=0;}}
async function ok(x,b){if(busy)return;const r=riders().find(y=>keyOf(y)===x.key)||riders().find(y=>y.name===x.name&&birthOf(y)===x.birth);
  if(!r){alert('기사 정보에서 '+x.name+'을(를) 찾지 못했어요.');return;}
  if(/다름/.test(x.chk)&&!confirm('자동 확인: '+x.chk+'\n사진과 번호가 맞는 걸 확인했나요?'))return;
  busy=1;b.disabled=true;b.textContent='저장 중…';
  try{const j=await api({act:'rrok',tok:x.tok});if(!j.ok||!j.n)throw new Error(j.err||'확인하지 못했어요');
    const rrn=j.n.slice(0,6)+'-'+j.n.slice(6),k=keyOf(r),prev=EDITS.r[k],at=nowStr();
    const base=prev?Object.assign({},prev.fields):Object.fromEntries(EF.map(([f])=>[f,String((r.info||{})[f]??'')]));base.rrn=rrn;
    EDITS.r[k]={fields:base,at};
    try{await saveEdits();r.info=Object.assign({},r.info,base);r.edited=at;}
    catch(e){if(prev)EDITS.r[k]=prev;else delete EDITS.r[k];busy=0;
      alert('확인은 됐지만 기사 정보 저장이 안 됐어요: '+(e.message||'')+'\n번호: '+rrn+'\n기사 정보에서 직접 넣어 주세요.');await load();return;}
    busy=0;await load();try{render();}catch(e){}}
  catch(e){alert(e.message||'연결이 불안정해요');b.disabled=false;b.textContent='맞아요 · 확인 완료';busy=0;}}
async function load(){try{const j=await api({act:'rrlist'});if(j&&j.ok){L=j.list;ERR='';}else ERR=(j&&j.err)||'불러오지 못했어요';}catch(e){ERR='불러오지 못했어요';}count();draw();}
function mount(){const tb=document.querySelector('.tabs');if(!tb||document.getElementById('t-j'))return false;
  tb.insertAdjacentHTML('beforeend','<button type="button" role="tab" id="t-j" aria-selected="false" style="flex:0 0 auto">원천징수</button>');
  (document.getElementById('qsec')||tb).insertAdjacentHTML('afterend','<section id="jsec"></section>');
  const off=()=>{document.body.classList.remove('jmode');const a=document.getElementById('t-j');if(a)a.setAttribute('aria-selected','false');};
  const hook=()=>{for(const b of tb.querySelectorAll('[role=tab]'))if(b.id!=='t-j'&&!b.__jm){b.__jm=1;b.addEventListener('click',off);}};hook();
  new MutationObserver(hook).observe(tb,{childList:true});
  document.getElementById('t-j').addEventListener('click',()=>{document.body.classList.remove('qmode','amode','cmode','vmode','smode');document.body.classList.add('jmode');
    for(const b of tb.querySelectorAll('[role=tab]'))b.setAttribute('aria-selected',b.id==='t-j');draw();load();window.scrollTo(0,0);});
  return true;}
const iv=setInterval(()=>{if(!window.ROLE)return;if(window.ROLE!=='admin'||window.STAFF){clearInterval(iv);return;}
  if(window.QADM&&document.getElementById('t-q')&&mount()){clearInterval(iv);load();setInterval(()=>{if(!document.hidden)load();},180000);}},600);
})();
