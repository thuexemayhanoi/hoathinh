import numpy as np
MA='TR006';TEN='nhạc quảng cáo mì'
# Tiếng nhạc quảng cáo mì: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.4 giây.
def tao(sr):
    bpm=132;b=60/bpm;a=np.zeros(int(sr*2.4))
    def not_(t0,midi,dai,to):
        f=440*2**((midi-69)/12);u=np.arange(int(sr*dai))/sr
        w=(np.sin(2*np.pi*f*u)+.3*np.sin(4*np.pi*f*u))*np.exp(-u*5)*np.minimum(1,u/.005)
        i=int(t0*sr)
        if i>=len(a): return
        w=w[:len(a)-i];a[i:i+len(w)]+=w*to
    for k,m in enumerate([72,76,79,76,81,79,76,72]): not_(k*b*.5,m,b*.48,.5)
    for k in range(4): not_(k*b,48+k*2,b*.9,.42)
    for k in range(8): not_(k*b*.5+2*b,84 if k%2 else 79,b*.3,.3)
    # fade-out 0.35 giây cuối về 0: nốt chót không bị cắt cụt ở mép file
    m=int(sr*.35);a[-m:]*=.5*(1+np.cos(np.pi*np.arange(m)/m))
    return a/abs(a).max()*.85
