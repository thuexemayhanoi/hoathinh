import numpy as np
MA='TC022';TEN='còi xe'
def tao(sr):
    t=np.arange(int(sr*1.2))/sr;a=np.zeros_like(t)
    for t0,d in[(0,.34),(.5,.52)]:
        u=t-t0;m=(u>=0)&(u<d);g=np.minimum(1,np.minimum(u[m]/.015,(d-u[m])/.03))
        a[m]+=g*(np.sin(2*np.pi*392*u[m])+.55*np.sin(2*np.pi*494*u[m])+.25*np.sin(2*np.pi*784*u[m]))
    a*=np.minimum(1,(t[-1]-t)/.05);return a/abs(a).max()*.82
