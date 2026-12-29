#!/usr/bin/env python3
"""Máy chấm tiếng: python3 tai-san/kiem_tieng.py [mã hoặc nhóm...]   thêm --wav để xuất file nghe thử vào tai-san/tam/ (không đưa lên repo)"""
import sys,json,re,pathlib,importlib.util as u,wave
import numpy as np
G=pathlib.Path(__file__).resolve().parent;SR=48000
C=json.loads((G/'chuan.json').read_text(encoding='utf-8'));DS={x['ma']:x for x in json.loads((G/'tai-san.json').read_text(encoding='utf-8'))}
QF=G/'qa.json';QA=json.loads(QF.read_text(encoding='utf-8')) if QF.exists() else {}
CAM=[(r'^\s*(import|from)\s+(?!numpy|math)','chỉ được dùng numpy và math'),(r'open\(|eval\(|exec\(|__import__|https?://|np\.(load|fromfile|genfromtxt|save)','không được đọc file, mạng hay mẫu âm thanh có sẵn'),(r'np\.random\.(?!default_rng)|default_rng\(\s*\)','ngẫu nhiên phải có hạt giống: np.random.default_rng(số)')]
def cham(ma,f):
    loi=[];q={};n=ma[:2];c=C.get(n,{});t=DS.get(ma)
    if not t or c.get('duoi')!='py':return {'dat':False,'loi':['mã không có hoặc nhóm này không nộp bằng .py']},None
    s=f.read_text(encoding='utf-8')
    for r,l in CAM:
        if re.search(r,s,re.M):loi.append(l)
    if loi:return {'dat':False,'loi':loi},None
    try:
        p=u.spec_from_file_location(ma,f);m=u.module_from_spec(p);p.loader.exec_module(m)
        if m.MA!=ma:loi.append(f'MA phải là {ma}')
        if m.TEN!=t['ten']:loi.append(f"TEN phải là {t['ten']}")
        a=np.asarray(m.tao(SR),float);b=np.asarray(m.tao(SR),float)
        if a.shape!=b.shape or not np.array_equal(a,b):loi.append('tạo hai lần ra hai tiếng khác nhau')
        if a.ndim==1:a=np.stack([a,a],1)
        if a.ndim!=2 or a.shape[1]!=2:return {'dat':False,'loi':loi+['phải là mảng (n,) hoặc (n,2)']},None
        if not np.isfinite(a).all():return {'dat':False,'loi':loi+['có mẫu hỏng (nan, inf)']},None
        d=len(a)/SR;pk=abs(a).max();mono=a.mean(1);kh=max(1,SR//20);e=np.sqrt(np.array([np.mean(mono[i:i+kh]**2) for i in range(0,len(mono),kh)])+1e-12);r=20*np.log10(np.percentile(e,90))
        q={'giay':round(d,2),'dinh':round(float(pk),2),'db':round(float(r),1)}
        if not c['giay'][0]<=d<=c['giay'][1]:loi.append(f"dài {d:.2f} giây, cho phép {c['giay']}")
        if pk>.98:loi.append(f'đỉnh {pk:.2f}, vỡ tiếng: giữ dưới 0.95')
        if pk<.2:loi.append('quá nhỏ')
        if r<-38:loi.append('gần như im lặng')
        if abs(mono.mean())>.02:loi.append('lệch một chiều (DC)')
        if c.get('lap'):
            j=abs(a[0]-a[-1]).max();v=np.percentile(abs(np.diff(a,axis=0)),99.5)
            if j>max(.03,v*2):loi.append(f'nối đầu đuôi bị giật ({j:.2f})')
        elif abs(a[-1]).max()>.05:loi.append('cuối tiếng bị cắt cụt, cho nhỏ dần về 0')
        F=abs(np.fft.rfft(mono,2**16 if len(mono)<2**16 else None));B=np.array([np.log1p(x.sum()) for x in np.array_split(F[:len(F)//3],40)]);E=np.interp(np.linspace(0,1,24),np.linspace(0,1,len(e)),e);v=np.concatenate([(B-B.mean())/(B.std()+1e-9),(E-E.mean())/(E.std()+1e-9)])
        if n=='NH':
            o=[len(set(np.round(np.log2(np.maximum(np.fft.rfftfreq(SR,1/SR)[np.argsort(abs(np.fft.rfft(mono[i:i+SR])))[-4:]],20)/440)*12)%12)) for i in range(0,len(mono)-SR,SR)]
            if np.mean(o)<1.2:loi.append('nhạc quá nghèo nốt')
        return {'dat':not loi,'loi':loi,**q},(v,a)
    except Exception as x:return {'dat':False,'loi':loi+[f'lỗi khi chạy: {type(x).__name__}: {x}']},None
A=[x for x in sys.argv[1:] if not x.startswith('--')];d=t=0;V={}
F=[(f.stem,f) for n in sorted(C) if C[n]['duoi']=='py' for f in sorted((G/'kho'/n).glob('??[0-9][0-9][0-9].py'))]
for ma,f in F:
    r,v=cham(ma,f)
    if v:
        for k,w in V.get(ma[:2],{}).items():
            g=float(v[0]@w/len(w))
            if g>.985:r['dat']=False;r['loi'].append(f'giống {k} tới {g*100:.0f}%: làm khác đi');break
        V.setdefault(ma[:2],{})[ma]=v[0]
        if '--wav' in sys.argv:
            (G/'tam').mkdir(exist_ok=True);w=wave.open(str(G/'tam'/f'{ma}.wav'),'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(v[1],-1,1)*32767).astype('<i2').tobytes());w.close()
    QA[ma]=r
    if not A or any(ma.startswith(x.upper()) for x in A):
        if r['dat']:d+=1
        else:t+=1;print('TRƯỢT',ma,DS.get(ma,{}).get('ten',''),*['\n   - '+x for x in r['loi']])
C2={x for x,_ in F}
for k in list(QA):
    if C.get(k[:2],{}).get('duoi')=='py' and k not in C2:del QA[k]
QF.write_text(json.dumps(dict(sorted(QA.items())),ensure_ascii=False,indent=1)+'\n',encoding='utf-8');print(f'Đạt {d}, trượt {t}.');sys.exit(1 if t else 0)
