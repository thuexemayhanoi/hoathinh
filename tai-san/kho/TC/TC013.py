import numpy as np
MA='TC013';TEN='vút'
def tao(sr):
    t=np.arange(int(sr*.55))/sr;r=np.random.default_rng(113)
    n=np.convolve(r.standard_normal(len(t)),np.ones(22)/22,'same')
    a=n*8*np.exp(-((t-.27)/.13)**2)+.3*np.sin(2*np.pi*(2400-2600*t)*t)*np.exp(-((t-.27)/.15)**2)
    a*=np.minimum(1,t/.02)*np.minimum(1,(t[-1]-t)/.05);return a/abs(a).max()*.82
