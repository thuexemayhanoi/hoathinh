import numpy as np
MA='TC027';TEN='bụng réo'
def tao(sr):
    t=np.arange(int(sr*1.9))/sr;a=np.zeros_like(t);r=np.random.default_rng(127)
    for i in range(9):
        u=t-.08-i*.2-r.random()*.07;m=(u>=0)&(u<.18);f0=140+r.random()*180
        a[m]+=np.sin(2*np.pi*(f0*u[m]-260*u[m]**2))*np.exp(-u[m]*15)
        a[m]+=.25*np.convolve(r.standard_normal(m.sum()),np.ones(50)/50,'same')*np.exp(-u[m]*20)
    a*=np.minimum(1,(t[-1]-t)/.1);return a/abs(a).max()*.8
