import numpy as np
MA='TR015';TEN='tiếng gõ cửa 17 lần'
# tiếng gõ cửa 17 lần: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.6));rng=np.random.default_rng(15)
    moc=[.08,.3,.52,.86,1.08,1.3,1.52,1.86,2.08,2.3,2.52,2.74,2.96,3.08,3.18,3.28,3.4]
    for t0 in moc:
        t=np.arange(int(sr*.15))/sr
        w=np.sin(2*np.pi*148*t)*np.exp(-t*34)+np.convolve(rng.standard_normal(len(t)),np.ones(4)/4,'same')*np.exp(-t*95)*.8
        i=int(t0*sr);a[i:i+len(t)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
