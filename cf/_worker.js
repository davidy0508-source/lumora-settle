// 클라우드플레어 Pages 작업자 (배포 때 /tmp/site/_worker.js 로 복사됨)
// 1) /index.html → / 내용 그대로 (무한 반복 방지, 12/19)
// 2) /api/ai → 사진 인식 (번호판·계기판). 구글 저장창구를 거치지 않아 빠름 (12/23)
//    열쇠는 클라우드플레어 Pages 비밀값 ANTHROPIC_KEY (대표가 직접 넣음). 사진은 저장하지 않음.
const GAS = 'https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const PLATE = '사진 속 한국 번호판을 모두 읽으세요. 이륜차 번호판(윗줄 지역명, 아랫줄 한글 한 글자 + 숫자 4자리)은 bike 1, 승용차·화물차 번호판은 bike 0. 오토바이에 보이는 제조사 글씨(HONDA, YAMAHA 등)가 있으면 brand, 없으면 빈칸. 보이는 글자 그대로 읽고, 흐린 글자는 지어내지 말고 빼세요(숫자 4자리는 꼭). 가장 크게 보이는 번호판을 먼저. JSON 한 줄로만 답하세요: {"plates":[{"p":"번호","bike":1,"brand":""}]}';
const QUOTE = '오토바이 정비소 견적서·영수증 사진입니다(손글씨일 수 있음). 항목 줄마다 항목 이름과 금액을 읽으세요. 금액은 원 단위 정수(1.8만=18000, 만 원 단위 손글씨 주의). 각 항목이 무슨 부품인지 k로 고르세요: oil(엔진오일) of(오일필터) air(에어필터) drv(구동계·벨트·무브볼·웨이트롤러·풀리·클러치) mis(미션오일·기어오일) tf(타이어) pf(브레이크 패드·라이닝) dsk(브레이크 디스크) bf(브레이크액) plug(점화플러그) cool(냉각수) bat(배터리) labor(공임·기술료·작업비) etc(그 밖). 합계·부가세·할인 줄은 항목에 넣지 말고 합계는 total에. 차종이 적혀 있으면 model. 흐린 글자는 지어내지 말고 그 줄의 u를 1로. 견적서가 아니거나 너무 흐려 못 읽으면 bad 1. JSON 한 줄로만: {"bad":0,"model":"","total":null,"items":[{"n":"항목","k":"oil","a":18000,"u":0}]}';
const RCPT = '오토바이 정비소 영수증·견적서·정비 내역 사진입니다(손글씨일 수 있음). 정비한 날짜 d(YYYY-MM-DD, 연도가 없거나 안 보이면 빈칸), 정비소 이름 shop(상호, 없으면 빈칸), 적힌 주행거리 km(없으면 null)를 읽고, 항목 줄마다 이름 n, 금액 a(원 단위 정수, 1.8만=18000), 종류 k를 고르세요: oil(엔진오일) of(오일필터) air(에어필터) drv(구동계 세트·풀리·무브볼) belt(구동벨트만) wr(웨이트 롤러) clu(클러치) mis(미션오일·기어오일) tf(앞 타이어) tr(뒤 타이어) tire(타이어 앞뒤 모름) pf(앞 브레이크 패드) pr(뒤 브레이크 패드·라이닝) pad(패드 앞뒤 모름) bf(브레이크액) plug(점화플러그) cool(냉각수) bat(배터리) punc(펑크 수리) labor(공임·기술료) etc(그 밖). 합계·부가세·할인 줄은 항목에 넣지 말고 합계는 total에. 흐린 글자는 지어내지 말고 그 줄의 u를 1로. 영수증이 아니거나 너무 흐리면 bad 1. JSON 한 줄로만: {"bad":0,"d":"","shop":"","km":null,"total":null,"items":[{"n":"항목","k":"oil","a":18000,"u":0}]}';
const ODO = '오토바이 계기판 사진입니다. 총 주행거리(ODO, TOTAL, 누적 km) 숫자만 찾으세요. TRIP·속도·시간·연비·기온·남은 거리 숫자는 빼세요. 잘 안 보이면 null. JSON 한 줄로만 답하세요: {"km":정수 또는 null}';

