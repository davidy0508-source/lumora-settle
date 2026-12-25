/* 모든 앱 공통 앱 안 카메라 (12/24)
   사진 올리기 칸을 누르면 바깥 카메라 앱 대신 화면 안에서 바로 찍음.
   바깥 카메라 앱을 열면 폰이 앱을 정리해 "메모리가 부족하여 이전 작업을 완료할 수 없습니다"가 뜨는 문제 해결.
   휴대폰에서만 동작, 영상 칸은 그대로, [앨범] 버튼으로 기존 사진 고르기 가능. */
/* 12/25 공통: 카메라가 켜진 채 뒤로가기·홈 버튼을 누르면 카메라가 뒤에서 계속 돌아 메모리를 잡아먹던 문제 → 뒤로가기는 카메라만 닫고, 화면을 떠나면 바로 끔 */
(function(){if(window.LCAM)return;var cur=null,skip=0;
 window.LCAM={on:function(c){cur=c;try{history.pushState({lcam:1},'')}catch(e){}},
  off:function(){if(!cur)return;cur=null;if(history.state&&history.state.lcam){skip=1;try{history.back()}catch(e){skip=0}}}};
 addEventListener('popstate',function(e){if(skip){skip=0;e.stopImmediatePropagation();return}if(cur){var c=cur;cur=null;e.stopImmediatePropagation();try{c()}catch(_){}}},true);
 document.addEventListener('visibilitychange',function(){if(document.hidden&&cur){var c=cur;try{c()}catch(_){}}});})();
(function(){
 if(window.__INCAM)return;window.__INCAM=1;
 var md=navigator.mediaDevices;if(!(md&&md.getUserMedia&&window.DataTransfer))return;
 var touch=false;try{touch=matchMedia('(pointer:coarse)').matches}catch(e){}if(!touch)return;
 var css='#incam{position:fixed;inset:0;background:#000;z-index:2147483000;display:flex;flex-direction:column;-webkit-user-select:none;user-select:none}#incam video{flex:1;width:100%;object-fit:cover;min-height:0;background:#000}#incam .ib{display:flex;align-items:center;justify-content:space-around;padding:18px 0 calc(22px + env(safe-area-inset-bottom))}#incam .ib button{background:none;border:0;color:#fff;font:700 15px/1 sans-serif;width:64px;height:56px;cursor:pointer;-webkit-tap-highlight-color:transparent}#incam .ib .x{font-size:26px}#incam .ib .s{width:74px;height:74px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.35)}#incam .ib .s:active{transform:scale(.94)}#incam .m{position:absolute;top:38%;left:20px;right:20px;color:#fff;text-align:center;font:15px/1.5 sans-serif}';
 var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
 var S=null;
 function want(t){if(!(t instanceof HTMLInputElement)||t.type!=='file'||t.disabled||t.__alb||t.hasAttribute('data-noincam'))return false;var a=(t.getAttribute('accept')||'').toLowerCase();return /image/.test(a)&&!/video|pdf|json/.test(a)}
 function give(inp,f){try{var dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}
 function album(inp){var c=inp.getAttribute('capture');inp.__alb=1;if(c!==null)inp.removeAttribute('capture');try{inp.click()}catch(e){}setTimeout(function(){inp.__alb=0;if(c!==null)inp.setAttribute('capture',c)},800)}
 function stop(){if(S){S.getTracks().forEach(function(t){t.stop()});S=null}}
 function open(inp){if(document.getElementById('incam'))return;
  var ov=document.createElement('div');ov.id='incam';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','사진 찍기');
  ov.innerHTML='<video playsinline autoplay muted></video><div class="m"></div><div class="ib"><button type="button" class="x" aria-label="닫기">✕</button><button type="button" class="s" aria-label="촬영"></button><button type="button" class="a" aria-label="앨범에서 고르기">앨범</button></div>';
  document.body.appendChild(ov);var v=ov.querySelector('video'),m=ov.querySelector('.m');
  function close(){stop();v.srcObject=null;ov.remove();LCAM.off()}
  LCAM.on(close);
  ov.querySelector('.x').onclick=close;
  ov.querySelector('.a').onclick=function(){close();album(inp)};
  ov.querySelector('.s').onclick=function(){if(!S||!v.videoWidth)return;var M=1920,k=Math.min(1,M/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);c.getContext('2d').drawImage(v,0,0,c.width,c.height);
   c.toBlob(function(b){close();c.width=c.height=0;if(b)give(inp,new File([b],'photo_'+Date.now()+'.jpg',{type:'image/jpeg',lastModified:Date.now()}))},'image/jpeg',.9)};
  md.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false}).then(function(s){if(!ov.isConnected){s.getTracks().forEach(function(t){t.stop()});return}S=s;v.srcObject=s})
   .catch(function(){m.textContent='카메라를 쓸 수 없어요. 폰 설정에서 카메라 권한을 허용하거나 [앨범]으로 올려 주세요.'})}
 document.addEventListener('click',function(e){var t=e.target;if(!want(t))return;e.preventDefault();e.stopImmediatePropagation();open(t)},true);
 
})();
