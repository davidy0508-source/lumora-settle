// 판례 탭 (판례 탭을 열 때만 불러옴)
{const st=document.createElement("style");st.textContent=".prf{display:flex;gap:8px}.prf .fi{flex:1;min-width:0}.prf .btn{width:auto;flex:0 0 76px;padding:12px 8px}\n.prlist{display:flex;flex-direction:column;gap:10px}\n.prc{text-align:left;gap:6px;width:100%;font:inherit;color:var(--ink);border:0;cursor:pointer}.prc>div{width:100%}\n.prraw{background:var(--soft)}\n.prh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.prh b{font-size:16px}.prh span{color:var(--mute);font-size:13px;white-space:nowrap}\n.prt{font-weight:700;font-size:17px;line-height:1.45;word-break:keep-all}.prn{font-size:15.5px;line-height:1.5;word-break:keep-all}\n.prtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.prsec{margin-top:6px}\n.prmore{background:var(--card);color:var(--blueT)}\n.prh1{font-size:23px;line-height:1.4;word-break:keep-all}\n.prbig{font-size:17px;line-height:1.7;font-weight:600;word-break:keep-all}\n.prp{font-size:16px;line-height:1.8;margin:0 0 8px;word-break:keep-all;white-space:pre-line}\n.prol,.prul{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:10px;font-size:16px;line-height:1.75;word-break:keep-all}\n.prkeep{border-left:5px solid var(--blue)}.prwin{border-left:5px solid var(--grn)}.prw2{margin:6px 0 0;color:var(--sub)}.prorig summary{font-weight:700}.prob{display:flex;flex-direction:column;gap:12px;margin-top:10px}.prv{border-left:5px solid var(--grn)}\n.prbtns{display:flex;gap:8px}.prbtns .btn{flex:1;font-size:16px}.prbtns .btn[aria-pressed=true]{background:var(--grnS);color:var(--grn)}\n.prfull h3{font-size:16px;margin:18px 0 6px;color:var(--blueT)}.prfull{padding-bottom:14px}\n.prdl{margin:0 0 12px}.prdl dt{font-weight:700;margin-top:10px}.prdl dd{margin:2px 0 0;color:var(--sub);line-height:1.6}\n.prback{text-align:left;background:none;border:0;padding:8px 0;min-height:44px;cursor:pointer}\n#prdet{display:flex;flex-direction:column;gap:14px}\n@media(min-width:900px){#prdet,body[data-r=panre] .prlist{max-width:780px}}";document.head.appendChild(st)}
const PR={API:'https://www.law.go.kr/DRF/',OC:'lumorastudy',easy:null,ez:false,q:'',cat:'전체',sup:true,res:[],total:0,page:1,busy:false,err:'',last:null,id:null,det:{},dErr:'',lim:20};
const PRCAT=['전체','민사','형사','행정','세금','가사','특허','설명 있는 것','★ 저장'];
const prCat=k=>/세무/.test(k)?'세금':/행정/.test(k)?'행정':/특허/.test(k)?'특허':/가사/.test(k)?'가사':/형사/.test(k)?'형사':/민사/.test(k)?'민사':(k||'기타');
const prNo=s=>{s=String(s||'').trim();const m=s.match(/^(.+?)-(\d{4})-([가-힣]+)-(\d+)$/);return m?m[2]+m[3]+m[4]:s};
const prDate=s=>String(s||'').trim().replace(/^(\d{4})(\d{2})(\d{2})$/,'$1.$2.$3').replace(/\.0?/g,'.').replace(/^(\d{4})\.(\d+)\.(\d+)$/,(a,y,m,d)=>y+'.'+(+m)+'.'+(+d)+'.');
const PST=()=>{if(!S.D.pstar)S.D.pstar={};return S.D.pstar};
async function prLoadEasy(){if(PR.easy||PR.ez)return;PR.ez=true;try{const r=await fetch('/study/panre/easy.json?t='+Math.floor(Date.now()/600000));PR.easy=r.ok?await r.json():{items:[]}}catch(e){PR.easy={items:[]}}PR.ez=false;if(/^(panre|prd)$/.test(route()))prPaint()}
const prEasyBy=id=>((PR.easy||{}).items||[]).find(x=>String(x.id)===String(id));
// 쉬운 설명 본문(story·view·keep)은 판례를 열 때만 ez/<번호%200>.json 에서 불러옴
function prEzD(ez){if(!ez||ez.story!==undefined)return 1;const b=Number(ez.id)%200;PR.ezb=PR.ezb||{};if(PR.ezb[b])return 0;
  PR.ezb[b]=1;fetch('/study/panre/ez/'+b+'.json?t='+Math.floor(Date.now()/600000)).then(r=>{if(!r.ok)throw 0;return r.json()}).then(m=>{for(const x of (PR.easy||{}).items||[]){const d=m[x.id];if(d)Object.assign(x,d)}}).catch(()=>{delete PR.ezb[b];PR.ezE=1}).then(()=>{if(route()==='prd')prPaint()});return 0}
