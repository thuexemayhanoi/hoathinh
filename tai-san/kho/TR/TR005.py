import numpy as np
MA='TR005';TEN='chuông gọi ứng viên'
# Tiếng chuông gọi ứng viên: tự tổng hợp bằng numpy, hạt giống cố định, dài 0.9 giây.
def tao(sr):
    t=np.arange(int(sr*.9))/sr;a=np.zeros_like(t)
    for t0,f in [(0,1568),(0.28,2093)]:
        u=t-t0;m=u>=0
        a[m]+=(np.sin(2*np.pi*f*u[m])+0.4*np.sin(2*np.pi*f*2.76*u[m]))*np.exp(-u[m]*9)*0.55
    a*=np.minimum(1,(t[-1]-t)/.06)
    return a/abs(a).max()*.85
