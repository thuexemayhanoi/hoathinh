import numpy as np
MA='TR034';TEN='nhạc chờ phù thủy'
# Tiếng nhạc chờ phù thủy: tự tổng hợp bằng numpy, hạt giống cố định, dài 3.2 giây.
def tao(sr):
    a=np.zeros(int(sr*3.2))
    def not_(t0,midi,dai,to):
        f=440*2**((midi-69)/12);u=np.arange(int(sr*dai))/sr
        w=(np.sin(2*np.pi*f*u)+.25*np.sin(2*np.pi*f*2*u)+.1*np.sin(2*np.pi*f*3*u))
        w*=np.exp(-u*2.2)*np.minimum(1,u/.01)*np.minimum(1,(dai-u)/.08)
        i=int(t0*sr)
        if i>=len(a): return
        w=w[:len(a)-i];a[i:i+len(w)]+=w*to
    for k,m in enumerate([69,72,76,74,72,69,65,64]): not_(k*.4,m,.55,.42)
    for k,m in enumerate([45,52,48,52]): not_(k*.8,m,1.1,.3)
    # fade-out 0.4 giây cuối về 0: nốt chót không bị cắt cụt ở mép file
    m=int(sr*.4);a[-m:]*=.5*(1+np.cos(np.pi*np.arange(m)/m))
    return a/abs(a).max()*.85
