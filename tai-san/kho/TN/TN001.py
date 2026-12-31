import numpy as np
MA='TN001';TEN='phố ngày'
def tao(sr):
    n=sr*24;r=np.random.default_rng(201);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,60)**0.75*(f<6500)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.62+.38*np.sin(2*np.pi*2*t+1))[:,None]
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

    for i in range(10):them(1.2+i*2.3,chirp(.22,2400,3400,.10),1,(-1)**i*.5)
    for i,t0 in enumerate([3.1,9.4,15.8,21.2]):
        u=np.arange(int(sr*.4))/sr;them(t0,.16*(np.sin(2*np.pi*392*u)+.5*np.sin(2*np.pi*494*u))*np.sin(np.pi*u/.4),1,(-1)**i*.7)
    for i in range(24):them(i*1.0+r.random()*.4,thud(72,.14,.22),1,r.random()*1.4-.7)
    return a/abs(a).max()*0.62
