#!/bin/bash
# 12/24 대표 "모든 대화+변경 내용이 빠짐없이" → 채팅이 일을 끝내기 전에 꼭 돌리는 점검.
#   사용: bash .github/scripts/endcheck.sh
#   1) 고쳤는데 커밋 안 한 데이터 파일  2) 커밋했는데 안 올린 것  3) 저장소와 중앙 서버가 다른 파일
#   하나라도 있으면 "⚠ 안 끝남" 을 찍고 1 로 끝남 → 그 채팅은 올리고(sync.sh push) 다시 돌린다.
cd "$(git rev-parse --show-toplevel)" || exit 0
BAD=0
git fetch -q origin main 2>/dev/null
D=$(git status --porcelain -- '*.json' | grep -v ' tmp' | grep -v '\.tmp' )
if [ -n "$D" ]; then BAD=1; echo "⚠ 커밋 안 한 데이터 파일:"; echo "$D" | sed 's/^/   /'; fi
U=$(git log --oneline origin/main..HEAD 2>/dev/null)
if [ -n "$U" ]; then BAD=1; echo "⚠ 아직 안 올린 커밋 $(echo "$U" | wc -l)개 → bash .github/scripts/sync.sh push"; fi
# 저장소(origin/main)와 중앙 서버 비교
M=$(curl -s -m 20 https://lumora-hub.lumora-kr.workers.dev/files | python3 -c '
import sys,json,subprocess
try: H=json.load(sys.stdin)
except Exception: print("?"); sys.exit()
out=[]
for p,h in H.items():
  r=subprocess.run(["git","rev-parse","origin/main:"+p],capture_output=True,text=True)
  g=r.stdout.strip()
  if r.returncode==0 and g!=h: out.append(p)
print(" ".join(out))')
if [ "$M" = "?" ]; then echo "· 중앙 서버 응답 없음 (밤 점검이 다시 맞춤)";
elif [ -n "$M" ]; then
  sleep 25   # 다른 대화창이 방금 올린 것일 수 있어 한 번 더 봄
  M2=$(for p in $M; do h=$(curl -s -m 20 https://lumora-hub.lumora-kr.workers.dev/files | python3 -c "import sys,json;print(json.load(sys.stdin).get('$p',''))"); g=$(git rev-parse "origin/main:$p" 2>/dev/null); [ "$h" != "$g" ] && echo -n "$p "; done)
  if [ -n "$M2" ]; then BAD=1; echo "⚠ 중앙 서버와 저장소가 다른 파일: $M2"; echo "   → bash .github/scripts/hubpull.sh (방금 내 커밋이면) 또는 깃허브 '중앙 서버에 데이터 보내기' 실행"; fi
fi
if [ $BAD = 0 ]; then echo "✓ 끝: 데이터 모두 저장소·중앙 서버에 올라감"; else echo "⚠ 안 끝남: 위 항목 올리고 다시 돌리기"; fi
exit $BAD
