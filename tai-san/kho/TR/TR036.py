import numpy as np
MA='TR036';TEN='chổi nổ máy'
# chổi nổ máy: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*3.1);t=np.arange(n)/sr;rng=np.random.default_rng(36)
    whoosh=np.convolve(rng.standard_normal(n),np.ones(36)/36,'same')*np.exp(-((t-.45)/.3)**2)*1.6
    vong=9+17*np.minimum(1,np.maximum(0,(t-.8)/1.7))
    may=(np.sin(2*np.pi*np.cumsum(vong*7)/sr))*(np.sin(2*np.pi*np.cumsum(vong)/sr)>0.25)*(t>.8)*.75
    a=whoosh+may+np.diff(rng.standard_normal(n+1))*(t>.8)*.12
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
