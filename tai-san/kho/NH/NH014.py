# kết phim: valse 3/4 chậm, dây ấm + chuông thưa, tự sáng tác (khoảng 65 giây, lặp êm)
# Khác hẳn các bài 4/4 còn lại: nhịp ba, giai điệu nốt dài ở quãng trầm, không trống/hi-hat,
# cấu trúc thưa -> đầy dần ở giữa -> lắng về hợp âm chủ ở cuối để nối vòng.
import numpy as np
MA='NH014';TEN='kết phim'
def tao(sr):
    bpm=66;b=60/bpm;bars=24;n=int(sr*b*3*bars);a=np.zeros(n+sr*4)
    r=np.random.default_rng(14014)
    def them(t0,w):
        i=int(t0*sr);a[i:i+len(w)]+=w
    def day(t0,midi,dai,to):
        # dây ấm: sóng cơ bản trội, hài yếu, rung nhẹ, vào/ra chậm
        f=440*2**((midi-69)/12);t=np.arange(int(sr*dai))/sr
        rung=0.05*np.sin(2*np.pi*4.6*t)*np.minimum(1,t/.5)
        w=(np.sin(2*np.pi*f*t+rung)+0.16*np.sin(4*np.pi*f*t)*np.exp(-t*1.6)
           +0.04*np.sin(6*np.pi*f*t)*np.exp(-t*3.0))
        w*=np.minimum(1,t/.09)*np.minimum(1,(dai-t)/.35)**1.5
        them(t0,w*to)
    def tram(t0,midi,dai,to):
        f=440*2**((midi-69)/12);t=np.arange(int(sr*dai))/sr
        w=(np.sin(2*np.pi*f*t)+0.22*np.sin(4*np.pi*f*t)*np.exp(-t*2.2))
        w*=np.minimum(1,t/.03)*np.minimum(1,(dai-t)/.5)**1.5
        them(t0,w*to)
    def chuong(t0,midi,to):
        f=440*2**((midi-69)/12);t=np.arange(int(sr*2.2))/sr
        w=(np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*4)
           +0.12*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*9))*np.exp(-t*1.9)
        w*=np.minimum(1,t/.004)
        them(t0,w*to)
    def xoa(t0,to):
        # tiếng xoa nhẹ như chổi quét ở phách 2-3, chỉ đoạn giữa bài
        dai=.28;t=np.arange(int(sr*dai))/sr
        w=r.standard_normal(len(t));w=np.convolve(w,np.ones(24)/24,'same')
        w*=np.sin(np.pi*t/dai)**2
        them(t0,w*to)
    # (gốc trầm, các quãng của hợp âm) — vòng Si thứ -> Sol -> Rê -> La, cuối về Rê
    Bm=(47,[0,3,7]);G=(43,[0,4,7]);D=(38,[0,4,7]);A=(45,[0,4,7]);Em=(40,[0,3,7])
    hop=[Bm,G,D,A, Bm,G,Em,A, Bm,G,D,A, Bm,G,Em,A, Bm,G,D,A, Bm,G,A,D]
    # giai điệu: mỗi ô nhịp 3 phách, (nốt midi, phách bắt đầu, dài theo phách)
    giai=[
        [(66,0,1.5),(69,1.5,1.5)],[(67,0,2),(66,2,1)],[(69,0,1),(74,1,2)],[(73,0,1.5),(69,1.5,1.5)],
        [(71,0,2),(69,2,1)],[(67,0,1),(71,1,1),(74,2,1)],[(76,0,2),(74,2,1)],[(73,0,3)],
        [(74,0,1),(71,1,1),(69,2,1)],[(71,0,2.5),(67,2.5,.5)],[(66,0,1.5),(69,1.5,1.5)],[(76,0,1),(73,1,2)],
        [(71,0,1.5),(74,1.5,1.5)],[(74,0,1),(71,1,2)],[(76,0,1.5),(71,1.5,1.5)],[(73,0,2),(69,2,1)],
        [(66,0,2),(69,2,1)],[(67,0,3)],[(69,0,1.5),(66,1.5,1.5)],[(64,0,2),(66,2,1)],
        [(71,0,1),(69,1,1),(66,2,1)],[(67,0,2),(71,2,1)],[(69,0,1.5),(73,1.5,1.5)],[(74,0,3)],
    ]
    for o in range(bars):
        goc,quang=hop[o];T=o*3*b
        # mức đầy: 0 thưa (đầu/cuối), 1 vừa, 2 đầy nhất ở giữa
        muc=0 if o<4 or o>=20 else (2 if 10<=o<16 else 1)
        to_giai=.30 if muc==0 else .34
        # bè trầm: nốt gốc phách 1, nốt năm phách 3 (kiểu valse), trầm hơn khi đầy
        tram(T,goc,b*2.6,.46)
        tram(T+2*b,goc+7,b*.95,.26)
        if muc>=1:
            # đệm hợp âm ở phách 2 và 3, rải nhẹ từng nốt
            for ph in (1,2):
                for j,q in enumerate(quang):
                    day(T+ph*b+j*.07,goc+24+q,b*.85,.085)
            xoa(T+b,.05);xoa(T+2*b,.04)
        if muc==2:
            # bè đối đáp trầm hơn giai điệu một quãng tám, chỉ đoạn cao trào
            for m,ph,dai in giai[o]:
                day(T+ph*b,m-12,dai*b,.11)
        for m,ph,dai in giai[o]:
            day(T+ph*b,m,dai*b+.25,to_giai)
        # chuông điểm cuối mỗi 4 ô nhịp, thưa và nhỏ
        if o%4==3:
            chuong(T+2*b,giai[o][-1][0]+12,.06)
    a[:len(a)-n]+=a[n:];a=a[:n]          # cuốn đuôi âm về đầu: nối lặp không giật
    return a/abs(a).max()*.82
