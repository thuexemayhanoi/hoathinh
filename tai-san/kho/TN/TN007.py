import numpy as np
MA='TN007';TEN='võ đài'
def tao(sr):
    n=sr*24;r=np.random.default_rng(207);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,75)**0.6*(f<6600)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.72+.28*np.sin(2*np.pi*6*t))[:,None]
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

    for i in range(60):
        u=np.arange(int(sr*.3))/sr;f0=125+r.random()*85
        them(r.random()*24,(np.sin(2*np.pi*f0*u)+.5*np.sin(4*np.pi*f0*u))*np.sin(np.pi*u/.3)**2,.05,r.random()*1.6-.8)
    for i in range(16):
        them(i*1.5,thud(58,.30,.42),1,0);them(i*1.5+.75,thud(74,.18,.3),1,.3)
    for i in range(20):them(r.random()*24,clink(900+r.random()*700,.06),1,r.random()-.5)
    return a/abs(a).max()*0.66
