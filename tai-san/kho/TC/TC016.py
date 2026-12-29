import numpy as np
MA='TC016';TEN='nảy tưng'
def tao(sr):
    t=np.arange(int(sr*1.8))/sr;a=np.zeros_like(t)
    for i,t0 in enumerate([0,.52,.94,1.28,1.54]):
        u=t-t0;m=(u>=0)&(u<.5);g=.95**i
        f=210-260*u[m]
        a[m]+=g*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-u[m]*7)
    a*=np.minimum(1,(t[-1]-t)/.09);return a/abs(a).max()*.82
