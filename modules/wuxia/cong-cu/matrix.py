#!/usr/bin/env python3
"""Dựng MASTER-MATRIX.xlsx từ dữ liệu thật của module: python3 cong-cu/matrix.py tam/vu-tru.json MASTER-MATRIX.xlsx
Không sửa tay file Excel. Sửa trong vu-tru/, thu-vien/, clip/, phim/ rồi chạy lại: node wuxia.mjs xuat."""
import json,sys
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.formatting.rule import CellIsRule,FormulaRule
from openpyxl.utils import get_column_letter as cot
from openpyxl.worksheet.datavalidation import DataValidation
G=Path(__file__).resolve().parents[1];U=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'));QA=json.loads((G/'thu-vien/qa.json').read_text(encoding='utf-8'));ra=sys.argv[2]
F='Arial';DAU=PatternFill('solid',fgColor='1F3A4D');CHAN=PatternFill('solid',fgColor='F4F7F9');MONG=Border(bottom=Side(style='thin',color='DDE3E7'));wb=Workbook();wb.remove(wb.active)
def bang(ten,dau,hang,rong,note=None,cao=None):
    w=wb.create_sheet(ten);w.sheet_view.showGridLines=False;r0=1
    if note:
        w.cell(1,1,note).font=Font(name=F,size=10,italic=True,color='51606B');w.merge_cells(start_row=1,start_column=1,end_row=1,end_column=len(dau));w.cell(1,1).alignment=Alignment(wrap_text=True,vertical='center');w.row_dimensions[1].height=32;r0=2
    for j,d in enumerate(dau,1):
        c=w.cell(r0,j,d);c.font=Font(name=F,size=10,bold=True,color='FFFFFF');c.fill=DAU;c.alignment=Alignment(wrap_text=True,vertical='center')
    for i,h in enumerate(hang,r0+1):
        for j,v in enumerate(h,1):
            c=w.cell(i,j,v);c.font=Font(name=F,size=10);c.alignment=Alignment(wrap_text=True,vertical='top');c.border=MONG
            if (i-r0)%2==0:c.fill=CHAN
        if cao:w.row_dimensions[i].height=cao
    for j,x in enumerate(rong,1):w.column_dimensions[cot(j)].width=x
    w.row_dimensions[r0].height=30;w.freeze_panes=w.cell(r0+1,3);w.auto_filter.ref=f'A{r0}:{cot(len(dau))}{r0+len(hang)}';return w,r0
nv=list(U['nv'].values());ph=list(U['phai'].values());ck=list(U['chieu'].values());noi=U['noi'];kb=U['kb'];CG=[c['ten'] for c in U['luat']['canhGioi']];BL={'kiem':'kiếm','dao':'đao','con':'côn','thuong':'thương','quat':'quạt','roi':'roi','chuong':'chưởng','tay':'quyền cước'}
vp=[[x.strip() for x in l.split('|')] for l in (G/'vu-tru/vat-pham.txt').read_text(encoding='utf-8').split('\n') if l.startswith('VP')]
tenNV={n['ma']:n['ten'] for n in nv};tenPH={p['ma']:p['ten'] for p in ph};tenKB={k['ma']:k['tua'] for k in kb};maDD={n['ten']:n['ma'] for n in noi}
def coVai(d):
    o={}
    for f in sorted((G/d).glob('*/cau-hinh.json')):
        c=json.loads(f.read_text(encoding='utf-8'))
        for v in c['vai'].values():
            if v.get('nv'):o.setdefault(v['nv'],[]).append(c['ma'])
    return o
dung={}
for d in('clip','phim'):
    for k,v in coVai(d).items():dung.setdefault(k,[]).extend(x for x in v if x not in dung.get(k,[]))
xNV={};
for k in kb:
    for m in k['nv']:xNV.setdefault(m,[]).append(k['ma'])
