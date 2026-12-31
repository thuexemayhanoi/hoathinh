import numpy as np
MA='TR029';TEN='bước chân rung phố'
# bước chân rung phố: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.7));rng=np.random.default_rng(29)
    for j,t0 in enumerate([.12,1.0,1.88,2.76]):
        t=np.arange(int(sr*.82))/sr
        thud=np.sin(2*np.pi*(56-j*3)*t)*np.exp(-t*6.5)
        rum=np.convolve(rng.standard_normal(len(t)),np.ones(220)/220,'same')*np.exp(-t*7)*2.6
        i=int(t0*sr);a[i:i+len(t)]+=thud+rum
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
