import numpy as np
MA='TC032';TEN='đám đông vỗ tay'
def tao(sr):
    t=np.arange(int(sr*2.4))/sr;r=np.random.default_rng(132);a=np.zeros_like(t)
    for i in range(90):
        u=t-r.random()*2.25;m=(u>=0)&(u<.09)
        a[m]+=(.35+r.random()*.65)*np.convolve(r.standard_normal(m.sum()),np.ones(7)/7,'same')*np.exp(-u[m]*55)
    a*=np.minimum(1,t/.04)*np.minimum(1,(t[-1]-t)/.14);return a/abs(a).max()*.82
