import numpy as np
MA='TR033';TEN='bong bóng xà phòng'
def tao(sr):
    t=np.arange(int(sr*2.2))/sr;a=np.zeros_like(t);r=np.random.default_rng(33)
    for i in range(16):
        t0=.08+i*.12+r.random()*.05;u=t-t0;m=(u>=0)&(u<.16)
        f0=420+r.random()*700
        a[m]+=np.sin(2*np.pi*(f0*u[m]+2600*u[m]**2))*np.exp(-u[m]*26)*(.5+.5*r.random())
    a+=.05*np.convolve(r.standard_normal(len(t)),np.ones(60)/60,'same')
    a*=np.minimum(1,(t[-1]-t)/.1)
    return a/abs(a).max()*.8
