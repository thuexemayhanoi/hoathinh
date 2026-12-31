import numpy as np
MA='TR030';TEN='loa sơ tán'
# Tiếng loa sơ tán: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.6 giây.
def tao(sr):
    t=np.arange(int(sr*2.6))/sr;a=np.zeros_like(t)
    for k in range(3):
        u=t-k*.8;m=(u>=0)&(u<.62)
        f=660+440*np.sin(np.pi*np.minimum(u[m]/.62,1))
        ph=np.cumsum(f)/sr
        a[m]+=np.sign(np.sin(2*np.pi*ph))*.16*np.minimum(1,u[m]/.03)*np.minimum(1,(.62-u[m])/.06)
        a[m]+=np.sin(2*np.pi*ph)*.3*np.minimum(1,u[m]/.03)*np.minimum(1,(.62-u[m])/.06)
    a*=np.minimum(1,(t[-1]-t)/.08)
    return a/abs(a).max()*.85
