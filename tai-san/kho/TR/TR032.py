import numpy as np
MA='TR032';TEN='quạ nói cảm ơn'
# quạ nói cảm ơn: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*1.9))
    for t0,dai,f0 in [(.12,.42,760),(.78,.62,690)]:
        t=np.arange(int(sr*dai))/sr;pha=f0*t-260*t*t
        w=(np.sin(2*np.pi*pha)+.7*np.sin(4*np.pi*pha)+.4*np.sin(6*np.pi*pha))*(0.75+0.25*np.sin(2*np.pi*36*t))
        w*=np.minimum(1,t/.03)*np.exp(-t*3.4)
        i=int(t0*sr);a[i:i+len(t)]+=w*.65
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
