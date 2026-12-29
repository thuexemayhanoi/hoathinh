import numpy as np
MA='TN005';TEN='quán ăn'
def tao(sr):
    n=sr*24;r=np.random.default_rng(205);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,80)**0.7*(f<6800)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.78+.22*np.sin(2*np.pi*2*t+2))[:,None]
    def them(t0,w,g=1.0,pan=0.0):
        i=int(t0*sr)%n;idx=(i+np.arange(len(w)))%n
        a[idx,0]+=w*g*(1-pan*.5);a[idx,1]+=w*g*(1+pan*.5)
    def chirp(d,f0,f1,g=.25):
        u=np.arange(int(sr*d))/sr
        return g*np.sin(2*np.pi*(f0*u+(f1-f0)*u**2/(2*d)))*np.sin(np.pi*u/d)**2
    def clink(f,g=.2,d=.18):
        u=np.arange(int(sr*d))/sr;return g*(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*2.7*u))*np.exp(-u*22)
    def thud(f,g=.4,d=.3):
        u=np.arange(int(sr*d))/sr;return g*np.sin(2*np.pi*f*u)*np.exp(-u*13)

    for i in range(80):them(r.random()*24,clink(1700+r.random()*2400,.11),1,r.random()*1.6-.8)
    for i in range(30):
        u=np.arange(int(sr*.3))/sr;f0=120+r.random()*80
        them(r.random()*24,(np.sin(2*np.pi*f0*u)+.45*np.sin(4*np.pi*f0*u))*np.sin(np.pi*u/.3)**2,.045,r.random()*1.4-.7)
    for i in range(14):them(i*1.7+r.random()*.5,thud(96,.10,.2),1,r.random()-.5)
    return a/abs(a).max()*0.62
