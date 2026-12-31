import numpy as np
MA='TR028';TEN='bụng réo trong đầu'
# bụng réo trong đầu: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*2.7);t=np.arange(n)/sr;rng=np.random.default_rng(28)
    f=58+34*np.sin(2*np.pi*1.7*t)+16*np.sin(2*np.pi*4.3*t)
    a=np.sin(2*np.pi*np.cumsum(f)/sr)*(.4+.6*np.exp(-((t-1.2)/.75)**2))
    for j in range(16):
        t0=.25+rng.random()*2.1;tt=np.arange(int(sr*.09))/sr
        w=np.sin(2*np.pi*(160+rng.random()*220)*tt)*np.exp(-tt*42)*.55
        i=int(t0*sr);a[i:i+len(tt)]+=w
    a=np.convolve(a,np.ones(26)/26,'same')*2.2
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
