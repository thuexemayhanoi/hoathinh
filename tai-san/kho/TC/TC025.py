import numpy as np
MA='TC025';TEN='mèo kêu'
def tao(sr):
    t=np.arange(int(sr*1.1))/sr
    f=520+430*np.sin(np.pi*np.minimum(1,t/.85))**1.3-160*np.maximum(0,t-.7)
    pha=np.cumsum(2*np.pi*f/sr)
    a=np.sin(pha)+.55*np.sin(2*pha)+.28*np.sin(3*pha+np.sin(2*np.pi*9*t))
    a*=np.sin(np.pi*np.minimum(1,t/1.02))**1.4
    return a/abs(a).max()*.8
