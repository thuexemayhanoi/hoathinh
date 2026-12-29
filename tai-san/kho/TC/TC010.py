import numpy as np
MA='TC010';TEN='chưởng bay'
def tao(sr):
    t=np.arange(int(sr*1.1))/sr;r=np.random.default_rng(110)
    n=np.convolve(r.standard_normal(len(t)),np.ones(36)/36,'same')
    f=1500-1050*t;pha=np.cumsum(2*np.pi*f/sr)
    a=(n*7+.45*np.sin(pha))*np.exp(-((t-.5)/.3)**2)
    a*=np.minimum(1,t/.03)*np.minimum(1,(t[-1]-t)/.07);return a/abs(a).max()*.85
