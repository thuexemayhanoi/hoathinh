import numpy as np
MA='TR026';TEN='vù vù sát đất'
def tao(sr):
    t=np.arange(int(sr*1.8))/sr;r=np.random.default_rng(26)
    n=np.convolve(r.standard_normal(len(t)),np.ones(160)/160,'same')
    f=90+260*np.exp(-((t-.9)/.42)**2)
    pha=np.cumsum(2*np.pi*f/sr)
    a=n*9*np.sin(pha)*np.exp(-((t-.9)/.55)**2)+.35*np.sin(pha)*np.exp(-((t-.9)/.5)**2)
    a*=np.minimum(1,t/.05)*np.minimum(1,(t[-1]-t)/.08)
    return a/abs(a).max()*.85
