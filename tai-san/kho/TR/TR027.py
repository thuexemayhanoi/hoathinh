import numpy as np
MA='TR027';TEN='robot lùi bíp bíp'
# robot lùi bíp bíp: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*3.3);t=np.arange(n)/sr;a=np.zeros(n)
    for j in range(6):
        t0=.12+j*.52;m=(t>=t0)&(t<t0+.3);tt=t[m]-t0
        a[m]+=np.sin(2*np.pi*1040*tt)*np.minimum(1,tt/.012)*np.minimum(1,(.3-tt)/.04)*.9
    a+=np.sin(2*np.pi*(120*t+18*np.sin(2*np.pi*.8*t)))*.16*(t<3.15)
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
