import numpy as np
MA='TR019';TEN='máy đo nhịp tim quá đà'
# máy đo nhịp tim quá đà: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.7));t0=.1;buoc=.62
    while t0<2.7:
        t=np.arange(int(sr*.11))/sr;w=np.sin(2*np.pi*1180*t)*np.minimum(1,t/.008)*np.minimum(1,(.11-t)/.02)
        i=int(t0*sr);a[i:i+len(t)]+=w;t0+=buoc;buoc*=.8
    t=np.arange(int(sr*.8))/sr
    bao=np.sin(2*np.pi*np.where((t*6)%1<.5,880,1320)*t)*np.minimum(1,t/.02)*np.exp(-t*1.4)
    i=int(2.82*sr);a[i:i+len(t)]+=bao*.9
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