W={}
W['nv']=bang('Nhân vật',['Mã','Tên','Giới','Tuổi','Mã phái','Môn phái','Cảnh giới','Tên cảnh giới','Sở trường','Tính nội công','Vai trong truyện','Muốn gì','Giấu gì','Từ khóa tạo hình','Hung','Thủ','Xảo','Tĩnh','Tuyệt kỹ','Số phim có mặt','Đã lên hình ở'],[[n['ma'],n['ten'],n['gioi'],n['tuoi'],n['phai'] or '',None if not n['phai'] else f"=INDEX('Môn phái'!$B:$B,MATCH(E{i},'Môn phái'!$A:$A,0))",n['bac'],CG[n['bac']],BL.get(n['lo'],n['lo']),n['tinh'],n['vaiTro'],n['muon'],n['giau'],n['hinh'],*[n['tinhCach'][k] for k in('hung','thu','xao','tinh')],', '.join(n['tk']),None,', '.join(dict.fromkeys(dung.get(n['ma'],[])))] for i,n in enumerate(nv,3)],[8,17,7,7,8,17,8,16,12,10,32,28,30,26,7,7,7,7,22,9,16],'100 nhân vật, tất cả từ 18 tuổi trở lên. Hung/thủ/xảo/tĩnh (0–1) là số máy dùng để nhân vật tự chọn đòn. Tạo hình sinh tự động từ từ khóa và mã, nên tập nào cũng giống nhau.')
for i,n in enumerate(nv,3):
    c=W['nv'][0].cell(i,20,f"=COUNTIF('Kịch bản'!$G$3:$G$102,\"*\"&A{i}&\"*\")");c.font=Font(name=F,size=10)
    if not n['phai']:W['nv'][0].cell(i,6,'Ngoài các phái').font=Font(name=F,size=10)
W['ph']=bang('Môn phái',['Mã','Tên','Binh','Tính','Tôn chỉ','Môn quy riêng','Lời dối trong Đêm Tắt Đèn','Bối cảnh nhà','Màu chính','Màu viền','Số nhân vật','Số tuyệt kỹ','Số bí kíp, binh khí'],[[p['ma'],p['ten'],p['binh'],p['tinh'],p['tonChi'],p['monQuy'],p['loiDoi'],p['nha'],p['mau'],p['vien'],f"=COUNTIF('Nhân vật'!$E$3:$E$102,A{i})",f"=COUNTIF('Tuyệt kỹ'!$C$3:$C$302,A{i})",f"=COUNTIF('Bí kíp và binh khí'!$D$3:$D$102,A{i})"] for i,p in enumerate(ph,3)],[8,18,11,9,38,38,46,10,10,10,10,10,12],'20 môn phái. Mỗi phái giấu một lời dối từ Đêm Tắt Đèn: đó là lý do ngọn đèn tắt và là xương sống của 100 kịch bản.',46)
for i,p in enumerate(ph,3):
    for j,k in((9,'mau'),(10,'vien')):
        c=W['ph'][0].cell(i,j);c.fill=PatternFill('solid',fgColor=p[k][1:].upper());c.font=Font(name=F,size=9,color='FFFFFF' if sum(int(p[k][q:q+2],16) for q in(1,3,5))<380 else '000000')
