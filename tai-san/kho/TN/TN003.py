import numpy as np
MA='TN003';TEN='chợ'
def tao(sr):
    n=sr*24;r=np.random.default_rng(203);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,90)**0.65*(f<7000)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.8+.2*np.sin(2*np.pi*3*t))[:,None]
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

    for i in range(70):
        u=np.arange(int(sr*.34))/sr;f0=115+r.random()*95
        w=(np.sin(2*np.pi*f0*u)+.5*np.sin(4*np.pi*f0*u))*np.sin(np.pi*u/.34)**2
        them(r.random()*24,w,.055,r.random()*1.6-.8)
    for i in range(26):them(r.random()*24,clink(1500+r.random()*1800,.09),1,r.random()*1.6-.8)
    for i in range(12):them(i*2+r.random(),thud(88,.10,.2),1,r.random()-.5)
    return a/abs(a).max()*0.62
