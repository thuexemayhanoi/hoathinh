import numpy as np
MA='TR022';TEN='bụp dịch chuyển'
# bụp dịch chuyển: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    n=int(sr*1.25);t=np.arange(n)/sr;rng=np.random.default_rng(22)
    hut=np.sin(2*np.pi*(240*t+2600*t*t))*np.exp(-((t-.42)/.2)**2)
    bup=np.sin(2*np.pi*130*t)*np.exp(-np.maximum(0,t-.55)*24)*(t>=.55)
    sao=np.zeros(n)
    for j in range(7):
        t0=.6+j*.07;tt=np.arange(int(sr*.22))/sr
        w=np.sin(2*np.pi*(1500+rng.random()*1300)*tt)*np.exp(-tt*16)*.35
        i=int(t0*sr);sao[i:i+len(tt)]+=w
    a=hut*.7+bup+sao
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
