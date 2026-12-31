import numpy as np
MA='TC034';TEN='tè sai'
def tao(sr):
    t=np.arange(int(sr*.95))/sr;a=np.zeros_like(t)
    for i,f in enumerate([330,262]):
        u=t-i*.3;m=(u>=0)&(u<.34);g=np.minimum(1,np.minimum(u[m]/.012,(.34-u[m])/.04))
        a[m]+=g*(np.sign(np.sin(2*np.pi*f*u[m]))*.62+.3*np.sin(2*np.pi*f*u[m]))
    a*=np.minimum(1,(t[-1]-t)/.05);return a/abs(a).max()*.8
