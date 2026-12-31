import numpy as np
MA='TC028';TEN='nuốt nước bọt'
def tao(sr):
    t=np.arange(int(sr*.8))/sr;a=np.zeros_like(t)
    u=t-.12;m=(u>=0)&(u<.4)
    a[m]=np.sin(2*np.pi*(620*u[m]-950*u[m]**2))*np.exp(-u[m]*9)*np.minimum(1,u[m]/.02)
    u=t-.55;m=u>=0;a[m]+=.5*np.sin(2*np.pi*180*u[m])*np.exp(-u[m]*18)
    a*=np.minimum(1,(t[-1]-t)/.06);return a/abs(a).max()*.8
