import numpy as np
MA='TR048';TEN='mèo đáp mái ngói'
# mèo đáp mái ngói: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.9));rng=np.random.default_rng(48)
    t=np.arange(int(sr*.72))/sr;f=880-430*t+90*np.sin(2*np.pi*5*t)
    meo=(np.sin(2*np.pi*np.cumsum(f)/sr)+.4*np.sin(4*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/.72)**1.4
    a[:len(t)]+=meo*.8
    for j in range(9):
        t0=.86+j*.075+rng.random()*.03;tt=np.arange(int(sr*.13))/sr
        w=np.sin(2*np.pi*(620+rng.random()*520)*tt)*np.exp(-tt*42)
        i=int(t0*sr);a[i:i+len(tt)]+=w*.75
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
