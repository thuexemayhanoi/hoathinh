import numpy as np
MA='TN004';TEN='văn phòng'
def tao(sr):
    n=sr*24;r=np.random.default_rng(204);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,70)**1.05*(f<5200)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.88+.12*np.sin(2*np.pi*4*t))[:,None]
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

    u=np.arange(n)/sr;a[:,0]+=.018*np.sin(2*np.pi*100*u);a[:,1]+=.018*np.sin(2*np.pi*100*u+1)
    for i in range(120):
        uu=np.arange(int(sr*.045))/sr
        them(r.random()*24,.10*r.standard_normal(len(uu))*np.exp(-uu*120),1,r.random()*1.4-.7)
    for t0 in[4.2,13.7,20.9]:them(t0,chirp(.28,1046,1568,.08),1,.4)
    for i in range(8):them(2+i*2.9,clink(720,.07,.3),1,-.5)
    return a/abs(a).max()*0.5
