import numpy as np
MA='TR012';TEN='còi bắt lỗi'
# còi bắt lỗi: tổng hợp numpy theo đúng tiếng chính của tên, hạt giống cố định.
def tao(sr):
    a=np.zeros(int(sr*.95))
    for bat_dau,cao in [(0.05,2750.0),(0.42,2450.0)]:
        dai=int(sr*.31);tt=np.linspace(0,.31,dai,endpoint=False)
        pha=2*np.pi*(cao*tt-780*tt**2)
        rung=0.62+0.38*np.cos(2*np.pi*47*tt)
        bao=np.exp(-tt*6.5)*np.clip(tt/0.01,0,1)
        i=int(bat_dau*sr);a[i:i+dai]+=np.sin(pha)*rung*bao
    a=np.asarray(a,dtype=float);a*=np.minimum(1,np.arange(len(a))/(sr*.004))
    a*=np.minimum(1,(len(a)-np.arange(len(a)))/(sr*.14))**2
    return a/max(1e-9,abs(a).max())*.85
