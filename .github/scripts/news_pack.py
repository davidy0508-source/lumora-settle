#!/usr/bin/env python3
"""브리핑 페이지 풀기·묶기 (비밀번호와 내용은 이 파일에 없음)
  풀기:   python3 news_pack.py unpack news/news.enc.json /tmp/news.html
  묶기:   python3 news_pack.py pack /tmp/news.html news/news.enc.json news/news.enc.json
  회화 풀기: python3 news_pack.py en-unpack news/en.enc.json /tmp/en.json
  회화 전부 풀기(나눈 것 합치기): python3 news_pack.py en-join news/en /tmp/en.json
  회화 묶기: python3 news_pack.py en-split /tmp/en.json news/news.enc.json news/en  (25편씩 나눔. 회화는 단계마다 맨 뒤에만 덧붙임)
  지난 글 묶기: python3 news_pack.py ar-pack /tmp/ar.json news/news.enc.json news/ar/날짜.enc.json  (글은 {"t":"오늘 탭","b":"신사업 탭"})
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
    for t in ('id="p-today"','id="p-biz"','id="p-read"','id="p-en"','id="p-arch"','lmData','lmi','rdcss','rdjs'):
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
def enunpack(p):
    j=json.load(open(p));return json.loads(zlib.decompress(AESGCM(key(B(j['s']),j['iter'])).decrypt(B(j['i']),B(j['c']),None)))
def vet(L):
    for n,e in enumerate(L,1):
        t=' '.join(x[1] for x in e['l'])
        assert 7<=len(e['l'])<=15 and all(len(x)==3 and x[0] in 'fm' for x in e['l']),(n,'대화')
        assert t.count('_')==2*len(e['p']) and all(len(x)==3 for x in e['p']),(n,'표현')
        assert t.count('*')==2*len(e['x']) and all(len(x)==4 and x[2]+x[3]>0 for x in e['x']),(n,'단어')
        q=e['q'];assert len(q)==5 and len(set(q[2]))==4 and 0<=q[3]<4,(n,'문제')
def enpack(src,ref,out):
    L=json.load(open(src,encoding='utf-8'));assert len({e['t'] for e in L})==len(L),'제목 겹침'
    vet(L)
    j=json.load(open(ref));s=B(j['s']);it=j['iter'];k=key(s,it);AESGCM(k).decrypt(B(j['i']),B(j['c']),None)
    i=os.urandom(12);json.dump({'s':j['s'],'i':E(i),'c':E(AESGCM(k).encrypt(i,zlib.compress(json.dumps(L,ensure_ascii=False,separators=(',',':')).encode(),9),None)),'iter':it},open(out,'w'))
    assert enunpack(out)==L;print('회화',len(L),'편',os.path.getsize(out),'바이트')
def ensplit(src,ref,out,n=25):
    L=json.load(open(src,encoding='utf-8'));assert len({(e.get('g') or 0,e['t']) for e in L})==len(L),'제목 겹침';vet(L)
    j=json.load(open(ref));s=B(j['s']);it=j['iter'];k=key(s,it);AESGCM(k).decrypt(B(j['i']),B(j['c']),None);os.makedirs(out,exist_ok=True);w=[0,0]
    def put(name,o):
        p=os.path.join(out,name+'.enc.json')
        try:
            q=json.load(open(p))
            if q['s']==j['s'] and json.loads(zlib.decompress(AESGCM(k).decrypt(B(q['i']),B(q['c']),None)))==o:return
        except Exception:pass
        i=os.urandom(12);json.dump({'s':j['s'],'i':E(i),'c':E(AESGCM(k).encrypt(i,zlib.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9),None)),'iter':it},open(p,'w'));w[0]+=1;w[1]+=os.path.getsize(p)
    G=[[e for e in L if (e.get('g') or 0)==g] for g in range(3)];T=[]
    for g,a in enumerate(G):
        t=[]
        for e in a:
            c=e.get('c') or '회화'
            if not t or t[-1][0]!=c:t.append([c,[]])
            t[-1][1].append(e['t'])
        T.append(t)
        for m in range(0,len(a),n):put(f'{g}-{m//n}',a[m:m+n])
    put('t',T);put('x',{'n':n,'c':[len(a) for a in G]});print('회화',[len(a) for a in G],'새로 쓴 파일',w[0],'개',w[1],'바이트')
def arpack(src,ref,out):
    o=json.load(open(src,encoding='utf-8'));assert set(o)=={'t','b'} and all(o.values())
    j=json.load(open(ref));s=B(j['s']);it=j['iter'];k=key(s,it);AESGCM(k).decrypt(B(j['i']),B(j['c']),None);os.makedirs(os.path.dirname(out),exist_ok=True)
    i=os.urandom(12);json.dump({'s':j['s'],'i':E(i),'c':E(AESGCM(k).encrypt(i,zlib.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9),None)),'iter':it},open(out,'w'))
    assert enunpack(out)==o;print('지난 글',os.path.getsize(out),'바이트')
c=sys.argv[1]
if c=='unpack':open(sys.argv[3],'w',encoding='utf-8').write(unpack(sys.argv[2]));print('풀었음')
elif c=='pack':pack(*sys.argv[2:5])
elif c=='en-unpack':json.dump(enunpack(sys.argv[2]),open(sys.argv[3],'w',encoding='utf-8'),ensure_ascii=False,indent=0);print('풀었음')
elif c=='en-join':
    d=sys.argv[2];x=enunpack(d+'/x.enc.json');L=[e for g,m in enumerate(x['c']) for k in range(-(-m//x['n'])) for e in enunpack(f'{d}/{g}-{k}.enc.json')];json.dump(L,open(sys.argv[3],'w',encoding='utf-8'),ensure_ascii=False);print('합침',len(L),x['c'])
elif c=='en-split':ensplit(*sys.argv[2:5])
elif c=='en-pack':enpack(*sys.argv[2:5])
elif c=='ar-pack':arpack(*sys.argv[2:5])
