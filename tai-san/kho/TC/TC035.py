import numpy as np
MA='TC035';TEN='leng keng phép'
def tao(sr):
    t=np.arange(int(sr*1.9))/sr;a=np.zeros_like(t);r=np.random.default_rng(135)
    for i in range(22):
        u=t-i*.075-r.random()*.03;m=u>=0;f=1320*2**((i%9)/12)
        a[m]+=.55*np.sin(2*np.pi*f*u[m])*np.exp(-u[m]*9)
    a+=.15*np.sin(2*np.pi*2637*t)*np.exp(-t*1.8)
    a*=np.minimum(1,(t[-1]-t)/.12);return a/abs(a).max()*.8
