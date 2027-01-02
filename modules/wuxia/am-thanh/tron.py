#!/usr/bin/env python3
"""Trộn âm: python3 am-thanh/tron.py phim.json khau.json loi.opus ra.wav ra.json
Giọng để nguyên, nhạc và tiếng tự hạ khi có lời. Bản cuối -14 LUFS, đỉnh thật ≤ -1 dBTP."""
import sys,json,re,subprocess,pathlib,tempfile
import numpy as np
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
import tieng as T,nhac as M,nhac_cu as N
from dinh import ham,meo
SR=48000;P=json.load(open(sys.argv[1]));K=json.load(open(sys.argv[2])) if sys.argv[2]!='-' else {};ra=pathlib.Path(sys.argv[4]);n=int(P['dai']*SR);A=P['am'];VF={}
for f in('vfx-vo-cong','vfx-moi-truong'):
    for l in open(pathlib.Path(__file__).resolve().parents[1]/f'thu-vien/{f}.txt',encoding='utf-8'):
        c=[x.strip() for x in l.split('|')]
        if len(c)>3 and l[0]!='#':VF[c[0]]=c[2]
DAI=P['dai']>900;SO=np.float32 if DAI else float  # phim trên 15 phút: số 32 bit và làm từng khúc để máy 8 GB cũng trộn được
def rong():  # phim dài: các đường tiếng nằm trên đĩa, nếu để cả trong bộ nhớ thì 30 phút đã hơn 4 GB và máy bị ngắt giữa chừng
    return np.memmap(tempfile.TemporaryFile(dir=ra.parent),dtype=SO,mode='w+',shape=(n,2)) if DAI else np.zeros((n,2),SO)
gi=rong();sf=rong();nh=rong();ne=rong()
def dat(D,a,t,to=1.,pan=0.):
    a=a if a.ndim==2 else np.stack([a,a],1);i=int(round(t*SR));j=max(0,-i);i=max(0,i);k=min(len(a)-j,n-i)
    if k>0:D[i:i+k]+=a[j:j+k]*to*np.array([min(1,1-pan),min(1,1+pan)])
