import numpy as np
MA='TC005';TEN='ghế kéo'
def tao(sr):
    t=np.arange(int(sr*1.3))/sr;r=np.random.default_rng(105)
    n=r.standard_normal(len(t));n=np.convolve(n,np.ones(5)/5,'same')
    g=np.sin(np.pi*np.minimum(1,t/1.1))**2*(.55+.45*np.sign(np.sin(2*np.pi*23*t)))
    a=n*g+.3*np.sin(2*np.pi*(620+300*np.sin(2*np.pi*17*t))*t)*g
    a*=np.minimum(1,(t[-1]-t)/.09);return a/abs(a).max()*.78
