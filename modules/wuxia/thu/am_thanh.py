"""Bài kiểm chống tiếng rè. Chạy qua npm run thu, hoặc: python3 thu/am_thanh.py"""
import sys,re,pathlib,numpy as np
G=pathlib.Path(__file__).resolve().parents[1];sys.path.insert(0,str(G/'am-thanh'))
import nhac as M,nhac_cu as N,tieng as T
from dinh import ham,meo,chenh_rung
SR=48000;loi=[]
def kiem(ten,ok,gt):print('✔' if ok else '✘',ten,gt);ok or loi.append(ten)
pho=lambda x:np.abs(np.fft.rfft(x*np.hanning(len(x))))**2
t=np.arange(3*SR)/SR
# giọng giả: 130 Hz nhiều bội âm, có nhịp to nhỏ, đỉnh vượt trần như câu thật
v=sum(np.sin(2*np.pi*130*k*t+k*k)/k**1.3 for k in range(1,40))*(.25+.75*np.clip(np.sin(2*np.pi*1.7*t),0,1));v*=1.35/np.abs(v).max();h=ham(v,.93)
kiem('ham: đỉnh dưới trần',np.abs(h).max()<=.931,round(float(np.abs(h).max()),3));kiem('ham: không méo',meo(v,h)<-35,round(meo(v,h),1));kiem('thước đo bắt được tanh',meo(v,np.tanh(v/.89)*.89)>-22,round(meo(v,np.tanh(v/.89)*.89),1))
# nhạc: trống trầm to cùng tiếng cao nhỏ. Bẻ cong sóng thì sinh âm giả hai bên tiếng cao
B=M.Ban(3,1);B.dat('a',np.sin(2*np.pi*60*t),0,1.);B.dat('b',np.sin(2*np.pi*3000*t),0,.2);o=B.ra({'a':(.2,0),'b':(.2,0)})[:SR,0];F=pho(o);gia=10*np.log10(max(F[2870:2890].max(),F[3110:3130].max())/F[2990:3010].max());kiem('nhạc: trống không làm rè tiếng cao',gia<-45,round(float(gia),1))
# nhị, dây nền: ngoài bội âm phải sạch
def ngoai(y,f):F=pho(y);q=np.arange(len(F))*SR/len(y);b=(q>2000)&(q<8000);l=np.abs(q/f-np.round(q/f))*f>25;return 10*np.log10(F[b&l].sum()/F[b&~l].sum())
for f in(441.7,883.1):x=N.rang(np.full(SR,f));kiem(f'sóng răng cưa {f:.0f} Hz không sinh âm giả',ngoai(x,f)<-32,round(ngoai(x,f),1))
ma=''.join((G/'am-thanh'/f).read_text(encoding='utf-8') for f in('nhac_cu.py','nhac.py','tieng.py'));kiem('không còn răng cưa thô 2*(x%1)-1',not re.search(r'%1\)-1|2\*ph-1',ma),'')
# nền: phải nhỏ hơn lời rõ ràng, không dao động kiểu rè
for k in T.NEN:y=T.nen(k,14,3)[:,0];m=T.mucnghe(y);kiem(f'nền {k}: nhỏ hơn lời ≥ 20 dB',T.LOI_CHUAN-m>=20,round(T.LOI_CHUAN-m,1))
# đệm trầm và dế kéo dài cả cảnh: không được rung kiểu rè
for fs,toi in(([73.4,110],900),([65.4,98.1],800),([49,73.4],700),([55,82.5],1100),([73.4,110,146.8],1700),([87.3,131],1000)):x=chenh_rung(N.nen_day(fs,6,1,.5,toi));kiem(f'đệm trầm {fs[0]:.0f} Hz không rè',x>=12,round(x,1))
x=chenh_rung(T.nen('de',8,3)[:,0]);kiem('tiếng dế không rè',x>=9,round(x,1))
# cảnh chỉ có tiếng nền (không lời, không nhạc): máy trộn không được kéo nền to lên cho đủ -14 LUFS, tiếng lách tách không được làm hụt cả nền
import json,subprocess,tempfile,wave
def tron_thu(am,dai=12):
    d=pathlib.Path(tempfile.mkdtemp());(d/'p.json').write_text(json.dumps(dict(dai=dai,am=am)),encoding='utf-8');q=subprocess.run([sys.executable,str(G/'am-thanh/tron.py'),str(d/'p.json'),'-','-',str(d/'a.wav'),str(d/'a.json')],capture_output=True,text=True)
    if q.returncode:raise SystemExit(q.stderr[-800:])
    w=wave.open(str(d/'a.wav'));b=np.frombuffer(w.readframes(w.getnframes()),np.uint8).reshape(-1,3);y=(b[:,0].astype(np.int32)|b[:,1].astype(np.int32)<<8|b[:,2].astype(np.int8).astype(np.int32)<<16)/2**23;return y.reshape(-1,w.getnchannels())[:,0],json.loads((d/'a.json').read_text(encoding='utf-8'))
mucdb=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-12)
def hut(y):e=np.array([mucdb(y[i:i+2400]) for i in range(SR,len(y)-SR,2400)]);return int((e<np.median(e)-6).sum())
for k in('lua','phong','gio'):y,r=tron_thu([dict(t=0,k='NEN',nen=[k])]);kiem(f'chỉ có nền {k}: giữ nhỏ, không bị kéo to',r['lufs']<=-30,r['lufs'])
y,r=tron_thu([dict(t=0,k='NEN',nen=['lua'])]);kiem('chỉ có nền lửa: không hụt giật',hut(y)==0,hut(y))
# tiếng của bàn tay: có thật, ngắn, không to hơn lời, không rè
for k in('nhatsu','datsu','nhatkim','datkim','nhatgo','datgo','aovai','vovai'):y=T.tao(k,1);ok=y is not None and .05<len(y)/SR<1.2 and .02<np.abs(y).max()<=1.;kiem(f'tiếng tay {k}',ok,None if y is None else (round(len(y)/SR,2),round(float(np.abs(y).max()),2)))
sys.exit(1 if loi else 0)