if K and sys.argv[3]!='-':
    g=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[3],'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype(SO)
    for e in A:
        if e['k']=='LOI':
            k=K[e['id']];x=g[int(k['bat']*SR):int((k['bat']+k['giay'])*SR)]
            if e.get('nv','').endswith('KE') and e['nv']!='KE':x=N.vang(x,1.6,.10)[:len(x)+SR//2]
            dat(gi,x,e['t'],.92)
    del g
# tiếng động: cùng loại chồng sát nhau thì nhỏ dần, mỗi lần đổi hạt giống cho khỏi giống
TO={'thep':.80,'keng':.7,'buoc':.8,'vung':.62,'tu':.5,'gio':.6,'trungdon':.95,'chem':.9,'phongkhi':.9,'dap':.75,'bui':.8,'khi':.6,'chuong':.6,'dam':.55,'do':0,'ne':.5,'vut':.6,'tim':1.2,'chieng':.9,'vo_ngua':.7,'kecung':.45,'ten':.8,'muaten':.95,'tuva':.75,'hingua':.7,'voirong':.85,'hogam':.9,'phao':1.,'ho':.85,'co':.5,'xich':.6,'aovai':.55,'nhatsu':1.9,'datsu':1.9,'nhatkim':1.9,'datkim':1.8,'nhatgo':1.7,'datgo':1.7,'vovai':2.6};cu={};dem=0
def chinh(k):return {'do':None,'trung':None,'dan':None,'dau':None,'hit':None,'cach':None,'diem':None,'net':None,'NEN':None,'NHAC':None,'LOI':None,'uong':'rot','ngoi':'giay','sang':'phongkhi','anh':'vut','la':'giay','hoa':'giay','vk':'rut','quet':'giay','rut':'rut','sac':'thep','khien':'khien'}.get(k,k)
R={}
def lay(k,v,nang):
    q=(k,v,nang)
    if q not in R:
        a=T.vfx(k[4:],VF.get(k[4:]),v+3) if k.startswith('vfx:') else tatden(v) if k=='tatden' else chayden(v) if k=='chayden' else T.tao(k,v+1,nang);R[q]=a
    return R[q]
def tatden(s):t=T.t_(.9);y=T.loc(T.nh(.9,s),1400,120)*np.exp(-t*16)*np.minimum(1,t*60)*.9;y+=T.loc(T.nh(.9,s+2),5200,1500)*np.exp(-t*5)*np.minimum(1,t*20)*.10;return y+np.sin(2*np.pi*np.cumsum(190*np.exp(-t*9)+50)/SR)*np.exp(-t*9)*.35
def chayden(s):t=T.t_(1.2);y=T.loc(T.nh(1.2,s),2600,200)*np.sin(np.pi*np.minimum(1,t/1.2))**.8*np.exp(-t*2.4)*.55;return y+N.chuong(1.2,784,.35)[:len(t)]
for e in sorted(A,key=lambda e:e['t']):
    k=chinh(e['k'])
    if not k or k.startswith('net'):continue
    if k=='buoc' and e.get('nhe'):k='buocnhe'
    gan=e['t']-cu.get(k,-9)
    if gan<.05:continue
    cu[k]=e['t'];dem+=1;a=lay(k,dem%5,e.get('nang') or 0)
    if a is None:continue
    to=TO.get(k,.75)*(.62 if gan<.18 else 1)*float(e.get('to') or 1);dat(sf,N.vang(a,1.1,.10,toi=3800) if k in('thep','keng','trungdon','khien','phongkhi','chem') else a,e['t'],to*.8,.22*(-1)**dem*(k not in('tim','trungdon')))
# nhạc và nền theo bối cảnh
L=[]
for e in sorted(A,key=lambda e:e['t']):
    if e['k']=='NEN':L.append((e['t'],e.get('nhac'),e.get('nen') or []))
    if e['k']=='NHAC':L.append((e['t'],e['nhac'],None))
def bao(a,vao,ra_):
    k=len(a);e=np.minimum(np.minimum(1,np.arange(k)/max(1,vao*SR)),np.minimum(1,(k-np.arange(k))/max(1,ra_*SR)));return a*np.clip(e,0,1)[:,None]
MUC={'thanhthoi':.42,'buon':.46,'huyenbi':.55,'cangthang':.50,'giaodau':.62,'haohung':.58,'tinh':.44,'xuatquan':.56,'trieunghi':.46,'songnuoc':.46};doan=[];hien=None
for t,c,_ in L:
    c=c if c else hien[1] if hien else None
    if c=='-':c=None
    if hien and hien[1]==c:continue
    if hien:doan.append((hien[0],t,hien[1]))
    hien=(t,c)
if hien:doan.append((hien[0],P['dai'],hien[1]))
for i,(a,b,c) in enumerate(doan):
    if c:x=M.soan(c,b-a+1.6,seed=11+i*7);dat(nh,bao(x[:int((b-a+1.4)*SR)],.6 if c!='giaodau' else .08,1.6),max(0,a-.1),MUC[c])
nn=[(t,x) for t,_,x in L if x is not None]+[(P['dai'],[])]
for (t,x),(t2,_) in zip(nn,nn[1:]):
    for i,k in enumerate(x):dat(ne,bao(T.nen(k,t2-t+.6,i+3),.5,.6),t-.1)
h=SR//100;e=np.sqrt(np.array([np.mean(gi[i:i+h]**2) for i in range(0,n,h)])+1e-12);co=np.clip((20*np.log10(e)+42)/14,0,1);g=np.zeros(len(co));v=0.
for i,x in enumerate(np.maximum.reduce([np.roll(co,-k) for k in(0,3,6,9)])):v+=(x-v)*(.30 if x>v else .035);g[i]=v
if DAI:
    ha=None;tron=rong()
    for i in range(0,n,30*SR):
        j=min(n,i+30*SR);q=np.interp(np.arange(i,j),np.arange(len(g))*h,g)[:,None];nh[i:j]*=(1-q*.62);tron[i:j]=gi[i:j]+nh[i:j]+sf[i:j]*(1-q*.40)+ne[i:j]*(1-q*.35)
else:ha=np.interp(np.arange(n),np.arange(len(g))*h,g)[:,None];tron=gi+nh*(1-ha*.62)+sf*(1-ha*.40)+ne*(1-ha*.35)
# tay chạm đồ là tiếng nhỏ: nhạc nhường 8 dB quanh lúc chạm để nghe rõ
cham=[e['t'] for e in A if re.match(r'(nhat|dat)(su|kim|go)$|vovai$',e['k'])]
if cham and DAI:
    for c in cham:
        i=max(0,int((c-.35)*SR));j=min(n,int((c+.9)*SR));u=np.arange(i,j)/SR;tron[i:j]-=nh[i:j]*((np.clip((u-c+.30)/.22,0,1)*np.clip((c+.85-u)/.45,0,1))*.60)[:,None]
elif cham:
    u=np.arange(n)/SR;q=np.zeros(n)
    for c in cham:q=np.maximum(q,np.clip((u-c+.30)/.22,0,1)*np.clip((c+.85-u)/.45,0,1))
    tron-=nh*(1-ha*.62)*(q*.60)[:,None]
k=int(.5*SR);tron[-k:]*=np.linspace(1,0,k)[:,None]**1.2
if DAI:
    del nh,sf;_ham=ham
    def ham(x,tran=.9,he=1.):  # từng khúc 120 giây, chồng mép 1 giây: kết quả như làm một lần vì khâu hãm chỉ nhìn quanh 0,06 giây
        y=rong()
        for i in range(0,len(x),120*SR):a=max(0,i-SR);b=min(len(x),i+121*SR);j=min(len(x),i+120*SR);y[i:j]=_ham((x[a:b]*he).astype(float),tran)[i-a:j-a]
        return y
else:
    _ham=ham
    def ham(x,tran=.9,he=1.):return _ham(x*he,tran)
def do(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',str(f),'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[-1];return float(re.search(r'I:\s+(-?[\d.]+) LUFS',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+) dBFS',e)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',e)[1])
def ghi(x,he=1.):
    if DAI:
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',str(ra)],stdin=subprocess.PIPE)
        for i in range(0,len(x),60*SR):f.stdin.write((x[i:i+60*SR]*he).astype('<f4').tobytes())
        f.stdin.close();assert f.wait()==0;return
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',str(ra)],input=(x*he).astype('<f4').tobytes(),check=True)
# Có lời thì cả phim lên -14 LUFS. Không lời thì không kéo quá TRAN: cảnh chỉ có lửa, gió mà ép to bằng lời sẽ thành tiếng ù ầm, lách tách lại dập hụt cả nền.
co_loi=bool(np.any(gi));TRAN=99. if co_loi else 9.
ghi(tron,.25);I,_,_=do(ra);db=min(TRAN,-14-I-12.04)
for _ in range(6):
    cuoi=ham(tron,.80,10**(db/20));ghi(cuoi);I,tp,lra=do(ra)
    if abs(I+14)<.1 or (db>=TRAN and I<-14):break
    db=min(TRAN,db-14-I)
d=lambda a:float(20*np.log10(np.sqrt(np.mean(a**2))+1e-9));cau=[]
for e in A:
    if e['k']=='LOI' and K:a,b=int(e['t']*SR),int((e['t']+K[e['id']]['giay'])*SR);cau.append((round(d(gi[a:b])-d(tron[a:b]-gi[a:b]),1),K[e['id']]['chu'][:40]))
ml=[T.mucnghe(gi[int(e['t']*SR):int((e['t']+K[e['id']]['giay'])*SR),0]) for e in A if e['k']=='LOI'] if K else [];mn=[T.mucnghe(ne[int(t*SR):int(t2*SR),0]) for (t,x),(t2,_) in zip(nn,nn[1:]) if x and t2-t>1]
r=dict(meo_ham_dinh=round(max(meo(tron[i:i+30*SR,0]*10**(db/20),cuoi[i:i+30*SR,0]) for i in range(0,max(1,n-SR),30*SR)),1),nen_duoi_loi_db=round(float(np.median(ml))-max(mn),1) if ml and mn else None,lufs=I,khuech_dai_db=round(db,1),giu_nho=bool(not co_loi and db>=TRAN and I<-14.6),dinh_that=tp,lra=lra,giay=round(n/SR,2),so_tieng=dem,nhac=[(round(a,1),c) for a,b,c in doan],giong_hon_nen_db=round(float(np.median([c[0] for c in cau])),1) if cau else None,cau_kho_nghe=[c for c in cau if c[0]<6]);json.dump(r,open(sys.argv[5],'w'),ensure_ascii=False,indent=1);print('âm thanh:',{k:v for k,v in r.items() if k not in('nhac',)})
