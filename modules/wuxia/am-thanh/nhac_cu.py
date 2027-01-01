"""NHẠC CỤ tổng hợp bằng toán (không mẫu thu, không bản quyền ai): tranh, tỳ bà, sáo, nhị, bầu, trống, chiêng, chuông, mõ, dây nền."""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt
SR=48000
def rng(s):return np.random.default_rng(int(s)&0xffffffff)
def t_(d):return np.arange(int(d*SR))/SR
def loc(x,thap=None,cao=None,bac=2):
    if thap:x=sosfilt(butter(bac,min(thap,SR*.45),'low',fs=SR,output='sos'),x,axis=0)
    if cao:x=sosfilt(butter(bac,cao,'high',fs=SR,output='sos'),x,axis=0)
    return x
def bang(x,f,q=3.):
    w=f/q;return sosfilt(butter(2,[max(20,f-w/2),min(SR*.45,f+w/2)],'band',fs=SR,output='sos'),x,axis=0)
def rang(f,pha=0.):
    """sóng răng cưa sạch (PolyBLEP). f: mảng tần số từng mẫu. Răng cưa thô (lấy phần lẻ của pha) sinh âm giả lệch tông ở 2–8 kHz, nghe rè"""
    d=np.asarray(f,float)/SR;p=(np.cumsum(d)+pha)%1;y=2*p-1;a=p<d;u=p[a]/d[a];y[a]-=2*u-u*u-1;b=p>1-d;u=(p[b]-1)/d[b];y[b]-=u*u+2*u+1;return y
def day(f,d,s=1,sang=.5,tat=.996,go=.13,luyen=None):
    """dây gảy Karplus–Strong có luyến (độ cao đổi theo thời gian)"""
    n=int(d*SR);N=SR/f;M=int(N);r=rng(s);k=r.uniform(-1,1,M+2);k=lfilter([sang,1-sang],[1],k);p=max(1,int(M*go));k[p:]-=k[:-p]*.9;x=np.zeros(n);x[:len(k)]=k[:n]
    fr=N-M;a=(1-fr)/(1+fr)  # trễ phân số
    b=np.zeros(M+3);b[M]=tat*.5;b[M+1]=tat*.5;den=np.zeros(M+2);den[0]=1;den[M]=-tat*.5;den[M+1]-=tat*.5
    y=lfilter([1],den,x);y=lfilter([a,1],[1,a],y)
    if luyen is not None:
        t=np.arange(n)/SR;c=2**(luyen(t)/12);ph=np.cumsum(c);y=np.interp(ph,np.arange(n),y,right=0)
    return y*np.minimum(1,(n-np.arange(n))/(.05*SR))
def tranh(f,d=2.4,s=1,luc=1.,luyen=None):
    y=day(f,d,s,.42+.3*luc,.9972,.11,luyen);y=y+.35*bang(y,min(3200,f*5),2);y=loc(y,7800,90);return y/ (np.abs(y).max()+1e-9)*.8*luc
def tyba(f,d=1.1,s=1,luc=1.):
    y=day(f,d,s,.7,.988,.09);y=loc(y+.4*bang(y,1900,2),9000,120);return y/(np.abs(y).max()+1e-9)*.8*luc
def bau(f,d=2.8,s=1,luc=1.,uon=0.):
    lu=lambda t:uon*(1-np.exp(-t*3))+.28*np.sin(2*np.pi*5.2*t)*np.clip((t-.35)*2,0,1)*np.exp(-t*.6);y=day(f,d,s,.22,.9985,.5,lu);t=t_(d)[:len(y)];y=loc(y,3600,80);return y/(np.abs(y).max()+1e-9)*.8*luc
