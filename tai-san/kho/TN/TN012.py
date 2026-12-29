# trong nhà: phong yen, dong ho tich tac, tu lanh u (24 giay, lap em)
import numpy as np
MA='TN012';TEN='trong nhà'
def tao(sr):
    n=sr*24;r=np.random.default_rng(53);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):  # tieng xe xa mo, loc tram trong mien tan so
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,45)**1.5*(f<900)
        kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1)*.5;t=np.arange(n)/sr
    # u dien va tu lanh: tan so tron chu ky trong 24 giay
    u=np.sin(2*np.pi*100*t)*.035+np.sin(2*np.pi*50*t)*.02
    tu=np.sin(2*np.pi*120*t)*.03*(.5+.5*np.cos(2*np.pi*2*t/24))
    a[:,0]+=u+tu;a[:,1]+=u+np.roll(tu,sr//11)
    # dong ho tich tac moi giay, hai tieng khac nhau
    for s in range(24):
        m=int(sr*.045);tt=np.arange(m)/sr
        tick=np.sin(2*np.pi*(2100 if s%2 else 1700)*tt)*np.exp(-tt*130)*.16
        i=s*sr;idx=(i+np.arange(m))%n
        a[idx,0]+=tick;a[idx,1]+=tick*.8
    # tieng dong cua xa mot lan, cuon vong
    m=int(sr*.5);tt=np.arange(m)/sr
    thump=np.sin(2*np.pi*(64*tt-30*tt*tt))*np.exp(-tt*9)*.22
    idx=(int(15.5*sr)+np.arange(m))%n;a[idx,0]+=thump;a[idx,1]+=thump
    return a/abs(a).max()*.6
