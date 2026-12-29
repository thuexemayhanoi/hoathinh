# trên cao: gio tren cao, tieng reo va chim xa (28 giay, lap em)
import numpy as np
MA='TN011';TEN='trên cao'
def tao(sr):
    n=sr*28;r=np.random.default_rng(41);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,60)**1.15*(f<5200)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    gio=.45+.55*(.5-.5*np.cos(2*np.pi*5*t))*(.6+.4*np.sin(2*np.pi*2*t+1.2))
    a*=gio[:,None]
    # tieng reo gio qua khe, tan so tron theo chu ky nguyen
    reo=np.sin(2*np.pi*(620*t*28+90*np.sin(2*np.pi*3*t)))*(.5+.5*np.sin(2*np.pi*5*t+2))**3
    a[:,0]+=reo*.05;a[:,1]+=np.roll(reo,sr//7)*.05
    # chim xa keu vai tieng, cuon vong de lap em
    for t0,f0 in [(3.2,2400),(9.7,2900),(17.4,2200),(24.1,2650)]:
        m=int(sr*.34);tt=np.arange(m)/sr
        chirp=np.sin(2*np.pi*(f0*tt+420*tt*tt))*np.sin(np.pi*tt/.34)**2*.07
        i=int(t0*sr)
        for c in range(2):
            idx=(i+np.arange(m))%n;a[idx,c]+=chirp*(1 if c==0 else .7)
    return a/abs(a).max()*.62
