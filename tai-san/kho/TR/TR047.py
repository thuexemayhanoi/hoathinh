import numpy as np
MA='TR047';TEN='hai ba bốn vang loa'
# Tiếng hai ba bốn vang loa: tự tổng hợp bằng numpy, hạt giống cố định, dài 1.9 giây.
def tao(sr):
    t=np.arange(int(sr*1.9))/sr;a=np.zeros_like(t)
    # ba tiếng hô qua loa: xung thanh quản + formant, không phải giọng thật
    for t0,f0 in [(0,150),(.5,165),(1.0,180)]:
        u=t-t0;m=(u>=0)&(u<.42);uu=u[m]
        env=np.minimum(1,uu/.03)*np.minimum(1,(.42-uu)/.09)
        src=np.sin(2*np.pi*f0*uu)+.6*np.sin(4*np.pi*f0*uu)+.35*np.sin(6*np.pi*f0*uu)
        form=np.sin(2*np.pi*730*uu)*.5+np.sin(2*np.pi*1090*uu)*.3
        a[m]+=(src*.55+form*.45)*env*(0.75+0.25*np.sin(2*np.pi*5*uu))
    a=np.convolve(a,np.ones(5)/5,'same')*1.6
    a*=np.minimum(1,(t[-1]-t)/.08)
    return a/abs(a).max()*.85
