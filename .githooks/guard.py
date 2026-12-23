# 올리기 전 검사: 커밋 메시지 · 버전 3곳 · 정산 검산
import subprocess as sp, sys, json, re, os
def g(*a): return sp.run(['git',*a],capture_output=True,text=True).stdout.strip()
bad=[]
for line in sys.stdin.read().splitlines():
    p=line.split()
    if len(p)<4 or p[1]=='0'*40: continue
    rng=p[1] if p[3]=='0'*40 else f'{p[3]}..{p[1]}'
    for h in g('rev-list',rng).split():
        if g('log','-1','--format=%B',h).strip()!='갱신': bad.append('커밋 메시지가 "갱신"이 아님 ('+h[:7]+')')
    files=set(g('diff','--name-only',p[3] if p[3]!='0'*40 else 'origin/main',p[1]).split())
    ui={f for f in files if re.search(r'\.(html|js|css)$',f) and not f.startswith(('android/','smsapp/','probe/'))}
    if ui:
        def ver(ref):
            try:
                v=json.loads(g('show',ref+':version.json'))['v']
                a=re.search(r"APPV='(\d+)'",g('show',ref+':index.html')).group(1)
                b=re.search(r"APPV='(\d+)'",g('show',ref+':admin/index.html')).group(1)
                return v,a,b
            except Exception: return None
        mine=ver(p[1]); g('fetch','-q','origin','main'); rem=ver('origin/main')
        if not mine or len(set(mine))!=1: bad.append('화면이 바뀌었는데 버전 3곳이 같지 않음 '+str(mine))
        elif rem and int(mine[0])<=int(max(rem)): bad.append(f'버전 {mine[0]}이 원격 {max(rem)}보다 크지 않음')
    if 'admin/data.json' in files and os.path.exists('/home/claude/wk/settle_gate.py'):
        r=sp.run(['python3','/home/claude/wk/settle_gate.py'],cwd='/home/claude/wk',capture_output=True,text=True)
        if r.returncode!=0: bad.append('정산 검산 실패')
if bad:
    print('⛔ 지침 위반으로 올리지 않습니다:'); [print(' -',b) for b in bad]; sys.exit(1)
