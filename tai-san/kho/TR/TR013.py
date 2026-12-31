import numpy as np
MA='TR013';TEN='hắt xì dây chuyền'
# hắt xì dây chuyền: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*3.2));rng=np.random.default_rng(13)
    for j,t0 in enumerate([.12,.92,1.66,2.42]):
        t=np.arange(int(sr*.62))/sr
        hit=np.convolve(rng.standard_normal(len(t)),np.ones(10)/10,'same')
        env=np.where(t<.2,(t/.2)**2,np.exp(-(t-.2)*13))
        giong=np.sin(2*np.pi*((620+j*70)*t-420*t*t))*np.exp(-np.maximum(0,t-.2)*16)*(t>=.2)
        i=int(t0*sr);a[i:i+len(t)]+=hit*env*1.5+giong*.5
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
