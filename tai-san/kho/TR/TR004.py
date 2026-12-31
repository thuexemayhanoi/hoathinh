import numpy as np
MA='TR004';TEN='tiếng suỵt vang phố'
# tiếng suỵt vang phố: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    rng=np.random.default_rng(4);n=int(sr*3.4);t=np.arange(n)/sr
    noise=np.convolve(np.diff(rng.standard_normal(n+1)),np.ones(24)/24,'same')
    env=np.exp(-((t-.55)/.34)**2)+.55*np.exp(-((t-1.55)/.3)**2)+.3*np.exp(-((t-2.5)/.28)**2)
    a=noise*env*2.4+np.convolve(rng.standard_normal(n),np.ones(900)/900,'same')*.35*(t<3)
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
