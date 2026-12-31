import numpy as np
MA='TR016';TEN='chuông mẹ gọi'
def tao(sr):
    t=np.arange(int(sr*2.4))/sr;a=np.zeros_like(t);r=np.random.default_rng(16)
    for k,t0 in enumerate([0,.55,1.1,1.75]):
        u=t-t0;m=u>=0
        for f,g in[(1568,.5),(2093,.32),(2637,.18)]:
            a[m]+=g*np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*(7+k))
        a[m]+=.12*r.standard_normal(m.sum())*np.exp(-u[m]*90)
    a*=np.minimum(1,t/.01)*np.minimum(1,(t[-1]-t)/.08)
    return a/abs(a).max()*.82
