/* 바이크노트 견적서 사진 가격 비교 (12/25) — index.html 의 rQcmp() 가 처음 들어갈 때만 불러옴 */
(()=>{const st=document.createElement('style');st.textContent='.qc{display:block}.qmk{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);background:#fff;border-radius:12px;padding:12px 14px;font:inherit;font-size:15px;cursor:pointer;margin-top:10px;color:var(--ink)}.qmk b{flex:1;text-align:left}.qtip{margin:0;padding-left:18px;color:var(--mute);font-size:13.5px;line-height:1.7}.qalb{display:flex;align-items:center;justify-content:center}.qman{display:block;margin:12px auto 0;background:none;border:0;color:var(--mute);font:inherit;font-size:14px;text-decoration:underline;cursor:pointer;padding:6px}.qr{border-bottom:1px solid var(--line);padding:10px 0;display:flex;flex-direction:column;gap:6px}.qr.qu{background:#FFF7E0;margin:0 -8px;padding:10px 8px;border-radius:10px}.qr2{display:flex;gap:6px;align-items:center}.qr2 .qk{flex:1.2;min-width:0;padding:10px 8px}.qr2 .qa{flex:1;min-width:0;text-align:right;padding:10px}.qw{font-size:14px;color:var(--mute)}.qx{width:36px;height:40px;border:0;background:none;color:var(--mute);font-size:16px;cursor:pointer}.qun{color:#9A6100;font-size:12.5px}.qwarn{color:#B35C00}.qsp{width:34px;height:34px;border:3px solid var(--line);border-top-color:var(--acc2);border-radius:50%;margin:8px auto 12px;animation:qsp .9s linear infinite}@keyframes qsp{to{transform:rotate(360deg)}}.qbig{font-size:24px;font-weight:800}.qbad{color:#C2410C;font-weight:700;margin-top:4px}.qok{color:var(--acc2);font-weight:700;margin-top:4px}.qnc{color:var(--mute);margin-top:6px}.qrr{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--line)}.qrr small{display:block;font-size:13px}.qam{display:block;font-size:16px}.qt{display:inline-block;margin-top:4px;font-size:12px;font-weight:700;color:#fff;border-radius:6px;padding:2px 8px;white-space:nowrap}.qh{background:#C2410C}.qg{background:#2F855A}.qn0{background:#7A828A}.qbt{display:flex;gap:8px;margin-top:12px}';document.head.appendChild(st);})();
// 견적서 사진 가격 비교 (12/25): 사진 → 읽기 → 손님이 확인·수정 → 항목마다 보통 가격과 비교
const QK=[['oil','엔진오일'],['of','오일필터'],['air','에어필터'],['drv','구동계'],['mis','미션오일'],['tf','타이어'],['pf','브레이크 패드'],['dsk','브레이크 디스크'],['bf','브레이크액'],['plug','점화플러그'],['cool','냉각수'],['bat','배터리'],['labor','공임'],['etc','기타']];
const qJo=w=>{const c=String(w).trim(),l=c.charCodeAt(c.length-1);return c+(l>=0xAC00&&l<=0xD7A3?((l-0xAC00)%28?'이':'가'):'이(가)')};const qWon=n=>Math.round(+n||0).toLocaleString('ko-KR');
function qcMk(){if(QC.mk)return QC.mk;const k=window.MS&&BIKE.model?MS.mKey(String(BIKE.model).toLowerCase().replace(/\s/g,'')):'';return k||''}
function rQcmp2(){const A=$('#app');const hd=sub('견적서 가격 비교','#mnt');
 msLoad().then(()=>MS.catLoad()).catch(()=>{}).then(()=>{if(view()!=='qcmp')return;const mk=qcMk(),mn=mk?MS.mName(mk):'차종 고르기';
 const mrow=`<button type="button" class="qmk" id="qmk"><span class="mute">차종</span><b>${esc(mn)}</b><span class="mute">바꾸기 ›</span></button>`;
 if(QC.st==='read'){A.innerHTML=hd+`<main><section class="card qc"><div class="qsp" aria-hidden="true"></div><div class="h" style="text-align:center">견적서 읽는 중…</div><p class="mute" style="text-align:center;margin:6px 0 0">10초쯤 걸려요</p></section></main>`;return}
 if(QC.st==='edit'){const sum=QC.items.reduce((n,x)=>n+(+x.a||0),0);
  A.innerHTML=hd+`<main><section class="card qc">${mrow}<div class="h" style="margin-top:12px">이렇게 읽었어요</div><p class="mute" style="margin:4px 0 8px">틀린 곳이 있으면 고쳐 주세요. 노란 줄은 꼭 확인해 주세요.</p>
<div id="qrows">${QC.items.map((x,i)=>`<div class="qr${x.u?' qu':''}" data-i="${i}"><input class="in qn" value="${esc(x.n)}" placeholder="항목 이름" aria-label="항목 이름"><div class="qr2"><select class="in qk" aria-label="부품 종류">${QK.map(k=>`<option value="${k[0]}"${k[0]===x.k?' selected':''}>${k[1]}</option>`).join('')}</select><input class="in qa" inputmode="numeric" value="${x.a?qWon(x.a):''}" placeholder="금액" aria-label="금액"><span class="qw">원</span><button type="button" class="qx" aria-label="이 줄 지우기">✕</button></div>${x.u?'<small class="qun">흐리게 보여요 · 확인 필요</small>':''}</div>`).join('')}</div>
<button type="button" class="btn line full" id="qadd" style="margin-top:8px">＋ 줄 추가</button>
<p class="mute" id="qsum" style="margin:10px 0 0">${QC.items.length}개 항목 · 합계 ${qWon(sum)}원${QC.total&&QC.total!==sum?` <span class="qwarn">· 적힌 합계 ${qWon(QC.total)}원과 달라요. 빠진 줄이 있는지 봐 주세요.</span>`:''}</p></section>
<button type="button" class="btn acc full" id="qgo" style="margin-top:12px">가격 비교하기</button></main>`;qcEditBind();qcMkBind();return}
 if(QC.st==='res'){A.innerHTML=hd+`<main><p class="mute" style="text-align:center;padding:30px 0">비교하는 중…</p></main>`;qcRes(mk);return}
 A.innerHTML=hd+`<main><section class="card qc"><div style="font-size:34px" aria-hidden="true">📄</div><div class="h" style="margin-top:4px">받은 견적서, 비싼지 확인해 보세요</div><p class="mute" style="margin:6px 0 10px;line-height:1.55">정비소에서 받은 견적서·영수증을 찍으면 항목마다 공식 소비자가·보통 공임과 비교해 드려요.</p>
<ul class="qtip"><li>종이를 펴서 글씨가 화면에 꽉 차게</li><li>그림자 없이 밝은 곳에서</li></ul>${mrow}
<button type="button" class="btn acc full" id="qcam" style="margin-top:12px">📷 사진 찍기</button>
<label class="btn line full qalb" style="margin-top:8px">앨범에서 고르기<input type="file" accept="image/*" id="qfile" hidden></label>
<button type="button" class="qman" id="qman">사진 없이 직접 입력하기</button></section>
<p class="mute" style="font-size:12.5px;margin:10px 4px 0">사진은 읽은 뒤 저장하지 않아요. 한 달에 30번까지 쓸 수 있어요.</p></main>`;
 qcMkBind();
 const go=d=>qcRead(d);
 $('#qcam').onclick=()=>{if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)camOpen(go,1600);else $('#qfile').click()};
 $('#qfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{go(await shrink(f,1600))}catch(_){toast('사진을 읽지 못했어요')}};
 $('#qman').onclick=()=>{QC.items=[{n:'',k:'etc',a:0,u:0}];QC.total=null;QC.st='edit';rQcmp2()};});}
