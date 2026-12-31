import numpy as np
MA='TR009';TEN='ting năm sao'
# Tiếng ting năm sao: tự tổng hợp bằng numpy, hạt giống cố định, dài 1.1 giây.
def tao(sr):
    t=np.arange(int(sr*1.1))/sr;a=np.zeros_like(t)
    for k,f in enumerate([1319,1568,1760,2093,2637]):
        u=t-k*.13;m=u>=0
        a[m]+=(np.sin(2*np.pi*f*u[m])+.35*np.sin(2*np.pi*f*3.01*u[m]))*np.exp(-u[m]*11)*.5
    a*=np.minimum(1,(t[-1]-t)/.07)
    return a/abs(a).max()*.85
