"""TIẾNG ĐỘNG võ hiệp và âm nền, tổng hợp bằng toán. tao(ten, seed, dai) → mảng mono/stereo 48 kHz."""
import numpy as np
from nhac_cu import SR,rng,t_,loc,bang,rang,trong,chieng,chuong,mo_,trongcon
def cong(y,a,b):
    i=int(a*SR);m=max(0,min(len(b),len(y)-i));y[i:i+m]+=b[:m]
def nh(d,s):return rng(s).normal(size=int(d*SR))
def quet(d,s,f0,f1,q=1.6,mu=2.2):
    """gió rít qua lưỡi: nhiễu lọc dải trượt"""
    x=nh(d,s);n=len(x);t=np.linspace(0,1,n);K=12;y=np.zeros(n)
    for i in range(K):
        f=f0*(f1/f0)**(i/(K-1));w=np.exp(-((t-(i+.5)/K)*K/1.1)**2);y+=bang(x,f,q)*w
    return y*np.sin(np.pi*t)**mu
def vung(s,nang=0):y=quet(.30+.10*nang,s,500,2600 if not nang else 1900,1.3);y=y/np.abs(y).max();return (y+.35*loc(y,500))*(.42+.2*nang)
def vut(s):y=quet(.34,s,900,300,1.2);return y/np.abs(y).max()*.32
def gio(s):y=quet(.85,s,260,1100,1.,1.4);return y/np.abs(y).max()*.45
def thep(s,nang=0):
    r=rng(s);d=1.5;t=t_(d);f0=r.uniform(1750,2500);y=sum(a*np.sin(2*np.pi*f0*k*t+r.uniform(0,6))*np.exp(-t*g) for k,a,g in((1,1,5),(1.47,.8,6.5),(2.09,.7,9),(2.56,.5,11),(3.39,.42,15),(4.2,.3,20)));y+=nh(d,s)*np.exp(-t*120)*2.2;y+=loc(nh(d,s+1),9000,2500)*np.exp(-t*22)*.5;g=trong(.4,95,.8,s,.1);y[:len(g)]+=g*(1.2 if nang else .5);return y/np.abs(y).max()*(.62 if nang else .46)
def chem(s,nang=0):y=quet(.22,s,2600,700,1.1,1.3);y/=np.abs(y).max();d=np.zeros(int(.6*SR));d[:len(y)]+=y*.5;g=dam(s+3);d[int(.07*SR):int(.07*SR)+len(g)]+=g[:len(d)-int(.07*SR)]*.8;x=loc(nh(.18,s+5),3000,300)*np.exp(-t_(.18)*26);d[int(.06*SR):int(.06*SR)+len(x)]+=x*.5;return d*.8
def dam(s,nang=0):t=t_(.42);y=np.sin(2*np.pi*np.cumsum(95*(1+1.8*np.exp(-t*45)))/SR)*np.exp(-t*16)+loc(nh(.42,s),2200,140)*np.exp(-t*42)*.9;return np.tanh(y*1.5)*(.62+.2*nang)
def dochan(s,nang=0):t=t_(.28);y=loc(nh(.28,s),1700,200)*np.exp(-t*40)+.7*np.sin(2*np.pi*150*t)*np.exp(-t*30);return y*.42
def trungdon(s,nang=1):
    a=dam(s,1);t=t_(.9);b=np.sin(2*np.pi*np.cumsum(52*(1+1.2*np.exp(-t*14)))/SR)*np.exp(-t*6)*.8;b[:len(a)]+=a;return np.tanh(b*1.2)*.78
def khien(s):
    t=t_(1.3);r=rng(s);y=sum(np.sin(2*np.pi*f*t+4*np.exp(-t*8)*np.sin(2*np.pi*31*t))*np.exp(-t*g) for f,g in((330,4),(495,5),(742,7),(1110,10)))*.22+loc(nh(1.3,s),3000,300)*np.exp(-t*16)*.5;g=trong(.9,58,.9,s);y[:len(g)]+=g*.8;return y*.62
