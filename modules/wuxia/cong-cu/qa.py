#!/usr/bin/env python3
"""QA MÁY: python3 cong-cu/qa.py phim.mp4 phim.json khau.json am.json phu-de.srt ra.json. Chỉ đo kỹ thuật. Điểm thẩm mỹ do người (hoặc AI) xem hình chấm riêng ở qa-xem.json."""
import sys,json,re,subprocess,os
import numpy as np
mp4,pj,kj,aj,srt,ra=sys.argv[1:7];P=json.load(open(pj));K=json.load(open(kj)) if os.path.exists(kj) else {};A=json.load(open(aj));D=[];fps=P['fps']
def dk(ten,ok,gt,yc):D.append(dict(ten=ten,dat=bool(ok),gia_tri=gt,yeu_cau=yc))
J=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',mp4]));v=next(s for s in J['streams'] if s['codec_type']=='video');a=next((s for s in J['streams'] if s['codec_type']=='audio'),None);dai=float(J['format']['duration'])
dk('khung hình',v['width']>=1280 and v['height']>=720,f"{v['width']}x{v['height']}",'≥ 1280x720');dk('số khung/giây',abs(eval(v['r_frame_rate'])-fps)<1e-6,v['r_frame_rate'],fps);dk('mã hóa',v['codec_name']=='h264' and v['pix_fmt']=='yuv420p' and v.get('color_space')=='bt709',f"{v['codec_name']} {v['pix_fmt']} {v.get('color_space')}",'h264 yuv420p bt709');dk('độ dài khớp kịch bản dựng',abs(dai-P['dai'])<.25,round(dai,2),round(P['dai'],2))
W,H=192,108;R=subprocess.Popen(['ffmpeg','-loglevel','error','-i',mp4,'-map','0:v','-vf',f'scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE).stdout;F=[]
while True:
    b=R.read(W*H)
    if len(b)<W*H:break
    F.append(np.frombuffer(b,np.uint8))
F=np.array(F,dtype=np.uint8);n=len(F);d=np.zeros(max(1,n))  # từng khúc 2000 khung cho phim dài khỏi tràn bộ nhớ
for i in range(1,n,2000):q=F[i-1:min(n,i+2000)].astype(np.int16);d[i:i+len(q)-1]=np.abs(np.diff(q,axis=0)).mean(1)
dk('tổng số khung',abs(n-round(P['dai']*fps))<=2,n,round(P['dai']*fps))
dung=[];i=1
while i<n:
    j=i
    while j<n and d[j]<.02:j+=1
    if j-i>=fps*.5:dung.append([round(i/fps,1),round((j-i)/fps,1)])
    i=j+1
the=[(p['luc'],p['luc']+p['dai']) for p in P['phanCanh'] if p.get('the')];chu=[x for x in dung if any(a-.05<=x[0] and x[0]+x[1]<=b+.1 for a,b in the)];dung=[x for x in dung if x not in chu]
dk('đứng hình trên 0,5 giây',not dung,dung or (f'{len(chu)} chỗ, đều là thẻ chữ đứng yên cho người xem đọc' if chu else []),'không có (thẻ chữ thì được)')
den=[];i=0
while i<n:
    j=i
    while j<n and F[j].mean()<4:j+=1
    if j-i>fps*.8:den.append([round(i/fps,1),round((j-i)/fps,1)])
    i=j+1
dk('màn đen trên 0,8 giây',len([x for x in den if x[0]<dai-2])==0,den,'không có (trừ cuối phim)');chay=[int((f>=250).mean()*100) for f in F[::12]];dk('khung cháy trắng quá 45%',sum(c>45 for c in chay)<=max(1,len(chay)*.004),sum(c>45 for c in chay),'≤ 0,4% số khung mẫu')
S=[]
for p in P['phanCanh']:
    x=int(round(p['luc']*fps));y=min(n,int(round((p['luc']+p['dai'])*fps)));s=d[x+1:y]
    if len(s):S.append(dict(id=p['id'],may=p['may']['ma'],giay=[p['luc'],round(p['dai'],2)],dong=round(float(np.median(s)),2),sang=int(F[x:y].mean()),tuong_phan=int(F[x:y].std())))
it=[s['id'] for s in S if s['dong']<.05];dk('phân cảnh gần như ảnh tĩnh',len(it)<=len(S)*.03,it,'≤ 3% số phân cảnh');mo=[s['id'] for s in S if s['tuong_phan']<9 or s['sang']<9];dk('phân cảnh quá tối hoặc quá nhạt',len(mo)<=len(S)*.04,mo,'≤ 4%')
L=json.load(open(os.path.join(os.path.dirname(pj),'lien.json'))) if os.path.exists(os.path.join(os.path.dirname(pj),'lien.json')) else None
if L:dk('máy quay hoặc người nhảy giữa cảnh',len(L['loi'])<=max(1,L['khung']*.0008),len(L['loi']),'≤ 0,08% số khung')
dk('âm lượng',abs(A['lufs']+14)<=.6 or A.get('giu_nho',False),A['lufs'],'-14 ±0,6 LUFS (cảnh không lời, ít tiếng thì giữ nhỏ)');dk('tiếng không bị kéo to quá mức',A.get('khuech_dai_db',0)<=12,A.get('khuech_dai_db','bản trộn cũ, chưa đo'),'≤ 12 dB');dk('đỉnh thật',A['dinh_that']<=-1,A['dinh_that'],'≤ -1 dBTP');dk('bộ hãm đỉnh không làm méo',A.get('meo_ham_dinh',0)<=-30,A.get('meo_ham_dinh','bản trộn cũ, chưa đo'),'≤ -30 dB ở 2–8 kHz');dk('có âm thanh trong file',a is not None,a and a['codec_name'],'có')
if K:
    loi=[e for e in P['am'] if e['k']=='LOI'];dk('giọng to hơn nền (trung vị, dB)',A['giong_hon_nen_db']>=9,A['giong_hon_nen_db'],'≥ 9');dk('câu bị nhạc lấn',len(A['cau_kho_nghe'])<=max(1,len(loi)*.05),A['cau_kho_nghe'],'≤ 5% số câu');gm=[(K[e['id']].get('meo','thu bằng khâu cũ, cần thu lại'),K[e['id']]['chu'][:40]) for e in loi if K[e['id']].get('meo',0)>-30];dk('giọng không bị ép rè',not gm,f'{len(gm)} câu: {gm[:3]}' if gm else max(K[e['id']]['meo'] for e in loi),'mọi câu ≤ -30 dB');u=A.get('nen_duoi_loi_db',0);dk('tiếng nền (gió, suối, dế) nhỏ hơn lời',u is None or u>=18,u,'≥ 18 dB');sai=[(round(K[e['id']]['sai_loi'],3),K[e['id']]['chu'][:50]) for e in loi if K[e['id']]['sai_loi']>.12];dk('máy nghe lại: câu sai trên 12%',len(sai)<=max(1,len(loi)*.04),sai,'≤ 4% số câu')
    s=open(srt,encoding='utf-8').read();ph=lambda x:re.sub(r'[\s…]+',' ',x.replace('...',' ')).strip();sc=ph(' '.join(' '.join(b.split('\n')[2:]) for b in s.strip().split('\n\n')));kb=ph(' '.join(K[e['id']]['chu'] for e in sorted(loi,key=lambda e:e['t'])));dk('phụ đề đúng từng chữ',sc==kb,len(s.strip().split('\n\n')),'trùng kịch bản');q=[[int(a)*3600+int(b)*60+int(c)+int(e_)/1000 for a,b,c,e_ in re.findall(r'(\d+):(\d+):(\d+),(\d+)',x)] for x in re.findall(r'.* --> .*',s)];dk('phụ đề không chồng nhau',all(x[0]<x[1] for x in q) and all(x[1]<=y[0]+.001 for x,y in zip(q,q[1:])),len(q),'thời gian tăng dần')
    hl=[(e2['t']-(e1['t']+K[e1['id']]['giay'])) for e1,e2 in zip(sorted(loi,key=lambda e:e['t']),sorted(loi,key=lambda e:e['t'])[1:])];dk('lời chồng lời',all(x>-.02 for x in hl),round(min(hl),2) if hl else None,'không có')
dat=all(x['dat'] for x in D);json.dump(dict(ma=P['ma'],dat_ky_thuat=dat,do=D,phan_canh=S,dung_luong_MB=round(int(J['format']['size'])/1e6,1)),open(ra,'w'),ensure_ascii=False,indent=1)
for x in D:print('✔' if x['dat'] else '✘',x['ten'],'·',x['gia_tri'],'· cần',x['yeu_cau'])
print('KỸ THUẬT:','đạt' if dat else 'CHƯA ĐẠT');sys.exit(0 if dat else 1)
