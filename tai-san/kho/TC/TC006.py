import numpy as np
MA='TC006';TEN='giấy xé'
def tao(sr):
    t=np.arange(int(sr*.9))/sr;r=np.random.default_rng(106)
    n=np.convolve(r.standard_normal(len(t)),np.array([1,-.7,.3]),'same')
    a=n*(np.exp(-((t-.25)/.13)**2)+.8*np.exp(-((t-.55)/.16)**2))
    a+=.25*r.standard_normal(len(t))*np.exp(-((t-.4)/.3)**2)
    a*=np.minimum(1,(t[-1]-t)/.07);return a/abs(a).max()*.82