def phongkhi(s,nang=1):
    d=1.5;t=t_(d);y=quet(d,s,180,2400,.9,.8);y/=np.abs(y).max();b=np.sin(2*np.pi*np.cumsum(46+130*np.exp(-t*7))/SR)*np.exp(-t*3.4);l=np.sin(2*np.pi*np.cumsum(620+900*t/d)/SR+3*np.sin(2*np.pi*27*t))*np.sin(np.pi*t/d)**2*.10;return (y*.42+b*.75+l)*.72
def tukhi(s):
    d=1.7;t=t_(d);u=t/d;y=loc(nh(d,s),2200,120)*u**2*.5;l=np.sin(2*np.pi*np.cumsum(70+95*u**2)/SR)*u*.55+np.sin(2*np.pi*np.cumsum(420+620*u**2)/SR)*u**2*.16*(1+.5*np.sin(2*np.pi*11*t));e=np.minimum(1,(d-t)*7);return (y+l)*e*.55
def buoc(s,nhe=0):t=t_(.16);y=loc(nh(.16,s),900 if not nhe else 1800,90)*np.exp(-t*48)+.5*np.sin(2*np.pi*88*t)*np.exp(-t*55)*(1-nhe);return y*(.26 if not nhe else .13)
def dap(s):t=t_(.5);y=np.sin(2*np.pi*np.cumsum(62*(1+1.4*np.exp(-t*30)))/SR)*np.exp(-t*11)+loc(nh(.5,s),1300,80)*np.exp(-t*24)*.8;return np.tanh(y*1.3)*.5
def nut(s):
    d=1.1;t=t_(d);r=rng(s);y=trong(d,48,1.0,s,.2)[:len(t)]
    for i in range(26):
        a=int((r.random()**1.6*.75)*SR);k=int(.03*SR);y[a:a+k]+=loc(r.normal(size=k),6000,700)[:len(y)-a]*np.exp(-np.arange(k)/SR*150)[:len(y)-a]*r.uniform(.3,1)
    return y*.7
def bui(s):t=t_(.7);return loc(nh(.7,s),1800,250)*np.exp(-t*7)*np.minimum(1,t*40)*.18
def khoi(s):return bui(s)*1.2
def quat(s):y=np.zeros(int(.3*SR));[y.__setitem__(slice(int(a*SR),int(a*SR)+1200),y[int(a*SR):int(a*SR)+1200]+loc(nh(1200/SR,s+i),7000,1200)*np.exp(-np.arange(1200)/SR*220)*.4) for i,a in enumerate(np.linspace(0,.12,9))];return y
def vai(s):t=t_(.35);return loc(nh(.35,s),4200,700)*np.sin(np.pi*t/.35)**1.5*.10
def rut(s):
    d=.75;t=t_(d);y=quet(d,s,1800,5200,2.2,.9);y/=np.abs(y).max();r=rng(s);z=sum(np.sin(2*np.pi*f*t+r.uniform(0,6))*np.exp(-np.maximum(0,t-.32)*g)*(t>.30) for f,g in((2350,5),(3480,7),(4720,10)))*.12;return y*.24+z
def tra(s):return rut(s)[::-1]*.7
def set_(s):
    d=1.8;t=t_(d);r=rng(s);y=loc(nh(d,s),7000,60)*np.exp(-t*3.2)*(1+2*(r.random(len(t))<.0009).cumsum()%2*.3);y+=loc(nh(d,s+1),200)*np.exp(-t*1.8)*2.4;y+=nh(d,s+2)*np.exp(-t*60)*1.6;return np.tanh(y)*.62
def lua1(s):t=t_(1.1);y=loc(nh(1.1,s),1500,90)*np.sin(np.pi*np.minimum(1,t/1.1))**.7*np.exp(-t*1.8);return y*.6
def nuoc1(s):
    d=.9;t=t_(d);y=loc(nh(d,s),5200,500)*np.exp(-t*7)*.5;r=rng(s)
    for i in range(14):
        a=int(r.random()*.5*SR);k=int(.05*SR);f=r.uniform(500,1700);q=np.arange(k)/SR;y[a:a+k]+=(np.sin(2*np.pi*(f*q+f*4*q*q))*np.exp(-q*60)*.25)[:len(y)-a]
    return y*.6
