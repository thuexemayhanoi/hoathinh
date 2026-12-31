import numpy as np
MA='TN006';TEN='công viên'
def tao(sr):
    n=sr*24;r=np.random.default_rng(206);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,55)**0.85*(f<6000)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.6+.4*np.sin(2*np.pi*2*t+.5))[:,None]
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

    for i in range(34):
        f0=2100+r.random()*1500
        them(r.random()*24,chirp(.16+r.random()*.22,f0,f0*(1.25 if i%2 else .78),.11),1,r.random()*1.6-.8)
    for i in range(10):them(1+i*2.4,chirp(.4,1500,2100,.06),1,(-1)**i*.6)
    for i in range(16):them(i*1.5+r.random()*.5,thud(64,.07,.25),1,r.random()-.5)
    return a/abs(a).max()*0.58