async function prFetch(u){const r=await fetch(PR.API+u+(u.includes('?')?'&':'?')+'OC='+PR.OC+'&type=JSON');if(!r.ok)throw new Error('법제처 응답 '+r.status);const t=await r.text();try{return JSON.parse(t)}catch(e){throw new Error('법제처 자료를 읽지 못했어요')}}
async function prSearch(more){
  if(PR.busy)return;const q=PR.q.trim();if(PR.cat==='★ 저장'||PR.cat==='설명 있는 것'){prPaint();return}
  PR.busy=true;PR.err='';if(!more){PR.page=1;PR.res=[];PR.total=0}else PR.page++;prPaint();
  const isNo=/^\d{2,4}\s*[가-힣]{1,3}\s*\d+$/.test(q);
  let u='lawSearch.do?target=prec&display=100&page='+PR.page+'&sort=ddes';
  if(isNo)u+='&nb='+encodeURIComponent(q.replace(/\s/g,''));else if(q)u+='&search=2&query='+encodeURIComponent(q);
  if(PR.sup&&!isNo)u+='&org=400201';
  try{const j=(await prFetch(u)).PrecSearch||{};const it=[].concat(j.prec||[]);PR.total=+j.totalCnt||0;const seen=new Set(PR.res.map(x=>x.no));
    for(const x of it){const no=prNo(x['사건번호']);if(seen.has(no))continue;seen.add(no);PR.res.push({id:x['판례일련번호'],no,d:prDate(x['선고일자']),court:x['법원명']||x['데이터출처명']||'',nm:x['사건명']||'',k:prCat(x['사건종류명']),typ:x['판결유형']||''})}
    PR.last=q}catch(e){PR.err='판례를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 해 보세요.';if(more)PR.page--}
  PR.busy=false;prPaint()}
function prCard(x){const ez=x.ez||prEasyBy(x.id),st=PST()[x.id];
  if(ez)return `<button class="card prc" data-prid="${esc(x.id)}"><div class="prh"><b>${esc(ez.no)}</b><span>${esc(ez.court)} ${esc(prDate(ez.d))}</span></div><div class="prt">${esc(ez.t)}</div><div class="sub">${esc(ez.one)}</div><div class="prtags"><span class="tag b">${esc(ez.cat||'')}</span>${(ez.tags||[]).slice(0,3).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${ez.full?'<span class="tag o">전원합의체</span>':''}${st&&st.s?'<span class="tag g">★</span>':''}</div></button>`;
  return `<button class="card prc prraw" data-prid="${esc(x.id)}"><div class="prh"><b>${esc(x.no)}</b><span>${esc(x.court)} ${esc(x.d)}</span></div><div class="prn">${esc(x.nm||'(사건명 없음)')}</div><div class="prtags"><span class="tag">${esc(x.k)}</span>${x.typ?`<span class="tag">${esc(x.typ)}</span>`:''}${st&&st.q?'<span class="tag o">설명 요청함</span>':''}${st&&st.s?'<span class="tag g">★</span>':''}<span class="small">원문 보기 ›</span></div></button>`}
// 검색: 낱말 단위로 찾기 (예: '사기'는 '수사기관'·'군사기지'에 안 걸림). 키워드·제목에 있는 판례를 먼저 보여 줌
const PRJ='이|가|을|를|은|는|와|과|로|으로|의|에|에서|도|만|죄|예요|이에요|입니다|다|꾼|범|미수';
function prRx(q){const e=q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^가-힣])'+e+'|'+e+'(?=$|[^가-힣]|'+PRJ+')','i')}
function prRank(E,q){if(!PR.rk||PR.rk.q!==q||PR.rk.n!==E.length){const rx=prRx(q),a=[],b=[];
  const nq=q.replace(/\s/g,'');
  for(const x of E){
    if(String(x.no||'').replace(/\s/g,'').toLowerCase().includes(nq)||rx.test([x.t].concat(x.tags||[]).join(' ')))a.push(x);else if(rx.test([x.one,x.story,x.view,x.keep,x.why,x.life,x.win].join(' ')))b.push(x)}
  PR.rk={q,n:E.length,L:a.concat(b)}}
  return PR.rk.L}
