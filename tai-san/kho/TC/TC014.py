import numpy as np
MA='TC014';TEN='bụp'
def tao(sr):
    t=np.arange(int(sr*.6))/sr;r=np.random.default_rng(114)
    a=np.sin(2*np.pi*(150*t-90*t**2))*np.exp(-t*13)
    a+=.45*np.convolve(r.standard_normal(len(t)),np.ones(18)/18,'same')*np.exp(-t*42)
    a*=np.minimum(1,(t[-1]-t)/.06);return a/abs(a).max()*.85