function qcMkBind(){const b=$('#qmk');if(b)b.onclick=()=>MS.pick(qcMk(),k=>{QC.mk=k;rQcmp2()})}
function qcEditBind(){const R=$('#qrows');
 const sumUp=()=>{const s=QC.items.reduce((n,x)=>n+(+x.a||0),0);$('#qsum').innerHTML=`${QC.items.length}개 항목 · 합계 ${qWon(s)}원${QC.total&&QC.total!==s?` <span class="qwarn">· 적힌 합계 ${qWon(QC.total)}원과 달라요. 빠진 줄이 있는지 봐 주세요.</span>`:''}`};
 R.addEventListener('input',e=>{const r=e.target.closest('.qr');if(!r)return;const x=QC.items[+r.dataset.i];if(e.target.classList.contains('qn'))x.n=e.target.value;else if(e.target.classList.contains('qa')){x.a=+e.target.value.replace(/\D/g,'')||0;sumUp()}});
 R.addEventListener('change',e=>{const r=e.target.closest('.qr');if(!r)return;const x=QC.items[+r.dataset.i];if(e.target.classList.contains('qk'))x.k=e.target.value;if(e.target.classList.contains('qa')&&x.a)e.target.value=qWon(x.a);x.u=0;r.classList.remove('qu');const n=r.querySelector('.qun');if(n)n.remove()});
 R.addEventListener('click',e=>{const b=e.target.closest('.qx');if(!b)return;QC.items.splice(+b.closest('.qr').dataset.i,1);rQcmp2()});
 $('#qadd').onclick=()=>{QC.items.push({n:'',k:'etc',a:0,u:0});rQcmp2();setTimeout(()=>{const L=document.querySelectorAll('#qrows .qn');if(L.length)L[L.length-1].focus()},50)};
 $('#qgo').onclick=()=>{QC.items=QC.items.filter(x=>x.n.trim()||x.a);if(!QC.items.some(x=>x.a)){toast('금액을 하나 이상 넣어 주세요');return}if(!qcMk()){toast('차종을 골라 주세요');$('#qmk').click();return}QC.st='res';rQcmp2();window.scrollTo(0,0)}}
