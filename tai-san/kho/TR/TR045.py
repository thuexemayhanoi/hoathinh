import numpy as np
MA='TR045';TEN='ghế massage rung'
# ghế massage rung: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*3.5);t=np.arange(n)/sr;rng=np.random.default_rng(45)
    a=np.sin(2*np.pi*88*t)*(.55+.45*np.sin(2*np.pi*8.5*t))*.8
    a+=np.convolve(rng.standard_normal(n),np.ones(160)/160,'same')*1.1
    for j in range(7):
        tt=np.arange(int(sr*.2))/sr;w=np.sin(2*np.pi*64*tt)*np.exp(-tt*15)*.8
        i=int((.25+j*.46)*sr);a[i:i+len(tt)]+=w
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
