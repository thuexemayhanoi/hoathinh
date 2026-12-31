import numpy as np
MA='TC011';TEN='chưởng nổ'
def tao(sr):
    t=np.arange(int(sr*2.0))/sr;r=np.random.default_rng(111)
    a=np.sin(2*np.pi*(64*t-14*t**2))*np.exp(-t*3.4)
    a+=np.convolve(r.standard_normal(len(t)),np.ones(70)/70,'same')*7*np.exp(-t*5.5)
    a+=.6*r.standard_normal(len(t))*np.exp(-t*22)
    a*=np.minimum(1,t/.004)*np.minimum(1,(t[-1]-t)/.14);return a/abs(a).max()*.9
