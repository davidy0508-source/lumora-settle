// 정비소 후기·별점 (12/25 대표 승인 시안) — 정비소 화면·후기 쓰기·신고. 들어갈 때만 불러옴
(function(){
const RVU='https://lumora-hub.lumora-kr.workers.dev/rv';
const TG=[['ok','가격 적정'],['ex','설명 잘해요'],['fa','빨라요'],['ki','친절해요'],['re','다시 갈래요'],['hi','가격 비쌌어요'],['sl','오래 걸렸어요']],TN=Object.fromEntries(TG);
const SL=['','별로였어요','아쉬웠어요','보통이에요','좋았어요','최고예요'];
const key=n=>String(n||'').replace(/\s/g,'').slice(0,40);
const mn=k=>(window.MS&&MS.mName(k))||String(k||'').toUpperCase();
const st=(s,c)=>'★'.repeat(s)+'<span class="rvo">'+'★'.repeat(5-s)+'</span>';
const myRec=n=>(BIKE.hist||[]).filter(h=>key(h.shop)===key(n)).sort((a,b)=>String(b.d||'').localeCompare(String(a.d||'')));
const CSS=`.rvb{background:#fff;border-radius:18px;padding:18px 16px;margin-bottom:12px}.rvb h2{margin:0;font-size:20px}.rvb .ad{font-size:13px;color:var(--mute);margin-top:4px}
.rvsc{display:flex;align-items:center;gap:14px;margin-top:14px}.rvsc .n{font-size:36px;font-weight:900;line-height:1}.rvsc .s{color:#E3A008;font-size:19px;letter-spacing:1px}.rvsc small{display:block;color:var(--mute);font-size:12.5px;margin-top:2px}
.rvo{color:#D8D4CE}.rvbr{display:flex;align-items:center;gap:8px;font-size:13px;margin:7px 0}.rvbr .t{width:92px;flex:none}.rvbr .b{flex:1;height:8px;background:#ECEBE8;border-radius:4px;overflow:hidden}.rvbr .b i{display:block;height:100%;background:var(--acc2)}.rvbr .v{width:40px;text-align:right;color:var(--mute);font-size:12.5px}
.rvlh{display:flex;justify-content:space-between;align-items:center;margin:4px 4px 8px;font-size:14px}.rvw{font:inherit;font-size:13.5px;font-weight:800;color:var(--acc2);background:var(--accbg);border:0;border-radius:10px;padding:8px 12px;cursor:pointer}
.rvi{background:#fff;border-radius:14px;padding:13px 14px;margin-bottom:8px}.rvi .tp{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--mute)}.rvi .tp b{color:var(--ink);font-size:13.5px}.rvi .tp b span.s{color:#E3A008;margin-right:4px}
.rvi p{margin:6px 0 4px;font-size:14.5px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere}.rvi .tg{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 2px}.rvi .tg i{font-style:normal;font-size:11.5px;font-weight:700;color:var(--acc2);background:var(--accbg);border-radius:6px;padding:2px 6px}
.rvi .ft{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px}.rvi .vf{font-size:12px;color:var(--acc2);font-weight:700}.rvi .rp{font:inherit;font-size:12px;color:#8a9096;background:none;border:0;padding:6px 2px;cursor:pointer;flex:none}
.rvem{text-align:center;color:var(--mute);font-size:14px;padding:26px 10px;background:#fff;border-radius:14px;line-height:1.6}
.rvs .sh{max-height:92vh;overflow-y:auto}.rvs h2{margin:4px 0 2px;font-size:18px}.rvs .q{font-size:13px;color:var(--mute);margin:0}
.rvstars{display:flex;gap:6px;justify-content:center;margin:16px 0 2px}.rvstars button{font:inherit;font-size:40px;line-height:1;color:#D8D4CE;background:none;border:0;padding:2px 4px;cursor:pointer;-webkit-tap-highlight-color:transparent}.rvstars button.on{color:#E3A008}
.rvsl{text-align:center;font-size:13.5px;color:var(--mute);min-height:20px}.rvlb{font-size:13px;font-weight:700;margin:14px 0 0}
.rvch{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.rvch button{font:inherit;font-size:14px;padding:8px 12px;border-radius:20px;background:#fff;border:1px solid var(--line);color:var(--ink);cursor:pointer}.rvch button[aria-pressed=true]{background:var(--accbg);border-color:var(--acc2);color:var(--acc2);font-weight:700}
.rvs textarea{width:100%;box-sizing:border-box;min-height:80px;margin-top:12px;border:1px solid var(--line);border-radius:14px;padding:12px;font:inherit;font-size:15px;resize:vertical;background:#fff;color:var(--ink)}
.rvau{background:var(--accbg);color:#0d5c3f;border-radius:12px;padding:10px 12px;font-size:13px;margin-top:10px}.rvnt{font-size:12px;color:var(--mute);line-height:1.55;margin:8px 0 0}
.rvs .bt2{display:flex;flex-direction:column;gap:8px;margin-top:14px}.rvs .bt2 button{height:52px;border-radius:14px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}.rvs .go{background:#17191B;color:#fff;border:0}.rvs .go:disabled{opacity:.45}.rvs .nx{background:#fff;color:var(--ink);border:1px solid #D6D2CC}`;
if(!document.getElementById('rvcss')){const s=document.createElement('style');s.id='rvcss';s.textContent=CSS;document.head.appendChild(s)}
async function post(o){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);
 try{const r=await fetch(RVU,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({phone:ME.phone,tok:ME.tok,cname:ME.name},o)),signal:ac.signal,credentials:'omit'});return await r.json()}catch(e){return {ok:false,err:'인터넷 연결을 확인해 주세요'}}finally{clearTimeout(tm)}}
