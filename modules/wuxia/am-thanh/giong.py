#!/usr/bin/env python3
"""Thu lời một phim: ~/.vieneu-tts/venv/bin/python am-thanh/giong.py loi.json vai-giong.json <kho> <ra.json>
loi.json: [{id, nv, chu, net}]. Mỗi câu một file trong kho (tên theo mã băm của lời + giọng), sửa câu nào thu lại câu đó. Máy nghe lại, câu sai trên 6% được in ra.
Dùng lại máy đọc giong/doc.py của kho (không đổi giọng TH-001) và khẩu hình phim/may/khau_hinh.py."""
import sys,json,hashlib,os
from pathlib import Path
import numpy as np,soundfile as sf
M=Path(__file__).resolve().parents[1];G=M.parents[1];sys.path[:0]=[str(M/'am-thanh'),str(G/'giong'),str(G/'phim/may')]
C=json.loads((M/'am-thanh/dan-giong.json').read_text(encoding='utf-8'));loi=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'));vai=json.loads(Path(sys.argv[2]).read_text(encoding='utf-8'));kho=Path(sys.argv[3]);kho.mkdir(parents=True,exist_ok=True);FPS=24
def giong_cua(v):
    """nam-tre-2, nu-tram+1: giọng gốc nhích cao độ và nhịp một chút để hai vai cùng giọng gốc nghe ra hai người"""
    if v in C['giong']:return C['giong'][v]
    import re
    m=re.fullmatch(r'(.+?)([+-]\d)',v);g=dict(C['giong'][m[1]]);n=int(m[2]);g['cao']=round(g['cao']*(1+.022*n),4);g['nhanh']=round(g['nhanh']*(1+.012*n),4);return g
def khoa(c):
    v=vai[c['nv']];return hashlib.sha1(json.dumps(['ham-1',c['chu'],giong_cua(v),C['camXuc'].get(c.get('net') or '',0)],ensure_ascii=False,sort_keys=True).encode()).hexdigest()[:14]
if os.environ.get('KHUC'):  # KHUC=3/20: máy thứ 3 trong 20 máy chỉ thu phần của mình, việc gom lại do lần chạy không có KHUC lo
    i,n=map(int,os.environ['KHUC'].split('/'));loi=loi[i-1::n]
thieu=[c for c in loi if not (kho/(khoa(c)+'.json')).exists()];print(len(loi),'câu, cần thu',len(thieu),flush=True)
if thieu:
    import doc,khau_hinh as kh;from dinh import ham,meo
    for i,c in enumerate(thieu):
        g=dict(giong_cua(vai[c['nv']]),ma=vai[c['nv']],ham_ngoai=1);nh,ca,db=C['camXuc'].get(c.get('net') or '',[1,1,0]);g['nhanh']*=nh;g['cao']*=ca;y,q=doc.doc(g,c['chu'],int(os.environ.get('LAN','5')));x=y*10**(db/20);y=ham(x,.93);q['meo']=round(meo(x,y),1)
        import librosa
        z=librosa.resample(y,orig_sr=48000,target_sr=24000);t=kh.track(z.astype(np.float32),24000,c['chu']);K=np.array([r[:4] for r in t['k']]);n=int(np.ceil((len(y)/48000+.2)*FPS))+1;s=np.arange(n)/FPS;m=np.interp(s,K[:,0],K[:,1],right=0);rg=1+.35*np.interp(s,K[:,0],K[:,2],right=0)-.45*np.interp(s,K[:,0],K[:,3],right=0)
        f=khoa(c);sf.write(kho/(f+'.wav'),y,48000,subtype='PCM_16');(kho/(f+'.json')).write_text(json.dumps(dict(id=c['id'],nv=c['nv'],chu=c['chu'],giay=round(len(y)/48000,3),fps=FPS,m=[round(float(v),2) for v in m],r=[round(float(v),2) for v in rg],tu=t['tu'],**{k:q[k] for k in('sai_loi','f0_hz','len_xuong','meo')}),ensure_ascii=False));print(f"{i+1}/{len(thieu)} {c['nv']} {q['giay']}s f0 {q['f0_hz']} sai {q['sai_loi']}",'<<< NGHE LẠI' if q['sai_loi']>.06 else '',c['chu'][:60],flush=True)
if os.environ.get('KHUC'):sys.exit()
O={}
for c in loi:
    d=json.loads((kho/(khoa(c)+'.json')).read_text(encoding='utf-8'));d['wav']=khoa(c)+'.wav';O[c['id']]=d
Path(sys.argv[4]).write_text(json.dumps(O,ensure_ascii=False),encoding='utf-8');x=[c for c in O.values() if c['sai_loi']>.06];print('xong',len(O),'câu,',round(sum(c['giay'] for c in O.values()),1),'giây,',len(x),'câu cần nghe lại')
