import numpy as np
MA='TC021';TEN='xe máy'
def tao(sr):
    t=np.arange(int(sr*2.8))/sr;r=np.random.default_rng(121)
    f=34+26*np.exp(-((t-1.4)/.8)**2)+7*np.sin(2*np.pi*1.4*t)
    pha=np.cumsum(2*np.pi*f/sr)
    a=np.sign(np.sin(pha))*.55+.35*np.sin(2*pha)+.18*np.sin(3*pha)
    a+=.25*np.convolve(r.standard_normal(len(t)),np.ones(16)/16,'same')*(.5+.5*np.sin(pha))
    a*=.3+.7*np.exp(-((t-1.4)/1.05)**2)
    a*=np.minimum(1,t/.08)*np.minimum(1,(t[-1]-t)/.14);return a/abs(a).max()*.85
