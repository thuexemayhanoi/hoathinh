import numpy as np
MA='TR003';TEN='tiếng xương lưng kêu'
# tiếng xương lưng kêu: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.9));rng=np.random.default_rng(3)
    for j,t0 in enumerate([.1,.38,.62,.9,1.22,1.55]):
        t=np.arange(int(sr*.16))/sr
        crack=np.convolve(rng.standard_normal(len(t)),np.ones(6)/6,'same')*np.exp(-t*(46-j*4))
        thump=np.sin(2*np.pi*(95+j*14)*t)*np.exp(-t*30)
        i=int(t0*sr);a[i:i+len(t)]+=crack*.9+thump*.55
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
