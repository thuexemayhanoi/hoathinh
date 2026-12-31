import numpy as np
MA='TN008';TEN='rừng'
def tao(sr):
    n=sr*24;r=np.random.default_rng(208);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,45)**0.9*(f<5800)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.58+.42*np.sin(2*np.pi*t+2))[:,None]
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

    for i in range(40):
        f0=1900+r.random()*1700
        them(r.random()*24,chirp(.2+r.random()*.3,f0,f0*(1.35 if i%3 else .7),.10),1,r.random()*1.6-.8)
    for i in range(60):
        u=np.arange(int(sr*.12))/sr
        them(i*.4+r.random()*.15,.035*np.sin(2*np.pi*5200*u)*np.exp(-u*24),1,(-1)**i*.8)
    them(7.7,chirp(.7,700,480,.06),1,-.4);them(18.2,chirp(.6,820,560,.06),1,.5)
    return a/abs(a).max()*0.58
