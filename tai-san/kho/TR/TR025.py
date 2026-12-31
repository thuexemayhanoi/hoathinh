import numpy as np
MA='TR025';TEN='bật nắp dầu gió'
# Tiếng bật nắp dầu gió: tự tổng hợp bằng numpy, hạt giống cố định, dài 0.6 giây.
def tao(sr):
    t=np.arange(int(sr*.6))/sr;r=np.random.default_rng(25)
    pop=np.sin(2*np.pi*(760*t-1600*t*t))*np.exp(-t*55)
    fizz=np.convolve(r.standard_normal(len(t)),np.ones(14)/14,'same')*np.exp(-t*20)*np.minimum(1,t/.015)
    a=pop*.85+fizz*.55;a*=np.minimum(1,(t[-1]-t)/.05)
    return a/abs(a).max()*.85
