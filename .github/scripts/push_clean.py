# push.json 은 공개 파일 → 이름·금액을 빼고 일반 문구만 남김 (자세한 내용은 각 앱 안에서 봄)
import json, re, sys, hashlib
AMT = re.compile(r'\s*\d{1,3}(?:,\d{3})+\s*원?|\s*\d+\s*원')
GEN = {
 'q:n': '새 문의가 왔어요. 관리자 앱 문의 탭에서 확인해 주세요.',
 'q:d': '쌓인 문의가 있어요. 관리자 앱 문의 탭에서 확인해 주세요.',
 'q:s': '새 메시지가 왔어요. 눌러서 확인해 주세요.',
 'ap:': '새 지원서가 들어왔어요. 관리자 앱에서 확인해 주세요.',
 'ct:': '관리자 앱 렌탈 탭에서 확인해 주세요.',
 'b:r': '새 요청이 들어왔어요. 눌러서 확인해 주세요.',
 'a:req': '관리자 앱에서 확인해 주세요.',
}
def clean(x):
    i = str(x.get('id', ''))
    if re.search(r'[^\x00-\x7f]', i) or re.search(r'01[016789]\d{7,8}', i):  # 아이디에 이름·전화번호가 들어간 경우 → 해시로
        i = i.split(':')[0] + ':h' + hashlib.sha256(i.encode()).hexdigest()[:12]
        x = dict(x, id=i)
    if i.startswith(('n:', 't:')):  # 전체 공지(공개 안내문)
        return x
    b = str(x.get('body', ''))
    g = next((v for k, v in GEN.items() if i.startswith(k)), None)
    if g is None and re.match(r'^a:\d', i):  # 계좌 변경
        g = '기사 1명이 정산 계좌를 변경했어요. 관리자 앱에서 확인해 주세요.'
    if g is None and '기사 정보' in str(x.get('title', '')):
        g = '기사 정보가 들어왔어요. 관리자 앱 원천징수에서 확인해 주세요.'
    if g is not None:
        b = g
    elif i.startswith('o:'):  # 오배달: 날짜·가게·소명 기한만
        segs = [s for s in b.split(' · ') if not re.search(r'\d{1,3},\d{3}|\d+원|차감금액', s) and s != '금액은 앱에서 확인']
        segs = [s for s in segs if s != '금액은 앱에서 확인']
        b = ' · '.join(segs + ['금액은 앱에서 확인'])
    else:
        b = AMT.sub('', b).strip(' ·')
    x = dict(x, body=b)
    x['title'] = AMT.sub('', str(x.get('title', ''))).strip(' ·')
    return x
def clean_list(L):
    return [clean(x) for x in L if isinstance(x, dict)]
if __name__ == '__main__':
    p = sys.argv[1] if len(sys.argv) > 1 else 'push.json'
    L = json.load(open(p, encoding='utf-8'))
    N = clean_list(L)
    if N != L:
        json.dump(N, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
        print('changed')
