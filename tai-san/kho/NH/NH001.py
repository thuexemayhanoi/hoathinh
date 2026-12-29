# chủ đề mở đầu: giai dieu tu sang tac (60 giay, lap em)
import numpy as np
MA='NH001';TEN='chủ đề mở đầu'
def tao(sr):
    bpm=112;b=60/bpm;bars=28;n=int(sr*b*4*bars);a=np.zeros(n+sr*3)
    r=np.random.default_rng(11)
    def not_(t0,midi,dai,to,decay=3.4):
        f=440*2**((midi-69)/12);t=np.arange(int(sr*dai))/sr
        w=(1*np.sin(2*np.pi*f*t)+0.42*np.sin(4*np.pi*f*t)*np.exp(-t*5)
           +0.16*np.sin(6*np.pi*f*t)*np.exp(-t*8))*np.exp(-t*decay)
        w*=np.minimum(1,t/.005)*np.minimum(1,(dai-t)/.04)
        i=int(t0*sr);a[i:i+len(w)]+=w*to
    def trong(t0,loai,to):
        dai=.16 if loai=='kick' else .05;t=np.arange(int(sr*dai))/sr
        if loai=='kick':
            w=np.sin(2*np.pi*(110*t-260*t*t))*np.exp(-t*22)
        elif loai=='tom':
            w=np.sin(2*np.pi*(82*t-90*t*t))*np.exp(-t*14)
        else:
            w=r.standard_normal(len(t))*np.exp(-t*90)
            w=np.convolve(w,np.ones(3)/3,'same')
        i=int(t0*sr);a[i:i+len(w)]+=w*to
    hop=[(48, [0, 4, 7, 11]), (45, [0, 3, 7, 10]), (41, [0, 4, 7, 11]), (43, [0, 4, 7, 10])]
    giai=[72, 0, 76, 79, 81, 0, 79, 76, 74, 0, 72, 74, 76, 0, 0, 0, 72, 0, 76, 79, 84, 0, 81, 79, 76, 74, 72, 74, 72, 0, 0, 0]
    for o in range(bars):
        goc,quang=hop[o%4];T=o*4*b
        # be tram theo kieu rieng cua bai
        kieu='oct'
        if kieu=='half':
            not_(T,goc,b*3.6,.5,1.1)
        elif kieu=='walk':
            for k,buoc in enumerate([0,7,12,7]):not_(T+k*b,goc+buoc,b*.95,.42,2.2)
        elif kieu=='oct':
            for k in range(4):not_(T+k*b,goc+(12 if k%2 else 0),b*.9,.46,2.6)
        else:
            for k in range(8):not_(T+k*b/2,goc+(12 if k%4==3 else 0),b*.46,.4,3.4)
        # dem hop am o phach lech
        for k in range(4):
            for q in quang:not_(T+(k+.5)*b,goc+12+q,b*.48,.1,6.5)
        # giai dieu: mau 4 o nhip lap lai, o cuoi cua moi 8 o ha ve not chu
        for k in range(8):
            m=giai[(o%4)*8+k]
            if o%8==7 and k>=6:m=hop[0][0]+24 if k==6 else 0
            if m:not_(T+k*b/2,m,b*.92,.3,3.0)
        # nhip
        nhip='pop'
        if nhip in('pop','fast'):
            trong(T,'kick',.5);trong(T+2*b,'kick',.42)
            for k in range(8):
                if k%2==1:trong(T+k*b/2,'hat',.14)
        elif nhip=='soft':
            trong(T,'kick',.3)
            for k in (1,3):trong(T+k*b,'hat',.07)
        elif nhip=='tick':
            for k in range(4):trong(T+k*b,'hat',.06)
        elif nhip=='tom':
            trong(T,'tom',.55);trong(T+2.5*b,'tom',.4)
        elif nhip=='bell':
            for k in range(4):not_(T+k*b,goc+36+quang[k%len(quang)],b*1.6,.07,2.0)
    a[:len(a)-n]+=a[n:];a=a[:n]          # cuon duoi am ve dau: noi lap khong giat
    return a/abs(a).max()*.8
