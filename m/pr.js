/* 바이크노트 사진으로 정비 기록 (12/25) — 다른 정비소 영수증·계기판 사진을 읽어 칸을 채움.
   index.html 이 [영수증 찍기]·[계기판 찍기]를 누를 때만 불러옴. 사진은 읽기만 하고 저장하지 않음. */
(()=>{const st=document.createElement('style');st.textContent='.prY,.prY:focus{background:#FFF3C4!important;color:#17191B!important}.prban{background:#FFF7E0;color:#5C4300;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.5}.prban b{display:block;font-size:15px}.prwarn{color:#9A4A00;font-size:13px;margin-top:6px}.prsp{width:34px;height:34px;border:3px solid var(--line);border-top-color:var(--acc2);border-radius:50%;margin:6px auto 12px;animation:prsp .9s linear infinite}@keyframes prsp{to{transform:rotate(360deg)}}.prko{display:flex;gap:12px;align-items:center;background:#FFF7E0;color:#17191B;border-radius:14px;padding:12px;margin-bottom:10px}.prko img{width:96px;height:64px;object-fit:cover;border-radius:10px;flex-shrink:0}.prko b{font-size:24px;display:block}.prko small{font-size:13px;color:#6B5A2E}.prb{display:flex;gap:8px;margin-bottom:2px}.prb button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;border-radius:14px;padding:13px 14px;font:inherit;text-align:left;cursor:pointer;min-height:76px}.prb b{font-size:15.5px}.prb small{font-size:12.5px;color:var(--mute);line-height:1.35}.prb .pr1{flex:1.4;border:0;background:#EEF7F2}.prb .pr1 b{color:#0F7A52}.prb .pr2{flex:1;border:1px solid var(--line);background:#fff;color:var(--ink)}.prb button:active{transform:scale(.98)}#prm .prban{margin-top:10px}';document.head.appendChild(st);})();
(()=>{
 const KM={oil:'엔진오일',of:'오일필터',air:'에어필터',drv:'구동계 세트 (벨트 포함)',belt:'구동벨트',wr:'웨이트 롤러',clu:'클러치',mis:'미션오일',tf:'앞 타이어',tr:'뒤 타이어',tire:'뒤 타이어',pf:'앞 브레이크 패드',pr:'뒤 브레이크 패드',pad:'앞 브레이크 패드',bf:'브레이크액',plug:'점화플러그',cool:'냉각수',bat:'배터리',punc:'펑크 수리'};
 const UNSURE={tire:1,pad:1};
 // 사진 받기: 앱 안 카메라(있으면) 또는 앨범
 function take(mx,go){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&typeof camOpen==='function')return camOpen(go,mx);
  const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=async()=>{const x=f.files[0];if(!x)return;try{go(await shrink(x,mx))}catch(_){toast('사진을 읽지 못했어요')}};f.click()}
 // 읽는 중 표시
 function wait(t){const o=document.createElement('div');o.className='psh';o.innerHTML=`<div class="bk"></div><div class="bd" role="dialog" aria-label="${esc(t)}" style="text-align:center"><div class="gr"></div><div class="prsp" aria-hidden="true"></div><h2 style="margin:0">${esc(t)}</h2><p class="mute" style="margin:6px 0 4px">10초쯤 걸려요</p></div>`;document.body.appendChild(o);return ()=>o.remove()}
 async function ask(kind,d){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),45000);
  try{const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,img:String(d).split(',')[1]||'',phone:ME.phone,tok:ME.tok}),signal:ac.signal});return await r.json()}
  catch(_){return {ok:false,err:'인터넷 연결을 확인해 주세요. 직접 입력해도 돼요'}}finally{clearTimeout(tm)}}
 function fail(j){if(j&&j.relogin){logout();return}toast(j&&j.again?'잘 안 보여요. 밝은 곳에서 글씨가 꽉 차게 다시 찍어 주세요':((j&&j.err)||'읽지 못했어요. 직접 입력해 주세요'))}
 // 영수증 → 이력 칸 값
 function shopOf(n){n=String(n||'').trim();if(!n)return '';const q=n.replace(/\s/g,'');if(/비앤씨|b&c|bnc/i.test(q))return SHOP_BNC;
  let L=[];try{L=SHOPS.map(x=>x[1]).filter(Boolean)}catch(_){}const hit=L.find(x=>{const y=x.replace(/\s/g,'');return y===q||y.includes(q)&&q.length>=3||q.includes(y)&&y.length>=3});return hit||n.slice(0,40)}
 function fromRcpt(j){const today=new Date(Date.now()+9*36e5).toISOString().slice(0,10);
  const items=[],unc=new Set(),seen=new Set();let lab=0;
  (j.items||[]).forEach(x=>{if(x.k==='labor')return;const n=KM[x.k]||String(x.n||'').trim().slice(0,30);if(!n||seen.has(n))return;seen.add(n);items.push(n);if(x.u||UNSURE[x.k]||!KM[x.k])unc.add(n)});
  const sum=(j.items||[]).reduce((s,x)=>s+(+x.a||0),0),cost=j.total||sum||0;
  const d=j.d&&j.d<=today&&j.d>='2000-01-01'?j.d:'';
  const memo=(j.items||[]).filter(x=>x.a).map(x=>`${String(x.n||'').slice(0,20)} ${(+x.a).toLocaleString('ko-KR')}`).join(' · ').slice(0,200);
  return {d,km:j.km||0,shop:shopOf(j.shop),items,unc,cost,memo};}
 // 주행거리가 이상하면 알림 (줄었거나 너무 많이 늘었을 때)
 function kmWarn(km,d){if(!km)return '';const H=(BIKE.hist||[]).filter(h=>h.km);const before=H.filter(h=>!d||String(h.d||'')<=d).reduce((m,h)=>Math.max(m,+h.km||0),0);
  if(before&&km<before)return `전 기록(${before.toLocaleString('ko-KR')}km)보다 작아요. 한 번 확인해 주세요`;const cur=+BIKE.km||0;if(cur&&km>cur+30000)return '지금 km보다 3만km 넘게 많아요. 한 번 확인해 주세요';return ''}
 window.PR={
  receipt(done){take(1600,async d=>{const cl=wait('영수증 읽는 중…');const j=await ask('rcpt',d);cl();if(!j||!j.ok){fail(j);return}done(fromRcpt(j))})},
  odo(done){take(1024,async d=>{const cl=wait('계기판 읽는 중…');const j=await ask('codo',d);cl();if(!j||!j.ok){fail(j);return}done(j.km,d)})},
  kmWarn,
  // 정비 이력 등록 화면에 버튼 달기
  bind(F){const $=q=>document.querySelector(q),M=$('#prm');
   M.innerHTML='<div class="prb"><button type="button" id="prr" class="pr1"><b>📷 영수증 찍기</b><small>날짜·정비소·항목·금액<br>자동으로 채워요</small></button><button type="button" id="pro" class="pr2"><b>🏍 계기판 찍기</b><small>주행거리만<br>읽어요</small></button></div><div id="prb2"></div>';
   const yl=el=>{el.classList.add('prY');el.addEventListener('input',()=>el.classList.remove('prY'),{once:true})};
   const kmChk=()=>{const el=$('#prw');if(el)el.textContent=kmWarn(Number($('#mk').value.replace(/\D/g,''))||0,$('#md').value)};
   const ban=(t,s)=>{$('#prb2').innerHTML=`<div class="prban"><b>${t}</b>${s}<div class="prwarn" id="prw"></div></div>`;kmChk()};
   $('#prr').onclick=()=>PR.receipt(r=>{if(view()!=='madd')return;
    if(r.d){$('#md').value=r.d;yl($('#md'))}if(r.km){$('#mk').value=r.km;yl($('#mk'))}if(r.shop){F.shop(r.shop);$('#ms').classList.add('prY')}
    r.items.forEach(x=>{F.sel.add(x);if(r.unc.has(x))F.unc.add(x)});if(r.cost){$('#mc').value=r.cost.toLocaleString('ko-KR');yl($('#mc'))}if(r.memo&&!$('#mm').value.trim())$('#mm').value=r.memo;
    F.drawSel();F.drawC();ban('📷 사진에서 읽었어요','노란 칸만 확인하고, 틀린 곳은 눌러서 고쳐 주세요'+(r.d?'':'. 날짜는 못 읽어서 오늘로 뒀어요'));window.scrollTo(0,0)});
   $('#pro').onclick=()=>PR.odo(km=>{if(view()!=='madd')return;$('#mk').value=km;yl($('#mk'));ban('🏍 계기판에서 읽었어요',`${km.toLocaleString('ko-KR')}km 맞는지 확인해 주세요`)});
   $('#mk').addEventListener('change',kmChk);$('#md').addEventListener('change',kmChk)},
  // 계기판 주행거리 시트
  kmSheet(o){PR.odo((km,img)=>{if(!o.isConnected)return;const k=o.querySelector('#ksk');k.value=km;k.classList.add('prY');k.addEventListener('input',()=>k.classList.remove('prY'),{once:true});
   const pv=Number(BIKE.km)||0,at=BIKE.kmAt?Math.max(1,Math.round((Date.now()-new Date(BIKE.kmAt))/864e5)):0;
   o.querySelector('#ksr').innerHTML=`<div class="prko"><img src="${img}" alt=""><div><small>계기판 사진에서 읽었어요</small><b>${km.toLocaleString('ko-KR')} km</b>${pv?`<small>${km>=pv?`지난 기록 ${pv.toLocaleString('ko-KR')}km → ${at?at+'일 동안 ':''}${(km-pv).toLocaleString('ko-KR')}km 탔어요`:'전에 넣은 km보다 작아요. 확인해 주세요'}</small>`:''}</div></div>`})}
 };
})();
