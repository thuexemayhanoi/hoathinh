import numpy as np
MA='TC007';TEN='khối vỡ'
def tao(sr):
    t=np.arange(int(sr*1.6))/sr;r=np.random.default_rng(107);a=np.zeros_like(t)
    a+=r.standard_normal(len(t))*np.exp(-t*16)
    a+=np.sin(2*np.pi*58*t)*np.exp(-t*11)
    for i in range(26):
        u=t-.05-r.random()*1.05;m=u>=0
        a[m]+=.5*np.sin(2*np.pi*(500+r.random()*2200)*u[m])*np.exp(-u[m]*(28+r.random()*40))
    a*=np.minimum(1,(t[-1]-t)/.1);return a/abs(a).max()*.88