dt={d['ma']:d for d in U['dt']};vf={d['ma']:d for d in U['vfx']}
W['tk']=bang('Tuyệt kỹ',['Mã','Tên','Mã phái','Môn phái','Cảnh giới cần','Tên cảnh giới','Loại','Tính','Mã động tác','Động tác','Mã kỹ xảo','Kỹ xảo','Tốn nội lực','Lực cộng thêm','QA máy (động tác, kỹ xảo)'],[[c['ma'],c['ten'],c['phai'],tenPH[c['phai']],c['bac'],CG[c['bac']],c['loai'],c['tinh'],c['dong'],dt[c['dong']]['ten'],c['vfx'],vf[c['vfx']]['ten'],c['ton'],c['luc'],f"=IF(AND(INDEX('Thư viện kỹ xảo'!$G:$G,MATCH(I{i},'Thư viện kỹ xảo'!$A:$A,0))=\"đạt\",INDEX('Thư viện kỹ xảo'!$G:$G,MATCH(K{i},'Thư viện kỹ xảo'!$A:$A,0))=\"đạt\"),\"đạt\",\"xem lại\")"] for i,c in enumerate(ck,3)],[8,24,8,17,9,16,16,8,10,24,10,24,9,9,14],'300 tuyệt kỹ, mỗi phái 15. Mỗi chiêu nối tới một động tác và một kỹ xảo có thật trong thư viện, máy dựng được ngay. Tên chiêu tự đặt.')
W['vp']=bang('Bí kíp và binh khí',['Mã','Tên','Loại','Mã phái','Công dụng','Cái giá','Đang ở đâu'],vp,[8,26,11,9,44,38,34],'50 bí kíp và 50 binh khí. Món nào cũng có cái giá phải trả, để làm mồi cho truyện.')
W['dd']=bang('Địa điểm',['Mã','Tên','Vùng','Mã bối cảnh 3D','Ánh sáng, thời tiết','Bảng / giờ / sắc','Kỹ xảo nền','Chuyện của nơi ấy','Số kịch bản dùng'],[[n['ma'],n['ten'],n['ben'],n['canh'],n['gio'],n['bo'],n['mt'] or '',n['chuyen'],f"=COUNTIF('Kịch bản'!$H$3:$H$102,\"*\"&B{i}&\"*\")"] for i,n in enumerate(noi,3)],[8,28,20,11,16,24,10,56,10],f"{len(noi)} địa điểm trong truyện. Chúng dùng chung 43 khung sân diễn của bộ bối cảnh 3D, khác nhau ở ánh sáng, mùa, thời tiết và góc máy: không phải mỗi nơi một bối cảnh dựng riêng.")
tt=[[t['ma'],k['ma'],k['tua'],t['loai'],t['chuyen'],', '.join(tenNV[m] for m in k['nv'] if tenNV[m] in t['chuyen']) or '(theo kịch bản)'] for k in kb for t in k['tt']]
W['tt']=bang('Tình tiết',['Mã','Mã kịch bản','Tựa','Loại','Tình tiết','Nhân vật nhắc tên'],tt,[8,10,28,12,76,30],'500 tình tiết: ân oán, tình yêu, tranh bá, bí ẩn. Mỗi kịch bản có 5.')
W['kb']=bang('Kịch bản',['Mã','Tựa','Phần','Phút dự kiến','Truyện một câu','Nhân vật','Mã nhân vật','Địa điểm','Tình tiết 1','Tình tiết 2','Tình tiết 3','Tình tiết 4','Tình tiết 5','Mức hoàn thành','Trạng thái'],[[k['ma'],k['tua'],k['phan'],k['phut'],k['truyen'],', '.join(tenNV[m] for m in k['nv']),', '.join(k['nv']),'; '.join(k['noi']),*[f"[{t['loai']}] {t['chuyen']}" for t in k['tt']],'kịch bản đủ thoại' if k['ma']=='KB001' else 'đề cương 5 tình tiết','đã dựng phim pilot P01' if k['ma']=='KB001' else 'TODO'] for k in kb],[8,28,26,8,46,30,24,34,34,34,34,34,34,16,18],'100 đề cương phim dài 10–20 phút. Chỉ KB001 có kịch bản đủ thoại (rút gọn thành phim pilot P01 hơn 8 phút). 99 phim còn lại là đề cương: "node wuxia.mjs nhap KBxxx" dựng bản nháp chạy được, thoại vẫn phải viết.',76)
w,r0=W['kb'];dv=DataValidation(type='list',formula1='"TODO,IN_PROGRESS,QA_PASS,PUBLISHED,đã dựng phim pilot P01"',allow_blank=False);w.add_data_validation(dv);dv.add('O3:O102')
LO={'GD':'Giao đấu','BK':'Kiếm và binh khí','KC':'Khinh công','SH':'Sinh hoạt, biểu cảm','VC':'Hiệu ứng võ công','MT':'Hiệu ứng môi trường','CM':'Máy quay'};tv=[]
for d in [*U['dt'],*U['vfx'],*U['may']]:
    q=QA['muc'][d['ma']];o=q['do'];p=d['ma'][:2];do=f"nhanh nhất {o['vmax']} m/s, chân thấp nhất {o['ymin']} m" if 'vmax' in o else f"phủ {o['hien']}% khung thử, {o['ms']} ms" if 'hien' in o else f"giữ chủ thể {o['trong']} mốc, gần nhất {o['gan']} m"
    tv.append([d['ma'],LO[p],d['ten'],d['nhom'],d.get('dai') or '',q['v'],q['may'],q['xem'] or 'cần xem lại',do,d['nguon']])
