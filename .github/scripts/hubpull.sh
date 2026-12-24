#!/bin/bash
# 12/24 채팅이 올린 직후 중앙 서버에 "방금 커밋 받아 가" 신호 (1초 안 반영). 실패해도 괜찮음 → 워크플로가 약 20초 뒤 넣음
#   사용: bash .github/scripts/hubpull.sh            (방금 올린 커밋 = HEAD)
cd "$(git rev-parse --show-toplevel)" || exit 0
SHA=$(git rev-parse HEAD)
PATHS=$(git diff-tree --no-commit-id --name-only -r HEAD | grep '\.json$' | python3 -c 'import sys,json;print(json.dumps([l.strip() for l in sys.stdin if l.strip()][:40]))')
[ "$PATHS" = "[]" ] && exit 0
for i in 1 2 3 4 5; do
  R=$(curl -s -m 20 -X POST https://lumora-hub.lumora-kr.workers.dev/pull -H 'Content-Type: application/json' -d "{\"sha\":\"$SHA\",\"paths\":$PATHS}")
  echo "$R" | grep -qE "\"skip\":0|\"why\":\"old\"" && break
  sleep 2
done
echo "== 중앙 서버: ${R:-응답 없음}"
exit 0
