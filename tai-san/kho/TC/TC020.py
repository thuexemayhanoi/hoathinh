import numpy as np
MA='TC020';TEN='sấm'
def tao(sr):
    t=np.arange(int(sr*3.4))/sr;r=np.random.default_rng(120);a=np.zeros_like(t)
    a+=.8*r.standard_normal(len(t))*np.exp(-t*9)
    a+=np.convolve(r.standard_normal(len(t)),np.ones(320)/320,'same')*13*np.exp(-t*1.15)
    a+=.7*np.sin(2*np.pi*46*t)*np.exp(-t*1.5)
    u=t-1.1;m=u>=0;a[m]+=.4*np.convolve(r.standard_normal(m.sum()),np.ones(160)/160,'same')*6*np.exp(-u[m]*2.2)
    a*=np.minimum(1,t/.003)*np.minimum(1,(t[-1]-t)/.25);return a/abs(a).max()*.9
