import numpy as np
MA='TR008';TEN='búa tòa'
# búa tòa: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.7));rng=np.random.default_rng(8)
    for t0 in [.08,.62,1.16]:
        t=np.arange(int(sr*.34))/sr
        go=np.sin(2*np.pi*(172*t-26*t*t))*np.exp(-t*19)+.6*np.sin(2*np.pi*520*t)*np.exp(-t*55)
        coc=np.convolve(rng.standard_normal(len(t)),np.ones(5)/5,'same')*np.exp(-t*80)
        i=int(t0*sr);a[i:i+len(t)]+=go+coc*.7
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
