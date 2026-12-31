import numpy as np
MA='TC009';TEN='chưởng nạp'
def tao(sr):
    t=np.arange(int(sr*1.7))/sr
    f=90*np.exp(t*1.35);pha=np.cumsum(2*np.pi*f/sr)
    a=(np.sin(pha)+.4*np.sin(2*pha))*(t/t[-1])**1.6*(.8+.2*np.sin(2*np.pi*11*t))
    a*=np.minimum(1,(t[-1]-t)/.05);return a/abs(a).max()*.82