function J(o, s) {
  return new Response(JSON.stringify(o), {status: s || 200, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store'}});
}
async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function gas(q) {
  const r = await fetch(GAS, {method: 'POST', headers: {'content-type': 'text/plain;charset=utf-8'}, body: JSON.stringify(q), redirect: 'follow'});
  return r.json();
}
const mark = () => new Response('1', {headers: {'cache-control': 'max-age=3600'}});

async function ai(r, e, ctx) {
  if (r.method !== 'POST') return J({ok: false, err: '잘못된 요청'}, 405);
  if (!e.ANTHROPIC_KEY) return J({ok: false, err: '사진 인식 준비 중입니다', setup: 1});
  let q; try { q = await r.json(); } catch (x) { return J({ok: false, err: '잘못된 요청'}, 400); }
  if (q.kind === 'quote' || q.kind === 'rcpt' || q.kind === 'codo') return quote(q, e);
  const name = String(q.name || '').trim(), pin = String(q.pin || '').trim();
  const kind = q.kind === 'odo' ? 'odo' : 'plate', img = String(q.img || '');
  if (!name || !pin) return J({ok: false, err: '개인 비밀번호로 로그인해야 합니다'});
  if (!img || img.length > 2800000) return J({ok: false, err: '사진이 너무 큽니다'});
  const c = caches.default, o = new URL(r.url).origin;
  const mon = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 7);
  const authKey = o + '/__ai/auth/' + await sha(name + '\n' + pin), overKey = o + '/__ai/over/' + mon;
  if (await c.match(overKey)) return J({ok: false, err: '이번 달 사진 인식 한도를 다 썼습니다'});
  // 로그인 확인: 처음 한 번만 구글 창구에 묻고, 1시간 동안 기억
  if (!(await c.match(authKey))) {
    const a = await gas({act: 'ai_auth', name, pin}).catch(() => null);
    if (!a || !a.ok) return J({ok: false, err: (a && a.err) || '로그인 확인을 못 했습니다'});
    ctx.waitUntil(c.put(authKey, mark()));
  }
  // 사용량 세기는 답을 기다리지 않고 뒤에서
  ctx.waitUntil(gas({act: 'ai_tick', name, pin}).then(t => {
    if (t && t.over) return c.put(overKey, new Response('1', {headers: {'cache-control': 'max-age=86400'}}));
  }).catch(() => {}));
  let res;
  try {
    res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {'content-type': 'application/json', 'x-api-key': String(e.ANTHROPIC_KEY).trim(), 'anthropic-version': '2023-06-01'},
      body: JSON.stringify({
        model: e.AI_MODEL || 'claude-haiku-5-5', max_tokens: 300, thinking: {type: 'disabled'},
        messages: [{role: 'user', content: [
          {type: 'image', source: {type: 'base64', media_type: 'image/jpeg', data: img}},
          {type: 'text', text: kind === 'odo' ? ODO : PLATE}]}]
      })
    });
  } catch (x) { return J({ok: false, err: '인식 서버에 연결하지 못했습니다'}); }
  if (res.status !== 200) return J({ok: false, err: '인식 서버 오류(' + res.status + ')'});
  let t = '';
  try { t = ((await res.json()).content || []).map(x => x.text || '').join(''); } catch (x) {}
  const m = t.replace(/```(json)?/g, '').match(/\{[\s\S]*\}/);
  let v; try { v = JSON.parse(m[0]); } catch (x) { return J({ok: false, err: '읽지 못했습니다'}); }
  if (kind === 'odo') {
    const km = Math.round(+v.km || 0);
    return J(km > 0 && km < 1000000 ? {ok: true, km} : {ok: false, err: '숫자를 찾지 못했습니다'});
  }
  return J({ok: true, plates: (v.plates || []).slice(0, 5).map(x => ({
    p: String(x.p || '').slice(0, 20), bike: x.bike ? 1 : 0, brand: String(x.brand || '').slice(0, 12)}))});
}

// 바이크노트 견적서 사진 비교 (12/25): 손님 로그인 확인 + 한 달 30번은 구글 창구, 읽기는 더 정확한 모델
async function quote(q, e) {
  const kd = q.kind;
  const phone = String(q.phone || '').replace(/\D/g, ''), tok = String(q.tok || ''), img = String(q.img || '');
  if (!phone || !tok) return J({ok: false, err: '로그인해 주세요'});
  if (!img || img.length > 2800000) return J({ok: false, err: '사진이 너무 큽니다'});
  const auth = gas({act: 'cu_ai', phone, tok}).catch(() => null);
  const call = fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-api-key': String(e.ANTHROPIC_KEY).trim(), 'anthropic-version': '2023-06-01'},
    body: JSON.stringify({
      model: kd === 'codo' ? (e.AI_MODEL || 'claude-haiku-5-5') : (e.AI_QMODEL || 'claude-sonnet-5-5'), max_tokens: kd === 'codo' ? 200 : 1500,
      thinking: {type: kd === 'codo' ? 'disabled' : 'between_tools'},
      messages: [{role: 'user', content: [
        {type: 'image', source: {type: 'base64', media_type: 'image/jpeg', data: img}},
        {type: 'text', text: kd === 'codo' ? ODO : kd === 'rcpt' ? RCPT : QUOTE}]}]
    })
  }).catch(() => null);
  const a = await auth;
  if (!a || !a.ok) return J({ok: false, err: (a && a.err) || '로그인 확인을 못 했어요', relogin: a && a.relogin ? 1 : 0});
  const res = await call;
  if (!res) return J({ok: false, err: '인식 서버에 연결하지 못했어요'});
  if (res.status !== 200) return J({ok: false, err: '인식 서버 오류(' + res.status + ')'});
  let t = '';
  try { t = ((await res.json()).content || []).map(x => x.text || '').join(''); } catch (x) {}
  const m = t.replace(/```(json)?/g, '').match(/\{[\s\S]*\}/);
  let v; try { v = JSON.parse(m[0]); } catch (x) { return J({ok: false, err: '읽지 못했어요', again: 1}); }
  if (kd === 'codo') {
    const km = Math.round(+v.km || 0);
    return J(km > 0 && km < 1000000 ? {ok: true, km} : {ok: false, err: '숫자를 찾지 못했어요', again: 1});
  }
  const K = kd === 'rcpt' ? ['oil','of','air','drv','belt','wr','clu','mis','tf','tr','tire','pf','pr','pad','bf','plug','cool','bat','punc','labor','etc']
    : ['oil','of','air','drv','mis','tf','pf','dsk','bf','plug','cool','bat','labor','etc'];
  const items = (v.items || []).slice(0, 30).map(x => ({n: String(x.n || '').slice(0, 40), k: K.includes(x.k) ? x.k : 'etc',
    a: Math.max(0, Math.round(+x.a || 0)), u: x.u ? 1 : 0})).filter(x => x.n || x.a);
  if (v.bad || !items.length) return J({ok: false, err: '사진을 읽지 못했어요', again: 1});
  if (kd === 'rcpt') {
    const d = /^\d{4}-\d{2}-\d{2}$/.test(String(v.d || '')) ? v.d : '', km = Math.round(+v.km || 0);
    return J({ok: true, items, total: Math.round(+v.total || 0) || null, d, shop: String(v.shop || '').slice(0, 40), km: km > 0 && km < 1000000 ? km : null});
  }
  return J({ok: true, items, total: Math.round(+v.total || 0) || null, model: String(v.model || '').slice(0, 30)});
}

export default {
  async fetch(r, e, ctx) {
    const u = new URL(r.url);
    if (u.pathname === '/api/ai') {
      try { return await ai(r, e, ctx); } catch (x) { return J({ok: false, err: '읽지 못했습니다'}); }
    }
    if (u.pathname === '/index.html') {
      u.pathname = '/';
      const a = await e.ASSETS.fetch(new Request(u, r));
      return new Response(a.body, {status: a.status, headers: a.headers});
    }
    return e.ASSETS.fetch(r);
  }
};
