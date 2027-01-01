#!/usr/bin/env python3
"""Bộ đi kèm phim để đăng: python3 cong-cu/xuat-kem.py phim.json phim/<MÃ>/seo.json phim.mp4 phu-de.srt anh-bia.jpg ra.json
Điền mốc chương theo phim thật, đo lại file, soát giới hạn của YouTube. Không đăng đi đâu."""
import sys,json,subprocess,os,re
P=json.load(open(sys.argv[1],encoding='utf-8'));S=json.load(open(sys.argv[2],encoding='utf-8'));mp4,srt,bia,ra=sys.argv[3:7]
the={p['the']['chu'].get('TEN'):p['luc'] for p in P['phanCanh'] if p.get('the')}
for c in P.get('chu',[]):
    if c['kieu']=='tua':the.setdefault(c['chu'],c['t0'])  # chữ tựa nằm trên cảnh cũng là mốc chương
g=lambda s:'%d:%02d'%(s//60,s%60)
ch=[(t,0 if m==0 else the[m]) for t,m in S['chuong']];q=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate','-of','json',mp4]));dai=float(q['format']['duration']);hinh=next(s for s in q['streams'] if s['codec_type']=='video')
mo='\n'.join(S['moTa']).replace('{{CHUONG}}','\n'.join(f'{g(t)} {n}' for n,t in ch)).replace('{{PHUT}}',str(round(dai/60))).replace('{{HASHTAG}}',' '.join(S['hashtag']))
the_=[];n=0
for k,_ in S['tuKhoa']:
    c=len(k)+(2 if ' ' in k else 0)+1
    if n+c<=480:the_.append(k);n+=c
loi=[]
if len(S['tieuDe'])>100:loi.append('tiêu đề quá 100 ký tự')
if len(mo)>5000:loi.append('mô tả quá 5000 ký tự')
if any(b[1]-a[1]<10 for a,b in zip(ch,ch[1:])) or len(ch)<3:loi.append('chương ngắn hơn 10 giây hoặc ít hơn 3 chương')
if any(s['codec_type']=='subtitle' for s in q['streams']):loi.append('file phim còn kèm phụ đề bên trong')
if os.path.getsize(bia)>2_000_000:loi.append('ảnh bìa quá 2 MB')
if loi:sys.exit('CHƯA ĐẠT: '+'; '.join(loi))
json.dump({'tieuDe':S['tieuDe'],'tieuDeDuPhong':S['tieuDeDuPhong'],'moTa':mo,'tuKhoa':the_,'hashtag':S['hashtag'],
 'metadata':{'ma':P['ma'],'ngonNgu':'vi','ngonNguLoi':'vi','danhMuc':'Film & Animation','danhMucId':1,'danhChoTreEm':False,'nhanAI':'Có. Giọng nói tạo bằng AI, hình hoạt hình 3D dựng bằng máy tính.','thoiLuong':g(dai),'thoiLuongGiay':round(dai,2),'khung':f"{hinh['width']}x{hinh['height']}",'fps':P['fps'],'danhSachPhat':S['danhSachPhat'],'cheDo':'Chưa đăng, chờ chủ kênh duyệt'},
 'chuong':[{'moc':g(t),'giay':round(t,2),'ten':n} for n,t in ch],
 'tuKhoaLuotTim':{'nguon':S['nguonTuKhoa'],'luotTimMoiThang':{k:v for k,v in S['tuKhoa']}},
 'binhLuanGhim':S['binhLuanGhim'],'shortsGoiY':S['shortsGoiY'],
 'tep':{'phim':os.path.basename(mp4),'phuDe':os.path.basename(srt),'anhBia':os.path.basename(bia)}},open(ra,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('bộ đi kèm: đủ,',len(the_),'từ khóa,',len(ch),'chương,',len(mo),'ký tự mô tả')
