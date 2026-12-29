import numpy as np
MA='TR023';TEN='bóc tách bản sao'
# bóc tách bản sao: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*1.9);t=np.arange(n)/sr;rng=np.random.default_rng(23)
    tho=rng.standard_normal(n);loc=np.convolve(tho,np.ones(30)/30,'same')
    boc=(loc*(1-t/1.9)+np.diff(np.concatenate([[0],tho]))*(t/1.9))*(t<1.15)*np.sin(np.pi*np.minimum(1,t/1.15))
    a=boc*1.3
    for t0,to in [(1.18,1.),(1.42,.55)]:
        tt=np.arange(int(sr*.3))/sr;w=np.sin(2*np.pi*210*tt)*np.exp(-tt*20)*to
        i=int(t0*sr);a[i:i+len(tt)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
