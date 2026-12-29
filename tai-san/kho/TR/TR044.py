import numpy as np
MA='TR044';TEN='tiếng nạp năng lượng'
def tao(sr):
    t=np.arange(int(sr*2.6))/sr
    f=110*np.exp(t*1.15);pha=np.cumsum(2*np.pi*f/sr)
    a=(np.sin(pha)+.45*np.sin(2*pha)+.2*np.sin(3*pha))*(.15+.85*(t/t[-1])**2)
    a*=.75+.25*np.sin(2*np.pi*(3+9*t)*t)
    u=t-2.25;m=u>=0
    a[m]+=.8*np.sin(2*np.pi*1568*u[m])*np.exp(-u[m]*9)+.5*np.sin(2*np.pi*2093*u[m])*np.exp(-u[m]*12)
    a*=np.minimum(1,t/.03)*np.minimum(1,(t[-1]-t)/.12)
    return a/abs(a).max()*.85