def bang1(s):
    d=1.1;t=t_(d);r=rng(s);y=np.zeros(len(t))
    for i in range(18):
        a=int(r.random()**1.5*.6*SR);k=int(.25*SR);q=np.arange(k)/SR;y[a:a+k]+=(np.sin(2*np.pi*r.uniform(2200,6200)*q)*np.exp(-q*r.uniform(16,40))*r.uniform(.05,.2))[:len(y)-a]
    return y+loc(nh(d,s),8000,2500)*np.exp(-t*20)*.3
def chuongk(s):y=chuong(4.5,164,1.4);return y*.9
def ngua(s):
    y=np.zeros(int(.5*SR))
    for i,a in enumerate((0,.10,.2,.36)):b=buoc(s+i);cong(y,a,b*1.5)
    return y
def tim(s):
    y=np.zeros(int(.7*SR))
    for a,l in((0,1),(.22,.7)):b=trong(.4,48,l,s,.02);cong(y,a,b)
    return y*.6
def go(s):
    y=np.zeros(int(.8*SR))
    for i in range(3):b=mo_(.2,300+20*i,1.1);cong(y,i*.2,b)
    return y*.7
def hong(s):
    d=1.7;t=t_(d);f=130+40*np.sin(np.pi*t/d);x=rang(f);x+=.4*nh(d,s);y=bang(x,620,2)+.8*bang(x,1150,3)+.4*bang(x,2600,3);return np.tanh(y*2)*np.sin(np.pi*t/d)**.6*.55
def rot(s):
    d=1.;t=t_(d);y=loc(nh(d,s),3000,600)*.12*np.sin(np.pi*t/d);r=rng(s)
    for i in range(22):
        a=int(r.random()*.85*SR);k=int(.04*SR);f=r.uniform(700,1900)*(1+.4*a/SR);q=np.arange(k)/SR;y[a:a+k]+=(np.sin(2*np.pi*(f*q+f*5*q*q))*np.exp(-q*70)*.14)[:len(y)-a]
    return y
def vo_go(s):t=t_(.7);r=rng(s);y=trong(.7,110,.7,s,.8)[:len(t)];y+=sum(bang(nh(.7,s+i),r.uniform(500,2200),4)*np.exp(-t*r.uniform(14,30)) for i in range(4))*.9;return np.tanh(y)*.55
# —— chiến trận cổ sử ——
def kecung(s):
    d=.55;t=t_(d);y=np.zeros(len(t));r=rng(s)
    for i in range(15):
        a=int((.03+.47*i/15+.01*r.random())*SR);k=int(.02*SR);q=np.arange(k)/SR;y[a:a+k]+=(bang(nh(.02,s+i),420+45*i,6)*np.exp(-q*130))[:len(y)-a]
    return y*1.5
def ten_(s):
    t=t_(.75);f=128*(1+.25*np.exp(-t*30));y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*17)*.6+np.sin(4*np.pi*np.cumsum(f)/SR)*np.exp(-t*24)*.25+loc(nh(.75,s),3200,300)*np.exp(-t*70)*.9;w=quet(.5,s+5,2600,1100,1.5,1.4);cong(y,.05,w/np.abs(w).max()*.34);return y*.8
def tencam(s):t=t_(.5);return (loc(nh(.5,s),1500,180)*np.exp(-t*60)*1.2+np.sin(2*np.pi*190*t)*np.exp(-t*34)*.5+np.sin(2*np.pi*31*t)*np.sin(2*np.pi*420*t)*np.exp(-t*10)*.16)*.8
def muaten(s):
    y=np.zeros(int(2.6*SR));r=rng(s)
    for i in range(26):cong(y,r.random()*.55,ten_(s+i)*r.uniform(.12,.3))
    for i in range(34):cong(y,.75+r.random()*1.3,tencam(s+50+i)*r.uniform(.15,.4))
    return np.tanh(y)*.8
