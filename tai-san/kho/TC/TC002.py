import numpy as np
MA='TC002';TEN='chạy'
def tao(sr):
    t=np.arange(int(sr*1.5))/sr;a=np.zeros_like(t);r=np.random.default_rng(102)
    for i in range(9):
        u=t-i*.16;m=u>=0
        a[m]+=np.sin(2*np.pi*(92 if i%2 else 80)*u[m])*np.exp(-u[m]*30)
        a[m]+=.45*np.convolve(r.standard_normal(m.sum()),np.ones(14)/14,'same')*np.exp(-u[m]*80)
    a+=.12*np.convolve(r.standard_normal(len(t)),np.ones(90)/90,'same')*(.5+.5*np.sin(2*np.pi*3.1*t))
    a*=np.minimum(1,(t[-1]-t)/.06);return a/abs(a).max()*.85
