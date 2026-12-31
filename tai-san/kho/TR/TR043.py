import numpy as np
MA='TR043';TEN='tích tắc rồi nổ'
# Tiếng tích tắc rồi nổ: tự tổng hợp bằng numpy, hạt giống cố định, dài 2.8 giây.
def tao(sr):
    t=np.arange(int(sr*2.8))/sr;r=np.random.default_rng(43);a=np.zeros_like(t)
    for k in range(9):
        t0=k*(.34-k*.026);u=t-t0;m=(u>=0)&(u<.05)
        a[m]+=np.sin(2*np.pi*(2100 if k%2 else 1700)*u[m])*np.exp(-u[m]*110)*.5
    u=t-2.15;m=u>=0
    boom=np.sin(2*np.pi*(72*u[m]-18*u[m]**2))*np.exp(-u[m]*6)
    crash=np.convolve(r.standard_normal(m.sum()),np.ones(22)/22,'same')*np.exp(-u[m]*7)
    a[m]+=boom*.9+crash*.8
    a*=np.minimum(1,(t[-1]-t)/.1)
    return a/abs(a).max()*.85
