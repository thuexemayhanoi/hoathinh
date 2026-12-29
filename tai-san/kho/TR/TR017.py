import numpy as np
MA='TR017';TEN='cười ác bị sặc'
# cười ác bị sặc: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.1));rng=np.random.default_rng(17)
    for j in range(6):
        t0=.1+j*.34;t=np.arange(int(sr*.27))/sr;f=340-j*26
        w=(np.sin(2*np.pi*(f*t-90*t*t))+.6*np.sin(4*np.pi*(f*t-90*t*t)))*np.exp(-t*11)*np.minimum(1,t/.015)
        i=int(t0*sr);a[i:i+len(t)]+=w*.8
    for t0 in [2.25,2.58]:
        t=np.arange(int(sr*.34))/sr
        sac=np.convolve(rng.standard_normal(len(t)),np.ones(14)/14,'same')*np.exp(-t*18)
        i=int(t0*sr);a[i:i+len(t)]+=sac*1.7+np.sin(2*np.pi*190*t)*np.exp(-t*22)*.6
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