def tuva(s,d=2.6):
    t=t_(d);r=rng(s);f=146*(1-.16*np.exp(-t*9))*(1+.006*np.sin(2*np.pi*5.2*t)*np.minimum(1,t));x=rang(f);e=np.minimum(1,t*7)*np.minimum(1,(d-t)*3.2);y=bang(x,300,1.3)+.7*bang(x,620,1.6)+.32*bang(x,1150,2);return (y+loc(nh(d,s),900,120)*.05)*e*.55
def hi_ngua(s):
    d=1.5;t=t_(d);u=t/d;f=(900-520*u+150*np.sin(2*np.pi*1.2*u))*(1+.10*np.sin(2*np.pi*(15-5*u)*t));x=rang(f);y=bang(x,1250,1.4)+.6*bang(x,2350,2)+.25*loc(nh(d,s),3500,900);return y*np.sin(np.pi*u)**.6*(.75+.25*np.sin(2*np.pi*13*t))*.5
def voirong(s):
    d=2.2;t=t_(d);u=t/d;f=(330+190*np.sin(np.pi*np.minimum(1,u*1.3))**1.2)*(1+.012*np.sin(2*np.pi*23*t));x=rang(f);y=bang(x,780,1.1)+.9*bang(x,1500,1.5)+.5*bang(x,2600,2);y=y*(1+.22*loc(nh(d,s),90,20)/.1*.2);return np.tanh(y*1.1)*np.minimum(1,t*10)*np.minimum(1,(d-t)*3)*.5
def chosua(s):
    y=np.zeros(int(1.1*SR));r=rng(s)
    for a in(0,.34,.62):
        t=t_(.17);f=(430+r.uniform(-60,80))*(1+.6*np.sin(np.pi*t/.17));x=rang(f);b=(bang(x,820,1.6)+.7*bang(x,1600,2)+.3*loc(nh(.17,s+int(a*100)),2600,500))*np.sin(np.pi*t/.17)**.7;cong(y,a,b*.8)
    return y*.7
def hogam(s):
    d=2.0;t=t_(d);u=t/d;f=(74+34*np.sin(np.pi*u))*(1+.05*np.sin(2*np.pi*29*t));x=rang(f)+.55*loc(nh(d,s),1400,80);y=bang(x,260,1.1)+.8*bang(x,560,1.4)+.35*bang(x,1250,2);return np.tanh(y*1.6)*np.sin(np.pi*u)**.55*.6
def phao_(s):
    d=2.6;t=t_(d);y=np.sin(2*np.pi*np.cumsum(38+90*np.exp(-t*16))/SR)*np.exp(-t*4.2)*1.1+loc(nh(d,s),2600,60)*np.exp(-t*13)*1.3+loc(nh(d,s+1),420,40)*np.exp(-t*2.1)*.55;return np.tanh(y*1.3)*.85
def duc_(s):t=t_(.35);return (sum(np.sin(2*np.pi*f*t)*np.exp(-t*g)*a for f,g,a in((410,42,.5),(960,55,.35),(1720,75,.22)))+loc(nh(.35,s),2600,400)*np.exp(-t*110)*.9)*.7
def dong_(s):t=t_(.6);return np.tanh(np.sin(2*np.pi*np.cumsum(118*(1+.5*np.exp(-t*40)))/SR)*np.exp(-t*15)*.9+np.sin(2*np.pi*372*t)*np.exp(-t*30)*.35+loc(nh(.6,s),1900,200)*np.exp(-t*70)*.9)*.75
def coong_(s):t=t_(.5);return (loc(nh(.5,s),2200,250)*np.exp(-t*75)*1.1+np.sin(2*np.pi*265*t)*np.exp(-t*24)*.45+np.sin(2*np.pi*590*t)*np.exp(-t*34)*.25)*.7
def hoquan(s,d=1.7):
    t=t_(d);r=rng(s);y=np.zeros(len(t))
    for i in range(16):
        f0=r.uniform(105,205)*(1+.10*np.sin(np.pi*t/d)+.008*np.sin(2*np.pi*r.uniform(4,6.5)*t+i));x=rang(f0);a=np.clip((t-r.uniform(0,.12))*9,0,1)*np.clip((d-t-r.uniform(0,.25))*4,0,1);y+=(bang(x,640*r.uniform(.92,1.08),2)+.7*bang(x,1080*r.uniform(.94,1.06),3)+.25*bang(x,2500,3))*a*r.uniform(.5,1)
    return np.tanh(y*.16)*.8
