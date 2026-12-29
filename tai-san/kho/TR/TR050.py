import numpy as np
MA='TR050';TEN='bíp vào phòng họp'
# bíp vào phòng họp: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*1.05);t=np.arange(n)/sr;a=np.zeros(n);rng=np.random.default_rng(50)
    a[:int(sr*.03)]=np.diff(rng.standard_normal(int(sr*.03)+1))*.5
    for t0,f,dai in [(.12,660,.2),(.38,990,.42)]:
        m=(t>=t0)&(t<t0+dai);tt=t[m]-t0
        a[m]+=np.sin(2*np.pi*f*tt)*np.minimum(1,tt/.01)*np.exp(-tt*2.6)
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
