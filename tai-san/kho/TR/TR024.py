import numpy as np
MA='TR024';TEN='đếm ngược'
# đếm ngược: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.3))
    for j in range(5):
        t=np.arange(int(sr*.16))/sr;w=np.sin(2*np.pi*880*t)*np.minimum(1,t/.01)*np.minimum(1,(.16-t)/.03)
        i=int((.1+j*.52)*sr);a[i:i+len(t)]+=w*.85
    t=np.arange(int(sr*.55))/sr;w=np.sin(2*np.pi*1320*t)*np.minimum(1,t/.01)*np.exp(-t*2.4)
    i=int(2.72*sr);a[i:i+len(t)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