W['tv']=bang('Thư viện kỹ xảo',['Mã','Bộ','Tên','Nhóm','Giây','Phiên bản','QA máy','Ngày người xem','Số đo','Nguồn (khóa thế, bộ phát)'],tv,[8,18,28,18,7,11,13,13,38,90],f"{len(tv)} mục. Phiên bản là mã băm của nguồn: sửa mục nào thì mục đó tự về \"cần xem lại\". QA máy đo khi chạy thật; cột ngày là lần xem trên bảng khung hình, mỗi mục 3–6 khung, chưa phải xem từng chuyển động ở tốc độ thật.")
for r in range(3,3+len(tv)):W['tv'][0].cell(r,10).alignment=Alignment(wrap_text=False,vertical='top');W['tv'][0].cell(r,10).font=Font(name='Consolas',size=8,color='51606B')
sp=[]
for d in('clip','phim'):
    for f in sorted((G/d).glob('*/cau-hinh.json')):
        c=json.loads(f.read_text(encoding='utf-8'));x=f.parent/'qa-xem.json';m=f.parent/'qa-may.json';X=json.loads(x.read_text(encoding='utf-8')) if x.exists() else {};Q=json.loads(m.read_text(encoding='utf-8')) if m.exists() else {};D=X.get('muc',{});sp.append([c['ma'],'Clip thử' if d=='clip' else 'Phim',c['ten'],X.get('thu',''),next((t['gia_tri'] for t in Q.get('do',[]) if t['ten'].startswith('độ dài')),''),f"{c.get('rong',1920)}×{c.get('cao',1080)}",('đạt' if Q['dat_ky_thuat'] else 'chưa đạt') if Q else 'chưa chạy',*[D.get(k,'') for k in('hinh','chuyenDong','amThanh','ke')],None,'; '.join(X.get('conYeu',[]))])
W['sp']=bang('Sản phẩm và QA',['Mã','Loại','Tên','Thử chức năng gì','Giây','Khung hình','QA máy','Hình','Chuyển động','Âm thanh','Kể chuyện','Điểm người xem','Còn yếu ở đâu'],sp,[8,10,26,40,8,12,14,8,11,10,10,11,60],'Điểm máy và điểm người xem tách riêng. Điểm người xem do trợ lý chấm sau khi xem bảng khung của video thật, thang 10, đạt từ 7; chủ kênh xem lại và sửa được bốn cột vàng.')
for r in range(3,3+len(sp)):
    c=W['sp'][0].cell(r,12,f'=IF(COUNT(H{r}:K{r})=0,"",ROUND(AVERAGE(H{r}:K{r}),1))');c.font=Font(name=F,size=10,bold=True);c.number_format='0.0'
    for j in range(8,12):W['sp'][0].cell(r,j).fill=PatternFill('solid',fgColor='FFFF00' if False else 'FFF6CC');W['sp'][0].cell(r,j).font=Font(name=F,size=10,color='0000FF')
