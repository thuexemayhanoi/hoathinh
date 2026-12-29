import numpy as np
MA='TC031';TEN='đám đông ồ lên'
def tao(sr):
    t=np.arange(int(sr*2.2))/sr;r=np.random.default_rng(131);a=np.zeros_like(t)
    g=np.sin(np.pi*np.minimum(1,t/2.05))**1.5
    for i in range(24):
        f=(150+r.random()*90)*(1+.16*np.sin(np.pi*np.minimum(1,t/1.7)))
        pha=np.cumsum(2*np.pi*f/sr)+r.random()*6.28
        a+=(np.sin(pha)+.45*np.sin(2*pha))*g/8
    a+=.12*np.convolve(r.standard_normal(len(t)),np.ones(60)/60,'same')*g
    return a/abs(a).max()*.8
