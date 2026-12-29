import numpy as np
MA='TC019';TEN='gió'
def tao(sr):
    t=np.arange(int(sr*3.0))/sr;r=np.random.default_rng(119)
    a=np.convolve(r.standard_normal(len(t)),np.ones(240)/240,'same')*11
    a*=.35+.65*(.5-.5*np.cos(2*np.pi*t/3))**1.4
    a+=.18*np.sin(2*np.pi*(420+180*np.sin(2*np.pi*.5*t))*t)*(.5+.5*np.sin(2*np.pi*t/3))
    a*=np.minimum(1,t/.12)*np.minimum(1,(t[-1]-t)/.16);return a/abs(a).max()*.78
