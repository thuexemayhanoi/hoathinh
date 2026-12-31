import numpy as np
MA='TC017';TEN='nước'
def tao(sr):
    t=np.arange(int(sr*1.7))/sr;r=np.random.default_rng(117);a=np.zeros_like(t)
    a+=np.convolve(r.standard_normal(len(t)),np.ones(26)/26,'same')*4.5*np.exp(-t*3.2)
    for i in range(30):
        u=t-r.random()*1.3;m=(u>=0)&(u<.12);f0=700+r.random()*1300
        a[m]+=.35*np.sin(2*np.pi*(f0*u[m]+3200*u[m]**2))*np.exp(-u[m]*30)
    a*=np.minimum(1,t/.01)*np.minimum(1,(t[-1]-t)/.12);return a/abs(a).max()*.82
