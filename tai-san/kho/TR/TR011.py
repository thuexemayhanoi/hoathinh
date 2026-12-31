import numpy as np
MA='TR011';TEN='máy photo kẹt giấy'
# Tiếng máy photo kẹt giấy: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.2 giây.
def tao(sr):
    t=np.arange(int(sr*2.2))/sr;r=np.random.default_rng(11);a=np.zeros_like(t)
    run=(t<.85)|( (t>1.25)&(t<1.7))
    a+=np.sin(2*np.pi*118*t)*.22*run+np.sin(2*np.pi*236*t)*.1*run
    a+=np.convolve(r.standard_normal(len(t)),np.ones(40)/40,'same')*.5*run
    for t0 in (.85,1.7):
        u=t-t0;m=(u>=0)&(u<.3)
        a[m]+=np.sin(2*np.pi*880*u[m])*np.exp(-u[m]*16)*.45
    u=t-.95;m=(u>=0)&(u<.28)
    a[m]+=np.convolve(r.standard_normal(m.sum()),np.ones(6)/6,'same')*np.exp(-u[m]*9)*.6
    a*=np.minimum(1,(t[-1]-t)/.06)
    return a/abs(a).max()*.85
