import numpy as np
MA='TR020';TEN='muỗi vo ve'
# muỗi vo ve: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*3.1);t=np.arange(n)/sr
    f=640+170*np.sin(2*np.pi*.7*t)+70*np.sin(2*np.pi*2.3*t)
    pha=np.cumsum(f)/sr
    a=(np.sin(2*np.pi*pha)+.35*np.sin(4*np.pi*pha))*(.45+.55*(.5-.5*np.cos(2*np.pi*t/3.1)))*(0.8+0.2*np.sin(2*np.pi*23*t))
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
