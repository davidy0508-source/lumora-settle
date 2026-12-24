# 저장소의 데이터 파일(.json)을 중앙 서버와 맞춤: 다른 것만 보냄, 저장소에서 지운 건 서버에서도 지움
import json, os, re, subprocess, urllib.request
HUB = 'https://lumora-hub.lumora-kr.workers.dev'
W = os.environ['HUB_W']
OK = re.compile(r'^[A-Za-z0-9_\-/.]{1,120}\.json$')
SKIP = re.compile(r'^(m/tb/|study/|manual/|money/sms/|news/en/|android/|\.)')
def req(path, body=None):
    r = urllib.request.Request(HUB + path, data=None if body is None else json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'User-Agent': 'lumora-hubsync'})
    with urllib.request.urlopen(r, timeout=60) as x: return json.loads(x.read())
have = req('/files')
mine = {}
for line in subprocess.check_output(['git', 'ls-files', '-s']).decode().splitlines():
    meta, p = line.split('\t', 1)
    if OK.match(p) and '..' not in p and not SKIP.match(p): mine[p] = meta.split()[1]
send = [p for p, h in mine.items() if have.get(p) != h]
dels = [p for p in have if p not in mine]
batch, size, n = [], 0, 0
def flush():
    global batch, size, n
    if batch: r = req('/put', {'w': W, 'files': batch}); n += r.get('changed', 0)
    batch, size = [], 0
for p in send:
    d = open(p, encoding='utf-8', errors='replace').read()
    if size + len(d) > 6_000_000 or len(batch) >= 40: flush()
    batch.append({'p': p, 'h': mine[p], 'd': d}); size += len(d)
for p in dels: batch.append({'p': p, 'del': 1})
flush()
print(f'보낼 것 {len(send)}, 지울 것 {len(dels)}, 서버 반영 {n}, 전체 {len(mine)}')
