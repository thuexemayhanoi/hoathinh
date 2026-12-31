import numpy as np
MA='TR042';TEN='nồi cơm bật nút'
# Tiếng nồi cơm bật nút: tự tổng hợp bằng numpy, hạt giống cố định, dài 0.9 giây.
def tao(sr):
    t=np.arange(int(sr*.9))/sr;r=np.random.default_rng(42);a=np.zeros_like(t)
    u=t;m=u<.07
    a[m]+=np.convolve(r.standard_normal(m.sum()),np.ones(4)/4,'same')*np.exp(-u[m]*70)*.8
    u=t-.16;m=u>=0
    a[m]+=(np.sin(2*np.pi*1568*u[m])+.3*np.sin(2*np.pi*3136*u[m]))*np.exp(-u[m]*8)*.55
    u=t-.16;m=(u>=0)&(u<.05)
    a[m]+=np.sin(2*np.pi*240*u[m])*np.exp(-u[m]*60)*.5
    a*=np.minimum(1,(t[-1]-t)/.06)
    return a/abs(a).max()*.85