def phatco(s):
    y=np.zeros(int(.9*SR))
    for i,a in enumerate((0,.22,.43,.60)):t=t_(.2);cong(y,a,loc(nh(.2,s+i),1500,120)*np.sin(np.pi*t/.2)**.8*np.exp(-t*9)*.6)
    return y*.55
def dut_(s):t=t_(.4);return (loc(nh(.4,s),5200,600)*np.exp(-t*60)+bang(nh(.4,s+2),900,3)*np.exp(-t*30)*.8)*.6
def chuongtay(s):t=t_(1.1);return sum(np.sin(2*np.pi*f*t+a)*np.exp(-t*g)*a for f,g,a in((1480,4.5,.22),(2210,6,.15),(3350,9,.09),(4620,13,.05)))*(1+.3*np.sin(2*np.pi*9*t)*np.exp(-t*3))*.8
def chim_(s):
    d=3.4;t=t_(d);r=rng(s);y=loc(nh(d,s),700,50)*np.sin(np.pi*t/d)**.7*.5
    for i in range(60):
        a=int(r.random()*.92*d*SR);k=int(r.uniform(.05,.13)*SR);f=r.uniform(130,620);q=np.arange(k)/SR;y[a:a+k]+=(np.sin(2*np.pi*(f*q+f*2.4*q*q))*np.sin(np.pi*q/q[-1])*r.uniform(.1,.34))[:len(y)-a]
    return np.tanh(y*1.2)*.7
def phun_(s):t=t_(1.5);return loc(nh(1.5,s),3400,350)*np.minimum(1,t*30)*np.exp(-t*1.4)*.42
def xichsat(s):
    y=np.zeros(int(.8*SR));r=rng(s)
    for i in range(9):t=t_(.18);cong(y,r.random()*.55,sum(np.sin(2*np.pi*f*t)*np.exp(-t*r.uniform(20,45)) for f in r.uniform(1400,5200,4))*.08)
    return y
# tiếng của bàn tay: cầm lên, đặt xuống theo chất liệu; sột soạt ống tay; vỗ vai
def tay_(s,chat,dat=0):
    r=rng(s+71);d={'su':.34,'kim':.75,'go':.30}[chat];t=t_(d);y=np.zeros(len(t));i=np.minimum(1,t*900)
    if dat:y+=loc(nh(d,s),900,120)*np.exp(-t*55)*1.0+np.sin(2*np.pi*r.uniform(165,205)*t)*np.exp(-t*38)*.42   # mặt gỗ nhận món đồ
    else:y+=loc(nh(d,s),1500,260)*np.exp(-t*70)*.35                                                            # ngón tay chạm
    if chat=='su':
        for f,a in((2240,.20),(3610,.13),(5150,.06)):y+=np.sin(2*np.pi*f*r.uniform(.97,1.03)*t)*np.exp(-t*r.uniform(38,60))*a*(1. if dat else .8)
    elif chat=='kim':
        for f,a in((1380,.11),(2270,.10),(3540,.07),(4890,.035)):y+=np.sin(2*np.pi*f*r.uniform(.98,1.02)*t)*np.exp(-t*r.uniform(8,15))*a*(1.1 if dat else .55)
        if not dat:y+=loc(nh(d,s+5),5200,1900)*np.exp(-((t-.09)/.05)**2)*.20                                   # lưỡi lướt khỏi mặt bàn
    else:y+=np.sin(2*np.pi*r.uniform(390,450)*t)*np.exp(-t*44)*.30
    return y*i*.62
