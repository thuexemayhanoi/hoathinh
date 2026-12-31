import numpy as np
MA='TC033';TEN='ting đúng'
def tao(sr):
    t=np.arange(int(sr*1.1))/sr;a=np.zeros_like(t)
    for i,f in enumerate([880,1174,1568]):
        u=t-i*.13;m=u>=0;a[m]+=np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*7)+.35*np.sin(2*np.pi*2*f*u[m])*np.exp(-u[m]*11)
    a*=np.minimum(1,(t[-1]-t)/.08);return a/abs(a).max()*.82
