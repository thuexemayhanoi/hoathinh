import numpy as np
MA='TR002';TEN='kèn đăng quang xịt'
# kèn đăng quang xịt: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*2.6));rng=np.random.default_rng(2)
    for t0,midi,dai in [(0,60,.32),(.34,64,.32),(.68,67,.32),(1.02,72,.55)]:
        f=440*2**((midi-69)/12);t=np.arange(int(sr*dai))/sr
        w=(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.minimum(1,t/.03)*np.exp(-t*2.2)
        i=int(t0*sr);a[i:i+len(w)]+=w*.7
    t=np.arange(int(sr*.95))/sr;xit=np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*3.2)
    xi=np.sin(2*np.pi*(1500*t-900*t*t))*.18*np.exp(-t*4);i=int(1.62*sr);a[i:i+len(t)]+=xit*.55+xi
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