def aovai_(s):t=t_(.42);return loc(nh(.42,s),4200,700)*(np.exp(-((t-.11)/.055)**2)+.6*np.exp(-((t-.27)/.06)**2))*.34
def vovai_(s):t=t_(.30);return (loc(nh(.30,s),420,70)*np.exp(-t*42)*1.0+loc(nh(.30,s+3),3000,600)*np.exp(-t*30)*.20)*np.minimum(1,t*400)*.8
# bảng: khóa sự kiện → hàm; None = không có tiếng
BANG={'vung':lambda s,n:vung(s,n),'vut':lambda s,n:vut(s),'ne':lambda s,n:vut(s)*.7,'gio':lambda s,n:gio(s),'thep':thep,'keng':thep,'chem':chem,'dam':dam,'dochan':dochan,'trungdon':trungdon,'khien':lambda s,n:khien(s),'phongkhi':phongkhi,'tukhi':lambda s,n:tukhi(s),'buoc':lambda s,n:buoc(s),'buocnhe':lambda s,n:buoc(s,1),'truot':lambda s,n:bui(s)*1.3,'dap':lambda s,n:dap(s),'nut':lambda s,n:nut(s),'bui':lambda s,n:bui(s),'khoi':lambda s,n:khoi(s),'quat':lambda s,n:quat(s),'rut':lambda s,n:rut(s),'tra':lambda s,n:tra(s),'set':lambda s,n:set_(s),'lua':lambda s,n:lua1(s),'nuoc':lambda s,n:nuoc1(s),'bang':lambda s,n:bang1(s),'chuong_':lambda s,n:chuongk(s),'chieng':lambda s,n:chieng(5,100,1.2,s),'trong':lambda s,n:trong(1.3,56,1.1,s),'ngua':lambda s,n:ngua(s),'tim':lambda s,n:tim(s),'go':lambda s,n:go(s),'hong':lambda s,n:hong(s),'rot':lambda s,n:rot(s),'cua':lambda s,n:vo_go(s)*.6,'vogo':lambda s,n:vo_go(s),'vo':lambda s,n:vo_go(s)*.8,'giay':lambda s,n:vai(s)*1.6,'nem':lambda s,n:vut(s),'khi':lambda s,n:phongkhi(s)*.45,'chuong':lambda s,n:phongkhi(s)*.55,'nam':lambda s,n:vai(s),'ma':lambda s,n:thep(s)*.35,'cach':lambda s,n:mo_(.2,900,.5),'tu':lambda s,n:vung(s)*.8,'vo_ngua':lambda s,n:ngua(s),'kecung':lambda s,n:kecung(s),'ten':lambda s,n:ten_(s),'tencam':lambda s,n:tencam(s),'muaten':lambda s,n:muaten(s),'tuva':lambda s,n:tuva(s),'hingua':lambda s,n:hi_ngua(s),'voirong':lambda s,n:voirong(s),'chosua':lambda s,n:chosua(s),'hogam':lambda s,n:hogam(s),'phao':lambda s,n:phao_(s),'duc':lambda s,n:duc_(s),'dong':lambda s,n:dong_(s),'coong':lambda s,n:coong_(s),'ho':lambda s,n:hoquan(s),'co':lambda s,n:phatco(s),'dut':lambda s,n:dut_(s),'chuongtay':lambda s,n:chuongtay(s),'chim':lambda s,n:chim_(s),'phunnuoc':lambda s,n:phun_(s),'xich':lambda s,n:xichsat(s),**{a+c:(lambda s,n,c=c,d=d:tay_(s,c,d)) for a,d in(('nhat',0),('dat',1)) for c in('su','kim','go')},'aovai':lambda s,n:aovai_(s),'vovai':lambda s,n:vovai_(s)}
VFX_RIENG={'VC112':'tencam','VC113':'tencam','VC114':'muaten','VC115':'muaten','VC116':'ten','VC117':'coong','VC118':'phao','VC119':'lua','VC120':'xich','VC121':'nuoc','MT051':'vo_ngua','MT056':'vogo','MT057':'nuoc','MT058':'chim','MT060':'phunnuoc','MT061':'vogo','MT063':'nuoc'}
KX={'set':'set','lửa':'lua'}
def vfx(ma,nhom,s):
    n=nhom or ''
    if ma in VFX_RIENG:return tao(VFX_RIENG[ma],s)
    if 'lôi' in n:return set_(s)
    if 'hỏa' in n:return lua1(s)+0
    if 'thủy' in n:return nuoc1(s)*1.2
    if 'băng' in n:return bang1(s)
    if 'va chạm' in n:return trungdon(s)*.7
    if 'âm công' in n:return hong(s)
    if 'độc' in n:return bui(s)*2
    if 'nội công' in n or 'trận' in n:return tukhi(s)
    if ma.startswith('MT'):return None
    return phongkhi(s)*.8
