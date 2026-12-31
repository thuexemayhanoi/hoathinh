import numpy as np
MA='TR031';TEN='xèo mỡ hành'
# xèo mỡ hành: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*2.9);t=np.arange(n)/sr;rng=np.random.default_rng(31)
    a=np.diff(rng.standard_normal(n+1))*(.55+.45*np.sin(2*np.pi*.9*t))*.42
    for j in range(90):
        t0=rng.random()*2.7;tt=np.arange(int(sr*.03))/sr
        w=rng.standard_normal(len(tt))*np.exp(-tt*260)*(0.3+rng.random()*.8)
        i=int(t0*sr);a[i:i+len(tt)]+=w
    a*=np.minimum(1,t/.06)
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
