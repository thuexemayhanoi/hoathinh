import numpy as np
MA='TC015';TEN='rơi bịch'
def tao(sr):
    t=np.arange(int(sr*1.4))/sr;r=np.random.default_rng(115);a=np.zeros_like(t)
    m=t<.62;a[m]=.28*np.sin(2*np.pi*(500+1500*t[m])*t[m])*(t[m]/.62)
    for t0,g in[(.64,1),(1.0,.45),(1.22,.2)]:
        u=t-t0;mm=u>=0
        a[mm]+=g*np.sin(2*np.pi*70*u[mm])*np.exp(-u[mm]*20)
        a[mm]+=.5*g*np.convolve(r.standard_normal(mm.sum()),np.ones(20)/20,'same')*np.exp(-u[mm]*50)
    a*=np.minimum(1,(t[-1]-t)/.07);return a/abs(a).max()*.88