def tao(k,s=1,nang=0):
    f=BANG.get(k);return None if f is None else np.nan_to_num(np.asarray(f(s,1 if nang else 0),float))
# —— âm nền dài ——
def tron(x,d):
    """nối đầu đuôi êm cho đủ độ dài"""
    n=int(d*SR);
    while len(x)<n+SR:
        k=SR;a=np.linspace(0,1,k)[:,None];x=np.concatenate([x[:-k],x[-k:]*(1-a)+x[:k]*a,x[k:]])
    return x[:n]
def st(f,s):return np.stack([f(s),f(s+91)],1)
def ngio(d,s=1):
    def f(q):x=loc(nh(16,q),900,70);t=t_(16);lf=np.interp(t,np.arange(0,17),rng(q).uniform(.25,1,17));return bang(x,420,1.)*lf+x*lf*.35
    return tron(st(f,s),d)*.30
def nmua(d,s=1):
    def f(q):x=loc(nh(12,q),8500,900)*.20;y=(rng(q).random(len(x))<.0011)*rng(q+1).normal(size=len(x));return x+loc(y,5200,600)*3.2
    return tron(st(f,s),d)*.42
def nsuoi(d,s=1):
    def f(q):
        x=loc(nh(12,q),2600,350)*.16;r=rng(q)
        for i in range(420):
            a=int(r.random()*11.8*SR);k=int(.05*SR);g=r.uniform(420,1500);u=np.arange(k)/SR;x[a:a+k]+=np.sin(2*np.pi*(g*u+g*3*u*u))*np.exp(-u*55)*r.uniform(.01,.05)
        return x
    return tron(st(f,s),d)*.62
def nthac(d,s=1):return tron(st(lambda q:loc(nh(12,q),3200,90)*.4+loc(nh(12,q+3),300)*.5,s),d)*.40
def nde(d,s=1):
    def f(q):
        t=t_(12);r=rng(q);y=np.zeros(len(t))
        for i in range(5):g=r.uniform(3600,5200);p=r.uniform(.5,1.1);y+=np.sin(2*np.pi*g*t)*(1+.3*np.sin(2*np.pi*r.uniform(24,34)*t))*np.clip(np.sin(2*np.pi*t/p+r.uniform(0,6))*5,0,1)**2*r.uniform(.02,.07)
        return loc(y,7000)+loc(nh(12,q),500,60)*.05
    return tron(st(f,s),d)*.42
def nchim(d,s=1):
    def f(q):
        x=loc(nh(16,q),1200,150)*.03;r=rng(q)
        for i in range(26):
            a=r.random()*15;g=r.uniform(2300,4600);k=int(r.uniform(.06,.16)*SR);u=np.arange(k)/SR
            for j in range(r.integers(1,5)):
                b=int((a+j*.17)*SR);y=np.sin(2*np.pi*(g*u+r.uniform(-9000,9000)*u*u))*np.sin(np.pi*u/u[-1])**2*r.uniform(.02,.08);x[b:b+k]+=y[:max(0,len(x)-b)]
        return x
    return tron(st(f,s),d)*.6
def nlua(d,s=1):
    def f(q):x=loc(nh(10,q),400,60)*.22;y=(rng(q).random(len(x))<.00006)*rng(q+1).normal(size=len(x));return x+loc(y,3200,500)*5
    return tron(st(f,s),d)*.4
