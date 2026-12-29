import numpy as np
MA='TC026';TEN='mèo gừ'
def tao(sr):
    t=np.arange(int(sr*2.4))/sr;r=np.random.default_rng(126)
    a=np.sin(2*np.pi*52*t)+.5*np.sin(2*np.pi*104*t)+.2*np.sin(2*np.pi*156*t)
    a*= (.25+.75*(.5+.5*np.sin(2*np.pi*24*t))**2)
    a+=.1*np.convolve(r.standard_normal(len(t)),np.ones(80)/80,'same')
    a*=np.minimum(1,t/.12)*np.minimum(1,(t[-1]-t)/.16);return a/abs(a).max()*.78
