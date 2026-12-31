import numpy as np
MA='TC023';TEN='chuông cửa'
def tao(sr):
    t=np.arange(int(sr*1.7))/sr;a=np.zeros_like(t)
    for t0,f in[(0,784),(.42,587)]:
        u=t-t0;m=u>=0
        a[m]+=np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*3.4)+.4*np.sin(2*np.pi*2*f*u[m])*np.exp(-u[m]*6)
    a*=np.minimum(1,(t[-1]-t)/.1);return a/abs(a).max()*.82