def ndong(d,s=1):
    def f(q):
        r=rng(q);n=12*SR;x=np.zeros(n)
        for i in range(70):
            a=int(r.random()*11*SR);k=int(r.uniform(.12,.5)*SR);u=np.arange(k)/SR;g=r.uniform(110,260);z=rang(g*(1+.05*np.sin(5*u)));z=bang(z,r.uniform(450,900),2)+.6*bang(z,r.uniform(1200,2200),3);m=min(k,n-a);x[a:a+m]+=(z*np.sin(np.pi*u/u[-1]))[:m]*r.uniform(.05,.16)
        return loc(x,2400,160)+loc(nh(12,q),900,120)*.04
    return tron(st(f,s),d)*.55
def nsong(d,s=1):
    def f(q):x=loc(nh(18,q),1700,70);t=t_(18);return x*(.18+.5*np.clip(np.sin(2*np.pi*t/6+1),0,1)**2)
    return tron(st(f,s),d)*.40
def ntran(d,s=1):
    def f(q):
        y=loc(nh(14,q),900,120)*.10;r=rng(q)
        for i in range(16):cong(y,r.random()*12.5,hoquan(q+i,1.5)*r.uniform(.10,.24))
        for i in range(40):cong(y,r.random()*13.3,thep(q+i,0)*r.uniform(.02,.06))
        for i in range(10):cong(y,r.random()*13,trong(1.1,56,1.,q+i)*r.uniform(.10,.22))
        return y
    return tron(st(f,s),d)*.8
def nduoinuoc(d,s=1):
    def f(q):
        y=loc(nh(14,q),330,35)*.5;r=rng(q)
        for i in range(70):
            a=int(r.random()*13.5*SR);k=int(r.uniform(.04,.10)*SR);g=r.uniform(260,900);w=np.arange(k)/SR;y[a:a+k]+=(np.sin(2*np.pi*(g*w+g*3*w*w))*np.sin(np.pi*w/w[-1])*r.uniform(.03,.12))[:len(y)-a]
        return y
    return tron(st(f,s),d)*.7
def nvongua(d,s=1):
    def f(q):
        y=loc(nh(10,q),240,45)*.16;r=rng(q)
        for i in range(190):cong(y,r.random()*9.7,buoc(q+i%23)*r.uniform(.25,.9))
        return y
    return tron(st(f,s),d)*.7
def ntrai(d,s=1):
    def f(q):
        y=nlua(14,q)[:int(14*SR),0]*.5;r=rng(q)
        for i in range(5):cong(y,r.random()*12,(chosua if i==0 else xichsat)(q+i)*r.uniform(.05,.14))
        for i in range(3):cong(y,r.random()*12,hoquan(q+40+i,1.1)*.04)
        return y
    return tron(st(f,s),d)*.8
def nphong(d,s=1):return tron(st(lambda q:loc(nh(10,q),260,50)*.18,s),d)*.5
NEN={'gio':ngio,'mua':nmua,'suoi':nsuoi,'thac':nthac,'de':nde,'chim':nchim,'lua':nlua,'dong':ndong,'song':nsong,'phong':nphong,'tran':ntran,'duoinuoc':nduoinuoc,'vongua':nvongua,'trai':ntrai}
# —— mức nền: tiếng gió, suối, mưa đều là tạp âm, to quá thì cả phim nghe rè như đài lệch sóng ——
LOI_CHUAN=-19.6 # mức lời trong bản trộn, cùng thước mucnghe
DUOI={'mua':21,'thac':21,'tran':21,'vongua':22} # nền nào là nhân vật chính của cảnh thì được to hơn
def mucnghe(x):return float(20*np.log10(np.sqrt(np.mean(loc(x,6000,300)**2))+1e-9))
def nen(k,d,s=1):x=NEN[k](d,s);return x*min(1,10**((LOI_CHUAN-DUOI.get(k,25)-mucnghe(x[:,0]))/20))
