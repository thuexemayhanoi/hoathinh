import numpy as np
MA='TR035';TEN='gù gù phản đối'
# gù gù phản đối: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*2.5))
    for t0 in [.12,.52,.92,1.5,1.9]:
        t=np.arange(int(sr*.34))/sr;f=330+40*np.sin(2*np.pi*3*t)
        w=(np.sin(2*np.pi*np.cumsum(f)/sr)+.45*np.sin(4*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/.34)**1.5
        i=int(t0*sr);a[i:i+len(t)]+=w*.9
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
