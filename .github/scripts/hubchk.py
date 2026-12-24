# 중앙 서버 감시 (12/25): 서버 응답, 서버 데이터 = 저장소 main, 서버 배포·데이터 보내기 워크플로 실패 → /tmp/fail.txt
import json, os, re, sys, time, datetime, urllib.request
HUB = 'https://lumora-hub.lumora-kr.workers.dev'
repo = os.environ.get('GITHUB_REPOSITORY', 'davidy0508-source/lumora-settle'); tok = os.environ.get('GH_TOKEN', '')
OK = re.compile(r'^[A-Za-z0-9_\-/.]{1,120}\.json$'); SKIP = re.compile(r'^(m/tb/|study/|manual/|money/sms/|news/en/|android/|\.)')
fails = []
def get(url, gh=False):
    h = {'User-Agent': 'lumora-watch', 'Origin': 'https://lumora.ai.kr'}
    if gh: h.update({'Authorization': 'Bearer ' + tok, 'Accept': 'application/vnd.github+json'} if tok else {'Accept': 'application/vnd.github+json'})
    with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30) as r: return r.read()
def tries(f, n=3):
    for i in range(n):
        try: return f()
        except Exception as e: err = e; time.sleep(15)
    raise err
try: tries(lambda: get(HUB + '/')); print('정상  중앙 서버 응답')
except Exception as e: fails.append('중앙 서버'); print('::error::중앙 서버 응답 없음', e)
if '중앙 서버' not in fails:
    try:
        have = json.loads(tries(lambda: get(HUB + '/files')))
        c = json.loads(get('https://api.github.com/repos/%s/commits/main' % repo, True))
        age = (datetime.datetime.now(datetime.timezone.utc) - datetime.datetime.fromisoformat(c['commit']['committer']['date'].replace('Z', '+00:00'))).total_seconds()
        tree = json.loads(get('https://api.github.com/repos/%s/git/trees/%s?recursive=1' % (repo, c['sha']), True))
        mine = {t['path']: t['sha'] for t in tree['tree'] if t['type'] == 'blob' and OK.match(t['path']) and '..' not in t['path'] and not SKIP.match(t['path'])}
        diff = [p for p, h in mine.items() if have.get(p) != h] + [p for p in have if p not in mine]
        if diff and age > 600 and not tree.get('truncated'):
            fails.append('중앙 서버 데이터 다름 %d개' % len(diff)); print('::error::서버와 저장소 다름:', diff[:10])
        else: print('정상  서버 데이터 %d개 (다름 %d개, 마지막 올림 %d분 전)' % (len(mine), len(diff), age // 60))
    except Exception as e: print('::warning::서버 데이터 비교 못 함', e)
for w, name in (('hub.yml', '중앙 서버 배포'), ('hubdata.yml', '중앙 서버 데이터 보내기')):
    try:
        runs = json.loads(get('https://api.github.com/repos/%s/actions/workflows/%s/runs?status=completed&per_page=5' % (repo, w), True))['workflow_runs']
        runs = [r for r in runs if r['conclusion'] != 'cancelled']
        if runs and runs[0]['conclusion'] == 'failure': fails.append(name + ' 실패'); print('::error::%s 마지막 실행 실패 %s' % (name, runs[0]['html_url']))
        else: print('정상  ' + name)
    except Exception as e: print('::warning::%s 확인 못 함 %s' % (name, e))
if fails: open('/tmp/fail.txt', 'a', encoding='utf-8').write(''.join(f + '\n' for f in fails))
sys.exit(1 if fails else 0)
