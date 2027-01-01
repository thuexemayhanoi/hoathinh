"""NHẠC: soạn theo thể ngũ cung, mỗi chủ đề có khuôn riêng, sinh theo hạt giống nên dài bao nhiêu cũng được. python3 nhac.py <chủ đề> <giây> ra.wav"""
import sys,json,wave
import numpy as np
import nhac_cu as N
from dinh import ham
SR=N.SR
THANG={'bac':[0,2,5,7,9],'nam':[0,3,5,7,10],'oan':[0,3,5,7,8],'xuan':[0,2,4,7,9],'dao':[0,2,3,7,8]}
def cao(goc,th,b):
    L=THANG[th];o,i=divmod(b,len(L));return goc*2**(o+L[i]/12)
def di(r,n,b0,lo,hi):
    """nét nhạc đi bậc gần nhiều, thỉnh thoảng nhảy, cuối câu về bậc chủ"""
    o=[b0];
    for i in range(n-1):
        x=o[-1]+r.choice([-2,-1,-1,1,1,2,3,-3],p=[.11,.24,.12,.24,.12,.09,.04,.04]);o.append(int(np.clip(x,lo,hi)))
    o[-1]=int(round(o[-1]/5)*5);return o
class Ban:
    def __init__(s,d,seed):s.n=int(d*SR);s.b={};s.r=np.random.default_rng(seed);s.d=d
    def dat(s,k,x,t,to=1.,pan=0.):
        B=s.b.setdefault(k,np.zeros((s.n+SR*4,2)));i=int(t*SR);x=x[:max(0,len(B)-i)]
        if i<0 or not len(x):return
        B[i:i+len(x),0]+=x*to*min(1,1-pan);B[i:i+len(x),1]+=x*to*min(1,1+pan)
    def ra(s,V):
        o=np.zeros((s.n+SR*8,2))
        for k,x in s.b.items():
            d,l=V.get(k,(1.6,.2));y=N.vang(x,d,l,s=len(k)*7);m=min(len(o),len(y));o[:m]+=y[:m]
        o=o[:s.n];k=min(s.n//3,int(1.5*SR));o[-k:]*=np.linspace(1,0,k)[:,None]**1.3;p=np.percentile(np.abs(o),99.9)+1e-9;return ham(o/p*.60,.95)
def cau(B,k,nc,r,goc,th,t0,dai,lo,hi,to,buoc,pan=0,luyen=.25,b0=None):
    """một câu giai điệu cho nhạc cụ ngân dài"""
    nh=[];t=0
    while t<dai-1e-6:
        q=float(r.choice([1,1,2,2,3,.5],p=[.26,.2,.24,.12,.08,.10]))*buoc;q=min(q,dai-t);nh.append((t,q));t+=q
    if nh and nh[-1][1]<buoc:nh[-1]=(nh[-1][0],nh[-1][1])
    bs=di(r,len(nh),b0 if b0 is not None else int(r.integers(lo,hi)),lo,hi);tr=None
    for (t,q),b in zip(nh,bs):
        f=cao(goc,th,b);B.dat(k,nc(f,q*1.06+.05,s=int(r.integers(1e6)),luc=.62+.3*r.random(),tu=tr if r.random()<luyen else None),t0+t,to,pan);tr=f
def thanhthoi(d,sd):
    B=Ban(d,sd);r=B.r;g=146.83;p=60/66
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75],p*9,k,.35,900),t,.5)
        for i in range(8):
            if r.random()<.78:
                b=int(r.choice([0,1,2,3,4,5,6,7]));B.dat('tranh',N.tranh(cao(g,'bac',b),2.6,int(r.integers(1e6)),.55+.35*r.random()),t+i*p+(r.random()*.012),.42,-.25)
            if i%4==3 and r.random()<.5:
                for q in range(5):B.dat('tranh',N.tranh(cao(g,'bac',5+q),1.6,int(r.integers(1e6)),.35),t+i*p+q*.07,.28,-.1)
        if k%2==1:cau(B,'sao',N.sao,r,g*2,'bac',t+p,p*6.5,0,7,.42,p,.25)
    return B.ra({'tranh':(2.2,.28),'sao':(2.8,.4),'nen':(1.,.05)})
