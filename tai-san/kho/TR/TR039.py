import numpy as np
MA='TR039';TEN='chuông nửa đêm'
# chuông nửa đêm: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*6.7))
    for j in range(12):
        t=np.arange(int(sr*1.15))/sr
        chuong=(np.sin(2*np.pi*196*t)+.6*np.sin(2*np.pi*294*t)+.35*np.sin(2*np.pi*490*t)+.18*np.sin(2*np.pi*784*t))*np.exp(-t*3.1)
        i=int((.1+j*.48)*sr);a[i:i+len(t)]+=chuong*.62
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
