import numpy as np
MA='TC018';TEN='lửa'
def tao(sr):
    t=np.arange(int(sr*2.4))/sr;r=np.random.default_rng(118)
    a=np.convolve(r.standard_normal(len(t)),np.ones(90)/90,'same')*5
    for i in range(90):
        u=t-r.random()*2.3;m=(u>=0)&(u<.05)
        a[m]+=(.4+r.random())*r.standard_normal(m.sum())*np.exp(-u[m]*120)
    a*=.75+.25*np.sin(2*np.pi*.7*t)
    a*=np.minimum(1,t/.06)*np.minimum(1,(t[-1]-t)/.14);return a/abs(a).max()*.78
