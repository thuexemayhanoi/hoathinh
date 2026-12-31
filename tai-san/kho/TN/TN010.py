import numpy as np
MA='TN010';TEN='hang'
def tao(sr):
    n=sr*24;r=np.random.default_rng(210);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,35)**1.2*(f<3600)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.82+.18*np.sin(2*np.pi*t))[:,None]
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

    for i in range(22):
        t0=r.random()*24
        them(t0,chirp(.14,1500,420,.20),1,r.random()*1.2-.6)
        them(t0+.34,chirp(.12,1350,380,.11),1,r.random()*1.2-.6)
        them(t0+.62,chirp(.1,1200,350,.06),1,0)
    u=np.arange(n)/sr;a+=.012*np.sin(2*np.pi*58*u)[:,None]
    return a/abs(a).max()*0.52