luat=[[l['ma'],l['ten'],'; '.join(f'{a} {p} {b}' for a,p,b in l['khi']),'; '.join(f'{a} {p} {b}' for a,p,b in l['thi']),l['vi']] for l in U['luat']['luat']]
W['lu']=bang('Luật giang hồ',['Mã','Tên luật','Khi','Thì','Vì sao'],luat,[8,30,56,60,46],'Rule Engine đọc đúng bảng này (du-lieu/luat.json). Sửa ở file json rồi chạy lại.')
n=len(luat)+5;w=W['lu'][0]
for i,c in enumerate([['Bậc','Cảnh giới','Mô tả'],*[[i,c['ten'],c['ta']] for i,c in enumerate(U['luat']['canhGioi'])]]):
    for j,v in enumerate(c,1):
        x=w.cell(n+i,j,v);x.font=Font(name=F,size=10,bold=i==0);x.alignment=Alignment(wrap_text=True,vertical='top')
# —— dã sử 53 phim: tính từ da-su/phim.txt và da-su/nhan-vat.txt ——
DS=json.loads(Path(sys.argv[1]).with_name('da-su.json').read_text(encoding='utf-8'));T9=DS['ten'];nvs={n['ma']:n for n in DS['nv']};PHE={'aulac':'Âu Lạc','haiba':'Hai Bà Trưng','ngo':'Ngô, Đinh, Tiền Lê','dan':'dân binh','ly':'nhà Lý','tran':'nhà Trần','lamson':'Lam Sơn','hautran':'Hậu Trần','tayson':'Tây Sơn','nui':'miền núi','han':'quân Hán','luong':'quân Lương','duong':'quân Đường','namhan':'Nam Hán','tong':'quân Tống','nguyen':'quân Nguyên','minh':'quân Minh','thanh':'quân Thanh'}
def tq(k):a,b=k.split(':');return f"{PHE.get(a,a)}: {DS['LQ'][b]}"
def tt9(k,L):return ', '.join(tq(x) if k=='quan' else T9[k].get(x,x) for x in L)
thieu={p['so']:[] for p in DS['phim']}
for s,k,m in DS['thieu']:thieu.setdefault(s,[]).append(f'{k} {m}')
W['ds']=bang('53 phim cần gì',['Số','Mã','Tên phim','Nhân vật có tên','Số vai','Bối cảnh','Quần chúng','Thú','Thuyền','Quân','Đồ vật, vật cầm tay','Động tác riêng','Kỹ xảo riêng','Tiếng nền','Nhạc','Còn thiếu'],[[p['so'],p['ma'],p['ten'],', '.join(nvs[m]['ten'] for m in p['vai']),len(p['vai']),tt9('canh',p['canh']),tt9('qc',p['qc']),tt9('thu',p['thu']),tt9('thuyen',p['thuyen']),tt9('quan',p['quan']),tt9('do',p['do']),tt9('dt',p['dt']),tt9('vfx',p['vfx']),', '.join(p['am']),', '.join(p['nhac']),', '.join(thieu[p['so']]) or 'không'] for p in DS['phim']],[6,7,26,46,8,40,34,18,26,40,46,46,40,18,20,12],'Mỗi phim cần món nào và kho đã có chưa. Sửa ở da-su/phim.txt rồi chạy lại node wuxia.mjs xuat. Nói cười, đi lại, đánh nhau dùng chung nên không ghi.')
LOAI={'S':'Có trong sử','T':'Truyền thuyết, thần tích','H':'Hư cấu'};tenP={p['so']:p['ten'] for p in DS['phim']}
W['dn']=bang('Nhân vật 53 phim',['Mã','Tên','Giới','Tuổi','Nhóm','Nguồn gốc','Là ai','Trang phục','Cầm gì','Giọng','Số phim','Phim'],[[n['ma'],n['ten'],n['gioi'],n['tuoi'],n['nhom'],LOAI.get(n['loai'],n['loai']),n['vai'],T9['qc'].get(n['bo'],n['bo']),n['cam'],n['giong'],len(n['phim']),', '.join(tenP.get(s,str(s)) for s in n['phim'])] for n in DS['nv']],[8,30,7,7,26,22,46,40,11,16,8,60],'Một người dùng lại cho mọi phim có mặt. Gọi trong kịch bản bằng mã DS…; lính và dân không tên gọi bằng QC:<bộ đồ>:<số>:<cầm gì>.')
TEN_L={'canh':'Bối cảnh','qc':'Trang phục quần chúng','thu':'Thú','thuyen':'Thuyền','quan':'Đám quân','do':'Đồ vật, vật cầm tay','dt':'Động tác','vfx':'Kỹ xảo','am':'Tiếng nền','nhac':'Nhạc'};kho=[]
for k in TEN_L:
    for m,ps in sorted(DS['dung'][k].items(),key=lambda x:-len(x[1])):kho.append([TEN_L[k],m,tq(m) if k=='quan' else T9.get(k,{}).get(m,m),len(ps),', '.join(map(str,ps))])
