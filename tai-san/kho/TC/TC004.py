import numpy as np
MA='TC004';TEN='cửa đóng'
def tao(sr):
    t=np.arange(int(sr*1.0))/sr;r=np.random.default_rng(104);a=np.zeros_like(t)
    n=np.convolve(r.standard_normal(len(t)),np.ones(50)/50,'same')
    a+=n*4*np.exp(-((t-.32)/.16)**2)
    u=t-.48;m=u>=0
    a[m]+=np.sin(2*np.pi*72*u[m])*np.exp(-u[m]*20)+.8*np.convolve(r.standard_normal(m.sum()),np.ones(8)/8,'same')*np.exp(-u[m]*65)
    a[m]+=.35*np.sin(2*np.pi*1180*u[m])*np.exp(-u[m]*45)
    a*=np.minimum(1,(t[-1]-t)/.07);return a/abs(a).max()*.88
