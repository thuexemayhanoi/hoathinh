import numpy as np
MA='TR040';TEN='dây nguyền đứt'
# dây nguyền đứt: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*2.3);t=np.arange(n)/sr;rng=np.random.default_rng(40)
    cang=np.sin(2*np.pi*(90*t+210*t*t))*.22*(t<1.05)*(0.6+0.4*np.sin(2*np.pi*13*t))
    a=cang.copy()
    tt=np.arange(int(sr*.22))/sr
    dut=np.diff(rng.standard_normal(len(tt)+1))*np.exp(-tt*26)
    i=int(1.06*sr);a[i:i+len(tt)]+=dut*1.1+np.sin(2*np.pi*1500*tt)*np.exp(-tt*30)*.5
    for j in range(8):
        tt=np.arange(int(sr*.3))/sr;w=np.sin(2*np.pi*(1900-j*150)*tt)*np.exp(-tt*13)*.3
        i=int((1.22+j*.1)*sr);a[i:i+len(tt)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
