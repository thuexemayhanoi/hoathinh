import numpy as np
MA='TC008';TEN='khối ghép'
def tao(sr):
    t=np.arange(int(sr*1.5))/sr;a=np.zeros_like(t);r=np.random.default_rng(108)
    for i,t0 in enumerate([0,.18,.36,.54,.72,.92]):
        u=t-t0;m=u>=0;f=520+i*150
        a[m]+=.7*np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*34)
        a[m]+=.4*r.standard_normal(m.sum())*np.exp(-u[m]*110)
    u=t-1.14;m=u>=0;a[m]+=.8*np.sin(2*np.pi*1568*u[m])*np.exp(-u[m]*10)
    a*=np.minimum(1,(t[-1]-t)/.08);return a/abs(a).max()*.82