def buon(d,sd):
    B=Ban(d,sd);r=B.r;g=130.81;p=60/52
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75*(1 if k%2 else 1.122462)],p*9,k,.5,800),t,.55);cau(B,'nhi',N.nhi,r,g*2,'oan',t+p*.5,p*6.8,0,6,.40,p*1.2,.12,.5)
        for i in (0,3,5):
            if r.random()<.8:B.dat('bau',N.bau(cao(g,'oan',int(r.integers(0,5))),3.4,int(r.integers(1e6)),.7,r.choice([0,0,1,-1.])),t+i*p,.42,-.3)
    return B.ra({'nhi':(3.2,.42),'bau':(2.8,.35),'nen':(1.,.05)})
def huyenbi(d,sd):
    B=Ban(d,sd);r=B.r;g=110.;p=60/60
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g/2*1.0595 if k%3==2 else g*.75,g*.5946],p*10,k,.6,520),t,.7)
        if r.random()<.6:B.dat('chuong',N.chuong(6,196*r.choice([1,.75,.944]),.7),t+p*r.integers(0,3),.35,r.uniform(-.5,.5))
        for i in range(8):
            if r.random()<.30:B.dat('tyba',N.tranh(cao(g*2,'dao',int(r.integers(0,8))),2.2,int(r.integers(1e6)),.5),t+i*p+p*.5*(r.random()<.3),.30,r.uniform(-.4,.4))
        if k%2:cau(B,'sao',N.sao,r,g*2,'dao',t+p*2,p*4,1,6,.26,p*1.5,.2,.6)
        for i in (0,4):B.dat('mo',N.mo_(.25,640,.35),t+i*p+p*.5,.35,.3)
    return B.ra({'nen':(1.,.05),'chuong':(3.5,.4),'tyba':(3.,.45),'sao':(3.6,.6),'mo':(2.,.4)})
