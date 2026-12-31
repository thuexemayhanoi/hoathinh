import numpy as np
MA='TC029';TEN='thở dài'
def tao(sr):
    t=np.arange(int(sr*1.9))/sr;r=np.random.default_rng(129)
    a=np.convolve(r.standard_normal(len(t)),np.ones(110)/110,'same')*8
    f=560-260*t;pha=np.cumsum(2*np.pi*f/sr)
    a+=.32*np.sin(pha)+.14*np.sin(2*pha)
    a*=np.sin(np.pi*np.minimum(1,t/1.85))**1.7
    return a/abs(a).max()*.76
