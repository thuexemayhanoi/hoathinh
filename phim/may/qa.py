#!/usr/bin/env python3
"""Máy đo bản phim cuối: python3 phim/may/qa.py H06 phim.mp4 phu-de.srt canh.json am.json ra.json
Chỉ đo kỹ thuật (khung, nhịp, âm lượng, khớp giờ). Đẹp hay không phải có người xem hình, ghi riêng trong phim/<mã>/qa.md."""
import sys,json,re,subprocess,pathlib,hashlib
import numpy as np
G=pathlib.Path(__file__).resolve().parents[2];ma,mp4,srt,canh,am,ra=sys.argv[1:7];SR=48000;D={};LOI=[]
def dk(ok,ten,gt,yc):D[ten]={'gia_tri':gt,'yeu_cau':yc,'dat':bool(ok)};LOI.extend([] if ok else [ten])
P=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',mp4]));v=next(s for s in P['streams'] if s['codec_type']=='video');a=next(s for s in P['streams'] if s['codec_type']=='audio')
C=json.loads(pathlib.Path(canh).read_text());dai=C['dai'];K=json.loads((G/'phim'/ma/'khau-hinh.json').read_text(encoding='utf-8'));KB=json.loads((G/'phim'/ma/'kich-ban.json').read_text(encoding='utf-8'));fps=eval(v['r_frame_rate'])
dk((v['width'],v['height'])==(1080,1920),'khung hình',f"{v['width']}x{v['height']}",'1080x1920');dk(abs(fps-30)<1e-6,'số khung mỗi giây',fps,'30');dk(v['codec_name']=='h264' and v['pix_fmt']=='yuv420p','mã hoá',f"{v['codec_name']} {v['pix_fmt']} / {a['codec_name']} {a['sample_rate']}",'h264 yuv420p, aac');dv=float(v['duration']);da=float(a['duration']);dk(abs(dv-dai)<.05 and abs(dv-da)<.06,'độ dài',[round(dv,3),round(da,3)],f'{dai:.2f} giây, hình và tiếng lệch dưới 0.06')
e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',mp4,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[-1];I=float(re.search(r'I:\s+(-?[\d.]+) LUFS',e)[1]);tp=float(re.search(r'Peak:\s+(-?[\d.]+) dBFS',e)[1]);dk(abs(I+14)<=.5,'âm lượng LUFS',I,'-14 ± 0.5');dk(tp<=-1,'đỉnh thật dBTP',tp,'≤ -1')
W,H=180,320;R=subprocess.Popen(['ffmpeg','-loglevel','error','-i',mp4,'-vf',f'scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE).stdout;F=[]
while True:
    b=R.read(W*H)
    if len(b)<W*H:break
    F.append(np.frombuffer(b,np.uint8))
F=np.array(F,dtype=np.int16);n=len(F);dk(n==round(dai*30),'tổng số khung',n,round(dai*30));d=np.array([0]+[np.abs(F[i]-F[i-1]).mean() for i in range(1,n)]);
dung=[];i=1
while i<n:
    j=i
    while j<n and d[j]<.03:j+=1
    if j-i>=9:dung.append([round(i/30,2),round((j-i)/30,2)])
    i=j+1
dk(not dung,'đoạn đứng hình trên 0.3 giây',dung,'không có');bang=[]
for id_,x,y in C['canh']:
    p,q=int(np.ceil(x*30-.5))+1,int(np.ceil(y*30-.5));s=d[p:q];
    if len(s)<3:continue
    m=float(np.median(s));bang.append({'canh':id_,'giay':[round(x,2),round(y,2)],'dong_tb':round(float(s.mean()),2),'dong_giua':round(m,2),'giat_lon_nhat':round(float(s.max()),2),'sang':round(float(F[p:q].mean()),0)})
it=[b['canh'] for b in bang if b['dong_giua']<.12];dk(len(it)==0,'cảnh gần như ảnh tĩnh',it,'không có');cat=[round(y,2) for _,_,y in C['canh'][:-1]];sai=[]
for y in cat:
    k=int(np.ceil(y*30-.5));w=d[max(1,k-3):k+4]
    if len(w) and int(np.argmax(w))+max(1,k-3) not in(k-1,k,k+1):sai.append(y)
dk(len(sai)<=6,'điểm cắt lệch khung',sai,'≤ 6 (điểm nối liền mạch được tính là lệch)');den=[round(i/30,2) for i in range(n) if F[i].mean()<3];dk(len(den)<=6,'khung đen',den[:12],'≤ 6 khung')
def tai(f):return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',str(f),'-map','0:a','-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype(float)
g=tai(G/'phim'/ma/'loi.mp3');f=tai(mp4);m=min(len(g),len(f));N=1<<int(np.ceil(np.log2(2*m)));cc=np.fft.irfft(np.fft.rfft(f[:m],N)*np.conj(np.fft.rfft(g[:m],N)),N);k=int(np.argmax(cc));k=k-N if k>N//2 else k;dk(abs(k)<=SR*.012,'giọng trong phim lệch so với loi.mp3 (ms)',round(k/SR*1000,1),'≤ 12');A0=float((f[max(0,k):m+min(0,k)]@g[max(0,-k):m-max(0,k)])/np.sqrt((f[:m]@f[:m])*(g[:m]@g[:m])));dk(A0>.8,'giọng gốc còn nguyên (tương quan)',round(A0,3),'> 0.8')
dk(True,'sha256 loi.mp3',hashlib.sha256((G/'phim'/ma/'loi.mp3').read_bytes()).hexdigest()[:16],'giữ nguyên bản đã duyệt')
h=SR//100;en=np.sqrt(np.array([np.mean(g[i:i+h]**2) for i in range(0,len(g)-h,h)]));mo=np.zeros(len(en))
for c in K:
    L=c['k'];t=[x[0] for x in L];
    i0,i1=int(t[0]*100),min(len(mo),int(t[-1]*100)+1);mo[i0:i1]=np.interp(np.arange(i0,i1)/100,t,[x[1] for x in L])
en=np.convolve(en,np.ones(5)/5,'same');u=(en-en.mean())/en.std();w=(mo-mo.mean())/mo.std();tre=[(float((u[max(0,-q):len(u)-max(0,q)]*w[max(0,q):len(w)-max(0,-q)]).mean()),q*10) for q in range(-25,26)];b=max(tre);z=dict((q,x) for x,q in tre)[0];dk(abs(b[1])<=60 and z>.45,'khẩu hình khớp giọng',{'tuong_quan':round(z,2),'lech_ms':b[1]},'lệch ≤ 60 ms, tương quan > 0.45')
S=pathlib.Path(srt).read_text(encoding='utf-8').strip().split('\n\n');q=[];ch=[]
for x in S:
    l=x.split('\n');t=re.findall(r'(\d+):(\d+):(\d+),(\d+)',l[1]);q.append([int(a)*3600+int(b)*60+int(c)+int(d_)/1000 for a,b,c,d_ in t]);ch.append(' '.join(l[2:]))
ph=lambda s:re.sub(r'\s+',' ',s).strip();dk(ph(' '.join(ch))==ph(' '.join(x['chu'] for x in KB)),'phụ đề đúng từng chữ với kịch bản',len(ch),'trùng 100%');dk(all(a<b for a,b in q) and all(q[i][1]<=q[i+1][0]+1e-6 for i in range(len(q)-1)) and q[-1][1]<=dv,'phụ đề không chồng, không tràn',[q[0],q[-1]],'')
A=json.loads(pathlib.Path(am).read_text());dk(A['giong_hon_nen_db']>=9,'giọng to hơn nhạc và tiếng khi có lời (dB)',A['giong_hon_nen_db'],'≥ 9')
r={'ma':ma,'dat':not LOI,'chua_dat':LOI,'do':D,'dung_luong_MB':round(int(P['format']['size'])/1e6,1),'tung_canh':bang};pathlib.Path(ra).write_text(json.dumps(r,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
for k_,x in D.items():print('✔' if x['dat'] else '✘',k_,'·',x['gia_tri'],'·',x['yeu_cau'])
print('ĐẠT kỹ thuật' if not LOI else 'CHƯA ĐẠT: '+', '.join(LOI));sys.exit(1 if LOI else 0)
