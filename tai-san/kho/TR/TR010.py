import numpy as np
MA='TR010';TEN='còi bảo vệ'
# còi bảo vệ: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*1.9);t=np.arange(n)/sr;a=np.zeros(n)
    for t0,dai in [(.08,.62),(.95,.72)]:
        m=(t>=t0)&(t<t0+dai);tt=t[m]-t0
        a[m]=np.sin(2*np.pi*2350*tt)*(0.72+0.28*np.sin(2*np.pi*31*tt))*np.minimum(1,tt/.02)*np.minimum(1,(dai-tt)/.05)
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
