import numpy as np
MA='TR021';TEN='chớp mắt cả phố'
# Tiếng chớp mắt cả phố: tự tổng hợp bằng numpy, hạt giống cố định, dài 0.8 giây.
def tao(sr):
    t=np.arange(int(sr*.8))/sr;r=np.random.default_rng(21);a=np.zeros_like(t)
    for k in range(14):
        t0=k*.045;u=t-t0;m=(u>=0)&(u<.09)
        a[m]+=np.sin(2*np.pi*(900+140*k)*u[m])*np.exp(-u[m]*70)*.32
    a+=np.convolve(r.standard_normal(len(t)),np.ones(30)/30,'same')*np.exp(-((t-.32)**2)/.02)*.5
    a*=np.minimum(1,(t[-1]-t)/.06)
    return a/abs(a).max()*.85
