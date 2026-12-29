import numpy as np
MA='TR037';TEN='ùng ục vạc thuốc'
# Tiếng ùng ục vạc thuốc: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.4 giây.
def tao(sr):
    t=np.arange(int(sr*2.4))/sr;r=np.random.default_rng(37);a=np.zeros_like(t)
    a+=np.convolve(r.standard_normal(len(t)),np.ones(160)/160,'same')*.8
    for k in range(26):
        t0=r.uniform(0,2.1);f=r.uniform(180,620);u=t-t0;m=(u>=0)&(u<.16)
        a[m]+=np.sin(2*np.pi*(f*u[m]+f*1.8*u[m]**2))*np.exp(-u[m]*22)*.4
    a*=np.minimum(1,t/.1)*np.minimum(1,(t[-1]-t)/.12)
    return a/abs(a).max()*.85
