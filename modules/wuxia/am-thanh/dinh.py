"""ĐỈNH và MÉO. Mọi chỗ cần giữ đỉnh tiếng dưới trần đều gọi ham(), không dùng tanh hay cắt ngọn trên giọng, nhạc, bản trộn: bẻ cong sóng sinh âm giả ở 2–8 kHz, tai nghe thành tiếng rè."""
import numpy as np
from scipy.ndimage import minimum_filter1d
from scipy.signal import resample_poly,oaconvolve,stft,butter,sosfiltfilt,hilbert,decimate
SR=48000
def ham(x,tran=.9,cua=.06):
    """hạ âm lượng êm quanh chỗ vượt trần rồi trả lại, hình sóng giữ nguyên. Đo đỉnh thật (nội suy 4 lần), không trễ. cua: bề rộng cửa sổ, dài hơn một chu kỳ giọng trầm nên không rung theo giọng"""
    y=x if x.ndim==2 else x[:,None];n=len(y);d=np.zeros(n);B=30*SR
    for c in range(y.shape[1]):
        for i in range(0,n,B):
            a=max(0,i-64);b=min(n,i+B+64);u=np.abs(resample_poly(y[a:b,c],4,1)).reshape(-1,4).max(1);d[i:min(n,i+B)]=np.maximum(d[i:min(n,i+B)],u[i-a:i-a+min(B,n-i)])
    if d.max()<=tran:return x
    d=np.maximum(d,np.r_[d[1:],0]);w=int(cua*SR)|1;k=np.hanning(w+2)[1:-1];k/=k.sum();g=minimum_filter1d(np.minimum(1,tran/np.maximum(d,1e-9)),w,mode='nearest');g=oaconvolve(np.pad(g,w//2,mode='edge'),k,'valid')
    return x*(g if x.ndim==1 else g[:,None])
def meo(x,y,to=.25):
    """y là x sau khi qua một khâu giữ đỉnh. Trả mức méo (dB so với tiếng) ở dải nặng nhất trong 2–8 kHz, lấy ở các khung to nhất. Thay đổi âm lượng chậm không tính là méo. Dưới -30 là sạch, trên -20 là nghe rè"""
    h=SR//100;m=min(len(x),len(y))//h;a=x[:m*h].reshape(m,h);b=y[:m*h].reshape(m,h);g=(a*b).sum(1)/((a*a).sum(1)+1e-9);e=y[:m*h]-x[:m*h]*np.interp(np.arange(m*h),np.arange(m)*h+h/2,g)
    f,_,E=stft(e,SR,nperseg=2048);_,_,Y=stft(y[:m*h],SR,nperseg=2048);E=np.abs(E)**2;Y=np.abs(Y)**2;k=Y.sum(0);k=k>=np.quantile(k,1-to)
    return float(max(10*np.log10((E[(f>=p)&(f<q)][:,k].sum()+1e-12)/(Y[(f>=p)&(f<q)][:,k].sum()+1e-9)) for p,q in((2000,4000),(4000,8000))))
def chenh_rung(x):
    """độ to trừ phần rung 20–160 Hz (dB, có trọng số tai người). Tai nghe rung cỡ này là rè rè. Sáo 27, đàn tranh 16, tạp âm 10, răng cưa 55 Hz 1. Tiếng kéo dài nên từ 12 trở lên"""
    B=[100,200,300,400,510,630,770,920,1080,1270,1480,1720,2000,2320,2700,3150,3700,4400,5300,6400,7700,9500];L=lambda a,b,f,t:butter(2,[a,b] if b else a,t,fs=f,output='sos');R=T=1e-12;x=x[:len(x)//24*24]
    for a,b in zip(B,B[1:]):
        e=np.abs(hilbert(sosfiltfilt(L(a,b,SR,'band'),x)));e=decimate(decimate(e,6,ftype='fir'),4,ftype='fir');f=(a*b)**.5;w=(12194**2*f**4/((f*f+20.6**2)*((f*f+107.7**2)*(f*f+737.9**2))**.5*(f*f+12194**2)))**2;R+=w*np.mean(sosfiltfilt(L(20,160,2000,'band'),e)**2);T+=w*np.mean(sosfiltfilt(L(12,None,2000,'low'),e)**2)
    return float(10*np.log10(T/R))