const skip=n=>{let k={};try{k=JSON.parse(ls.get('rvsk')||'{}')||{}}catch(e){}k[key(n)]=Date.now();ls.set('rvsk',JSON.stringify(k))};
const nameOf=()=>{try{return decodeURIComponent(location.hash.split('/').slice(1).join('/'))}catch(e){return ''}};
let CUR=null;
window.rShop2=async function(){const n=nameOf().slice(0,40);if(!n){location.hash='#mnt';return}
 const I=shopInfo(n);
 $('#app').innerHTML=sub(n,'#mnt')+`<main><div id="rvx"><p class="mute" style="text-align:center;padding:30px 0">불러오는 중…</p></div></main>`;
 let j=null;try{const r=await fetch(RVU+'?n='+encodeURIComponent(n),{credentials:'omit',cache:'no-store'});j=await r.json()}catch(e){j=null}
 if(view()!=='shop'||nameOf().slice(0,40)!==n)return;
 const el=$('#rvx');if(!el)return;CUR=n;
 const S=j&&j.ok&&j.sum,L=j&&j.ok?j.list||[]:[],can=myRec(n).length>0;
 const bar=(t,w,v)=>`<div class="rvbr"><span class="t">${t}</span><span class="b"><i style="width:${Math.round(w)}%"></i></span><span class="v">${v}</span></div>`;
 let bars='';if(S){if(S.q)bars+=bar('가격 적정',S.qo/S.q*100,Math.round(S.qo/S.q*100)+'%');[['ex','설명 잘해요'],['fa','빨라요'],['ki','친절해요'],['re','다시 갈래요']].forEach(([g,t])=>{const c=S.t[g]||0;if(c)bars+=bar(t,c/S.n*100,c+'명')});}
 const top=`<section class="rvb"><h2>${esc(n)}${n===SHOP_BNC?' <span style="font-size:12px;color:var(--acc2);background:var(--accbg);border-radius:6px;padding:2px 6px;vertical-align:3px">제휴</span>':''}</h2>${I?`<div class="ad">수원시 ${esc(I.gu)} ${esc(I.addr)}</div>`:''}
 ${S?`<div class="rvsc"><span class="n">${S.s.toFixed(1)}</span><span><span class="s">${st(Math.round(S.s))}</span><small>정비 기록 남긴 손님 ${S.n}명</small></span></div><div style="margin-top:10px">${bars}</div>`:`<p class="mute" style="font-size:14px;margin:12px 0 0">아직 후기가 없어요.</p>`}
 ${I?shopActs(n):''}</section>`;
 const item=r=>{const v=[];if(r.it&&r.it.length)v.push(r.it.join('·')+' 정비 기록');if(r.qj)v.push('견적 비교: '+(r.qj==='ok'?'적정':'높음'));const dm=r.d?(+r.d.slice(5,7))+'월':'';
  return `<div class="rvi"><div class="tp"><b><span class="s">${st(r.s)}</span>${esc(r.md?mn(r.md)+' 타는 손님':'손님')}</b><span>${dm}</span></div>${r.tg&&r.tg.length?`<div class="tg">${r.tg.map(g=>`<i>${esc(TN[g]||'')}</i>`).join('')}</div>`:''}${r.tx?`<p>${esc(r.tx)}</p>`:''}<div class="ft"><span class="vf">✓ ${esc(v.join(' · ')||'정비 기록 있음')}</span><button type="button" class="rp" data-rp="${esc(r.id)}">신고</button></div></div>`};
 el.innerHTML=top+`<div class="rvlh"><b>후기 ${L.length}개</b>${can?`<button type="button" class="rvw" id="rvw">후기 남기기</button>`:''}</div>`+(L.length?L.map(item).join(''):`<div class="rvem">${can?'첫 후기를 남겨 주세요.':'이 정비소에서 정비 받고<br>정비 기록을 남기면 후기를 쓸 수 있어요.'}</div>`)+`<p class="mute" style="text-align:center;font-size:12px;margin:10px 0 0">별점은 이 앱에서 정비 기록을 남긴 손님만 줄 수 있어요</p>`;
 const w=$('#rvw');if(w)w.onclick=()=>rvSheet(n,'',0);
 el.querySelectorAll('[data-rp]').forEach(b=>b.onclick=async()=>{if(!confirm('이 후기를 신고할까요?\n신고가 쌓이면 숨겨져요.'))return;b.disabled=true;const r=await post({op:'rp',shop:n,id:b.dataset.rp});toast(r&&r.ok?'신고했어요':(r&&r.err)||'신고하지 못했어요');if(r&&r.relogin)logout()});
};
window.rvSheet=async function(n,hid,auto){if(document.querySelector('.rvs'))return;const R=myRec(n),h=R.find(x=>x.id===hid)||R[0];if(!h){toast('이 정비소 정비 기록을 먼저 남겨 주세요');return}
 let s=0;const tg=new Set();let tx='';
 const o=document.createElement('div');o.className='msh rvs';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','rvh');
 const won=v=>Number(v||0).toLocaleString('ko-KR');const dd=h.d?(+h.d.slice(5,7))+'월 '+(+h.d.slice(8,10))+'일':'';
 o.innerHTML=`<div class="bk"></div><div class="sh"><div class="gr"></div><h2 id="rvh">${esc(n)}, 어땠어요?</h2><p class="q">${esc([dd,(h.items||[]).slice(0,3).join(' · '),h.cost?won(h.cost)+'원':''].filter(Boolean).join(' · '))}</p>
 <div class="rvstars" role="radiogroup" aria-label="별점">${[1,2,3,4,5].map(i=>`<button type="button" role="radio" aria-checked="false" aria-label="별 ${i}개" data-s="${i}">★</button>`).join('')}</div><div class="rvsl" id="rvsl">별을 눌러 주세요</div>
 <div class="rvlb">해당하는 것 골라 주세요</div><div class="rvch">${TG.map(([g,t])=>`<button type="button" aria-pressed="false" data-g="${g}">${t}</button>`).join('')}</div>
 <textarea id="rvtx" maxlength="200" placeholder="한 줄 후기 (선택)"></textarea>
 ${h.qj?`<div class="rvau">✓ 견적 비교 결과(${h.qj==='ok'?'적정':'높음'})가 후기에 같이 붙어요</div>`:''}
 <p class="rvnt">이름·전화번호는 안 보여요 ("${esc(BIKE.model?mn(BIKE.model):'내 차')} 타는 손님"으로 표시). 글에 전화번호를 쓰면 자동으로 가려요. 정비소마다 1명이 1개 남기고, 다시 쓰면 바뀌어요.</p>
 <div class="bt2"><button type="button" class="go" id="rvgo" disabled>후기 올리기</button><button type="button" class="nx" id="rvnx">${auto?'다음에 할게요':'닫기'}</button></div></div>`;
 document.body.appendChild(o);document.body.style.overflow='hidden';
 const close=()=>{if(!o.isConnected)return;o.remove();document.body.style.overflow='';removeEventListener('popstate',pop)};
 const pop=()=>close();try{history.pushState({rvs:1},'')}catch(e){}addEventListener('popstate',pop);
 const back=()=>{if(o.isConnected){close();try{history.back()}catch(e){}}};
 const drawS=()=>{o.querySelectorAll('[data-s]').forEach(b=>{const on=+b.dataset.s<=s;b.classList.toggle('on',on);b.setAttribute('aria-checked',String(+b.dataset.s===s))});$('#rvsl').textContent=s?SL[s]:'별을 눌러 주세요';$('#rvgo').disabled=!s};
 o.querySelector('.rvstars').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;s=+b.dataset.s;drawS()};
 o.querySelector('.rvch').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;tg.has(g)?tg.delete(g):tg.add(g);b.setAttribute('aria-pressed',String(tg.has(g)))};
 o.querySelector('.bk').onclick=()=>{if(auto)skip(n);back()};
 $('#rvnx').onclick=()=>{if(auto)skip(n);back()};
 if(!auto)post({op:'my',shop:n}).then(r=>{if(!o.isConnected||!r||!r.ok||!r.my)return;if(s)return;s=r.my.s;(r.my.tg||[]).forEach(g=>{tg.add(g);const b=o.querySelector(`[data-g="${g}"]`);if(b)b.setAttribute('aria-pressed','true')});const t=$('#rvtx');if(t&&!t.value)t.value=r.my.tx||'';drawS();$('#rvgo').textContent='후기 고치기'});
 $('#rvgo').onclick=async()=>{if(!s)return;const b=$('#rvgo');b.disabled=true;b.textContent='올리는 중…';
  // 방금 저장한 정비 기록이 서버에 올라갈 때까지 잠깐 기다림 (최대 12초)
  for(let i=0;i<24&&ls.get('pend')==='1';i++){if(i===0)bnPush();await new Promise(r=>setTimeout(r,500))}
  const r=await post({op:'add',shop:n,hid:h.id,s,tg:[...tg],tx:$('#rvtx').value.trim().slice(0,200)});
  if(r&&r.ok){skip(n);if(window.MS&&MS.rvRe)MS.rvRe();toast('후기를 올렸어요');back();if(view()==='shop'&&CUR===n)setTimeout(()=>window.rShop2(),250);return}
  if(r&&r.relogin){back();logout();return}
  b.disabled=false;b.textContent='후기 올리기';toast((r&&r.err)||'올리지 못했어요')};
};
})();
