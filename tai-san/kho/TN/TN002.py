import numpy as np
MA='TN002';TEN='phố đêm'
def tao(sr):
    n=sr*24;r=np.random.default_rng(202);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,50)**0.95*(f<4200)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.7+.3*np.sin(2*np.pi*t))[:,None]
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

    for i in range(48):
        u=np.arange(int(sr*.16))/sr
        them(i*.5+r.random()*.2,.05*np.sin(2*np.pi*4400*u)*np.exp(-u*18)*(1+np.sin(2*np.pi*60*u)),1,(-1)**i*.8)
    for i,t0 in enumerate([5.5,16.5]):
        u=np.arange(int(sr*1.6))/sr;them(t0,.08*np.sin(2*np.pi*(52+18*np.sin(2*np.pi*u/1.6))*u)*np.sin(np.pi*u/1.6),1,(-1)**i*.6)
    them(11.3,chirp(.5,900,620,.07),1,.3)
    return a/abs(a).max()*0.55
