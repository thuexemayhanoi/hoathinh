import numpy as np
MA='TC024';TEN='chuông điện thoại'
def tao(sr):
    t=np.arange(int(sr*2.2))/sr;a=np.zeros_like(t)
    for t0 in[0,.8,1.6]:
        u=t-t0;m=(u>=0)&(u<.55)
        a[m]+=(np.sin(2*np.pi*1046*u[m])+.5*np.sin(2*np.pi*1568*u[m]))*(.55+.45*np.sign(np.sin(2*np.pi*19*u[m])))*np.minimum(1,u[m]/.01)
    a*=np.minimum(1,(t[-1]-t)/.08);return a/abs(a).max()*.8
