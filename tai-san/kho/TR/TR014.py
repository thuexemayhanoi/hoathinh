import numpy as np
MA='TR014';TEN='tiếng ngáy đều'
# tiếng ngáy đều: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*4.9);t=np.arange(n)/sr;pha=(t%1.22)/1.22
    env=np.exp(-((pha-.28)/.2)**2)+.45*np.exp(-((pha-.72)/.13)**2)
    f=82+26*np.sin(2*np.pi*pha)
    a=(np.sin(2*np.pi*np.cumsum(f)/sr)+.55*np.sin(4*np.pi*np.cumsum(f)/sr)+.3*np.sin(6*np.pi*np.cumsum(f)/sr))*env
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
