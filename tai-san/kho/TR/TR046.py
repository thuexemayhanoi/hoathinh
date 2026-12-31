import numpy as np
MA='TR046';TEN='rắc rắc đồ vỡ'
# rắc rắc đồ vỡ: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.9));rng=np.random.default_rng(46)
    for t0 in [.08,.3,.55]:
        t=np.arange(int(sr*.2))/sr
        w=np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*34)
        i=int(t0*sr);a[i:i+len(t)]+=w*.9
    for j in range(34):
        t0=.62+rng.random()*.95;tt=np.arange(int(sr*.24))/sr
        w=np.sin(2*np.pi*(2400+rng.random()*3400)*tt)*np.exp(-tt*(18+rng.random()*22))*.42
        i=int(t0*sr);a[i:i+len(tt)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
