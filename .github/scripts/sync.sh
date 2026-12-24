#!/bin/bash
# 대화창 사이 공유: 시작·올리기 (2026-12-23)
#   시작:  bash .github/scripts/sync.sh start
#   올리기: bash .github/scripts/sync.sh push 파일1 파일2 ...
# 올리기 전에 다른 대화창이 같은 파일을 고쳤으면 멈춘다(덮어쓰지 않음).
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1
BASEF=.git/lumora_base

case "${1:-}" in
start)
  git fetch -q origin && git reset -q --hard origin/main || exit 1
  git config core.hooksPath .githooks
  git rev-parse HEAD > "$BASEF"
  echo "== 최신 받음: $(git log -1 --format='%h %ci')"
  echo "== 최근 24시간 바뀐 파일"
  git log --since='24 hours ago' --name-only --format='-- %ci' | grep -v '^$' | head -80
  ;;
push)
  shift
  [ $# -gt 0 ] || { echo "올릴 파일을 적으세요"; exit 1; }
  [ -f "$BASEF" ] || { echo "먼저 start 를 하세요"; exit 1; }
  BASE=$(cat "$BASEF")
  TMP=$(mktemp -d)
  for f in "$@"; do mkdir -p "$TMP/$(dirname "$f")"; cp -a "$f" "$TMP/$f" 2>/dev/null || touch "$TMP/$f.__deleted"; done
  for try in 1 2 3 4 5; do
    git fetch -q origin || exit 1
    CHANGED=$(git diff --name-only "$BASE" origin/main -- "$@")
    if [ -n "$CHANGED" ]; then
      echo "!! 멈춤: 다른 대화창이 같은 파일을 고침 → 합친 뒤 다시 start"
      echo "$CHANGED"; echo "내 사본: $TMP"; exit 2
    fi
    git reset -q --hard origin/main
    git config core.hooksPath .githooks
    for f in "$@"; do
      if [ -e "$TMP/$f.__deleted" ]; then git rm -q --ignore-unmatch "$f"; else mkdir -p "$(dirname "$f")"; cp -a "$TMP/$f" "$f"; fi
    done
    git add -- "$@"
    git diff --cached --quiet && { echo "바뀐 것 없음"; exit 0; }
    git commit -q -m "갱신" || exit 1
    if git push -q origin HEAD:main; then
      git rev-parse HEAD > "$BASEF"
      echo "== 올림: $(git log -1 --format=%h) · $*"; bash .github/scripts/hubpull.sh; bash .github/scripts/endcheck.sh; exit 0
    fi
    sleep 3
  done
  echo "!! 올리기 실패 (5번)"; exit 1
  ;;
*) echo "사용: sync.sh start | push 파일..."; exit 1 ;;
esac
