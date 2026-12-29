import numpy as np
MA='TR018';TEN='tiếng lật trang'
# tiếng lật trang: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.9));rng=np.random.default_rng(18)
    for t0 in [.1,.72,1.3]:
        t=np.arange(int(sr*.48))/sr
        giay=np.diff(rng.standard_normal(len(t)+1))
        env=np.sin(np.pi*np.minimum(1,t/.48))**1.6
        i=int(t0*sr);a[i:i+len(t)]+=giay*env*.5
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
