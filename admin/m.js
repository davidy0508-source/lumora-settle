/* 관리자 앱 휴대폰 화면 (2026-12-17): 760px 이하에서만 동작. PC 화면·숫자(소수점)·권한(이민주 보기 전용)은 그대로 두고 보이는 모양만 바꿈.
   - 하단 메뉴(실적·정산·문의·지원·더보기), 더보기는 지금 보이는 탭만(권한 그대로)
   - 표 → 한 줄 한 사람 카드(칸 이름: 값)
   - 맨 위 첫 카드는 크게
   - 손익: 월별 요약 아래 '이번 주 상세보기'로 접기/펼치기 */
(()=>{if(window.__mob)return;window.__mob=1;
const MQ=matchMedia('(max-width:760px)');
const css=`
body.mob{background:#f3f4f6}
body.mob #instbox{display:none!important}
body.mob #app{padding:0 12px 104px!important}
body.mob header.top{position:sticky;top:0;z-index:45;background:#f3f4f6;margin:0 -12px 8px;padding:10px 14px 8px;flex-wrap:nowrap;gap:8px}
body.mob header.top img{width:34px!important;height:34px!important;border-radius:9px!important}
body.mob header.top h1{font-size:17px!important}
body.mob header.top p{font-size:11px!important;max-height:2.6em;overflow:hidden}
body.mob header.top>*:not(:first-child){display:none!important}
body.mob .tabs{display:none!important}
body.mob #mnav{display:grid}
#mlo{display:none}body.mob.mnomore #mlo{display:block;margin:18px auto 8px;border:1px solid #e5e7eb;background:#fff;border-radius:10px;padding:9px 18px;font:inherit;font-size:13px;color:#6b7280}
#mnav{display:none;position:fixed;left:0;right:0;bottom:0;z-index:90;background:#fff;border-top:1px solid #e5e7eb;grid-template-columns:repeat(5,1fr);padding:6px 4px calc(10px + env(safe-area-inset-bottom))}
#mnav button{border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11.5px;color:#6b7280;position:relative;padding:4px 0;font-family:inherit}
#mnav button em{font-style:normal;font-size:21px;line-height:1}
#mnav button[aria-current=true]{color:#111827;font-weight:800}
#msheet .g button{position:relative}#msheet .mbn{position:absolute;top:8px;left:calc(50% + 8px);min-width:17px;padding:0 4px;border-radius:9px;background:#ef4444;color:#fff;font-size:10.5px;font-weight:800;line-height:17px;margin:0}#msheet .r .mord{background:#eef2ff;color:#1d4ed8;border-color:#c7d2fe}#msheet .moh{display:flex;justify-content:space-between;align-items:baseline}#msheet .moh small{font-size:12px;font-weight:500}#msheet .mos{font-size:12.5px;color:#6b7280;font-weight:700;margin:12px 4px 6px}#msheet .mos.on{color:#1d4ed8;margin-top:2px}#msheet .mor{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:8px 10px 8px 12px;margin:0 0 6px}#msheet .mor .mh{color:#9ca3af;font-size:18px}#msheet .mor em{font-style:normal;font-size:18px}#msheet .mor b{flex:1;font-size:15px;color:#111827}#msheet .mor button{border:1px solid #e5e7eb;background:#f9fafb;border-radius:10px;width:40px;height:34px;font-size:15px;color:#111827}#msheet .mor button:disabled{opacity:.3}#msheet .r .msv{background:#111827;color:#fff;border-color:#111827}#mnav button u{position:absolute;top:0;left:calc(50% + 6px);min-width:17px;height:17px;border-radius:9px;background:#ef4444;color:#fff;font-size:10.5px;font-weight:800;text-decoration:none;display:flex;align-items:center;justify-content:center;padding:0 4px}
#msheet{position:fixed;inset:0;z-index:95;background:rgba(17,24,39,.45);display:none;align-items:flex-end}
#msheet.on{display:flex}
#msheet>div{background:#f3f4f6;width:100%;border-radius:20px 20px 0 0;padding:14px 14px calc(20px + env(safe-area-inset-bottom));max-height:80vh;overflow:auto}
#msheet h3{margin:4px 4px 10px;font-size:15px;color:#6b7280}
#msheet .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#msheet .g button{height:74px;border:0;border-radius:14px;background:#fff;font-size:13.5px;font-weight:700;color:#111827;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-family:inherit}
#msheet .g button em{font-style:normal;font-size:22px}
#msheet .g button[aria-current=true]{outline:2px solid #111827}
#msheet .r{display:flex;gap:8px;margin-top:12px}
#msheet .r button{flex:1;height:46px;border:1px solid #d1d5db;border-radius:12px;background:#fff;font-size:14px;font-weight:700;font-family:inherit}
#msheet .note{font-size:12px;color:#6b7280;margin:10px 4px 0;line-height:1.5}
/* 선택 막대 */
body.mob .bar{gap:6px}
body.mob .bar select{flex:1;min-width:0;height:40px;font-size:15px;font-weight:700;border-radius:10px}
body.mob .bar .ar{width:40px;height:40px;border-radius:10px}
body.mob .bar .sp{display:none}
body.mob .bar input{width:100%!important;height:42px;border-radius:12px;font-size:15px}
/* 카드: 첫 카드 크게 */
body.mob .cards{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}
body.mob .cards>.c{border-radius:14px;padding:12px 13px;min-width:0}
body.mob .cards>.c .v{font-size:18px;overflow-wrap:anywhere}
body.mob .cards>.c.mh{order:-1;grid-column:1/-1;background:#111827;color:#fff;border-color:#111827;padding:15px 16px}
body.mob .cards>.c.mh .k,body.mob .cards>.c.mh .s{color:rgba(255,255,255,.75)}
body.mob .cards>.c.mh .v{font-size:27px;font-weight:800}
body.mob .cards>.c.mh .v,body.mob .cards>.c.mh .v *{color:#fff!important}
body.mob .cards>.c.mh .v.red,body.mob .cards>.c.mh .v.red *{color:#fca5a5!important}
body.mob .cards>.c:only-child{grid-column:1/-1}
/* 표 → 카드 */
body.mob .tw,body.mob .xs{background:transparent!important;border:0!important;overflow:visible!important}
body.mob table{min-width:0!important;width:100%!important;border-collapse:separate;font-size:13px}
body.mob table.mc thead{display:none}body.mob table.mc tbody tr{content-visibility:auto;contain-intrinsic-size:auto 96px}
body.mob table.mc tbody tr,body.mob table.mc tfoot tr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3px 14px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;margin:0 0 9px;padding:11px 13px}
body.mob table.mc tfoot tr{background:#eef2ff;border-color:#c7d2fe}
body.mob table.mc tbody tr:hover{background:#fff}
body.mob table.mc td{display:flex;justify-content:space-between;align-items:baseline;gap:6px;border:0!important;padding:2px 0!important;white-space:normal!important;text-align:right!important;min-width:0;max-width:none!important;background:none!important;position:static!important}
body.mob table.mc td::before{content:attr(data-l);color:#6b7280;font-size:12px;font-weight:400;text-align:left;flex:none;max-width:55%}
body.mob table.mc td[data-e]{display:none}
body.mob table.mc td.mt{grid-column:1/-1;justify-content:flex-start;align-items:center;flex-wrap:wrap;font-size:16px;font-weight:800;text-align:left!important;padding-bottom:4px!important}
body.mob table.mc td.mt::before{display:none}
body.mob table.mc td.mk{grid-column:1/-1;font-size:15px;font-weight:800;border-top:1px dashed #e5e7eb!important;padding-top:6px!important;margin-top:2px}
body.mob table.mc td.mw,body.mob table.mc td.mf{grid-column:1/-1}
body.mob table.mc td.mf{flex-wrap:wrap;justify-content:flex-start;gap:4px}
body.mob table.mc td.mf::before{width:100%;max-width:none}
body.mob table.mc td.mw::before{display:none}
body.mob table.mc td.mw{justify-content:flex-start;text-align:left!important;flex-wrap:wrap}
body.mob td.mrr{color:#1d4ed8}
/* 기사 정보 카드 압축 (12/17 대표 요청): 이름+지점·정산 / 아이디·휴대폰 / 은행·계좌·예금주 / 주민번호(누르면 보기) */
body.mob .cards>.c.rate{grid-column:1/-1}body.mob .cards>.c.rate .s{grid-template-columns:auto auto auto auto!important;font-size:13px!important;column-gap:10px!important}
/* 관리자 탭 카드 압축 2차 (12/17): 주간 정산·예상 주정산·프로모션·원천세 */
body.mob.mtw table.mc td[data-l="지점"]{max-width:32%!important;overflow:hidden!important;text-overflow:ellipsis;white-space:nowrap!important}
body.mob.mtw section.tw table.mc tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtw section.tw table.mc tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12px;color:#4b5563;order:30}
body.mob.mtw section.tw table.mc tbody td::before{content:attr(data-l) " ";display:inline!important;font-size:11px;color:#9ca3af;max-width:none}
body.mob.mtw section.tw table.mc tbody tr::after{content:"";flex-basis:100%;height:0;order:9}
body.mob.mtw section.tw table.mc td[data-l^="이름"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}body.mob.mtw section.tw table.mc td[data-l^="이름"]::before{display:none!important}
body.mob.mtw section.tw table.mc td[data-l^="지점"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:1px 8px!important}body.mob.mtw section.tw table.mc td[data-l^="지점"]::before{display:none!important}
body.mob.mtw section.tw table.mc td[data-l^="구분"]{order:3;font-size:11.5px;font-weight:600;background:#eef2ff!important;color:#3730a3;border-radius:999px;padding:1px 8px!important}body.mob.mtw section.tw table.mc td[data-l^="구분"]::before{display:none!important}
body.mob.mtw section.tw table.mc td[data-l^="최종 지급"]{order:5;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}body.mob.mtw section.tw table.mc td[data-l^="최종 지급"]::before{display:none!important}
body.mob.mtw section.tw table.mc td[data-l^="아이디"]{order:6;flex:1 1 100%;font-size:11.5px;color:#9ca3af}body.mob.mtw section.tw table.mc td[data-l^="아이디"]::before{display:none!important}
body.mob.mtw section.tw table.mc td[data-l^="건수"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtw section.tw table.mc td[data-l^="세전 정산"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtw section.tw table.mc td[data-l^="보험"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="정산예정"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="프로모션"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="원천세"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="렌탈료"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="선정산"]{order:10}
body.mob.mtw section.tw table.mc td[data-l^="기타공제"]{order:10}
body.mob.mtw section.tw table.mc tbody td[data-e]{display:none!important}
body.mob.mtw #ext table.mc tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtw #ext table.mc tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12px;color:#4b5563;order:30}
body.mob.mtw #ext table.mc tbody td::before{content:attr(data-l) " ";display:inline!important;font-size:11px;color:#9ca3af;max-width:none}
body.mob.mtw #ext table.mc tbody tr::after{content:"";flex-basis:100%;height:0;order:9}
body.mob.mtw #ext table.mc td[data-l^="이름"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}body.mob.mtw #ext table.mc td[data-l^="이름"]::before{display:none!important}
body.mob.mtw #ext table.mc td[data-l^="구분"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:1px 8px!important}body.mob.mtw #ext table.mc td[data-l^="구분"]::before{display:none!important}
body.mob.mtw #ext table.mc td[data-l^="예상 주정산 지급"]{order:5;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}body.mob.mtw #ext table.mc td[data-l^="예상 주정산 지급"]::before{display:none!important}
body.mob.mtw #ext table.mc td[data-l^="아이디"]{order:6;flex:1 1 100%;font-size:11.5px;color:#9ca3af}body.mob.mtw #ext table.mc td[data-l^="아이디"]::before{display:none!important}
body.mob.mtw #ext table.mc td[data-l^="근무일"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtw #ext table.mc td[data-l^="건수"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtw #ext table.mc td[data-l^="세전"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtw #ext table.mc td[data-l^="보험"]{order:10}
body.mob.mtw #ext table.mc td[data-l^="원천세"]{order:10}
body.mob.mtw #ext table.mc td[data-l^="렌탈"]{order:10}
body.mob.mtw #ext table.mc td[data-l^="익일 기지급"]{order:10}
body.mob.mtw #ext table.mc td[data-l^="프로모션 진행"]{order:20;flex:1 1 100%}
body.mob.mtw #ext table.mc tbody td[data-e]{display:none!important}
body.mob.mtp #ext table.mc tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtp #ext table.mc tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12px;color:#4b5563;order:30}
body.mob.mtp #ext table.mc tbody td::before{content:attr(data-l) " ";display:inline!important;font-size:11px;color:#9ca3af;max-width:none}
body.mob.mtp #ext table.mc tbody tr::after{content:"";flex-basis:100%;height:0;order:9}
body.mob.mtp #ext table.mc td[data-l^="이름"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}body.mob.mtp #ext table.mc td[data-l^="이름"]::before{display:none!important}
body.mob.mtp #ext table.mc td[data-l^="상태"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:1px 8px!important}body.mob.mtp #ext table.mc td[data-l^="상태"]::before{display:none!important}
body.mob.mtp #ext table.mc td[data-l^="예상 금액"]{order:5;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}body.mob.mtp #ext table.mc td[data-l^="예상 금액"]::before{display:none!important}
body.mob.mtp #ext table.mc td[data-l^="아이디"]{order:6;flex:1 1 100%;font-size:11.5px;color:#9ca3af}body.mob.mtp #ext table.mc td[data-l^="아이디"]::before{display:none!important}
body.mob.mtp #ext table.mc td[data-l^="건수"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtp #ext table.mc td[data-l^="30건+"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtp #ext table.mc td[data-l^="오늘"]{order:10}
body.mob.mtp #ext table.mc td[data-l^="거절률"]{order:10}
body.mob.mtp #ext table.mc td[data-l^="일별"]{order:20;flex:1 1 100%}
body.mob.mtp #ext table.mc tbody td[data-e]{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12px;color:#4b5563;order:30}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) tbody td::before{content:attr(data-l) " ";display:inline!important;font-size:11px;color:#9ca3af;max-width:none}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) tbody tr::after{content:"";flex-basis:100%;height:0;order:9}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="지급월"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="지급월"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="상태"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:1px 8px!important}body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="상태"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="원천세 합계"]{order:5;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="원천세 합계"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="인원"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="과세금액 합계"]{order:7;font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="쿠팡"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="배민"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="구분 없음"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="소득세"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) td[data-l^="지방소득세"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="지급월"]) tbody td[data-e]{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12px;color:#4b5563;order:30}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) tbody td::before{content:attr(data-l) " ";display:inline!important;font-size:11px;color:#9ca3af;max-width:none}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) tbody tr::after{content:"";flex-basis:100%;height:0;order:9}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="이름"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="이름"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="구분"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:1px 8px!important}body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="구분"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="과세금액"]{order:5;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="과세금액"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="주민번호"]{order:6;flex:1 1 100%;font-size:11.5px;color:#9ca3af}body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="주민번호"]::before{display:none!important}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="소득세"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="지방소득세"]{order:10}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) td[data-l^="비고"]{order:20;flex:1 1 100%}
body.mob.mtx #ext table.mc:has(td[data-l="주민번호"]) tbody td[data-e]{display:none!important}
/* 익일정산 카드 압축 (12/17): 이름·지점 | 입금액 / 건수·세전 / 공제 한 줄 */
body.mob.mtd section.tw table.mc tbody tr{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:10px 13px}
body.mob.mtd section.tw table.mc tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:12.5px;color:#4b5563}
body.mob.mtd section.tw table.mc tbody td::before{content:attr(data-l) ' ';display:inline!important;font-size:11.5px;color:#9ca3af;max-width:none}
body.mob.mtd section.tw table.mc td[data-l="이름"]{order:1;font-size:16px;font-weight:800;color:#111827;box-shadow:none!important}
body.mob.mtd section.tw table.mc td[data-l="이름"]::before,body.mob.mtd section.tw table.mc td[data-l="지점"]::before,body.mob.mtd section.tw table.mc td[data-l="아이디"]::before{display:none!important}
body.mob.mtd section.tw table.mc td[data-l="지점"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;border-radius:999px;padding:1px 8px!important}
body.mob.mtd section.tw table.mc td[data-l^="입금액"]{order:3;margin-left:auto;font-size:17px;font-weight:800;color:#1d4ed8;border:0!important}
body.mob.mtd section.tw table.mc td[data-l^="입금액"]::before{display:none!important}
body.mob.mtd section.tw table.mc td[data-l="아이디"]{order:4;flex:1 1 100%;font-size:11.5px;color:#9ca3af}
body.mob.mtd section.tw table.mc td[data-l="건수"]{order:5}
body.mob.mtd section.tw table.mc td[data-l="세전 정산"]{order:6}body.mob.mtd section.tw table.mc tbody tr::after{content:"";flex-basis:100%;height:0;order:7}body.mob.mtd section.tw table.mc td[data-l="건수"],body.mob.mtd section.tw table.mc td[data-l="세전 정산"]{font-size:13.5px;color:#111827;font-weight:600}
body.mob.mtd section.tw table.mc td[data-l="보험"],body.mob.mtd section.tw table.mc td[data-l="원천세"],body.mob.mtd section.tw table.mc td[data-l="렌탈료"],body.mob.mtd section.tw table.mc td[data-l="수수료"]{font-size:12px}body.mob.mtd section.tw table.mc td[data-l="보험"]{order:8}body.mob.mtd section.tw table.mc td[data-l="원천세"]{order:9}body.mob.mtd section.tw table.mc td[data-l="렌탈료"]{order:10}body.mob.mtd section.tw table.mc td[data-l="수수료"]{order:11}
body.mob.mtd section.tw table.mc tfoot tr{display:flex!important;flex-wrap:wrap;gap:3px 10px}
body.mob.mti table.mc tbody tr{display:flex!important;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:10px 13px}
body.mob.mti table.mc tbody td{display:block!important;padding:0!important;text-align:left!important;font-size:13px}
body.mob.mti table.mc tbody td::before{display:none}
body.mob.mti table.mc td[data-l="이름"]{order:1;font-size:16px;font-weight:800;flex:0 0 auto;grid-column:auto;padding-bottom:0!important;box-shadow:none!important;margin-right:2px}
body.mob.mti table.mc td[data-l="지점"],body.mob.mti table.mc td[data-l="정산구분"],body.mob.mti table.mc td[data-l="렌탈"]{order:2;font-size:11.5px;font-weight:600;background:#f3f4f6!important;color:#374151;border-radius:999px;padding:2px 8px!important}
body.mob.mti table.mc td[data-l="정산구분"]{order:3;background:#eef2ff!important;color:#3730a3}
body.mob.mti table.mc td[data-l="렌탈"]{order:4;background:#fef3c7!important;color:#92400e}
body.mob.mti table.mc td[data-l="쿠팡 아이디"]{order:5;flex:1 1 45%;color:#374151}
body.mob.mti table.mc td[data-l="휴대폰"]{order:6;flex:1 1 45%;text-align:right!important;color:#374151}
body.mob.mti table.mc td[data-l="은행"]{order:7;color:#111827;font-weight:600}
body.mob.mti table.mc td[data-l="계좌번호"]{order:8;flex:1 1 auto;font-variant-numeric:tabular-nums;color:#111827;font-weight:600}
body.mob.mti table.mc td[data-l="예금주"]{order:9;color:#6b7280}
body.mob.mti table.mc td[data-l="주민번호"]{order:10;flex:1 1 100%;font-size:12px}
body.mob.mti table.mc td[data-l="메모"]{order:11;flex:1 1 100%;font-size:12px;color:#6b7280}
body.mob.mti table.mc td[data-l="조회"],body.mob.mti table.mc td[data-l="수정일"]{display:none!important}
body.mob.mti table.mc td[data-e]{display:none!important}
body.mob #det{padding:12px;border-radius:14px}
body.mob #det table tbody tr{border-color:#eef0f3}
/* 손익 이번 주 상세보기 */
#mpl{display:none}
body.mob #mpl{display:flex;width:100%;margin:4px 0 12px;height:50px;border:0;border-radius:12px;background:#111827;color:#fff;align-items:center;justify-content:space-between;padding:0 16px;font-size:15px;font-weight:800;font-family:inherit}
body.mob #mpl span{font-size:12px;font-weight:500;opacity:.75}
body.mob #mpl[aria-expanded=true]{background:#1d4ed8}
body.mob .mplh{display:none!important}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const $=id=>document.getElementById(id);
const vis=b=>b&&getComputedStyle(b).display!=='none'&&!(document.body.classList.contains('viewer')&&!document.body.classList.contains('staff')&&/^t-[xa]$/.test(b.id));  // 이민주(보기 전용): 원천세·앱 설치 없음
const ICON={'t-v':'📊','t-w':'💰','t-d':'📅','t-q':'💬','t-s':'🛵','t-p':'🎁','t-l':'📈','t-x':'🧾','t-i':'🪪','t-c':'☕','t-r':'🏍️','t-a':'📲','t-o':'🚫','t-j':'🆔','t-k':'📨','t-vp':'🔗'};
const MAIN=['t-v','t-w','t-q','t-s'];
let nav,sheet;
function cur(){const b=document.querySelector('.tabs [role=tab][aria-selected=true]');return b?b.id:'';}
function go(id){const b=$(id);if(b){b.click();window.scrollTo(0,0);}close();setTimeout(paint,50);}
/* 탭 순서 바꾸기 (12/20, 계정마다 저장 → 휴대폰·PC 같이) */
function ordEdit(){const L=[...document.querySelectorAll('.tabs [role=tab]')].filter(b=>vis(b)).map(b=>b.id);const nm=id=>$(id).textContent.replace('·수익분배','·수익분배').replace(/\s*\d+$/,'');
  const draw=()=>{const row=(id,i)=>`<div class="mor"><span class="mh">⠿</span><em>${ICON[id]||'•'}</em><b>${nm(id)}</b><button type="button" data-mou="${i}" aria-label="위로"${i?'':' disabled'}>▲</button><button type="button" data-mod="${i}" aria-label="아래로"${i<L.length-1?'':' disabled'}>▼</button></div>`;
    const fit=L.length<=5,k=fit?L.length:4;
    sheet.firstElementChild.innerHTML=`<h3 class="moh"><span>탭 순서 바꾸기</span><small>휴대폰·PC 같이 적용</small></h3><div class="mos on">아래 메뉴${fit?'':' (위 4개)'}</div>${L.slice(0,k).map(row).join('')}${fit?'':`<div class="mos">더보기</div>${L.slice(k).map((id,i)=>row(id,i+k)).join('')}`}<p class="note" id="mom"></p><div class="r"><button type="button" data-mors>처음 순서로</button><button type="button" data-mosv class="msv">저장</button></div>`;
    sheet.querySelectorAll('[data-mou]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mou;[L[i-1],L[i]]=[L[i],L[i-1]];draw();});
    sheet.querySelectorAll('[data-mod]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mod;[L[i+1],L[i]]=[L[i],L[i+1]];draw();});
    const msg=t=>{const e=$('mom');if(e)e.textContent=t;};
    sheet.querySelector('[data-mosv]').onclick=async()=>{msg('저장 중…');const ok=await window.__saveTabOrd(L.slice());if(ok){close();setTimeout(paint,50);}else msg('저장하지 못했어요. 인터넷 연결을 확인해 주세요.');};
    sheet.querySelector('[data-mors]').onclick=async()=>{msg('처음 순서로 바꾸는 중…');const ok=await window.__saveTabOrd(null);if(!ok)msg('바꾸지 못했어요. 인터넷 연결을 확인해 주세요.');};};
  draw();sheet.classList.add('on');}
function close(){if(sheet)sheet.classList.remove('on');}
function build(){
  if(!nav){nav=document.createElement('nav');nav.id='mnav';nav.setAttribute('aria-label','아래 메뉴');document.body.appendChild(nav);
    sheet=document.createElement('div');sheet.id='msheet';sheet.onclick=e=>{if(e.target===sheet)close();};document.body.appendChild(sheet);}
  const all=[...document.querySelectorAll('.tabs [role=tab]')].filter(b=>vis(b)).map(b=>b.id);
  const main=window.__TABORD?[]:MAIN.map(id=>$(id)&&vis($(id))?id:null).filter(Boolean);  /* 계정별 탭 순서가 있으면 위에서부터 4개 (12/20) */
  if(!window.__TABORD&&!main.includes('t-s')&&$('t-p')&&vis($('t-p')))main.push('t-p');  // 지원 탭이 생기기 전엔 프로모션
  // 탭이 5개 이하면 더보기 없이 아래에 전부, 많으면 4칸 채우고 나머지는 더보기 (대표 12/18 22:17)
  const fit=all.length<=5;for(const id of all){if(main.length>=(fit?5:4))break;if(!main.includes(id))main.push(id);}
  const c=cur(),more=fit?[]:[...document.querySelectorAll('.tabs [role=tab]')].filter(b=>vis(b)&&!main.includes(b.id));
  document.body.classList.toggle('mnomore',fit);nav.style.gridTemplateColumns=`repeat(${main.length+(fit?0:1)},1fr)`;
  const badge=id=>{let n=(window.__mbadge||{})[id];if(n==null){const m=($(id).textContent.match(/(\d+)\s*$/)||[])[1];n=m?+m:0;}return n?`<u>${n}</u>`:'';};
  nav.innerHTML=main.map(id=>`<button type="button" data-go="${id}" aria-current="${c===id}"><em>${ICON[id]||'•'}</em>${$(id).textContent.replace('·수익분배','').replace(/\s*\d+$/,'')}${badge(id)}</button>`).join('')+(fit?'':`<button type="button" data-more aria-current="${more.some(b=>b.id===c)}"><em>☰</em>더보기${(n=>n?`<u>${n}</u>`:'')(more.reduce((t,b)=>t+((window.__mbadge||{})[b.id]??+((b.textContent.match(/(\d+)\s*$/)||[])[1]||0)),0))}</button>`);  /* 더보기 안 탭 숫자 합 (12/20 렌탈 할 일) */
  nav.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  if(fit){let lo=$('mlo');if(!lo){lo=document.createElement('button');lo.type='button';lo.id='mlo';lo.textContent='로그아웃';lo.onclick=()=>{document.body.classList.remove('mnomore');const o=$('out');if(o)o.click();};const ap=$('app');(ap||document.body).appendChild(lo);}}
  if(!fit)nav.querySelector('[data-more]').onclick=()=>{
    const out=$('out'),view=document.body.classList.contains('viewer');
    sheet.innerHTML=`<div role="dialog" aria-label="더보기"><h3>더보기</h3><div class="g">${more.map(b=>`<button type="button" data-go="${b.id}" aria-current="${c===b.id}"><em>${ICON[b.id]||'•'}</em>${b.textContent.replace(/\s*\d+$/,'')}${(x=>x?` <b class="mbn">${x[1]}</b>`:'')(b.textContent.match(/(\d+)\s*$/))}</button>`).join('')}</div>
    <div class="r">${window.__saveTabOrd?'<button type="button" data-ord class="mord">↕ 탭 순서 바꾸기</button>':''}${out?'<button type="button" data-out>로그아웃</button>':''}<button type="button" data-x>닫기</button></div>${document.body.classList.contains('staff')?'<p class="note">직원 계정이에요. 정산 금액·손익·원천세와 기사 주민번호·계좌는 보이지 않아요.</p>':view?'<p class="note">보기 전용 계정이에요. 원천세·엑셀 다운로드·수정·입금 등록은 보이지 않아요.</p>':''}</div>`;
    sheet.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
    const o=sheet.querySelector('[data-out]');if(o)o.onclick=()=>{close();out.click();};
    const od=sheet.querySelector('[data-ord]');if(od)od.onclick=ordEdit;
    sheet.querySelector('[data-x]').onclick=close;sheet.classList.add('on');};
}
// 표 → 카드: 칸 이름 붙이기
const KEY=/^(최종 지급|최종 지급액|최종지급|입금액|실입금|지급액|예상 금액|금액|합계|이체 금액|최종 입금액|미납액|미납 금액)$/;
function label(tb){
  for(const t of document.querySelectorAll('#app table')){
    const hr=t.tHead&&t.tHead.rows.length?t.tHead.rows[t.tHead.rows.length-1]:null;
    const H=[];if(hr){for(const th of hr.cells){const n=th.colSpan||1;for(let i=0;i<n;i++)H.push(th.textContent.replace(/[▲▼↕⇅]/g,'').trim());}}
    if(H.length<4||t.classList.contains('nomc')){t.classList.remove('mc');continue;}t.classList.add('mc');const sig=H.join('|');const rows=[...(t.tBodies[0]?t.tBodies[0].rows:[]),...(t.tFoot?t.tFoot.rows:[])];if(t.__ms===sig&&rows.every(r=>!r.cells[0]||r.cells[0].dataset.l!==undefined))continue;t.__ms=sig;
    for(const sec of [t.tBodies[0],t.tFoot]){if(!sec)continue;
      for(const tr of sec.rows){let k=0,first=true;
        for(const td of tr.cells){const l=H[k]||'';k+=td.colSpan||1;
          td.dataset.l=l;td.classList.remove('mt','mk','mw','mf');
          const txt=td.textContent.trim();
          if(!txt&&!td.querySelector('input,button,select,img'))td.dataset.e='1';else delete td.dataset.e;
          if(td.colSpan>1||tr.cells.length===1)td.classList.add('mw');
          else if(first&&txt){td.classList.add('mt');first=false;}
          else if(KEY.test(l))td.classList.add('mk');
          else if(/일별|메모|비고|주소|계좌|내용|사유/.test(l)||td.querySelector('.dd')||txt.length>26)td.classList.add('mf');
          if(/주민번호/.test(l)&&/^\d{6}-?\d{7}$/.test(txt)&&!td.dataset.rr){td.dataset.rr=txt;td.textContent=txt.slice(0,8)+'•••••• 보기';td.classList.add('mrr');}
          if(!txt)continue;if(first)first=false;}
      }}
  }}
// 맨 위 큰 카드: 탭마다 가장 중요한 숫자
const HERO={'t-w':/최종 지급/,'t-p':/프로모션 합계/,'t-l':/정산 대상 총액/,'t-x':/소득세 \+ 지방/,'t-r':/전체 차량/,'t-i':/전체 기사/};
function hero(){const cs=[...document.querySelectorAll('#cards>.c')];if(!cs.length)return;const re=HERO[cur()];
  let h=re&&cs.find(c=>re.test((c.querySelector('.k')||c).textContent));if(!h)h=cs[0];
  cs.forEach(c=>c.classList.toggle('mh',c===h));}
// 손익: 월별 요약 아래 접기 버튼
function pl(){
  const ex=$('ext');if(cur()!=='t-l'||!ex){return;}
  const kids=[...ex.children].filter(e=>e.tagName!=='STYLE');if(!kids.length)return;
  if($('mpl')&&ex.contains($('mpl')))return;
  const mb=kids[0];if(!/정산 요약/.test(mb.textContent))return;  // 월별 요약 상자가 맨 앞
  const sel=$('sel'),wk=sel&&sel.selectedOptions[0]?sel.selectedOptions[0].textContent:'이번 주';
  const b=document.createElement('button');b.type='button';b.id='mpl';b.setAttribute('aria-expanded','false');
  b.innerHTML=`<b>📋 이번 주 상세보기</b><span>${wk} ▾</span>`;mb.after(b);
  const rest=kids.slice(1);rest.forEach(e=>e.classList.add('mplh'));
  const cards=$('cards');if(cards){cards.classList.add('mplc');}
  b.onclick=()=>{const on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on);
    b.innerHTML=`<b>📋 이번 주 상세${on?' 접기':'보기'}</b><span>${wk} ${on?'▴':'▾'}</span>`;rest.forEach(e=>e.classList.toggle('mplh',!on));};
}
let q=0;function paint(){if(q)return;q=requestAnimationFrame(()=>{q=0;if(!MQ.matches)return;document.body.classList.toggle('mti',cur()==='t-i');document.body.classList.toggle('mtd',cur()==='t-d');document.body.classList.toggle('mtw',cur()==='t-w');document.body.classList.toggle('mtp',cur()==='t-p');document.body.classList.toggle('mtx',cur()==='t-x');
  if(getComputedStyle($('app')||document.body).display==='none')return;
  build();hero();label();pl();{const g=$('segwd'),c=cur();if(g&&c&&c!=='t-w'&&c!=='t-d')g.style.display='none';}});}
function apply(){document.body.classList.toggle('mob',MQ.matches);if(MQ.matches)paint();}
MQ.addEventListener?MQ.addEventListener('change',apply):MQ.addListener(apply);
new MutationObserver(m=>{if(!MQ.matches)return;for(const r of m){if(r.target&&r.target.closest&&r.target.closest('#mnav,#msheet'))continue;paint();return;}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-selected']});
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('td.mrr');if(r&&document.body.classList.contains('mob')){e.stopPropagation();e.preventDefault();r.textContent=r.dataset.rr;r.classList.remove('mrr');return;}if(e.target.closest&&e.target.closest('.tabs [role=tab]'))setTimeout(paint,30);},true);
apply();window.__mobPaint=paint;
})();