W['kh']=bang('Kho dùng chung 53 phim',['Loại','Mã','Tên','Số phim dùng','Phim số'],kho,[24,16,44,12,90],'Một món làm một lần, nhiều phim dùng. Xếp theo số phim dùng nhiều nhất.')
# tổng quan đứng đầu
t=wb.create_sheet('Tổng quan',0);t.sheet_view.showGridLines=False
for j,x in enumerate([34,14,14,14,60],1):t.column_dimensions[cot(j)].width=x
def o(r,c,v,**k):
    x=t.cell(r,c,v);x.font=Font(name=F,size=k.get('co',10),bold=k.get('dam',False),color=k.get('mau','000000'));x.alignment=Alignment(wrap_text=True,vertical='center',horizontal=k.get('ngang'));return x
o(1,1,'MASTER MATRIX · VŨ TRỤ CHÍN BẾN',co=16,dam=True,mau='1F3A4D');o(2,1,'Sinh tự động từ dữ liệu của module modules/wuxia. Không sửa tay, trừ cột điểm người xem và trạng thái kịch bản.',mau='51606B');t.merge_cells('A2:E2')
for j,v in enumerate(['Hạng mục','Yêu cầu','Có thật','Đủ chưa','Ghi chú'],1):
    c=o(4,j,v,dam=True,mau='FFFFFF');c.fill=DAU
