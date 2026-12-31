#!/usr/bin/env python3
"""Ghép âm thanh một phim: python3 phim/may/am.py H06 [ra.wav]
Giọng loi.mp3 giữ nguyên (chỉ đổi âm lượng chung). Nhạc và tiếng lấy từ tai-san/kho (tự tổng hợp bằng numpy), đặt theo phim/<mã>/am_thanh.py.
Nhạc tự hạ khi có lời. Bản cuối -14 LUFS, đỉnh thật không quá -1 dBTP."""
import sys,json,re,subprocess,pathlib,importlib.util as iu
import numpy as np
G=pathlib.Path(__file__).resolve().parents[2];SR=48000
def nap(f,ten):
    s=iu.spec_from_file_location(ten,f);m=iu.module_from_spec(s);s.loader.exec_module(m);return m
KHO={}
def tieng(ma):
    if ma not in KHO:
        a=np.asarray(nap(G/f'tai-san/kho/{ma[:2]}/{ma}.py',ma).tao(SR),float);KHO[ma]=a if a.ndim==2 else np.stack([a,a],1)
    return KHO[ma]
def cao_(a,k):
    """đổi cao độ bằng cách phát nhanh/chậm"""
    if abs(k-1)<1e-3:return a
    x=np.arange(0,len(a)-1,k);return np.stack([np.interp(x,np.arange(len(a)),a[:,i]) for i in(0,1)],1)
def loc(a,thap=None,cao=None):
    F=np.fft.rfft(a,axis=0);f=np.fft.rfftfreq(len(a),1/SR)[:,None]
    if thap:F*=1/np.sqrt(1+(f/thap)**4)
    if cao:F*=1/np.sqrt(1+(cao/np.maximum(f,1))**4)
    return np.fft.irfft(F,len(a),axis=0)
def do(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',str(f),'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[-1]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+) dBFS',e)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',e)[1])
def ghi(f,a):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',str(f)],input=a.astype('<f4').tobytes(),check=True)
def main(ma,ra):
    P=G/'phim'/ma;K=json.loads((P/'khau-hinh.json').read_text(encoding='utf-8'));C=nap(P/'am_thanh.py','am_thanh')
    T=lambda c,w=0:K[c-1]['tu'][w][0]
    E=lambda c,w=-1:K[c-1]['tu'][w][1]
    dai=C.DAI;n=int(dai*SR);gi=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',str(P/'loi.mp3'),'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
    giong=np.zeros((n,2));m=min(n,len(gi));giong[:m]=gi[:m]
    # đường bao giọng: hạ nhạc theo lời, vào nhanh ra chậm
    h=SR//100;e=np.sqrt(np.array([np.mean(giong[i:i+h]**2) for i in range(0,n,h)])+1e-12);co=np.clip((20*np.log10(e)+42)/14,0,1);g=np.zeros(len(co));v=0.
    for i,x in enumerate(np.maximum.reduce([np.roll(co,-k) for k in(0,3,6,9)])):
        v+=(x-v)*(.30 if x>v else .035);g[i]=v
    ha=np.interp(np.arange(n),np.arange(len(g))*h,g)[:,None]
    nhac=np.zeros((n,2));sfx=np.zeros((n,2));nen=np.zeros((n,2))
    def dat(D,a,t,to):
        i=int(round(t*SR));j=max(0,-i);i=max(0,i);k=min(len(a)-j,n-i)
        if k>0:D[i:i+k]+=a[j:j+k]*to
    def doan(ma_,a,b,to,vao=.25,ra_=.5,tu=0,**o):
        s=cao_(tieng(ma_),o.get('cao',1));k=int((b-a)*SR);i0=int(tu*SR);x=s[i0:]
        while len(x)<k:x=np.concatenate([x,s])
        x=x[:k].copy()
        if o.get('thap') or o.get('tram'):x=loc(x,o.get('thap'),o.get('tram'))
        q=np.minimum(np.minimum(1,np.arange(k)/max(1,vao*SR)),np.minimum(1,(k-np.arange(k))/max(1,ra_*SR)))[:,None];return x*q*to
    for ma_,a,b,to,*o in C.nhac(T,E):dat(nhac,doan(ma_,a,b,to,**(o[0] if o else {})),a,1)
    for ma_,a,b,to,*o in C.nen(T,E):dat(nen,doan(ma_,a,b,to,**(o[0] if o else {})),a,1)
    for ma_,t,to,*o in C.tieng(T,E):
        o=o[0] if o else {};x=cao_(tieng(ma_),o.get('cao',1)).copy()
        if o.get('thap') or o.get('tram'):x=loc(x,o.get('thap'),o.get('tram'))
        if o.get('dai'):
            k=int(o['dai']*SR);x=x[:k];r=int(min(o.get('ra',.08),o['dai'])*SR);x[-r:]*=np.linspace(1,0,min(r,len(x)))[:,None][-len(x[-r:]):]
        if o.get('nguoc'):x=x[::-1]
        p=o.get('pan',0);x=x*np.array([[min(1,1-p),min(1,1+p)]]);dat(sfx,x,t,to)
    tron=giong*C.TO['giong']+nhac*C.TO['nhac']*(1-ha*(1-C.HA['nhac']))+sfx*C.TO['tieng']*(1-ha*(1-C.HA['tieng']))+nen*C.TO['nen']*(1-ha*(1-C.HA['nen']))
    k=int(.35*SR);tron[-k:]*=np.linspace(1,0,k)[:,None]**1.2
    tam=pathlib.Path(ra).with_suffix('.tam.wav');ghi(tam,tron);I,_,_=do(tam);db=-14-I
    for _ in range(5):
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(tam),'-af',f'volume={db:.3f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=60:level=false,aresample={SR}','-c:a','pcm_s24le',str(ra)],check=True);I,tp,lra=do(ra)
        if abs(I+14)<.08:break
        db+=-14-I
    nl=tron-giong*C.TO['giong'];tung=[round(float(20*np.log10((np.sqrt(np.mean(giong[int(c['a']*SR):int(c['b']*SR)]**2))*C.TO['giong']+1e-9)/(np.sqrt(np.mean(nl[int(c['a']*SR):int(c['b']*SR)]**2))+1e-9))),1) for c in K]
    tam.unlink();db_=lambda a:round(float(20*np.log10(np.sqrt(np.mean(a**2))+1e-9)),1);co2=ha[:,0]>.5
    r={'lufs':I,'dinh_that_dbtp':tp,'lra':lra,'giay':round(dai,3),'giong_hon_nen_db':round(db_(giong[co2]*C.TO['giong'])-db_((tron-giong*C.TO['giong'])[co2]),1),'giong_hon_nen_tung_cau':tung,'tai_san_tieng':sorted(KHO)}
    print(json.dumps(r,ensure_ascii=False));return r
if __name__=='__main__':
    ma=sys.argv[1];ra=sys.argv[2] if len(sys.argv)>2 else str(G/'phim'/ma/'am.wav');r=main(ma,ra)
    if len(sys.argv)>3:pathlib.Path(sys.argv[3]).write_text(json.dumps(r,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
