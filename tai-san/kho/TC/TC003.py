import numpy as np
MA='TC003';TEN='cửa mở'
def tao(sr):
    t=np.arange(int(sr*1.4))/sr;r=np.random.default_rng(103)
    f=340+420*t+90*np.sin(2*np.pi*7*t);pha=np.cumsum(2*np.pi*f/sr)
    a=.55*np.sin(pha)*np.sin(np.pi*np.minimum(1,t/1.15))**1.5
    a+=.25*np.sin(2*pha+1.3)*np.sin(np.pi*np.minimum(1,t/1.15))
    u=t-1.18;m=u>=0;a[m]+=.7*np.sin(2*np.pi*1900*u[m])*np.exp(-u[m]*70)
    a+=.06*r.standard_normal(len(t))*np.exp(-t*3)
    a*=np.minimum(1,(t[-1]-t)/.08);return a/abs(a).max()*.8