def dem(s,d='A'):return f"=COUNTA('{s}'!${d}$3:${d}$2000)"
def dtv(p):return f"=COUNTIF('Thư viện kỹ xảo'!$A$3:$A$2000,\"{p}*\")"
R9=[('53 phim: đã tính tài sản',53,dem('53 phim cần gì'),'Mỗi phim một dòng, cột cuối là món còn thiếu'),('53 phim: không thiếu món nào',53,"=COUNTIF('53 phim cần gì'!$P$3:$P$200,\"không\")",'Đối chiếu với kho bằng cong-cu/tai-san.mjs'),('53 phim: nhân vật có tên',229,dem('Nhân vật 53 phim'),f"{sum(len(p['vai']) for p in DS['phim'])} lượt vai, dùng lại giữa các phim")]
R=[('Nhân vật',100,dem('Nhân vật'),''),('Môn phái',20,dem('Môn phái'),''),('Tuyệt kỹ',300,dem('Tuyệt kỹ'),'Mỗi chiêu trỏ tới động tác và kỹ xảo có thật'),('Bí kíp và binh khí',100,dem('Bí kíp và binh khí'),''),('Địa điểm',200,dem('Địa điểm'),f'Dùng chung {DS["tong"]["canh"]} khung sân diễn 3D, khác ánh sáng và thời tiết'),('Tình tiết',500,dem('Tình tiết'),''),('Kịch bản phim 10–20 phút',100,dem('Kịch bản'),'1 kịch bản đủ thoại, 99 đề cương'),
('Chuyển động giao đấu',100,dtv('GD'),''),('Kiếm và binh khí',100,dtv('BK'),''),('Khinh công',50,dtv('KC'),''),('Hiệu ứng võ công',100,dtv('VC'),''),('Hiệu ứng môi trường',50,dtv('MT'),''),('Sinh hoạt, biểu cảm',100,dtv('SH'),''),('Kỹ thuật máy quay',50,dtv('CM'),''),('Clip mẫu 10–15 giây',10,"=COUNTIF('Sản phẩm và QA'!$B$3:$B$200,\"Clip thử\")",''),('Phim pilot 8–10 phút',1,"=COUNTIF('Sản phẩm và QA'!$B$3:$B$200,\"Phim\")",'')]
R+=R9
for i,(a,b,c,d) in enumerate(R,5):
    o(i,1,a);o(i,2,b,ngang='center',mau='0000FF');o(i,3,c,ngang='center');o(i,4,f'=IF(C{i}>=B{i},"đủ","thiếu "&(B{i}-C{i}))',ngang='center');o(i,5,d,mau='51606B')
    for j in range(1,6):t.cell(i,j).border=MONG
q=5+len(R)+1
for j,v in enumerate(['Kiểm định','Số mục','','Tỉ lệ','Ghi chú'],1):
    c=o(q,j,v,dam=True,mau='FFFFFF');c.fill=DAU
N="COUNTA('Thư viện kỹ xảo'!$A$3:$A$2000)"
for i,(a,b,d) in enumerate([('Thư viện: QA máy đạt',"=COUNTIF('Thư viện kỹ xảo'!$G$3:$G$2000,\"đạt\")",'Máy chạy thật từng mục rồi đo'),('Thư viện: còn cần xem lại',"=COUNTIF('Thư viện kỹ xảo'!$H$3:$H$2000,\"cần xem lại\")",'Mục vừa sửa sau lần xem gần nhất')],q+1):
    o(i,1,a);o(i,2,b,ngang='center');c=o(i,4,f'=B{i}/{N}',ngang='center');c.number_format='0.0%';o(i,5,d,mau='51606B')
i=q+3;o(i,1,'Clip và phim: điểm người xem từ 7');o(i,2,"=COUNTIF('Sản phẩm và QA'!$L$3:$L$200,\">=7\")",ngang='center');c=o(i,4,f"=B{i}/COUNTA('Sản phẩm và QA'!$A$3:$A$200)",ngang='center');c.number_format='0.0%';o(i,5,'Xem từng dòng ở bảng Sản phẩm và QA',mau='51606B')
DO,XA=PatternFill('solid',bgColor='F8D7DA'),PatternFill('solid',bgColor='D5EDDB');t.conditional_formatting.add(f'D5:D{4+len(R)}',CellIsRule(operator='equal',formula=['"đủ"'],fill=XA));t.conditional_formatting.add(f'D5:D{4+len(R)}',FormulaRule(formula=['LEFT(D5,5)="thiếu"'],fill=DO));W['tv'][0].conditional_formatting.add('G3:G2000',CellIsRule(operator='notEqual',formula=['"đạt"'],fill=DO));t.freeze_panes='A5'
for s in wb.worksheets:s.sheet_properties.tabColor={'Tổng quan':'B3261E','Sản phẩm và QA':'E8A33D','Thư viện kỹ xảo':'3A7CA5','53 phim cần gì':'2E7D5B','Nhân vật 53 phim':'2E7D5B','Kho dùng chung 53 phim':'2E7D5B'}.get(s.title,'6B7D8A')
wb.save(ra);print(ra,len(wb.sheetnames),'bảng')