function prList(){
  const E=(PR.easy||{}).items||[],q=PR.q.trim().toLowerCase(),c=PR.cat;
  if(!PR.easy)return '<p class="empty">불러오는 중…</p>';
  if(c==='★ 저장'){const L=Object.entries(PST()).filter(([,v])=>v.s).sort((a,b)=>(b[1].u||0)-(a[1].u||0));return L.length?L.map(([id,v])=>prCard({id,no:v.no,d:v.d,court:v.court,nm:v.nm,k:v.k})).join(''):'<p class="empty">아직 저장한 판례가 없어요.<br>판례를 열고 ★ 저장을 누르면 여기 모여요.</p>'}
  const ezM=(q?prRank(E,q):E).filter(x=>c==='전체'||c==='설명 있는 것'||x.cat===c);
  let h='';
  if(c==='설명 있는 것'){return ezM.length?`<p class="sub">쉬운 설명 ${ezM.length}건${q?` · '${esc(PR.q.trim())}'`:''}</p>`+ezM.slice(0,PR.lim).map(x=>prCard({id:x.id,ez:x})).join('')+(ezM.length>PR.lim?'<button class="btn prmore" data-prlim="1">더 보기</button>':''):'<p class="empty">맞는 쉬운 설명이 아직 없어요.</p>'}
  const ids=new Set(ezM.map(x=>String(x.id)));
  if(ezM.length)h+=`<p class="sub prsec">쉬운 설명 있는 판례 ${ezM.length}건</p>`+ezM.slice(0,q?50:6).map(x=>prCard({id:x.id,ez:x})).join('');
  const R=PR.res.filter(x=>!ids.has(String(x.id))&&(c==='전체'||x.k===c));
  const lab=PR.last===null?'':PR.last?`'${esc(PR.last)}' 찾은 판례`:'최근 대법원 판례';
  if(PR.err)h+=`<p class="empty">${esc(PR.err)}<br><button class="chip" data-prgo="1">다시 해 보기</button></p>`;
  else if(PR.last!==null){h+=`<p class="sub prsec">${lab} · 전체 ${PR.total.toLocaleString()}건${PR.sup?' (대법원)':''}${c!=='전체'?` · ${c}만 ${R.length}건 표시`:''}</p>`+(R.length?R.map(prCard).join(''):(PR.busy?'':'<p class="empty">이 조건에 맞는 판례가 없어요.</p>'));if(PR.res.length<PR.total&&!PR.busy)h+='<button class="btn prmore" data-prmore="1">더 불러오기</button>'}
  if(PR.busy)h+='<p class="empty">법제처에서 불러오는 중…</p>';
  return h||'<p class="empty">찾을 낱말이나 사건번호를 넣어 보세요.</p>'}
