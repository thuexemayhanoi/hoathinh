import numpy as np
MA='TR049';TEN='cười dây chuyền'
# cười dây chuyền: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.5));rng=np.random.default_rng(49)
    for v in range(5):
        f0=300+v*85;t0=.12+v*.34
        for j in range(6):
            t=np.arange(int(sr*.2))/sr;f=f0*(1-j*.035)
            w=(np.sin(2*np.pi*(f*t-70*t*t))+.5*np.sin(4*np.pi*(f*t-70*t*t)))*np.exp(-t*13)*np.minimum(1,t/.014)
            i=int((t0+j*.27)*sr);a[i:i+len(t)]+=w*.5
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
