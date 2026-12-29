import numpy as np
MA='TC001';TEN='bước chân'
def tao(sr):
    t=np.arange(int(sr*1.6))/sr;a=np.zeros_like(t);r=np.random.default_rng(101)
    for i,t0 in enumerate([0,.42,.84,1.26]):
        u=t-t0;m=u>=0;f=78 if i%2 else 66
        a[m]+=np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*24)
        a[m]+=.5*np.convolve(r.standard_normal(m.sum()),np.ones(24)/24,'same')*np.exp(-u[m]*55)
    a*=np.minimum(1,(t[-1]-t)/.06);return a/abs(a).max()*.85
