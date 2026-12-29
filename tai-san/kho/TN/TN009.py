import numpy as np
MA='TN009';TEN='biển'
def tao(sr):
    n=sr*24;r=np.random.default_rng(209);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,40)**0.9*(f<7000)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.35+.65*(.5-.5*np.cos(2*np.pi*3*t))**1.6)[:,None]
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

    for i in range(18):
        u=np.arange(int(sr*.5))/sr
        them(r.random()*24,.05*np.sin(2*np.pi*(1800+r.random()*900)*u)*np.exp(-u*9),1,r.random()*1.4-.7)
    them(5.2,chirp(.8,1500,1050,.05),1,.6);them(16.8,chirp(.7,1700,1200,.05),1,-.6)
    return a/abs(a).max()*0.6