def bao(n,vao,ra):
    e=np.ones(n);a=min(n,int(vao*SR));b=min(n,int(ra*SR));e[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2;e[n-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2;return e
def rung(t,f=5.2,s=.16,tre=.25):return s*np.sin(2*np.pi*f*t+np.sin(t*1.3))*np.clip((t-tre)*2.2,0,1)
def sao(f,d,s=1,luc=.7,tu=None):
    t=t_(d);n=len(t);c=rung(t,5.0,.14)+(0 if tu is None else 12*np.log2(tu/f)*np.exp(-t*22));ph=2*np.pi*np.cumsum(f*2**(c/12))/SR;hoi=rng(s).normal(size=n);hoi=bang(hoi,min(6000,f*2.2),1.4)
    y=np.sin(ph)+.32*np.sin(2*ph+.4)+.12*np.sin(3*ph)+.05*np.sin(4*ph)+.30*hoi*(.5+.8*np.exp(-t*14));tr=1+.10*np.sin(2*np.pi*5.0*t)*np.clip(t-.3,0,1);return y*tr*bao(n,.045,.10)*.42*luc
def nhi(f,d,s=1,luc=.7,tu=None):
    t=t_(d);n=len(t);c=rung(t,5.8,.26,.16)+(0 if tu is None else 12*np.log2(tu/f)*np.exp(-t*16));y=rang(f*2**(c/12));y=y+.05*rng(s).normal(size=n);y=loc(y,4200,200);y=y*.45+.9*bang(y,1050,2.2)+.55*bang(y,2500,3);return y*bao(n,.07,.09)*.36*luc
def trong(d=1.2,f=62,luc=1.,s=1,cung=.35):
    t=t_(d);ph=2*np.pi*np.cumsum(f*(1+1.6*np.exp(-t*34)))/SR;y=np.sin(ph)*np.exp(-t*5.2)+.4*np.sin(ph*1.59)*np.exp(-t*9);g=loc(rng(s).normal(size=len(t)),2600,160)*np.exp(-t*60)*cung;return np.tanh((y+g)*1.6)*.7*luc
def trongcon(d=.35,luc=1.,s=1,f=210):
    t=t_(d);y=np.sin(2*np.pi*np.cumsum(f*(1+.5*np.exp(-t*60)))/SR)*np.exp(-t*20)+loc(rng(s).normal(size=len(t)),5200,500)*np.exp(-t*46)*.5;return y*.55*luc
def mo_(d=.25,f=780,luc=1.):
    t=t_(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*38)+.4*np.sin(2*np.pi*f*2.41*t)*np.exp(-t*60))*.5*luc
def chieng(d=5.,f=108,luc=1.,s=1):
    t=t_(d);r=rng(s);y=sum(a*np.sin(2*np.pi*f*k*t*(1+.0007*np.sin(3*t))+r.uniform(0,6))*np.exp(-t*g) for k,a,g in((1,.9,.55),(1.51,.5,.8),(2.02,.55,1.),(2.76,.4,1.3),(3.57,.32,1.7),(4.9,.26,2.2),(6.3,.18,2.9)));y+=loc(r.normal(size=len(t)),6500,1200)*np.exp(-t*4.5)*np.minimum(1,t*24)*.22;return y*.30*luc*np.minimum(1,t*180)
def chuong(d=6.,f=196,luc=1.):
    t=t_(d);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*g) for k,a,g in((.5,.5,.35),(1,1,.5),(1.19,.55,.8),(1.5,.4,.9),(2,.5,1.2),(2.74,.3,1.8),(4.07,.2,2.8)))*.22*luc*np.minimum(1,t*400)
def nen_day(fs,d,s=1,luc=.5,toi=1400):
    """đệm trầm: nốt thấp nhất giữ dưới, nốt còn lại của hợp âm đưa lên hai quãng tám. Đừng dùng răng cưa hay xếp nốt sát nhau dưới 200 Hz: chúng rung vào nhau 20–90 lần mỗi giây, cả phim nghe rè rè như máy nổ"""
    t=t_(d);y=np.zeros(len(t));r=rng(s);f0=min(fs)
    for f in fs:
        for k,a in(((1,1.),(2,.6),(4,.15)) if f==f0 else ((4,.35),(8,.12))):
            if f*k<toi:
                for c,b in((0,1.),(4,.18),(-5,.14)):y+=a*b*np.sin(2*np.pi*f*k*2**(c/1200)*t+r.uniform(0,6.28))
    return y/len(fs)*.36*bao(len(t),d*.11,d*.11)*(1+.12*np.sin(2*np.pi*.13*t+r.uniform(0,6)))*luc
def vang(x,d=1.8,luong=.25,s=5,toi=4200):
    """phòng vang: chập với đuôi nhiễu tắt dần, hai tai lệch nhau"""
    x=x if x.ndim==2 else np.stack([x,x],1);n=int(d*SR);t=np.arange(n)/SR;o=[]
    for c in(0,1):
        h=rng(s+c).normal(size=n)*np.exp(-t*6.9/d);h=loc(h,toi,180);h[:int(.012*SR)]=0;h/=np.sqrt((h**2).sum());N=1<<int(np.ceil(np.log2(len(x)+n)));o.append(np.fft.irfft(np.fft.rfft(x[:,c],N)*np.fft.rfft(h,N),N)[:len(x)+n])
    u=np.stack(o,1);u[:len(x)]*=1;r=np.zeros_like(u);r[:len(x)]=x;return r+u*luong