def cangthang(d,sd):
    B=Ban(d,sd);r=B.r;g=98.;p=60/96
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g/2*1.498],p*9,k,.6,700),t,.62)
        for i in range(16):
            if i%2==0 or r.random()<.35:B.dat('ty',N.tyba(cao(g*2,'nam',[0,0,2,0,3,0,2,1][i//2%8] if r.random()<.8 else 4),.5,int(r.integers(1e6)),.5+.3*(i%4==0)),t+i*p/2,.30,-.2)
        for i in (0,3,6):B.dat('tr',N.trong(1.2,58,.75,int(r.integers(1e6))),t+i*p,.62)
        if r.random()<.5:B.dat('tc',N.trongcon(.3,.6,int(r.integers(1e6))),t+7*p,.4,.3)
        if k%2:cau(B,'nhi',N.nhi,r,g*2,'nam',t+p*2,p*5,2,8,.24,p,.3,.5)
    return B.ra({'nen':(1.,.05),'ty':(1.4,.18),'tr':(1.8,.2),'tc':(1.4,.2),'nhi':(2.4,.35)})
def giaodau(d,sd):
    B=Ban(d,sd);r=B.r;g=110.;p=60/138;ma=[1,0,0,1,0,0,1,0,1,0,0,1,0,1,1,0]
    mot=[0,0,2,0,3,2,0,-1];
    for k in range(int(d/(p*8))+1):
        t=k*p*8;manh=(k//4)%3;B.dat('nen',N.nen_day([g/2,g*.75 if k%4<2 else g*.6674],p*8.6,k,.55,1100),t,.42)
        for i in range(16):
            if ma[(i+(k%4==3)*2)%16]:B.dat('tr',N.trong(.8,64 if i%8 else 52,.95 if i%8==0 else .7,int(r.integers(1e6)),.5),t+i*p/2,.62)
            elif r.random()<.45+.2*manh:B.dat('tc',N.trongcon(.22,.5+.3*r.random(),int(r.integers(1e6)),230+40*(i%3)),t+i*p/2,.30,.35*(1 if i%4<2 else -1))
            b=mot[i//2%8]+(5 if manh==2 and i%4==2 else 0);B.dat('ty',N.tyba(cao(g*2,'nam',b if b>=0 else 0)*(1 if b>=0 else .8909),.42,int(r.integers(1e6)),.55+.35*(i%4==0)),t+i*p/2,.30,-.25)
        if k%4==0:B.dat('ch',N.chieng(4,104,.8,int(r.integers(1e6))),t,.40)
        if manh>=1:cau(B,'nhi',N.nhi,r,g*2,'nam',t,p*7.8,3,10,.34,p,.2,.4)
        if manh==2 and k%2:
            for q in range(7):B.dat('tranh',N.tranh(cao(g*2,'nam',9-q if k%4==1 else 3+q),1.2,int(r.integers(1e6)),.7),t+p*7+q*.05,.32,-.3)
    return B.ra({'nen':(1.,.05),'tr':(1.3,.14),'tc':(1.1,.14),'ty':(1.2,.14),'ch':(2.6,.25),'nhi':(1.8,.25),'tranh':(1.8,.25)})
def haohung(d,sd):
    B=Ban(d,sd);r=B.r;g=146.83;p=60/80
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75,g] if k%2 else [g/2*1.335,g*.8909,g*1.1225*.5],p*9,k,.8,1700),t,.62);cau(B,'nhi',N.nhi,r,g*2,'bac',t,p*7.6,2,9,.32,p,.2,.4);cau(B,'sao',N.sao,r,g*4,'bac',t+p*.5,p*7,0,5,.24,p*1.5,-.25)
        for i in (0,3,4,7):B.dat('tr',N.trong(1.2,56,.8,int(r.integers(1e6))),t+i*p,.55)
        for i in range(16):
            if r.random()<.7:B.dat('tranh',N.tranh(cao(g,'bac',[0,2,3,5,7,5,3,2][i%8]),1.8,int(r.integers(1e6)),.5),t+i*p/2,.26,-.3)
        if k%2==0:B.dat('ch',N.chieng(5,98,.7,k),t,.34)
    return B.ra({'nen':(1.4,.1),'nhi':(2.4,.32),'sao':(2.8,.4),'tr':(1.8,.2),'tranh':(2.,.25),'ch':(3.,.3)})
def tinh(d,sd):
    B=Ban(d,sd);r=B.r;g=174.61;p=60/60
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75],p*9,k,.4,1000),t,.5)
        for i,b in enumerate([0,2,4,2,5,4,2,1] if k%2 else [0,3,4,6,5,4,3,1]):B.dat('tranh',N.tranh(cao(g,'xuan',b),2.8,int(r.integers(1e6)),.5+.2*r.random()),t+i*p,.36,-.2)
        cau(B,'sao',N.sao,r,g*2,'xuan',t+p,p*6.4,0,6,.34,p*1.2,.2,.35)
    return B.ra({'nen':(1.,.05),'tranh':(2.6,.34),'sao':(3.,.42)})
