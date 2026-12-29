import numpy as np
MA='TC012';TEN='đỡ đòn'
def tao(sr):
    t=np.arange(int(sr*1.1))/sr;r=np.random.default_rng(112)
    a=np.sin(2*np.pi*96*t)*np.exp(-t*15)
    for f,g in[(880,.5),(1320,.34),(1760,.2)]:a+=g*np.sin(2*np.pi*f*t)*np.exp(-t*8)
    a+=.5*np.convolve(r.standard_normal(len(t)),np.ones(10)/10,'same')*np.exp(-t*60)
    a*=np.minimum(1,(t[-1]-t)/.08);return a/abs(a).max()*.85
