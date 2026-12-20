'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const won = (n) => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toLocaleString('ko-KR');
  const man = (n) => (n < 0 ? '−' : '') + Math.round(Math.abs(n) / 10000).toLocaleString('ko-KR') + '만';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const WD = '일월화수목금토';
  let D = null, KK = null, HIST = [], fails = 0, waitUntil = 0;

  const KEY = {'ㄱ':'r','ㄲ':'R','ㄴ':'s','ㄷ':'e','ㄸ':'E','ㄹ':'f','ㅁ':'a','ㅂ':'q','ㅃ':'Q','ㅅ':'t','ㅆ':'T','ㅇ':'d','ㅈ':'w','ㅉ':'W','ㅊ':'c','ㅋ':'z','ㅌ':'x','ㅍ':'v','ㅎ':'g',
    'ㅏ':'k','ㅐ':'o','ㅑ':'i','ㅒ':'O','ㅓ':'j','ㅔ':'p','ㅕ':'u','ㅖ':'P','ㅗ':'h','ㅘ':'hk','ㅙ':'ho','ㅚ':'hl','ㅛ':'y','ㅜ':'n','ㅝ':'nj','ㅞ':'np','ㅟ':'nl','ㅠ':'b','ㅡ':'m','ㅢ':'ml','ㅣ':'l',
    'ㄳ':'rt','ㄵ':'sw','ㄶ':'sg','ㄺ':'fr','ㄻ':'fa','ㄼ':'fq','ㄽ':'ft','ㄾ':'fx','ㄿ':'fv','ㅀ':'fg','ㅄ':'qt'};
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const JAMO = {'ᄀ':'ㄱ','ᄁ':'ㄲ','ᄂ':'ㄴ','ᄃ':'ㄷ','ᄄ':'ㄸ','ᄅ':'ㄹ','ᄆ':'ㅁ','ᄇ':'ㅂ','ᄈ':'ㅃ','ᄉ':'ㅅ','ᄊ':'ㅆ','ᄋ':'ㅇ','ᄌ':'ㅈ','ᄍ':'ㅉ','ᄎ':'ㅊ','ᄏ':'ㅋ','ᄐ':'ㅌ','ᄑ':'ㅍ','ᄒ':'ㅎ'};
  function canon(pw) {
    let out = '';
    for (const ch of pw.normalize('NFC')) {
      const c = ch.charCodeAt(0);
      if (c >= 0xAC00 && c <= 0xD7A3) { const o = c - 0xAC00; out += KEY[CHO[Math.floor(o / 588)]] + KEY[JUNG[Math.floor((o % 588) / 28)]] + (o % 28 ? KEY[JONG[o % 28]] : ''); }
      else if (KEY[ch]) out += KEY[ch];
      else if (KEY[JAMO[ch]]) out += KEY[JAMO[ch]];
      else out += ch;
    }
    return out;
  }
  const loadE = async () => { const r = await fetch('/money/data.json?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' }); if (!r.ok) throw new Error('load'); return r.json(); };
  const open = async (key, E) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(E.i) }, key, b64(E.c))));
  async function decrypt(pw) {
    const E = await loadE();
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(canon(pw)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(E.s), iterations: E.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const data = await open(key, E);
    saveKey(key, E.s); KK = key;
    return data;
  }
  // 이 기기에만 열쇠를 보관 (꺼낼 수 없는 형태, 이 기기에서 자료를 다시 잠글 때도 씀). 비밀번호는 저장하지 않음.
  const idb = () => new Promise((res, rej) => { const q = indexedDB.open('lumora-money', 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  async function saveKey(key, salt) { try { const db = await idb(); db.transaction('k', 'readwrite').objectStore('k').put({ key, salt }, 'main'); } catch (x) {} }
  async function loadKey() { try { const db = await idb(); return await new Promise((res) => { const q = db.transaction('k').objectStore('k').get('main'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (x) { return null; } }
  async function dropKey() { try { const db = await idb(); await new Promise((res) => { const tx = db.transaction('k', 'readwrite'); tx.objectStore('k').delete('main'); tx.oncomplete = res; tx.onerror = res; }); } catch (x) {} }

  // 지난 내역 추가 자료(렌탈료 실제 입금·받을 돈). 같은 열쇠로 잠긴 별도 파일
  async function loadHist(salt) {
    try {
      const r = await fetch('/money/hist.json?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' }); if (!r.ok || !KK) return;
      const E = await r.json(); if (E.s !== salt) return;
      const X = await open(KK, E); if (!D) return; D.rentHist = X.rent; D.biz = X.biz || null; render();
    } catch (x) {}
  }
  const ALL = ['hHero', 'hDays', 'hSum', 'fTop', 'fList', 'fMore', 'dTop', 'dList', 'dCard', 'dKim', 'rTop', 'rList', 'smsList'];
  function lock() {
    D = null; KK = null; HIST = []; smsReset(); $('app').hidden = true; dropKey();
    ALL.forEach((i) => $(i) && $(i).replaceChildren());
    $('lock').hidden = false; $('pw').value = '';
  }
  (async () => {
    const k = await loadKey(); if (!k) return;
    try { const E = await loadE(); if (E.s !== k.salt) return; D = await open(k.key, E); KK = k.key; $('lock').hidden = true; $('app').hidden = false; render(); loadHist(E.s); } catch (x) { dropKey(); }
  })();
  $('lf').addEventListener('submit', async (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now < waitUntil) { $('err').textContent = Math.ceil((waitUntil - now) / 1000) + '초 뒤에 다시 시도하세요'; return; }
    const pw = $('pw').value;
    if (!pw) { $('err').textContent = '비밀번호를 입력하세요'; return; }
    $('go').disabled = true; $('err').textContent = '여는 중…';
    try {
      D = await decrypt(pw);
      fails = 0; $('err').textContent = ''; $('pw').value = '';
      $('lock').hidden = true; $('app').hidden = false;
      render(); loadE().then((E) => loadHist(E.s)).catch(() => {});
    } catch (x) {
      fails++; waitUntil = Date.now() + Math.min(60000, 2000 * 2 ** (fails - 1));
      $('err').textContent = x.message === 'load' ? '데이터를 불러오지 못했습니다' : '비밀번호가 맞지 않습니다';
    } finally { $('go').disabled = false; }
  });
  $('lockbtn').addEventListener('click', lock);
  let TAB = 'home';
  document.querySelectorAll('#nav button').forEach((b) => b.addEventListener('click', () => {
    TAB = b.dataset.t;
    document.querySelectorAll('#nav button').forEach((x) => x.classList.toggle('on', x === b));
    document.querySelectorAll('[data-tab]').forEach((s) => { s.hidden = s.dataset.tab !== TAB; });
    if (D) drawTab(TAB); window.scrollTo(0, 0);
  }));
  const segOn = (id, attr, v) => document.querySelectorAll('#' + id + ' button').forEach((x) => x.classList.toggle('on', x.dataset[attr] === v));

  const kst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const addDays = (iso, k) => new Date(Date.parse(iso + 'T00:00:00Z') + k * 864e5).toISOString().slice(0, 10);
  const dow = (iso) => new Date(iso + 'T00:00:00Z').getUTCDay();
  const wd = (iso) => WD[dow(iso)];
  const md = (iso) => (+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10));
  const friOn = (iso) => addDays(iso, -((dow(iso) + 2) % 7));
  // 흐름 한 주 = 토~금 (금요일 정산까지 한 주로 끝냄, 12/21 대표)
  const satOn = (iso) => addDays(iso, -((dow(iso) + 1) % 7));
  const sgn = (n) => (n < 0 ? '−' : '+') + won(Math.abs(n));
  const cls = (n) => (n < 0 ? 'neg' : 'pos');

  // 그린 탭은 데이터가 바뀔 때까지 다시 안 그림 (빠르게)
  let DRAWN = {};
  function render() {
    const t = kst();
    $('asof').textContent = md(t) + '(' + wd(t) + ') · 자료 ' + D.asof.slice(5, 16).replace('-', '/');
    HIST = buildHist(t); DRAWN = {};
    drawTab(TAB);
  }
  function drawTab(tab) {
    if (DRAWN[tab]) return; DRAWN[tab] = 1;
    const t = kst();
    ({ home: drawHome, flow: drawFlow, debt: drawDebt, rent: drawRent, sms: smsOpen })[tab](t);
  }

  // 지난 날 = 실제 기록, 오늘부터 = 예정. 카드로 쓴 건 빼고, 렌탈료는 묶음
  function cashRows(a, b, t) {
    // 오늘 들어온 렌탈료는 바로 보임 (예정 렌탈료에서는 그만큼 뺌)
    // 렌탈료는 이미 기록된 것(차감·입금)을 다 보여 줌. 정산 때 들어올 차감분은 '예정'. 예상 렌탈료에서는 이미 기록된 만큼 뺌
    const past = HIST.filter((h) => h.kind !== 'card' && h.d >= a && h.d <= b && (h.d < t || h.cat === '렌탈료')).map((h) => ({ date: h.d, item: h.item, kind: h.kind, amount: h.amt, cat: h.cat, memo: h.memo, tag: h.tag, rec: h.rec, plan: h.d > t ? 1 : 0 }));
    const known = {}; HIST.filter((h) => h.cat === '렌탈료' && h.d >= t).forEach((h) => { const f = friOn(h.d); known[f] = (known[f] || 0) + h.amt; });
    const fut = D.events.filter((e) => e.date >= t && e.date >= a && e.date <= b).map((e) => {
      const o = { date: e.date, item: e.item, kind: e.kind, amount: e.amount, plan: 1 }, f = friOn(e.date);
      if (e.kind === 'in' && /렌탈료/.test(e.item) && known[f]) { const cut = Math.min(o.amount, known[f]); known[f] -= cut; o.amount -= cut; o.item = e.item + ' (이미 차감·입금된 것 뺀 나머지)'; }
      return o;
    }).filter((o) => o.amount > 0);
    return past.concat(fut).sort((x, y) => x.date.localeCompare(y.date));
  }
  const netOf = (L) => L.reduce((x, e) => x + (e.kind === 'in' ? e.amount : -e.amount), 0);
  const inOf = (L) => L.reduce((x, e) => x + (e.kind === 'in' ? e.amount : 0), 0);
  const outOf = (L) => L.reduce((x, e) => x + (e.kind === 'out' ? e.amount : 0), 0);
  function shortName(s) { return s.replace(/\s*\((?:\d+\/\d+ )?(?:입금 )?완료\)/g, '').replace(' (신한 56214-6256-98904 인성데이타)', '').replace('(보험·정비·카드)', '').trim(); }

  // 빚 갚는 줄에 몇 회차·몇 회 남음 (사채는 회차, 대출은 끝나는 달까지 남은 횟수)
  let DSk = null, DS = null;
  function debtSub(item, date) {
    const base = item.replace(/\s*\(.*$/, '').replace(/\s*\d+회차$/, '').trim();
    if (DSk !== D) { DSk = D; DS = {}; D.events.filter((e) => e.kind === 'out' && /^사채 상환/.test(e.item)).forEach((e) => { (DS.sa = DS.sa || []).push(e.date); }); if (DS.sa) DS.sa = [...new Set(DS.sa)].sort(); }
    if (base === '사채 상환' && DS.sa) { const i = DS.sa.indexOf(date); if (i < 0) return ''; const n = DS.sa.length; return (i + 1) + '회차 / ' + n + '회 · ' + (n - i - 1 ? (n - i - 1) + '회 남음' : '마지막'); }
    const d = (D.debtlist || []).find((x) => x.name === base); if (!d || !/^\d{4}\.\d{2}/.test(d.ends || '')) return '';
    const ey = +d.ends.slice(0, 4), em = +d.ends.slice(5, 7), left = (ey - +date.slice(0, 4)) * 12 + (em - +date.slice(5, 7));
    return left > 0 ? '이번 뒤 ' + left + '회 남음 · ' + d.ends + ' 끝' : (left === 0 ? '마지막 회' : '');
  }
  function row(e, opt) {
    const r = el('div', 'row' + (e.plan ? ' plan' : '')), l = el('div', 'l');
    const nm = el('span', null, shortName(e.item)); if (e.plan) nm.append(el('span', 'pill plan', '예정'));
    l.append(nm); { const sb = (opt && opt.sub) || (e.kind === 'out' ? debtSub(e.item, e.date) : ''); if (sb) l.append(el('small', null, sb)); }
    r.append(l, el('span', 'r ' + (e.kind === 'in' ? 'pos' : 'neg'), (e.kind === 'in' ? '+' : '−') + won(e.amount)));
    return r;
  }
  // 카드 사용처 이름 정리·용도 (대표가 알려 준 용도는 D.cardx.why 에 넣으면 그게 먼저)
  function cardShop(m) { return m.replace(/\(주\)\s*|주식회사\s*|\s*보험료$/g, '').replace(/\s+/g, ' ').trim(); }
  // 대표가 앱에서 직접 적은 용도 (이 기기에 저장, Claude가 작업할 때 data.json 으로 옮김)
  function myWhy() { try { return JSON.parse(localStorage.getItem('lumora-money-why') || '{}'); } catch (e) { return {}; } }
  function setMyWhy(k, v) { try { const W = myWhy(); if (v) W[k] = v; else delete W[k]; localStorage.setItem('lumora-money-why', JSON.stringify(W)); return true; } catch (e) { return false; } }
  function cardWhy(k) {
    const LW = myWhy(); if (LW[k]) return LW[k];
    const W = (D.cardx && D.cardx.why) || {}; if (W[k]) return W[k];
    const R = [[/배달서비스공제조합|DB손해보험/, '오토바이 보험료'], [/LGU\+|통신/, '통신비'], [/한국전력|인터넷/, '인터넷'], [/국세/, '세금'], [/자금용/, '자금용 (법인 입금)'], [/현대렌탈서비스|비에스렌탈/, '렌탈']];
    for (const [re, w] of R) if (re.test(k)) return w; return '';
  }
  // 누르면 열리는 상세
  function detOf(e) {
    const D2 = el('div', 'det');
    if (e.members) {
      // 기사별로 묶음: 합계 + 방식별 건수, 누르면 건별
      const by = {}; e.members.forEach((m) => { const n = m.item.replace('렌탈료 · ', ''); (by[n] = by[n] || []).push(m); });
      Object.keys(by).sort((a, b) => by[b].reduce((x, m) => x + m.amount, 0) - by[a].reduce((x, m) => x + m.amount, 0)).forEach((n) => {
        const M = by[n], sum = M.reduce((x, m) => x + m.amount, 0), ty = {}; M.forEach((m) => { ty[m.tag] = (ty[m.tag] || 0) + 1; });
        const r = el('div', 'row'), l = el('div', 'l'); l.append(el('span', null, n), el('small', null, Object.keys(ty).map((k) => k + (ty[k] > 1 ? ' ' + ty[k] + '건' : '')).join(' · ') + (M.length === 1 && M[0].memo ? ' · ' + M[0].memo.replace(/^[^·]*· /, '') : '')));
        r.append(l, el('span', 'r pos', '+' + won(sum))); D2.append(r);
        if (M.length > 1) M.sort((x, y) => (x.rec || '').localeCompare(y.rec || '')).forEach((m) => { const q = el('div', 'row sub'); q.append(el('small', 'muted', '  ' + (m.memo || '')), el('small', 'r', '+' + won(m.amount))); D2.append(q); });
      });
      return D2;
    }
    const L = [];
    L.push(['날짜', md(e.date) + ' (' + wd(e.date) + ')' + (e.plan ? ' · 예정' : ' · 실제')]);
    if (shortName(e.item) !== e.item) L.push(['전체 이름', e.item]);
    if (e.tag) L.push(['구분', e.tag]);
    if (e.memo) L.push(['내용', e.memo]);
    if (/정산 차액/.test(e.item)) { const b = (D.biz || []).find((x) => x.payday === e.date); if (b) { L.push(['프로모션', '−' + won(b.promo) + (b.promoN ? ' (' + b.promoN + '명)' : '')]); if (b.minju != null) L.push(['이민주 5:5 몫', won(b.minju)]); } }
    L.push(['금액', (e.kind === 'in' ? '+' : '−') + won(e.amount)]);
    L.forEach(([k, v]) => { const r = el('div', 'row'); r.append(el('span', 'muted', k), el('span', 'r', v)); D2.append(r); });
    return D2;
  }
  // 하루 목록: 렌탈료 여러 건은 한 줄로
  function dayList(box, L, t, opt) {
    let last = '';
    const R = L.filter((e) => e.cat === '렌탈료' || (!e.plan && e.item.startsWith('렌탈료 · '))), O = L.filter((e) => !R.includes(e));
    const byDay = {};
    O.forEach((e) => { (byDay[e.date] = byDay[e.date] || []).push(e); });
    R.forEach((e) => { const g = (byDay[e.date] = byDay[e.date] || []); let x = g.find((y) => y.rg); if (!x) { x = { date: e.date, item: '렌탈료', kind: 'in', amount: 0, rg: 1, n: 0, plan: e.plan }; g.unshift(x); } x.amount += e.amount; x.n++; (x.members = x.members || []).push(e); x.item = '렌탈료 ' + x.n + '건'; });
    Object.keys(byDay).sort().forEach((d) => {
      const g = byDay[d], n = netOf(g), h = el('div', 'day' + (d === t ? ' today' : ''));
      h.append(el('span', null, md(d) + ' (' + wd(d) + ')' + (d === t ? ' 오늘' : '')), el('span', cls(n), sgn(n))); box.append(h);
      g.forEach((e) => { const r = row(e), dt = detOf(e); box.append(r); if (!dt) return; dt.hidden = true; box.append(dt); r.classList.add('tap'); r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-expanded', 'false');
        const tg = () => { dt.hidden = !dt.hidden; r.setAttribute('aria-expanded', String(!dt.hidden)); }; r.onclick = tg; r.onkeydown = (k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); tg(); } }; });
    });
    if (!Object.keys(byDay).length) box.append(el('div', 'empty', (opt && opt.empty) || '기록이 없습니다'));
  }

  // ───────── 홈 ─────────
  // 통장 잔액(D.balance {amt, date: 그날 끝 기준, asof})부터 이어서 계산
  function balAt(d, t) { const B = D.balance; if (!B || !B.date || d < B.date) return null; return B.amt + netOf(cashRows(addDays(B.date, 1), d, t)); }
  function drawHome(t) {
    const s0 = satOn(t), f0 = addDays(s0, 6), L = cashRows(s0, f0, t), s1 = addDays(s0, 7), f1 = addDays(s1, 6), L2 = cashRows(s1, f1, t);
    const b1 = balAt(f0, t), b2 = balAt(f1, t), n = b1 != null ? b1 : netOf(L), n2 = b2 != null ? b2 : n + netOf(L2);
    const H = $('hHero'); H.replaceChildren();
    H.append(el('p', 'lbl', '이번 주 금요일(' + md(f0) + ')까지 통장에 남는 돈'), el('div', 'big ' + cls(n), won(n) + '원'));
    const s = el('div', 'sub2'); s.append('다음 주 금요일(' + md(f1) + ') 예상 ', el('b', cls(n2), sgn(n2))); H.append(s);
    if (b1 != null) H.append(el('div', 'sub2 muted', '통장 잔액 ' + md(D.balance.date) + ' ' + won(D.balance.amt) + '원에서 이어서 계산'));
    const kv = el('div', 'kv');
    [['들어온·들어올', inOf(L), 'pos'], ['나간·나갈', outOf(L), 'neg'], ['남은 날', Math.max(0, Math.round((Date.parse(f0) - Date.parse(t)) / 864e5) + 1) + '일', '']].forEach(([a, v, c]) => { const x = el('div'); x.append(el('span', null, a), el('b', c, typeof v === 'number' ? won(v) : v)); kv.append(x); });
    H.append(kv);
    const B = $('hDays'); B.replaceChildren();
    const ch = el('div', 'ch'); ch.append(el('h2', null, '오늘부터 금요일까지')); B.append(ch);
    dayList(B, L.filter((e) => e.date >= t), t, { empty: '이번 주에 남은 입출금이 없습니다' });
    const S = $('hSum'); S.replaceChildren(); S.append(el('div', 'ch')); S.firstChild.append(el('h2', null, '이번 주 요약'));
    const R = rentWeek(friOn(t), t);
    if (R) { const x = el('div', 'sumline'); x.append(el('span', null, '렌탈료 ' + md(R.a) + '~' + md(R.b) + ' 사용분 (받을 ' + man(R.due) + ')'), el('b', cls(R.gap), R.gap < 0 ? '덜 받음 ' + won(-R.gap) : '다 받음')); S.append(x); }
    const bz = (D.biz || []).filter((b) => b.payday < t).slice(-1)[0];
    if (bz) { const x = el('div', 'sumline'); x.append(el('span', null, '정산 차액 ' + md(bz.start) + '~' + md(bz.end) + ' (프로모션 뺀 뒤)'), el('b', cls(bz.total), sgn(bz.total))); S.append(x); }
    const kim = L.filter((e) => /김대영/.test(e.item) && e.kind === 'out').reduce((x, e) => x + e.amount, 0);
    { const x = el('div', 'sumline'); x.append(el('span', null, '김대영 이번 주'), el('b', 'neg', '−' + won(kim))); S.append(x); }
  }
  function rentWeek(f, t) {
    if (!D.rentHist) return null;
    const a = addDays(f, -9), b = addDays(f, -3), R = rentCover(a, b, t), due = R.reduce((x, r) => x + r.due, 0), got = R.reduce((x, r) => x + r.got, 0);
    return { a, b, due, got, gap: got - due };
  }

  // ───────── 흐름 (주별 · 달력) ─────────
  let fMode = 'week', fWeek = 0, fMonth = '', fSel = '';
  document.querySelectorAll('#fMode button').forEach((b) => b.addEventListener('click', () => { fMode = b.dataset.m; segOn('fMode', 'm', fMode); DRAWN.flow = 0; drawTab('flow'); }));
  function drawFlow(t) { (fMode === 'week' ? drawWeek : drawMonth)(t); }
  function drawWeek(t) {
    const base = satOn(t), f = addDays(base, 7 * fWeek), th = addDays(f, 6), L = cashRows(f, th, t), n = netOf(L);
    let carry = 0; if (fWeek > 0) for (let k = 0; k < fWeek; k++) { const g = addDays(base, 7 * k); carry += netOf(cashRows(g, addDays(g, 6), t)); }
    const st = th < t ? '실제' : f > t ? '예정' : '실제 + 예정', T = $('fTop'); T.replaceChildren();
    const ch = el('div', 'ch'), lab = fWeek === 0 ? '이번 주' : fWeek === 1 ? '다음 주' : fWeek === -1 ? '지난 주' : fWeek < 0 ? -fWeek + '주 전' : fWeek + '주 뒤';
    const pn = el('div', 'pn'), bp = el('button', null, '‹'), bn = el('button', null, '›'); bp.type = bn.type = 'button'; bp.setAttribute('aria-label', '이전 주'); bn.setAttribute('aria-label', '다음 주');
    bp.disabled = fWeek <= -26; bn.disabled = fWeek >= 26;
    bp.onclick = () => { fWeek--; DRAWN.flow = 0; drawTab('flow'); }; bn.onclick = () => { fWeek++; DRAWN.flow = 0; drawTab('flow'); };
    pn.append(bp, bn); ch.append(el('h2', null, lab + ' · ' + md(f) + '(토)~' + md(th) + '(금)'), pn); T.append(ch);
    const be = balAt(th, t);
    if (be != null) {
      T.append(el('p', 'lbl', '금요일(' + md(th) + ')까지 통장에 남는 돈 · ' + st), el('div', 'big ' + cls(be), won(be) + '원'));
      const s = el('div', 'sub2'), bs = f > D.balance.date ? balAt(addDays(f, -1), t) : null;
      if (bs != null) s.append('지난 주에서 넘어온 돈 ', el('b', cls(bs), sgn(bs)), ' · 이번 주 ', el('b', cls(n), sgn(n)));
      else s.append('통장 잔액 ' + md(D.balance.date) + ' ', el('b', cls(D.balance.amt), won(D.balance.amt)), ' · 그 뒤 ', el('b', cls(be - D.balance.amt), sgn(be - D.balance.amt)));
      T.append(s);
    } else if (fWeek >= 0) {
      T.append(el('p', 'lbl', '금요일에 남는 돈 (지난 주 이월 포함) · ' + st), el('div', 'big ' + cls(carry + n), won(carry + n) + '원'));
      const s = el('div', 'sub2'); s.append('넘어온 돈 ', el('b', cls(carry), sgn(carry)), ' · 이번 주 ', el('b', cls(n), sgn(n))); T.append(s);
    } else { T.append(el('p', 'lbl', '이 주 차액 · ' + st), el('div', 'big ' + cls(n), won(n) + '원')); }
    const kv = el('div', 'kv'); [['들어옴', inOf(L), 'pos'], ['나감', outOf(L), 'neg']].forEach(([a, v, c]) => { const x = el('div'); x.append(el('span', null, a), el('b', c, won(v))); kv.append(x); });
    const R = rentWeek(th, t); if (R && (R.due || R.got)) { const x = el('div'); x.append(el('span', null, '렌탈 ' + md(R.a) + '~' + md(R.b)), el('b', cls(R.gap), R.gap < 0 ? '−' + won(-R.gap) : '다 받음')); kv.append(x); }
    T.append(kv);
    const B = $('fList'); B.replaceChildren(); dayList(B, L, t, { empty: '이 주에 입출금 기록이 없습니다' });
    const M = $('fMore'); M.replaceChildren(); M.hidden = true;
  }
  function drawMonth(t) {
    if (!fMonth) fMonth = t.slice(0, 7);
    const y = +fMonth.slice(0, 4), m = +fMonth.slice(5, 7) - 1, days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), last = fMonth + '-' + String(days).padStart(2, '0');
    const L = cashRows(fMonth + '-01', last, t), T = $('fTop'); T.replaceChildren();
    const ch = el('div', 'ch'), pn = el('div', 'pn'), bp = el('button', null, '‹'), bn = el('button', null, '›'); bp.type = bn.type = 'button';
    const mv = (k) => { const d = new Date(Date.UTC(y, m + k, 1)); fMonth = d.toISOString().slice(0, 7); fSel = ''; DRAWN.flow = 0; drawTab('flow'); };
    bp.onclick = () => mv(-1); bn.onclick = () => mv(1); pn.append(bp, bn);
    ch.append(el('h2', null, y + '년 ' + (m + 1) + '월'), pn); T.append(ch);
    const n = netOf(L); T.append(el('p', 'lbl', fMonth < t.slice(0, 7) ? '이 달 차액 (실제)' : fMonth > t.slice(0, 7) ? '이 달 차액 (예정)' : '이 달 차액 (오늘부터는 예정)'), el('div', 'big ' + cls(n), won(n) + '원'));
    const kv = el('div', 'kv'); [['들어옴', inOf(L), 'pos'], ['나감', outOf(L), 'neg']].forEach(([a, v, c]) => { const x = el('div'); x.append(el('span', null, a), el('b', c, won(v))); kv.append(x); }); T.append(kv);
    const C = el('div', 'cal'); [...WD].forEach((h) => C.append(el('div', 'h', h)));
    for (let i = 0; i < new Date(Date.UTC(y, m, 1)).getUTCDay(); i++) C.append(el('div'));
    for (let d = 1; d <= days; d++) {
      const iso = fMonth + '-' + String(d).padStart(2, '0'), g = L.filter((e) => e.date === iso), dn = netOf(g);
      const c = el('div', 'd' + (iso >= t ? ' plan' : '') + (iso === t ? ' today' : '') + (iso === fSel ? ' sel' : ''));
      c.append(el('span', 'n', String(d)));
      // 숫자 대신 점: 들어온 날 초록, 나간 날 빨강 (대표 12/20 "복잡해")
      if (g.length) { const ds = el('span', 'dots'); if (g.some((e) => e.kind === 'in')) ds.append(el('i', 'in')); if (g.some((e) => e.kind === 'out')) ds.append(el('i', 'out')); c.append(ds); }
      c.onclick = () => { fSel = fSel === iso ? '' : iso; DRAWN.flow = 0; drawTab('flow'); }; C.append(c);
    }
    T.append(C);
    const B = $('fList'); B.replaceChildren();
    const ch2 = el('div', 'ch'); ch2.append(el('h2', null, fSel ? md(fSel) + ' (' + wd(fSel) + ')' : '이 달 내역')); B.append(ch2);
    dayList(B, fSel ? L.filter((e) => e.date === fSel) : L, t);
    const M = $('fMore'); M.replaceChildren(); M.hidden = false;
    const dt = el('details'), sm = el('summary', null, '앞으로 달마다 (예상)'); dt.append(sm);
    const tb = el('table', 'tbl'), hd = el('tr'); ['달', '들어옴', '나감', '차액', '누적'].forEach((h) => hd.append(el('th', null, h))); tb.append(hd);
    (D.monthly || []).forEach((r) => { const tr = el('tr'); [r.month.slice(2).replace('-', '.'), man(r.income), man(r.expense), man(r.net), man(r.cum != null ? r.cum : 0)].forEach((v, i) => tr.append(el('td', i === 3 ? cls(r.net) : null, v))); tb.append(tr); });
    let cum = 0; [...tb.querySelectorAll('tr')].slice(1).forEach((tr, i) => { cum += D.monthly[i].net; tr.lastChild.textContent = man(cum); tr.lastChild.className = cls(cum); });
    dt.append(tb); M.append(dt);
  }

  // ───────── 빚·카드 ─────────
  function drawDebt(t) {
    const DL = (D.debtlist || []).slice(), tot = DL.reduce((x, d) => x + (d.balance || 0), 0);
    const T = $('dTop'); T.replaceChildren();
    T.append(el('p', 'lbl', '남은 빚 합계 (카드 할부 포함)'), el('div', 'big neg', won(tot) + '원'));
    const mon = (D.monthly || [])[0]; if (mon) { const s = el('div', 'sub2'); s.append('이번 달 갚는 돈 사채 ', el('b', null, man(mon.sachae)), ' · 대출 ', el('b', null, man(mon.loan)), ' · 현대카드 ', el('b', null, man(mon.card))); T.append(s); }
    const B = $('dList'); B.replaceChildren(); const ch = el('div', 'ch'); ch.append(el('h2', null, '끝나는 순서')); B.append(ch);
    const start = {}; (D.debts || []).forEach((d) => { start[d.debt] = d.start; });
    DL.forEach((d) => {
      const r = el('div', 'row'), l = el('div', 'l'); l.append(el('span', null, d.name), el('small', null, d.payday + (d.pay ? ' · ' + won(d.pay) : '')));
      const st = start[d.name]; if (st && d.balance) { const b = el('div', 'bar'), i = el('i'); i.style.width = Math.max(2, Math.min(100, 100 - (d.balance / st) * 100)) + '%'; b.append(i); l.append(b); }
      const rr = el('div', 'r'); rr.style.textAlign = 'right'; rr.append(el('span', null, d.balance ? man(d.balance) : '-')); rr.append(el('small', 'muted', ' ' + d.ends)); r.append(l, rr); B.append(r);
    });
    const C = $('dCard'); C.replaceChildren(); const X = D.cardx || {};
    const c2 = el('div', 'ch'); c2.append(el('h2', null, '카드 청구 (삼성·롯데·농협)')); C.append(c2);
    C.append(el('p', 'sub2', '카드값은 김대영 송금(매주 금요일) 안에서 나갑니다.'));
    { const L0 = (X.inst || []).filter((i) => i.left > 0), by = {}; L0.forEach((i) => { by[i.card] = (by[i.card] || 0) + i.left; });
      const kv = el('div', 'kv'), tot = L0.reduce((x, i) => x + i.left, 0);
      const t0 = el('div'); t0.append(el('span', null, '남은 할부 잔액'), el('b', 'neg', won(tot))); kv.append(t0);
      Object.keys(by).sort((a, b) => by[b] - by[a]).forEach((c) => { const x = el('div'); x.append(el('span', null, c), el('b', null, won(by[c]))); kv.append(x); });
      C.append(kv); }
    const tb = el('table', 'tbl'), hd = el('tr'); ['달', '삼성', '롯데', '농협', '합계'].forEach((h) => hd.append(el('th', null, h))); tb.append(hd);
    (X.sched || []).slice(0, 8).forEach((s) => { const tr = el('tr'); [s.m.slice(2).replace('-', '.'), man(s.samsung), man(s.lotte), s.nh ? man(s.nh) : '-', man(s.total)].forEach((v) => tr.append(el('td', null, v))); tb.append(tr); });
    C.append(tb);
    const ins = (X.inst || []).filter((i) => i.left > 0).sort((a, b) => b.left - a.left), dt = el('details'); dt.append(el('summary', null, '남은 할부 ' + ins.length + '건 · ' + man(ins.reduce((x, i) => x + i.left, 0))));
    // 사용처별로 묶고 용도 표시, 누르면 건별 내역
    const G = {}; ins.forEach((i) => { const k = cardShop(i.m); (G[k] = G[k] || []).push(i); });
    Object.keys(G).sort((a, b) => G[b].reduce((x, i) => x + i.left, 0) - G[a].reduce((x, i) => x + i.left, 0)).forEach((k) => {
      const L1 = G[k], left = L1.reduce((x, i) => x + i.left, 0), per = L1.reduce((x, i) => x + (i.left_n ? i.per : 0), 0), end = L1.map((i) => i.end).sort().pop(), cards = [...new Set(L1.map((i) => i.card))].join('·');
      const why = cardWhy(k), r = el('div', 'row tap'), l = el('div', 'l'), nm = el('span', null, k); nm.append(el('span', 'pill' + (why ? '' : ' plan'), why || '용도 확인 필요'));
      l.append(nm, el('small', null, cards + ' · ' + L1.length + '건 · 월 약 ' + man(per) + ' · ' + end + ' 끝')); r.append(l, el('span', 'r', won(left)));
      const d2 = el('div', 'det'); d2.hidden = true;
      { const f = el('div', 'whyf'), inp = el('input'), sb = el('button', null, '저장'), msg = el('small', 'muted');
        inp.type = 'text'; inp.autocomplete = 'off'; inp.placeholder = '용도 적기 (예: 오토바이 구입)'; inp.value = why; inp.setAttribute('aria-label', k + ' 용도'); inp.maxLength = 40; sb.type = 'button';
        f.onclick = (e) => e.stopPropagation();
        const save = () => { const v = inp.value.trim(); if (setMyWhy(k, v)) { const p = nm.querySelector('.pill'); p.textContent = v || cardWhy(k) || '용도 확인 필요'; p.className = 'pill' + ((v || cardWhy(k)) ? '' : ' plan'); msg.textContent = '저장됨 · 이 기기에 저장, 다른 기기는 다음 갱신 때'; } else msg.textContent = '저장 실패 (브라우저 저장 꺼짐)'; };
        sb.onclick = save; inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save(); } };
        f.append(inp, sb); d2.append(f, msg); }
      L1.sort((a, b) => a.d.localeCompare(b.d)).forEach((i) => { const q = el('div', 'row'), ql = el('div', 'l'); ql.append(el('span', null, i.card + ' · ' + i.d + ' 결제 ' + won(i.amt)), el('small', null, i.n + '개월 · 월 ' + won(i.per) + ' · ' + i.end + ' 끝' + (i.left_n ? ' · ' + i.left_n + '회 남음' : ''))); q.append(ql, el('span', 'r', won(i.left))); d2.append(q); });
      r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-expanded', 'false');
      const tg = () => { d2.hidden = !d2.hidden; r.setAttribute('aria-expanded', String(!d2.hidden)); }; r.onclick = tg; r.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } };
      dt.append(r, d2);
    });
    C.append(dt);
    const K = $('dKim'); K.replaceChildren(); const KX = D.kimx || {};
    const k2 = el('div', 'ch'); k2.append(el('h2', null, '김대영 송금')); K.append(k2);
    if (KX.pvsum) { const x = el('div', 'sumline'); x.append(el('span', null, '보낸 돈 − 보낼 돈(대표 카드값)'), el('b', cls(KX.pvsum.sent - KX.pvsum.plan), sgn(KX.pvsum.sent - KX.pvsum.plan))); K.append(x); }
    const ls = (KX.list || []).slice().sort((a, b) => b.d.localeCompare(a.d)), d2 = el('details'); d2.append(el('summary', null, '송금 ' + ls.length + '건 보기'));
    ls.forEach((x) => { const r = el('div', 'row'), l = el('div', 'l'); l.append(el('span', null, md(x.d) + ' ' + x.src), el('small', null, x.d.slice(0, 4) + (x.memo ? ' · ' + x.memo : ''))); r.append(l, el('span', 'r neg', '−' + won(x.amt))); d2.append(r); });
    K.append(d2);
  }


  // 기사별 받을 돈·받은 돈: 관리자 앱 미납 계산과 같은 방식 — 받은 돈 합계를 시작일부터 날짜 순서대로 채워서, 그 기간에 채워진 만큼이 '받은 돈'
  function rentCover(beg, end, t) {
    const last = addDays(t, -1), e = end < last ? end : last;
    return ((D.rentHist && D.rentHist.riders) || []).map((r) => {
      const days = r.days || 0, per = days ? r.due / days : 0; let due = 0, got = 0, n = 0;
      for (let i = 0; i < days; i++) {
        const d = addDays(r.base, i); if (d < beg) continue; if (d > e) break;
        due += per; n++; got += Math.max(0, Math.min(per, r.paid - per * i));
      }
      const P = D.rentHist.pays.filter((p) => p[1] === r.n), dep = P.filter((p) => /입금/.test(p[3])).length;
      return { r, due: Math.round(due), got: Math.round(got), gap: Math.round(got) - Math.round(due), days: n, how: P.length ? (dep * 2 >= P.length ? '입금' : '공제') : (r.how || '') };
    }).filter((x) => x.due || x.got);
  }
  // ───────── 렌탈 ─────────
  let rMode = 'w0';
  document.querySelectorAll('#rMode button').forEach((b) => b.addEventListener('click', () => { rMode = b.dataset.r; segOn('rMode', 'r', rMode); DRAWN.rent = 0; drawTab('rent'); }));
  function drawRent(t) {
    const T = $('rTop'), B = $('rList'); T.replaceChildren(); B.replaceChildren();
    if (!D.rentHist) { T.append(el('div', 'empty', '렌탈료 자료를 불러오는 중입니다')); return; }
    const wed = (iso) => addDays(iso, -((dow(iso) + 4) % 7)), w0 = wed(addDays(t, -1));
    const P = { w0: [w0, addDays(w0, 6)], w1: [addDays(w0, -7), addDays(w0, -1)], m0: [t.slice(0, 7) + '-01', t.slice(0, 7) + '-31'] };
    const pm = new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 2, 1)).toISOString().slice(0, 7); P.m1 = [pm + '-01', pm + '-31'];
    const [beg, end0] = P[rMode], end = end0 < t ? end0 : addDays(t, -1);
    const rows = rentCover(beg, end, t).sort((x, y) => x.gap - y.gap);
    const due = rows.reduce((x, r) => x + r.due, 0), got = rows.reduce((x, r) => x + r.got, 0), gap = got - due;
    T.append(el('p', 'lbl', md(beg) + '(' + wd(beg) + ')~' + md(end) + '(' + wd(end) + ') 사용분 · 어제까지'), el('div', 'big ' + cls(gap), gap < 0 ? '덜 받음 ' + won(-gap) : '다 받음'));
    const kv = el('div', 'kv'); [['받을 돈', due, ''], ['받은 돈', got, 'pos'], ['기사', rows.length + '명', '']].forEach(([a, v, c]) => { const x = el('div'); x.append(el('span', null, a), el('b', c, typeof v === 'number' ? won(v) : v)); kv.append(x); }); T.append(kv);
    if (rMode === 'w0' && addDays(w0, 9) > t) T.append(el('p', 'sub2', '이번 주 사용분은 ' + md(addDays(w0, 9)) + '(금)에 받습니다.'));
    const ch = el('div', 'ch'); ch.append(el('h2', null, '기사별 · 덜 받은 순'), el('span', 'sub2', '오른쪽 = 덜 받은 돈')); B.append(ch);
    rows.forEach((x) => {
      const r = el('div', 'row tap'), l = el('div', 'l'), nm = el('span', null, x.r.n); if (x.how) nm.append(el('span', 'pill', x.how));
      l.append(nm, el('small', null, '받을 ' + won(x.due) + ' (' + x.days + '일 × ' + won(x.r.rate) + ') · 받은 ' + won(x.got)));
      r.append(l, el('span', 'r ' + (x.gap < 0 ? 'neg' : 'pos'), x.gap < 0 ? '−' + won(-x.gap) : x.gap > 0 ? '+' + won(x.gap) : '다 받음'));
      const det = el('div', 'det'); det.hidden = true;
      r.onclick = () => {
        if (!det.childElementCount) {
          const per = x.r.days ? x.r.due / x.r.days : 0, thru = per ? addDays(x.r.base, Math.floor(x.r.paid / per) - 1) : '';
          if (thru) det.append(el('div', 'empty', '시작 ' + md(x.r.base) + ' · 받은 돈 합계 ' + won(x.r.paid) + ' → ' + md(thru) + ' 사용분까지 냄' + (thru < addDays(t, -1) ? ' · 미납 ' + won(Math.max(0, x.r.due - x.r.paid)) : '')));
          const Q = D.rentHist.pays.filter((p) => p[1] === x.r.n && p[0] <= t).slice(-6).reverse();
          if (!Q.length) det.append(el('div', 'empty', '이 기간에 받은 기록 없음'));
          Q.forEach((p) => { const q = el('div', 'row'); q.append(el('span', null, md(p[0]) + ' ' + (/입금/.test(p[3]) ? '입금' : /일차감/.test(p[3]) ? '일차감' : '정산 차감') + (coverTxt(p) ? ' · ' + coverTxt(p) : '')), el('span', 'r pos', '+' + won(p[2]))); det.append(q); });
        }
        det.hidden = !det.hidden;
      };
      B.append(r, det);
    });
    if (!rows.length) B.append(el('div', 'empty', '이 기간 렌탈료 기록이 없습니다'));
  }

  // 지난 내역: 앱에 들어 있는 모든 과거 기록(앱 입출금, 상환 일정, 김대영 송금, 카드 사용·할부, 주간 정산)을 날짜순으로 합침
  const ymd = (s) => '20' + s.replace(/\./g, '-');
  function buildHist(t) {
    const H = [], seen = new Set();
    const add = (o) => { const k = o.kind + '|' + o.d + '|' + o.amt + '|' + o.item + '|' + (o.u == null ? '' : o.u); if (seen.has(k)) return; seen.add(k); H.push(o); };
    const firstEv = D.events.reduce((a, e) => (e.date < a ? e.date : a), '9999-99-99');
    const evKim = new Set(D.events.filter((e) => e.cat === '김대영').map((e) => e.date));
    const RH = D.rentHist;
    D.events.filter((e) => e.date < t && !(RH && e.cat === '렌탈료')).forEach((e) => {
      const cat = e.kind === 'in' ? '들어옴' : e.cat === '김대영' ? '김대영' : (e.cat === '사채' || e.cat === '기존 대출') ? '대출·사채' : e.cat === '카드 할부' ? '카드' : '기타';
      add({ d: e.date, item: e.item, amt: e.amount, kind: e.kind, cat, tag: '확정' });
    });
    (D.schedule || []).filter((s) => s.date < firstEv && s.date < t).forEach((s) => add({ d: s.date, item: s.item, amt: s.amount, kind: 'out', cat: '대출·사채', tag: '상환일' }));
    ((D.kimx && D.kimx.list) || []).filter((x) => x.d < t && !evKim.has(x.d)).forEach((x) => add({ d: x.d, item: '김대영 송금 · ' + x.src, amt: x.amt, kind: 'out', cat: '김대영', tag: x.basis, memo: x.memo }));
    // 현대카드 M(김대영) 이용내역(하이패스 통행료 등)은 대표가 한 번에 결제함 → 지난 내역에 안 보임 (12/20)
    (D.cards || []).filter((c) => !c.name.startsWith('현대')).forEach((c) => {
      const cn = c.name.startsWith('삼성') ? '삼성' : c.name.startsWith('롯데') ? '롯데' : c.name.startsWith('현대') ? '현대M' : c.name.split(' ')[0];
      c.items.forEach((i) => { const d = ymd(i.d); if (d >= t) return; const a = i.orig || i.amt; add({ d, item: i.m, amt: a, kind: 'card', cat: '카드', tag: cn, memo: (i.orig ? i.inst.replace(/\d+\/(\d+)회/, '$1개월 할부') : i.inst) + (i.memo ? ' · ' + i.memo : ''), key: d + '|' + a }); });
    });
    const cardKeys = new Set(H.filter((h) => h.kind === 'card').map((h) => h.key));
    ((D.cardx && D.cardx.inst) || []).forEach((i) => { const d = ymd(i.d); if (d >= t || cardKeys.has(d + '|' + i.amt)) return; add({ d, item: i.m, amt: i.amt, kind: 'card', cat: '카드', tag: i.card, memo: i.n + '개월 할부 · 월 ' + won(i.per) }); });
    (D.debtlist || []).filter((x) => x.name.includes('김수진')).forEach((x) => { const m = x.payday.match(/(\d{2}\.\d{2}\.\d{2}) 시작/); if (!m) return; const d = ymd(m[1]); if (d >= t) return; add({ d, item: x.name.replace('현대카드(김수진) · ', ''), amt: 0, kind: 'card', cat: '카드', tag: '현대(김수진)', memo: '할부 결제 · 매달 23일 ' + won(x.pay) + ' · ' + x.ends + ' 끝' }); });
    if (RH) RH.pays.forEach((p, i) => add({ u: 'r' + i, d: rentCashDay(p), rec: p[0], item: '렌탈료 · ' + p[1], amt: p[2], kind: 'in', cat: '렌탈료', tag: /입금/.test(p[3]) ? '입금' : /일차감/.test(p[3]) ? '일차감' : '정산 차감', memo: p[3] + (/입금/.test(p[3]) ? '' : ' (' + md(p[0]) + ' 차감)') + (coverTxt(p) ? ' · ' + coverTxt(p) : '') }));
    // 주간 사업 정산: 수익(프로모션 주기 전) 들어옴 · 자체 프로모션 지급 나감 · 이민주 5:5 몫 나감 (금요일 지급일 기준)
    (D.biz || []).filter((b) => b.payday < t).forEach((b) => {
      const gross = b.total + b.promo, wk = md(b.start) + '~' + md(b.end);
      // 프로모션은 차액만: 정산 수익 − 프로모션 지급 = 한 줄
      add({ d: b.payday, item: '정산 차액 ' + wk + ' (프로모션 뺀 뒤)', amt: Math.abs(b.total), kind: b.total < 0 ? 'out' : 'in', cat: '프로모션', tag: b.absorb ? '손실 회사 부담' : '차액', memo: '수익 ' + won(gross) + ' − 프로모션 ' + won(b.promo) + (b.promoN ? ' (' + b.promoN + '명)' : '') });
      if (b.minju > 0) add({ d: b.payday, item: '이민주 5:5 몫 ' + wk, amt: b.minju, kind: 'out', cat: '기타', tag: '5:5' });
    });
    if (!D.biz) (D.settle || []).forEach((s) => { const e = s.week.split('~')[1].split('/'), d = '2026-' + e[0].padStart(2, '0') + '-' + e[1].padStart(2, '0'); if (d >= t) return; add({ d, item: '주간 정산 ' + s.week + ' (대표 몫)', amt: Math.abs(s.mine), kind: s.mine < 0 ? 'out' : 'in', cat: '들어옴', tag: '5:5', memo: '전체 ' + won(s.total) + ' · 이민주 ' + won(s.minju) }); });
    return H.sort((a, b) => b.d.localeCompare(a.d) || (a.kind === 'card') - (b.kind === 'card'));
  }
  // 낸 돈이 실제로 채운 사용 날짜 (관리자 미납 계산과 같음: 시작일부터 날짜 순서대로 채움)
  // 미차감분 추가 차감도 밀린 날부터 채워짐
  let PC = null, PCk = null;
  function payCover(p) {
    if (PCk !== D.rentHist) { PC = new Map(); PCk = D.rentHist;
      (D.rentHist.riders || []).forEach((r) => { const per = r.days ? r.due / r.days : r.rate; if (!per) return; let c = 0;
        D.rentHist.pays.filter((q) => q[1] === r.n).sort((a, b) => a[0].localeCompare(b[0])).forEach((q) => {
          const a = Math.floor(c / per + 1e-9); c += q[2]; const b = Math.ceil(c / per - 1e-9) - 1;
          PC.set(q, [addDays(r.base, a), addDays(r.base, Math.max(a, b))]); }); }); }
    return PC.get(p);
  }
  // 정산에서 뺀 렌탈료(일차감·주정산)는 그 주(수~화) 쿠팡 정산이 들어오는 금요일에 통장에 들어옴. 직접 입금은 입금한 날.
  function rentCashDay(p) {
    if (/입금/.test(p[3])) return p[0];
    const f = (/주정산/.test(p[3]) && dow(p[0]) === 5) ? p[0] : addDays(addDays(p[0], -((dow(p[0]) + 4) % 7)), 9);
    const ev = D.events.find((e) => e.kind === 'in' && /렌탈료/.test(e.item) && e.date >= f && e.date <= addDays(f, 6));
    return ev ? ev.date : f;
  }
  function coverTxt(p) { const c = payCover(p); return c ? md(c[0]) + (c[1] !== c[0] ? '~' + md(c[1]) : '') + ' 사용분' : ''; }
  // 앱 설치 안내
  (() => {
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), boxes = [...document.querySelectorAll('[data-inst]')];
    let ev = null;
    const show = (help, btn) => boxes.forEach((b) => { b.hidden = false; b.querySelector('.instbtn').hidden = !btn; b.querySelector('.insthelp').textContent = help; });
    if (ios) show('아이폰: Safari 아래 가운데 공유 버튼(□↑)을 누르고 "홈 화면에 추가"를 누르세요.', false);
    else show('버튼이 안 되면 Chrome 오른쪽 위 ⋮ 메뉴에서 "홈 화면에 추가" 또는 "앱 설치"를 누르세요.', true);
    addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ev = e; show('', true); });
    boxes.forEach((b) => b.querySelector('.instbtn').addEventListener('click', async () => {
      if (ev) { ev.prompt(); await ev.userChoice; ev = null; } else b.querySelector('.insthelp').textContent = 'Chrome 오른쪽 위 ⋮ 메뉴 → "홈 화면에 추가" 또는 "앱 설치"를 누르세요.';
    }));
    addEventListener('appinstalled', () => boxes.forEach((b) => { b.hidden = true; }));
  })();
  // ===== 문자 탭: 처음 열 때만 목록(색인)을 풀고, 달을 고를 때 그 달 파일만 풀어서 봄 =====
  const CATL = { legal: '법률', fin: '돈·연체', rent: '렌탈', coupang: '쿠팡', baemin: '배민', courier: '택배', etc: '' };
  const CATC = { legal: 'q', fin: 'q', rent: 'g', coupang: 'b', baemin: 'b' };
  let SI = null, SM = new Map(), sMode = 'imp', sYm = '', sQ = '', sLim = 60, sT = null, sOpening = false;
  function smsReset() { SI = null; SM = new Map(); sMode = 'imp'; sYm = ''; sQ = ''; sLim = 60; }
  async function smsFile(name) {
    const r = await fetch('/money/sms/' + name + '.json', { credentials: 'omit' });
    if (!r.ok) throw new Error('load');
    return open(KK, await r.json());
  }
  async function smsMonth(ym) {
    if (!SM.has(ym)) SM.set(ym, (await smsFile(ym)).map((x) => { x.ym = ym; return x; }));
    return SM.get(ym);
  }
  async function smsOpen() {
    if (SI || sOpening || !KK) return;
    sOpening = true; $('smsNote').textContent = '여는 중…';
    try {
      SI = await smsFile('index');
      const sel = $('smsYm'); sel.replaceChildren(el('option', null, '전체 기간'));
      sel.firstChild.value = '';
      SI.months.forEach((m) => { const o = el('option', null, m.ym.replace('-', '.') + ' (' + m.n.toLocaleString('ko-KR') + ')'); o.value = m.ym; sel.appendChild(o); });
      $('smsTot').textContent = SI.months.reduce((a, m) => a + m.n, 0).toLocaleString('ko-KR') + '건';
      $('smsNote').textContent = '';
      smsDraw();
    } catch (x) { $('smsNote').textContent = '문자를 불러오지 못했습니다. 다시 눌러 주세요.'; }
    finally { sOpening = false; }
  }
  async function smsDraw() {
    if (!SI) return;
    const box = $('smsList'); let L;
    try {
      if (sMode === 'imp') L = SI.important.filter((x) => !sYm || x.ym === sYm);
      else { if (!sYm) { sYm = SI.months[0].ym; $('smsYm').value = sYm; } L = (await smsMonth(sYm)).filter((x) => sMode === 'all' || x.c === sMode); }
    } catch (x) { $('smsNote').textContent = '이 달 문자를 불러오지 못했습니다.'; return; }
    const q = sQ.trim().toLowerCase();
    if (q) L = L.filter((x) => x.w.toLowerCase().includes(q) || x.b.toLowerCase().includes(q));
    const tot = L.length;
    const mm = sYm ? SI.months.find((m) => m.ym === sYm) : null;
    $('smsS1').textContent = (mm ? mm.n.toLocaleString('ko-KR') : $('smsTot').textContent.replace('건', '')) + '건';
    $('smsS2').textContent = SI.important.filter((x) => !sYm || x.ym === sYm).length.toLocaleString('ko-KR') + '건';
    $('smsS3').textContent = tot.toLocaleString('ko-KR') + '건';
    const frag = document.createDocumentFragment(); let day = '';
    L.slice(0, sLim).forEach((x) => {
      const d = x.ym + '|' + x.t.slice(0, 5);
      if (d !== day) {
        day = d; const y = +x.ym.slice(0, 4), mo = +x.t.slice(0, 2), dd = +x.t.slice(3, 5);
        const w = WD[new Date(Date.UTC(y, mo - 1, dd)).getUTCDay()];
        frag.appendChild(el('div', 'mh', y + '.' + mo + '.' + dd + ' (' + w + ')'));
      }
      const out = x.d === '보냄';
      const it = el('div', 'smsm' + (out ? ' out' : ''));
      const h = el('div', 'h'); const n = el('span', 'n', (out ? '나 → ' : '') + x.w);
      if (CATL[x.c]) n.appendChild(el('span', 'tag' + (CATC[x.c] ? ' ' + CATC[x.c] : ''), CATL[x.c]));
      h.appendChild(n); h.appendChild(el('span', null, x.t.slice(6)));
      const b = el('div', 'b', x.b.length > 110 ? x.b.slice(0, 110) + ' …' : x.b);
      it.appendChild(h); it.appendChild(b);
      if (x.b.length > 110) { let open_ = false; it.addEventListener('click', () => { open_ = !open_; b.textContent = open_ ? x.b : x.b.slice(0, 110) + ' …'; }); it.style.cursor = 'pointer'; }
      frag.appendChild(it);
    });
    box.replaceChildren(frag);
    if (!tot) box.appendChild(el('p', 'muted small', '해당하는 문자가 없습니다.'));
    $('smsMore').hidden = tot <= sLim;
    $('smsNote').textContent = '';
  }
  $('smsQ').addEventListener('input', (e) => { clearTimeout(sT); const v = e.target.value; sT = setTimeout(() => { sQ = v; sLim = 60; smsDraw(); }, 200); });
  $('smsYm').addEventListener('change', (e) => { sYm = e.target.value; sLim = 60; smsDraw(); });
  $('smsMore').addEventListener('click', () => { sLim += 60; smsDraw(); });
  document.querySelectorAll('#smsChips button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#smsChips button').forEach((x) => x.classList.toggle('on', x === b));
    sMode = b.dataset.m; sLim = 60; smsDraw();
  }));
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/money/sw.js', { scope: '/money/' }).catch(() => {});
})();
