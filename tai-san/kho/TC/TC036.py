import numpy as np
MA='TC036';TEN='im lặng quê'
def tao(sr):
    t=np.arange(int(sr*2.0))/sr;r=np.random.default_rng(136)
    a=.012*np.convolve(r.standard_normal(len(t)),np.ones(200)/200,'same')
    for t0 in[.7,.82,.94]:
        u=t-t0;m=(u>=0)&(u<.07);a[m]+=.16*np.sin(2*np.pi*4300*u[m])*np.exp(-u[m]*34)
    u=t-1.55;m=u>=0;a[m]+=.22*np.sin(2*np.pi*240*u[m])*np.exp(-u[m]*30)
    a*=np.minimum(1,t/.08)*np.minimum(1,(t[-1]-t)/.12)
    return a
