import numpy as np
MA='TC030';TEN='đám đông xôn xao'
def tao(sr):
    t=np.arange(int(sr*3.0))/sr;r=np.random.default_rng(130);a=np.zeros_like(t)
    for i in range(26):
        f=105+r.random()*95;pha=2*np.pi*f*t+r.random()*6.28
        g=.4+.6*np.maximum(0,np.sin(2*np.pi*(1.5+r.random()*3)*t+r.random()*6.28))**2
        a+=(np.sin(pha)+.5*np.sin(2*pha)+.22*np.sin(3*pha))*g/9
    a+=.18*np.convolve(r.standard_normal(len(t)),np.ones(70)/70,'same')
    a*=np.minimum(1,t/.14)*np.minimum(1,(t[-1]-t)/.18);return a/abs(a).max()*.76