def xuatquan(d,sd):
    """hành quân: trống dồn từng bước, tù và, nhị"""
    B=Ban(d,sd);r=B.r;g=98.;p=60/104;nh=[1,0,0,1,1,0,1,0]
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75],p*9,k,.6,1000),t,.5)
        for i in range(8):
            if nh[i]:B.dat('tr',N.trong(1.,54 if i==0 else 62,.95 if i==0 else .72,int(r.integers(1e6)),.4),t+i*p,.62)
            for j in (0,.5):
                if r.random()<.55:B.dat('tc',N.trongcon(.2,.4+.25*r.random(),int(r.integers(1e6)),250),t+(i+j)*p,.24,.3)
            if i%2==0:B.dat('ty',N.tyba(cao(g*2,'bac',[0,2,3,2][i//2]),.6,int(r.integers(1e6)),.6),t+i*p,.26,-.25)
        if k%2==0:cau(B,'nhi',N.nhi,r,g*2,'bac',t,p*7.6,2,8,.32,p*1.1,.2,.35)
        if k%4==3:B.dat('ch',N.chieng(4,98,.8,int(r.integers(1e6))),t+4*p,.36)
        if k%4==1:cau(B,'sao',N.sao,r,g*4,'bac',t+p,p*6,0,5,.22,p*1.5,-.2)
    return B.ra({'nen':(1.,.05),'tr':(1.6,.16),'tc':(1.2,.14),'ty':(1.4,.16),'nhi':(2.,.28),'ch':(2.8,.28),'sao':(2.6,.35)})
def trieunghi(d,sd):
    """triều đình: chuông, tranh, sáo, nhịp khoan thai"""
    B=Ban(d,sd);r=B.r;g=130.81;p=60/58
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75,g] if k%2==0 else [g/2*1.122462,g*.8909,g],p*9.2,k,.5,1200),t,.55);B.dat('chuong',N.chuong(5,g*2*(1 if k%2 else .75),.8),t,.30,r.uniform(-.3,.3))
        for i,b in enumerate([0,2,3,5,4,3,2,1] if k%2 else [0,3,5,7,5,3,4,2]):B.dat('tranh',N.tranh(cao(g,'xuan',b),2.8,int(r.integers(1e6)),.5+.2*r.random()),t+i*p,.34,-.25)
        for i in (0,4):B.dat('tr',N.trong(1.5,50,.55,int(r.integers(1e6))),t+i*p,.40)
        if k%2:cau(B,'sao',N.sao,r,g*2,'xuan',t+p,p*6.4,1,7,.32,p*1.3,.2,.3)
        B.dat('mo',N.mo_(.25,560,.4),t+6*p,.3,.3)
    return B.ra({'nen':(1.2,.08),'chuong':(3.6,.4),'tranh':(2.4,.3),'tr':(2.2,.25),'sao':(2.8,.4),'mo':(2.,.3)})
def songnuoc(d,sd):
    """sông nước: đàn bầu, sáo dài hơi, nền trôi"""
    B=Ban(d,sd);r=B.r;g=123.47;p=60/56
    for k in range(int(d/(p*8))+1):
        t=k*p*8;B.dat('nen',N.nen_day([g/2,g*.75 if k%3 else g*.6674,g],p*9.5,k,.45,950),t,.52)
        for i in (0,2,3,5,7):
            if r.random()<.8:B.dat('bau',N.bau(cao(g*2 if r.random()<.35 else g,'nam',int(r.integers(0,6))),3.4,int(r.integers(1e6)),.65,r.choice([0,0,1,-1.])),t+i*p,.40,-.25)
        if k%2==0:cau(B,'sao',N.sao,r,g*2,'nam',t+p*.5,p*7,0,7,.36,p*1.5,.22,.5)
        for i in range(8):
            if r.random()<.35:B.dat('tranh',N.tranh(cao(g*2,'nam',int(r.integers(0,6))),2.2,int(r.integers(1e6)),.38),t+i*p+p*.5,.22,.35)
    return B.ra({'nen':(1.,.05),'bau':(2.8,.35),'sao':(3.2,.48),'tranh':(2.8,.38)})
CD={'xuatquan':xuatquan,'trieunghi':trieunghi,'songnuoc':songnuoc,'thanhthoi':thanhthoi,'buon':buon,'huyenbi':huyenbi,'cangthang':cangthang,'giaodau':giaodau,'haohung':haohung,'tinh':tinh}
def soan(ten,d,seed=1):return CD[ten](float(d),seed)
def ghi(f,a):
    with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
if __name__=='__main__':ghi(sys.argv[3],soan(sys.argv[1],float(sys.argv[2]),int(sys.argv[4]) if len(sys.argv)>4 else 1))