function prPaint(){const r=route();if(r==='panre'){const x=$('#prlist');if(x)x.innerHTML=prList();const n=$('#prn');if(n)n.innerHTML=prCount()}else if(r==='prd'){const x=$('#prdet');if(x)x.innerHTML=prDetBody()}}
const prCount=()=>{const n=((PR.easy||{}).items||[]).length;return PR.easy?`쉬운 설명 <b>${n.toLocaleString()}건</b> · 원문은 판례 17만여 건 전부 찾을 수 있어요`:'불러오는 중…'};
function vPanre(){prLoadEasy();if(PR.last===null&&!PR.busy&&PR.cat!=='★ 저장'&&PR.cat!=='설명 있는 것')setTimeout(()=>prSearch(),0);
  return `<h1>판례</h1><p class="sub" id="prn">${prCount()}</p>
<form id="prf" class="prf" role="search"><input class="fi" id="prq" type="search" enterkeyhint="search" autocomplete="off" placeholder="낱말이나 사건번호 (예: 실종선고, 2010스165)" value="${esc(PR.q)}"><button class="btn" type="submit">찾기</button></form>
<div class="chips">${PRCAT.map(k=>`<button class="chip" data-prcat="${esc(k)}" aria-pressed="${k===PR.cat}">${esc(k)}</button>`).join('')}<button class="chip" data-prsup="1" aria-pressed="${!PR.sup}">${PR.sup?'대법원만':'모든 법원'} ⇄</button></div>
<div id="prlist" class="prlist">${prList()}</div><p class="small" style="text-align:center">판례 원문 출처: 법제처 국가법령정보센터</p>`}
/* 원문 읽기 쉽게 */
const prTx=s=>String(s||'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/[ \t\u3000]+/g,' ').replace(/\n\s+/g,'\n').trim();
function prItems(s){const t=prTx(s);if(!t)return '';const p=t.split(/(?=\[\d+\])/).map(x=>x.trim()).filter(Boolean);return p.length>1?'<ol class="prol">'+p.map(x=>`<li>${esc(x.replace(/^\[\d+\]\s*/,''))}</li>`).join('')+'</ol>':`<p class="prp">${esc(t)}</p>`}
function prSecs(s){const t=prTx(s),parts=t.split(/【\s*([^】]+?)\s*】/);const out=[];if(parts[0].trim())out.push(['',parts[0].trim()]);for(let i=1;i<parts.length;i+=2)out.push([parts[i].replace(/\s+/g,''),(parts[i+1]||'').trim()]);return out}
function prVerdict(z){if(!z)return '';const v=z.replace(/\s+/g,' ');let m='';
  if(/파기/.test(v)&&/환송|이송/.test(v))m='원래 판결을 깨고, 다시 재판하라고 아래 법원으로 돌려보냈어요. 상고한 쪽 주장이 (적어도 일부) 받아들여졌다는 뜻이에요.';
  else if(/파기/.test(v))m='원래 판결을 깨고 대법원(또는 이 법원)이 직접 결론을 냈어요.';
  else if(/상고를?\s*(모두\s*)?기각/.test(v))m='상고를 받아들이지 않았어요. 앞 법원 판결이 그대로 확정돼요.';
  else if(/재항고를?\s*(모두\s*)?기각/.test(v))m='재항고를 받아들이지 않았어요. 앞 결정이 그대로예요.';
  else if(/항소를?\s*(모두\s*)?기각/.test(v))m='항소를 받아들이지 않았어요. 1심 결론이 그대로예요.';
  else if(/항고를?\s*(모두\s*)?기각/.test(v))m='항고를 받아들이지 않았어요. 앞 결정이 그대로예요.';
  else if(/각하/.test(v))m='본안 판단 없이 형식 요건이 안 맞아 돌려보냈어요(각하).';
  else if(/청구를?\s*(모두\s*)?기각/.test(v))m='청구를 받아들이지 않았어요.';
  return m?`<div class="card prv"><h2>결론 한눈에</h2><div class="prbig">${esc(m)}</div><div class="small">주문: ${esc(v.slice(0,160))}${v.length>160?'…':''}</div></div>`:''}
const PRG=[['전원합의체','대법관 전원이 함께 심리하는 재판부. 예전 판례를 바꿀 때 등에 열려요.'],['파기환송','원래 판결을 깨고 다시 재판하라고 아래 법원으로 돌려보내는 것.'],['파기자판','원래 판결을 깨고 대법원이 직접 결론을 내는 것.'],['재항고','항고에 대한 결정에 불복해 대법원에 다시 판단을 구하는 것.'],['상고','2심 판결에 불복해 대법원에 판단을 구하는 것.'],['항소','1심 판결에 불복해 2심 법원에 판단을 구하는 것.'],['원심','바로 앞 단계 법원의 재판(대법원 사건이면 보통 2심).'],['피고인','형사재판에 넘겨진 사람.'],['원고','민사소송을 낸 사람.'],['피고','민사소송을 당한 사람.'],['기각','청구나 불복을 받아들이지 않는 것.'],['각하','요건이 안 맞아 내용을 보지 않고 돌려보내는 것.'],['판시사항','이 판결이 판단한 쟁점을 짧게 적은 것.'],['판결요지','법원 판단의 핵심을 짧게 정리한 것.'],['참조조문','이 판결과 관련된 법 조항.'],['참조판례','이 판결이 근거로 삼거나 비교한 예전 판례.'],['상고이유','상고한 쪽이 원심이 틀렸다고 내세운 이유.'],['소송대리인','당사자를 대신해 소송을 하는 사람(주로 변호사).']];
function prGloss(txt){const L=PRG.filter(([w])=>txt.includes(w));return L.length?`<details class="fold"><summary>어려운 말 풀이 (${L.length}개) <span class="small">펼치기</span></summary><dl class="prdl">${L.map(([w,m])=>`<dt>${w}</dt><dd>${m}</dd>`).join('')}</dl></details>`:''}
async function prOpen(id){PR.id=String(id);PR.dErr='';location.hash='#prd';if(PR.det[PR.id])return;if(prEasyBy(PR.id)&&!(PR.oo||{})[PR.id])return;
  try{const j=await prFetch('lawService.do?target=prec&ID='+encodeURIComponent(PR.id));const p=j.PrecService;if(!p)throw new Error('이 판례는 원문 제공이 안 돼요');PR.det[PR.id]=p}catch(e){PR.dErr=/[가-힣]/.test(e.message||'')?e.message:'원문을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 해 보세요.'}
  if(route()==='prd'&&PR.id===String(id))prPaint()}
function prEzNew(ez){const W=String(ez.win||'').split('\n'),w1=W.shift()||'',w2=W.join('\n').trim(),C=(t,k,c)=>ez[k]?`<div class="card prez${c||''}"><h2>${t}</h2><div class="prp">${esc(ez[k])}</div></div>`:'';
  const R=`<div class="card prez prwin"><h2>결론: 누가 이겼나?</h2><div class="prbig">${esc(w1)}</div>${w2?`<div class="prp prw2">${esc(w2)}</div>`:''}</div>`;
  return C('무슨 일?','story')+C('무엇을 두고 다퉜나?','fight')+C('아래 재판에서는?','before')+C('왜?','why')+C('이 판결이 왜 중요해요?','mean')+C('생활 속 한마디','life',' prkeep')+R+(ez.words?`<details class="card prez fold prwd"><summary>어려운 말 풀이</summary><div class="prp">${esc(ez.words)}</div></details>`:'')}
function prEzOld(ez){return `<div class="card prez"><h2>실제로 이런 일이 있었어요</h2><div class="prp">${esc(ez.story)}</div></div>
<div class="card prez"><h2>법원은 이렇게 봤어요</h2><div class="prp">${esc(ez.view)}</div></div>
<div class="card prez prkeep"><h2>기억할 것</h2><div class="prp">${esc(ez.keep)}</div></div>`}
function prOrig(id,p){if(PR.dErr&&!p)return `<p class="empty">${esc(PR.dErr)}<br><button class="chip" data-prid="${esc(id)}">다시 해 보기</button></p>`;
  if(!p)return '<p class="sub">원본 불러오는 중…</p>';
  const secs=prSecs(p['판례내용']),zm=(secs.find(([k])=>k==='주문')||[])[1];let h=prVerdict(zm);
  if(prTx(p['판시사항']))h+=`<div class="card"><h2>판단한 쟁점 <span class="small">판시사항</span></h2>${prItems(p['판시사항'])}</div>`;
  if(prTx(p['판결요지']))h+=`<div class="card"><h2>법원 판단 요약 <span class="small">판결요지</span></h2>${prItems(p['판결요지'])}</div>`;
  const jo=prTx(p['참조조문']);if(jo)h+=`<div class="card"><h2>관련 법 조항 <span class="small">참조조문</span></h2><ul class="prul">${jo.split(/\s*[\/\n]\s*/).filter(Boolean).map(x=>`<li>${esc(x.replace(/^\[\d+\]\s*/,''))}</li>`).join('')}</ul></div>`;
  const rp=prTx(p['참조판례']);if(rp)h+=`<div class="card"><h2>참고한 예전 판례 <span class="small">참조판례</span></h2><ul class="prul">${rp.split(/\s*[\/\n,]\s*(?=대법원|헌법재판소|[가-힣]+(?:고등|지방)법원)/).filter(Boolean).map(x=>`<li>${esc(x.replace(/^\[\d+\]\s*/,''))}</li>`).join('')}</ul></div>`;
  if(secs.length)h+=`<div class="card prfull"><h2>판결 전문</h2>${secs.map(([k,v])=>`${k?`<h3>${esc(k)}</h3>`:''}${v.split('\n').filter(x=>x.trim()).map(x=>`<p class="prp">${esc(x)}</p>`).join('')}`).join('')}</div>`;
  else h+='<p class="small">이 판례는 전문이 제공되지 않아요.</p>';
  return h+prGloss([zm||'',prTx(p['판례내용']).slice(0,4000),prTx(p['판시사항'])].join(' '))}
function prDetBody(){const id=PR.id,ez=prEasyBy(id),p=PR.det[id],st=PST()[id]||{};
  if(!id)return '<p class="empty">판례를 골라 주세요.</p>';
  const no=ez?ez.no:p?prNo(p['사건번호']):'',court=ez?ez.court:p?p['법원명']:'',d=ez?prDate(ez.d):p?prDate(p['선고일자']):'',typ=ez?ez.kind||'':p?(p['판결유형']||''):'';
  let h=`<h1 class="prh1">${esc(ez?ez.t:p?(p['사건명']||no):'불러오는 중…')}</h1><p class="sub">${esc(court)} ${esc(d)} ${esc(no)} ${esc(typ)}</p>`;
  if(ez)h+=`<div class="prtags"><span class="tag b">${esc(ez.cat||'')}</span>${(ez.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${ez.full?'<span class="tag o">전원합의체</span>':''}</div>
<div class="card prez"><h2>한 줄로</h2><div class="prbig">${esc(ez.one)}</div></div>
${prEzD(ez)?(ez.win?prEzNew(ez):prEzOld(ez)):`<div class="card prez"><p class="sub" id="prezl">${PR.ezE?'설명을 불러오지 못했어요. 다시 열어 주세요.':'설명 불러오는 중…'}</p></div>`}`;
  const stB=`<div class="prbtns"><button class="btn" data-prstar="${esc(id)}" aria-pressed="${!!st.s}">${st.s?'★ 저장됨':'☆ 저장'}</button>${ez?'':`<button class="btn ghost" data-prreq="${esc(id)}" ${st.q?'disabled':''}>${st.q?'쉬운 설명 요청함':'쉬운 설명 먼저 써 주세요'}</button>`}</div>`;
  if(!ez){h+=`<div class="card prnote"><div class="sub">아직 쉬운 설명을 안 썼어요. 아래는 법원 원문을 읽기 쉽게 나눈 거예요.</div></div>`+stB+prOrig(id,p);}
  else{PR.oo=PR.oo||{};h+=stB+`<details class="fold prorig" id="prorig"${PR.oo[id]?' open':''}><summary>원본 보기 <span class="small">판결요지·조문·전문</span></summary><div class="prob">${PR.oo[id]?prOrig(id,p):''}</div></details>`}
  return h+'<p class="small" style="text-align:center">원문 출처: 법제처 국가법령정보센터</p>'}
if(!window.prTg){window.prTg=1;document.addEventListener('toggle',e=>{const t=e.target;if(!t||t.id!=='prorig'||!t.open||!PR.id)return;PR.oo=PR.oo||{};if(PR.oo[PR.id])return;PR.oo[PR.id]=1;if(PR.det[PR.id]||PR.dErr)prPaint();else{const b=t.querySelector('.prob');if(b)b.innerHTML='<p class="sub">원본 불러오는 중…</p>';prOpen(PR.id)}},true)}
function vPrd(){prLoadEasy();if(PR.id&&!PR.det[PR.id]&&!PR.dErr&&(!prEasyBy(PR.id)||(PR.oo||{})[PR.id]))prOpen(PR.id);return `<button class="sub prback" data-prback="1">‹ 판례 목록</button><div id="prdet">${prDetBody()}</div>`}
function prStar(id,key){const ez=prEasyBy(id),p=PR.det[id]||{},r=PR.res.find(x=>String(x.id)===String(id))||{};const o=JSON.parse(JSON.stringify(PST()[id]||{}));o[key]=o[key]?0:1;if(key==='q')o.q=1;
  o.no=ez?ez.no:r.no||prNo(p['사건번호']);o.d=ez?ez.d:r.d||prDate(p['선고일자']);o.court=ez?ez.court:r.court||p['법원명']||'';o.nm=ez?ez.t:r.nm||p['사건명']||'';o.k=ez?ez.cat:r.k||prCat(p['사건종류명']);
  if(!S.D.pstar)S.D.pstar={};put('pstar',String(id),o);toast(key==='q'?'다음 쉬운 설명 쓸 때 이 판례를 먼저 써요':o.s?'저장했어요':'저장을 풀었어요')}
({PR,prSearch,prOpen,prPaint,prStar,vPanre,vPrd})
