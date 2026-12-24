/* 신규 기사 등록 신청 — '지원' 탭 맨 위 (2026-12-24 대표: 신규 기사가 오면 관리자 전체에게 알림 + 정보 보이게, 김재민 포함).
   기사가 lumora.ai.kr/rr 에서 낸 정보 중 이름·연락처·정산 방식·지점·실제 타는 사람 다름 여부·처리 상태만 보여 줌.
   주민번호·계좌·신분증 사진은 여기 안 나옴(대표 전용 '원천징수' 탭). 서버 act risent(모든 관리자). */
(()=>{if(window.__nrTab)return;window.__nrTab=1;
const URL_='https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=s=>String(s||'').replace(/\D/g,'');
const ph=p=>{p=D(p);return p.length===11?p.slice(0,3)+'-'+p.slice(3,7)+'-'+p.slice(7):p;};
const ft=x=>x?new Date(x).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const BOSS=()=>window.ROLE==='admin'&&!window.STAFF;
let L=null,ERR='',busy=0;
const css=`#nrsec{margin:0 0 12px;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}
#nrsec .hd{display:flex;align-items:center;gap:8px;padding:12px 14px;cursor:pointer}#nrsec .hd b{font-size:16px}#nrsec .hd .n{margin-left:auto;font-size:13px;font-weight:700;color:#fff;background:#e8590c;border-radius:999px;padding:2px 9px}#nrsec .hd .n.z{background:var(--line);color:var(--sub)}
#nrsec .ls{padding:0 10px 10px;display:flex;flex-direction:column;gap:8px}
#nrsec .it{border:1px solid var(--line);border-radius:12px;padding:10px 12px}#nrsec .it.w{border-color:#e8590c;box-shadow:0 0 0 1px #e8590c33 inset}
#nrsec .r1{display:flex;align-items:center;gap:8px}#nrsec .r1 b{font-size:16px}#nrsec .r1 a{font-size:14px;color:var(--sub);text-decoration:none}#nrsec .st{margin-left:auto;font-size:12px;font-weight:700;border-radius:999px;padding:2px 8px;white-space:nowrap}
#nrsec .st.w{background:#fff4e6;color:#d9480f}#nrsec .st.g{background:#ebfbee;color:#2b8a3e}
#nrsec .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#nrsec .ch span{font-size:12px;border:1px solid var(--line);border-radius:8px;padding:2px 7px;color:var(--sub)}#nrsec .ch span.x{border-color:#f59f00;color:#e67700}
#nrsec .tm{font-size:12px;color:var(--sub);margin-top:6px}#nrsec .mut2{font-size:12px;color:var(--sub);margin:0 14px 12px}
#nrsec .bt{display:flex;gap:6px;margin-top:8px}#nrsec .bt a,#nrsec .bt button{font-size:13px;padding:6px 10px;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;text-decoration:none;cursor:pointer}
#nrsec:not(.op) .bd{display:none}
@media (prefers-color-scheme:dark){#nrsec .st.w{background:#3a2412;color:#ffa94d}#nrsec .st.g{background:#16301d;color:#69db7c}}
body.dark #nrsec .st.w{background:#3a2412;color:#ffa94d}body.dark #nrsec .st.g{background:#16301d;color:#69db7c}`;
async function api(o){const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({adm:window.QADM||''},o))});return r.json();}
function list(){const cut=Date.now()-7*864e5;return (L||[]).filter(x=>x.st==='확인 대기'||(x.t&&new Date(x.t).getTime()>=cut)).sort((a,b)=>(a.st==='확인 대기')!==(b.st==='확인 대기')?(a.st==='확인 대기'?-1:1):String(b.t).localeCompare(String(a.t)));}
function draw(){const el=document.getElementById('nrsec');if(!el)return;const V=list(),w=V.filter(x=>x.st==='확인 대기').length;
  el.innerHTML=`<div class="hd" id="nrhd"><b>🆕 신규 기사 등록 신청</b><span class="n ${w?'':'z'}">확인 대기 ${w}명</span><i style="font-style:normal;font-size:12px;color:var(--sub)">${el.classList.contains('op')?'▲':'▼'}</i></div><div class="bd">
  ${ERR?`<p class="mut2">${E(ERR)}</p>`:''}
  <div class="ls">${V.map(x=>{const wt=x.st==='확인 대기';return `<div class="it ${wt?'w':''}"><div class="r1"><b>${E(x.name)}</b><a href="tel:${E(D(x.cp))}">${E(ph(x.cp))}</a><span class="st ${wt?'w':'g'}">${wt?'확인 대기':'등록 완료'}</span></div>
    <div class="ch">${x.pay?`<span>${E(x.pay)}</span>`:''}${x.br?`<span>${E(x.br)}</span>`:''}${x.real&&D(x.real)!==D(x.cp)?`<span>실제 연락처 ${E(ph(x.real))}</span>`:''}${x.alt?'<span class="x">실제 타는 사람 다름</span>':''}</div>
    <div class="tm">제출 ${E(ft(x.t))}${!wt&&x.at?` · 완료 ${E(ft(x.at))}`:''}</div>
    ${BOSS()&&wt?'<div class="bt"><button type="button" data-go="1">원천징수에서 주민번호·계좌 보기</button></div>':''}</div>`;}).join('')||'<p class="mut2" style="margin:0 4px">최근 7일 신청이 없어요.</p>'}</div>
  <p class="mut2">이름·연락처·정산 방식·지점만 보여요. 주민번호·계좌는 대표만 봐요. 등록은 Claude가 확인 후 처리해요.</p></div>`;
  el.querySelector('#nrhd').onclick=()=>{el.classList.toggle('op');try{localStorage.setItem('lm_nrop',el.classList.contains('op')?'':'0');}catch(e){}draw();};
  el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const t=document.getElementById('t-x')||[...document.querySelectorAll('.tabs [role=tab]')].find(e=>/원천/.test(e.textContent));if(t)t.click();});}
async function load(){if(busy)return;busy=1;try{const j=await api({act:'risent'});if(j&&j.ok){L=j.sub||[];ERR='';}else ERR=(j&&j.err)||'불러오지 못했어요';}catch(e){ERR='불러오지 못했어요';}busy=0;draw();}
window.__openNR=()=>{const el=document.getElementById('nrsec');if(el){el.classList.add('op');draw();load();el.scrollIntoView({block:'start'});}};
function mount(){const ss=document.getElementById('ssec'),ts=document.getElementById('t-s');if(!ss||!ts)return false;if(document.getElementById('nrsec'))return true;
  const k=document.getElementById('ksec')||ss;document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
  k.insertAdjacentHTML('beforebegin','<section id="nrsec" class="op"></section>');try{if(localStorage.getItem('lm_nrop')==='0')document.getElementById('nrsec').classList.remove('op');}catch(e){}
  ts.addEventListener('click',()=>{draw();load();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.body.classList.contains('smode'))load();});
  if(document.body.classList.contains('smode')){draw();load();}
  return true;}
const iv=setInterval(()=>{if(window.ROLE&&window.QADM&&document.getElementById('ksec')&&mount())clearInterval(iv);},600);
})();
