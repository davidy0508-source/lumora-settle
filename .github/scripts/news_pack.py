#!/usr/bin/env python3
"""브리핑 페이지 풀기·묶기 (비밀번호와 내용은 이 파일에 없음)
  풀기:   python3 news_pack.py unpack news/news.enc.json /tmp/news.html
  묶기:   python3 news_pack.py pack /tmp/news.html news/news.enc.json news/news.enc.json
  회화:   python3 news_pack.py en-add /tmp/news.html /tmp/en.json   (하루치 1개를 넣음)
비밀번호 파일은 LM_PW 환경변수(기본 /home/claude/wk/study_pw.txt)에서 읽고 출력하지 않는다."""
import sys,json,zlib,base64,os,time,re,subprocess,tempfile
from hashlib import pbkdf2_hmac
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
B=base64.b64decode;E=lambda x:base64.b64encode(x).decode()
def key(s,it):return pbkdf2_hmac('sha256',open(os.environ.get('LM_PW','/home/claude/wk/study_pw.txt'),encoding='utf-8').read().strip().encode(),s,it,32)
def unpack(p):
    j=json.load(open(p));o=json.loads(AESGCM(key(B(j['s']),j['iter'])).decrypt(B(j['i']),B(j['c']),None))
    return zlib.decompress(B(o['z'])).decode()
def check(h):
    for t in ('id="p-today"','id="p-biz"','id="p-read"','id="p-en"','id="p-arch"','/*EN_DATA*/','lmi'):
        if t not in h:sys.exit('묶지 않음: 빠진 부분 '+t)
    for m in re.finditer(r'<script\b[^>]*>(.*?)</script>',h,re.S):
        f=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf-8');f.write(m[1]);f.close()
        r=subprocess.run(['node','--check',f.name],capture_output=True,text=True);os.unlink(f.name)
        if r.returncode:sys.exit('묶지 않음: 스크립트 문법 오류\n'+r.stderr[:600])
def pack(src,old,out):
    h=open(src,encoding='utf-8').read();check(h)
    j=json.load(open(old));s=B(j['s']);it=j['iter'];k=key(s,it)
    AESGCM(k).decrypt(B(j['i']),B(j['c']),None) # 비밀번호가 맞는지 먼저 확인. 소금은 그대로(폰의 저장 열쇠를 계속 씀), i는 매번 새로
    i=os.urandom(12);p=json.dumps({'z':E(zlib.compress(h.encode(),9)),'u':time.time()}).encode()
    json.dump({'s':j['s'],'i':E(i),'c':E(AESGCM(k).encrypt(i,p,None)),'iter':it},open(out,'w'))
    assert unpack(out)==h;print('묶음',os.path.getsize(out),'바이트')
def enadd(src,new):
    h=open(src,encoding='utf-8').read();n=json.load(open(new,encoding='utf-8'));n=n[0] if isinstance(n,list) else n
    a=h.index('/*EN_DATA*/')+11;b=h.index('/*EN_END*/');L=json.loads(h[a:b])
    assert re.fullmatch(r'\d{4}-\d\d-\d\d',n['d']) and n['t'] and n['s'],'날짜·제목·상황'
    assert 8<=len(n['l'])<=10 and all(len(x)==3 and x[0] in 'fm' for x in n['l']),'대화 8~10문장 [f|m, 영어, 한글]'
    assert len(n['x'])==8 and all(len(x)==6 and x[4]+x[5]>0 for x in n['x']),'단어 8개 [단어, 뜻, 예문, 예문 뜻, 듣기 수, 읽기 수]'
    assert len(n['q'])==3 and all(len(q)==6 and len(q[3])==4 and len(set(q[3]))==4 and 0<=q[4]<4 for q in n['q']),'문제 3개 [방식, 영어, 한글, 보기4, 정답 번호 0~3, 풀이]'
    assert sum(x[1].count('*') for x in n['l'])>=16,'대화 안 단어 8개에 *표시*'
    assert not any(e['t']==n['t'] and e['d']!=n['d'] for e in L),'제목 겹침'
    L=sorted([e for e in L if e['d']!=n['d']]+[n],key=lambda e:e['d'],reverse=True)[:60]
    open(src,'w',encoding='utf-8').write(h[:a]+json.dumps(L,ensure_ascii=False).replace('</','<\\/')+h[b:]);print('회화',len(L),'편')
c=sys.argv[1]
if c=='unpack':open(sys.argv[3],'w',encoding='utf-8').write(unpack(sys.argv[2]));print('풀었음')
elif c=='pack':pack(*sys.argv[2:5])
elif c=='en-add':enadd(*sys.argv[2:4])
