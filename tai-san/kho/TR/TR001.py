import numpy as np
MA='TR001';TEN='tiếng đóng dấu'
def tao(sr):
    t=np.arange(int(sr*.7))/sr;r=np.random.default_rng(1)
    coc=np.sin(2*np.pi*(95*t+22*(1-np.exp(-t*40))/40*8))*np.exp(-t*17)
    go=np.convolve(r.standard_normal(len(t)),np.ones(9)/9,'same')*np.exp(-t*60)
    a=coc*.8+go*.6;a*=np.minimum(1,(t[-1]-t)/.05)
    return a/abs(a).max()*.85