async function qcRead(d){QC.st='read';rQcmp2();let j=null;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),45000);
 try{const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'quote',img:String(d).split(',')[1]||'',phone:ME.phone,tok:ME.tok}),signal:ac.signal});j=await r.json()}catch(_){j={ok:false,err:'인터넷 연결을 확인해 주세요'}}finally{clearTimeout(tm)}
 if(view()!=='qcmp')return;
 if(!j||!j.ok){if(j&&j.relogin){logout();return}QC.st='start';rQcmp2();toast(j&&j.again?'잘 안 보여요. 밝은 곳에서 글씨가 꽉 차게 다시 찍어 주세요':((j&&j.err)||'읽지 못했어요'));return}
 QC.items=j.items.map(x=>({n:x.n,k:x.k,a:x.a,u:x.u}));QC.total=j.total||null;
 if(!QC.mk&&j.model&&window.MS){const k=MS.mKey(String(j.model).toLowerCase().replace(/\s/g,''));if(k&&!qcMk())QC.mk=k}
 QC.st='edit';rQcmp2()}
async function qcRes(mk){const L=QC.items,R=await MS.qref(mk,L,BIKE.year).catch(()=>L.map(()=>null));if(view()!=='qcmp'||QC.st!=='res')return;
 const tot=L.reduce((n,x)=>n+(+x.a||0),0);let cs=0,lo=0,hi=0,over=0,top=null,nc=0;
 const rows=L.map((x,i)=>{const r=R[i];if(!r||!x.a){return {x,r:null}}nc++;cs+=x.a;lo+=r.lo;hi+=r.hi;const o=x.a-r.hi,bad=o>Math.max(3000,r.hi*.05);if(bad){over+=o;if(!top||o>top.o)top={o,k:x.k,n:x.n}}return {x,r,hi:bad}});
 const head=nc?(over>0?`<div class="qbad">약 ${qWon(Math.round(over/1000)*1000)}원 높아요${top?' · '+esc(qJo(top.k==='etc'?top.n:(QK.find(q=>q[0]===top.k)||[,top.n])[1]))+' 비싸요':''}</div>`:`<div class="qok">보통 가격이에요</div>`):`<div class="qnc">비교할 수 있는 항목이 없어요</div>`;
 const row=o=>{const x=o.x,r=o.r;const tag=!r?'<span class="qt qn0">확인 필요</span>':o.hi?'<span class="qt qh">높음</span>':'<span class="qt qg">적정</span>';
  const s1=!r?'비교할 가격이 없어요':r.src,s2=!r?'정비소에 확인 · 합계에서 뺐어요':o.hi||!/공식 가격 기준$|보통 작업시간/.test(r.src)?`보통 ${qWon(r.lo)}~${qWon(r.hi)}원`:'보통 가격 범위 안이에요';
  return `<div class="qrr"><span style="flex:1;min-width:0"><b>${esc(x.n||'(이름 없음)')}</b><small class="mute">${esc(s1)}</small><small>${s2}</small></span><span style="text-align:right"><b class="qam">${qWon(x.a)}원</b>${tag}</span></div>`};
 $('#app').innerHTML=sub('견적서 비교 결과','#mnt')+`<main><section class="card qc"><small class="mute">${esc(MS.mName(mk))} · 견적 ${L.length}개 항목 · 합계 ${qWon(tot)}원</small>${nc?`<div style="font-size:15px;margin-top:4px">비교한 ${nc}개 항목</div><div class="qbig">${qWon(cs)}원</div><div>보통 <b>${qWon(lo)} ~ ${qWon(hi)}원</b></div>`:''}${head}</section>
<section class="card qc" style="margin-top:12px"><div class="h">항목별</div>${rows.map(row).join('')}<p class="mute" style="font-size:12.5px;margin:10px 0 0;line-height:1.5">가격 기준: 제조사 공식 소비자가 (2026.12) · 온라인 판매가 (12월 확인). 참고용이에요. 차 상태·지역에 따라 달라질 수 있어요.</p></section>
<div class="qbt"><button type="button" class="btn line full" id="qshop">다른 정비소 찾기</button><button type="button" class="btn acc full" id="qsave">정비 기록에 저장</button></div>
<button type="button" class="qman" id="qedit">읽은 내용 고치기</button></main>`;
 $('#qshop').onclick=()=>{rMnt.seg='shop';location.hash='#mnt'};
 $('#qedit').onclick=()=>{QC.st='edit';rQcmp2()};
 $('#qsave').onclick=()=>{const nm=Object.keys(MAP);const it=[...new Set(L.filter(x=>x.k!=='labor').map(x=>{const n=x.k==='tf'?'앞 타이어':x.k==='pf'?'앞 브레이크 패드':x.k==='drv'?'구동계 세트 (벨트 포함)':nm.find(n=>MAP[n]===x.k);return n||String(x.n||'').trim().slice(0,30)}).filter(Boolean))];
  QPRE={items:it,cost:tot,memo:'견적서 비교로 저장',qj:nc?(over>0?'hi':'ok'):''};QC={st:'start',items:[],total:null,mk:QC.mk};location.hash='#madd'}}
window.rQcmp2=rQcmp2;
