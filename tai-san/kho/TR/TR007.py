import numpy as np
MA='TR007';TEN='nắp hũ bật'
# Tiếng nắp hũ bật: tự tổng hợp bằng numpy, hạt giống cố định, dài 0.45 giây.
def tao(sr):
    t=np.arange(int(sr*.45))/sr;r=np.random.default_rng(7)
    pop=np.sin(2*np.pi*(520*t-900*t*t))*np.exp(-t*46)
    hiss=np.convolve(r.standard_normal(len(t)),np.ones(24)/24,'same')*np.exp(-t*13)*np.minimum(1,t/.02)
    a=pop*.9+hiss*.7;a*=np.minimum(1,(t[-1]-t)/.05)
    return a/abs(a).max()*.85
