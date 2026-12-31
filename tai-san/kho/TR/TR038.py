import numpy as np
MA='TR038';TEN='tí tách thành sóng'
# Tiếng tí tách thành sóng: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.8 giây.
def tao(sr):
    t=np.arange(int(sr*2.8))/sr;r=np.random.default_rng(38);a=np.zeros_like(t)
    for k in range(40):
        t0=k*.035;u=t-t0;m=(u>=0)&(u<.05)
        a[m]+=np.sin(2*np.pi*(1500+30*k)*u[m])*np.exp(-u[m]*90)*.22
    noise=np.convolve(r.standard_normal(len(t)),np.ones(90)/90,'same')
    env=1/(1+np.exp(-(t-1.35)*5))*(.45+.55*(.5-.5*np.cos(2*np.pi*(t-1.35)/1.45)))
    a+=noise*env*1.1
    a*=np.minimum(1,(t[-1]-t)/.15)
    return a/abs(a).max()*.85
