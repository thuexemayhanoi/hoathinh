import numpy as np
MA='TR041';TEN='bụng réo sập khán đài'
# Tiếng bụng réo sập khán đài: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.6 giây.
def tao(sr):
    t=np.arange(int(sr*2.6))/sr;r=np.random.default_rng(41);a=np.zeros_like(t)
    for t0,f0 in [(0,95),(.45,78),(.95,64)]:
        u=t-t0;m=(u>=0)&(u<.5)
        a[m]+=np.sin(2*np.pi*(f0*u[m]+26*np.sin(2*np.pi*7*u[m])/7))*np.exp(-u[m]*4.5)*.75
    u=t-1.55;m=u>=0
    crash=np.convolve(r.standard_normal(m.sum()),np.ones(18)/18,'same')*np.exp(-u[m]*3.2)
    a[m]+=crash*.9+np.sin(2*np.pi*58*u[m])*np.exp(-u[m]*5)*.7
    a*=np.minimum(1,(t[-1]-t)/.1)
    return a/abs(a).max()*.85
