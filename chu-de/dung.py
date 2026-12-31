#!/usr/bin/env python3
"""Dựng ma-tran.xlsx, chu-de.json, CHU-DE.md từ chu-de/du-lieu.py và TAI-SAN.md, tai-san.json từ tai-san/du-lieu.py"""
import importlib.util as u,json,pathlib
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.utils import get_column_letter as L
G=pathlib.Path(__file__).resolve().parent
s=u.spec_from_file_location('d',G/'du-lieu.py');d=u.module_from_spec(s);s.loader.exec_module(d)
def nhom(m):return 'ABCDE'[(int(m[1:])-1)//10]
R=[{**dict(zip(d.KEYS,t)),'nhom':d.NHOM[nhom(t[0])]} for t in d.T]
(G/'chu-de.json').write_text(json.dumps(R,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
o=['# 50 chủ đề kênh Thu Hà','','Bản đọc nhanh trên điện thoại. Đủ cột ở `ma-tran.xlsx`. Điểm là đánh giá, không phải số đo.','']
o+=['**Làm thử trước (đợt 1):** '+', '.join(r['ma'] for r in R if r['dot']==1)+'. Đợt 2: 15 phim. Đợt 3: 30 phim, chỉ làm sau khi có số liệu.','']
for k,n in d.NHOM.items():
    o+=[f'## {n}','']
    for r in R:
        if r['nhom']==n:o+=[f"### {r['ma']}. {r['tua']}",'',f"**Luật:** {r['luat']}",'',f"**Chuyện:** {r['leo_thang']}",'',f"**Gài:** {r['chi_tiet_gai']}",'',f"**Cú lật:** {r['cu_lat']}",'',f"Thumbnail: {r['chu_thumbnail']} · Vai phụ: {r['vai_phu']} · Điểm {r['diem']}/10 · Đợt {r['dot']}",'']
(G/'CHU-DE.md').write_text('\n'.join(o),encoding='utf-8')
W=Workbook();F='Arial';vien=Border(*[Side(style='thin',color='E3D5C3')]*4)
MAU={'Luật lạ':'FFE3D3','Quy định lạ':'FFF1C9','Siêu năng lực':'D8F3EE','Phép thuật':'E9E1F7','Chưởng lực, võ lâm':'FBD9D6'}
def bang(ws,dau,hang,rong,to=None,cao=None):
    ws.append(dau)
    for c in ws[ws.max_row]:c.font=Font(name=F,bold=True,color='FFFFFF',size=11);c.fill=PatternFill('solid',fgColor='1F8F88');c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center');c.border=vien
    h0=ws.max_row;ws.row_dimensions[h0].height=32
    for r in hang:
        ws.append(list(r))
        n=1
        for c in ws[ws.max_row]:
            c.font=Font(name=F,size=10);c.alignment=Alignment(wrap_text=True,vertical='top');c.border=vien
            if c.value is not None and not str(c.value).startswith('='):n=max(n,-(-len(str(c.value))//max(1,int(rong[c.column-1]*1.05))))
        ws.row_dimensions[ws.max_row].height=max(18,13.5*n+5)
        if to:
            m=to(r)
            if m:
                for c in ws[ws.max_row][:3]:c.fill=PatternFill('solid',fgColor=m)
    for i,w in enumerate(rong,1):ws.column_dimensions[L(i)].width=w
    return h0
A=W.active;A.title='50 chủ đề'
cot=['Mã','Nhóm','Tựa','Luật hoặc tiền đề','Chuyện leo thang','Chi tiết gài → dùng lại','Cú lật cuối','Chữ thumbnail','Vai phụ chính','Điểm (đánh giá)','Độ khó','Đợt','Trạng thái','Nguồn ý','Ý gần nhất và khác ở đâu']
def trang(ma):
    # đọc phim/<mã>/checkpoint.json: có phim đã dựng thì ghi đúng trạng thái, đăng rồi mới tính là "Xong"
    f=pathlib.Path(__file__).resolve().parents[1]/'phim'/ma/'checkpoint.json'
    if not f.exists():return 'Chưa làm'
    return 'Xong' if json.loads(f.read_text(encoding='utf-8')).get('trang_thai')=='DA_DANG' else 'Đã dựng, chờ duyệt'
bang(A,cot,[(r['ma'],r['nhom'],r['tua'],r['luat'],r['leo_thang'],r['chi_tiet_gai'],r['cu_lat'],r['chu_thumbnail'],r['vai_phu'],r['diem'],r['do_kho'],r['dot'],trang(r['ma']),r['nguon'],r['y_gan_nhat']) for r in R],[7,15,38,38,52,40,48,20,16,10,9,7,12,20,42],to=lambda r:MAU[r[1]])
A.freeze_panes='D2';A.auto_filter.ref=f'A1:{L(len(cot))}{A.max_row}'
for r in A.iter_rows(min_row=2,min_col=3,max_col=3):r[0].font=Font(name=F,size=10,bold=True)
for r in A.iter_rows(min_row=2,min_col=10,max_col=12):
    for c in r:c.alignment=Alignment(horizontal='center',vertical='top')
B=W.create_sheet('Tổng quan',0);B['A1']='Kênh Thu Hà: ma trận 50 phim';B['A1'].font=Font(name=F,size=16,bold=True,color='1F8F88');B['A2']='Phố Vận Công: nơi ai cũng có nội công, phép thuật hay siêu năng lực, nên cái gì cũng phải có luật.';B['A2'].font=Font(name=F,size=11,italic=True);B.append([])
h=bang(B,['Nhóm','Số phim','Điểm trung bình (đánh giá)','Đợt 1','Đợt 2','Đợt 3','Đã làm'],[(n,f"=COUNTIF('50 chủ đề'!$B:$B,A{5+i})",f"=AVERAGEIF('50 chủ đề'!$B:$B,A{5+i},'50 chủ đề'!$J:$J)",*[f"=COUNTIFS('50 chủ đề'!$B:$B,$A{5+i},'50 chủ đề'!$L:$L,{k})" for k in(1,2,3)],f"=COUNTIFS('50 chủ đề'!$B:$B,$A{5+i},'50 chủ đề'!$M:$M,\"Xong\")") for i,n in enumerate(d.NHOM.values())]+[('Tổng','=SUM(B5:B9)',"=AVERAGE('50 chủ đề'!$J$2:$J$51)",'=SUM(D5:D9)','=SUM(E5:E9)','=SUM(F5:F9)','=SUM(G5:G9)')],[26,14,20,12,12,12,12],to=lambda r:MAU.get(r[0]))
for r in B.iter_rows(min_row=5,max_row=10,min_col=2,max_col=7):
    for c in r:c.alignment=Alignment(horizontal='center');c.number_format='0.0' if c.column==3 else '0'
for c in B[10]:c.font=Font(name=F,size=10,bold=True)
B['A12']='Đổi cột "Trạng thái" ở tab 50 chủ đề thành "Xong" thì bảng này tự đếm. Điểm là đánh giá của người viết, không phải số đo.';B['A12'].font=Font(name=F,size=10,italic=True)
bang(W.create_sheet('Nhân vật'),['Tên','Vai','Tính cách','Nhận ra bằng'],d.VAI,[20,28,52,60])
bang(W.create_sheet('Công thức phim'),['Mục','Làm thế nào','Căn cứ'],d.CT,[24,60,60])
bang(W.create_sheet('Bằng chứng'),['Video','Kênh','Lượt xem (đo 29/12/2026)','Tuổi video','Rút ra','Nguồn'],d.BANG,[50,24,18,12,44,46])
bang(W.create_sheet('Dò trùng báo cáo'),['Số trong báo cáo','Quyết định','Trùng hoặc lý do'],d.BC,[18,24,60],to=lambda r:'D8F3EE' if r[1].startswith(('giữ','viết')) else None)
# ---------- tài sản ----------
s=u.spec_from_file_location('t',G.parent/'tai-san/du-lieu.py');t=u.module_from_spec(s);s.loader.exec_module(t)
TS,TU=t.tinh({r['ma']:r['dot'] for r in R});assert [x['ma'] for x in TU]==[r['ma'] for r in R];TUA={r['ma']:r['tua'] for r in R}
(G.parent/'tai-san/tai-san.json').write_text(json.dumps(TS,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
NH=list(t.COT)+list(t.CHUNG);n1=len(t.COT)
D=W.create_sheet('Đếm tài sản',2);D['A1']='Tài sản cần cho 50 phim';D['A1'].font=Font(name=F,size=16,bold=True,color='1F8F88');D['A2']='Đếm từ ma trận, chưa phải từ kịch bản. Khi viết kịch bản sẽ thêm bớt vài món.';D['A2'].font=Font(name=F,size=11,italic=True);D.append([])
q="'Tài sản'!";hang=[(n,'Riêng từng phim' if k<n1 else 'Dùng chung mọi phim',f"=COUNTIF({q}$B:$B,A{5+k})",*[f"=COUNTIFS({q}$B:$B,$A{5+k},{q}$F:$F,{z})" for z in(1,2,3)],f'=COUNTIFS({q}$B:$B,$A{5+k},{q}$G:$G,"Qua máy chấm")',f'=COUNTIFS({q}$B:$B,$A{5+k},{q}$G:$G,"Đã duyệt")',f"=SUMPRODUCT(MAX(({q}$B$2:$B${len(TS)+1}=A{5+k})*{q}$D$2:$D${len(TS)+1}))" if k<n1 else 'mọi phim') for k,n in enumerate(NH)]
e=4+len(NH);hang+=[('Tổng','',*[f'=SUM({c}5:{c}{e})' for c in 'CDEFGH'],'')]
bang(D,['Nhóm','Loại','Số món','Đợt 1 (5 phim)','Đợt 2 thêm','Đợt 3 thêm','Qua máy chấm','Đã duyệt','Một món dùng nhiều nhất ở mấy phim'],hang,[30,24,12,14,14,14,14,12,24],to=lambda r:'FBD9D6' if 'Thu Hà' in r[0] else 'D8F3EE' if r[1].startswith('Dùng') else 'FFF1C9' if r[1] else None)
for r in D.iter_rows(min_row=5,max_row=e+1,min_col=3,max_col=9):
    for c in r:c.alignment=Alignment(horizontal='center',vertical='center')
for c in D[e+1]:c.font=Font(name=F,size=11,bold=True)
D.freeze_panes='A5'
TD=W.create_sheet('Tủ đồ Thu Hà',3);bang(TD,['Mã phim','Tựa','Bộ đồ','Phụ kiện','Kiểu tóc'],[(x['ma'],TUA[x['ma']],x['do'].replace(',',', '),x['phu_kien'].replace(',',', '),x['toc']) for x in TU],[10,56,40,46,20]);TD.auto_filter.ref=f'A1:E{TD.max_row}'
S=W.create_sheet('Tài sản',4);bang(S,['Mã','Nhóm','Tên','Số phim dùng','Dùng ở phim','Đợt','Trạng thái'],[(x['ma'],x['nhom'],x['ten'],x['so_phim'],', '.join(x['phim']),x['dot'],x['trang_thai']) for x in TS],[9,26,40,12,26,8,14],to=lambda r:'D8F3EE' if r[6]=='Đã duyệt' else 'FFF1C9' if r[6]=='Qua máy chấm' else None);S.auto_filter.ref=f'A1:G{S.max_row}'
dem=lambda **k:sum(all(x[a]==b for a,b in k.items()) for x in TS)
rieng=sum(x['nhom'] in t.COT for x in TS);m=['# Tài sản cho 50 phim Thu Hà','',f'**{len(TS)} món**: {rieng} món riêng từng phim, {len(TS)-rieng} món dùng chung. Đã duyệt {dem(trang_thai="Đã duyệt")}, qua máy chấm {dem(trang_thai="Qua máy chấm")}. Đếm từ ma trận, khi viết kịch bản sẽ thêm bớt vài món. Bảng đầy đủ ở `chu-de/ma-tran.xlsx`.','','| Nhóm | Số món | Qua máy chấm | Đã duyệt |','|---|---|---|---|']+[f'| {n} | {dem(nhom=n)} | {dem(nhom=n,trang_thai="Qua máy chấm")} | {dem(nhom=n,trang_thai="Đã duyệt")} |' for n in NH]+['','| Đợt | Phim | Món cần thêm |','|---|---|---|']+[f'| {z} | {p} | {dem(dot=z)} |' for z,p in((1,5),(2,15),(3,30))]+['','## Tủ đồ Thu Hà theo phim','']
for x in TU:m+=[f"**{x['ma']}** {x['do'].replace(',',' → ')}. Phụ kiện: {x['phu_kien'].replace(',',', ')}. Tóc: {x['toc']}.",'']
for n in NH:m+=[f'## {n} ({dem(nhom=n)})','',', '.join(({'Đã duyệt':'✅ ','Qua máy chấm':'🔎 '}.get(x['trang_thai'],''))+x['ten'] for x in TS if x['nhom']==n)+'.','']
(G.parent/'tai-san/TAI-SAN.md').write_text('\n'.join(m),encoding='utf-8')
lap=[(x['ten'],x['so_phim']) for x in TS if x['nhom'] in('Bộ đồ Thu Hà','Phụ kiện Thu Hà','Đạo cụ riêng','Phép riêng') and x['so_phim']>2];print(len(TS),'món, riêng',rieng,'| đợt',[dem(dot=z) for z in(1,2,3)],'| đã duyệt',dem(trang_thai='Đã duyệt'),'| qua máy',dem(trang_thai='Qua máy chấm'),'| lặp quá 2 phim:',lap or 'không')
# ---------- Excel giao việc cho Muse ----------
def giao():
    C=json.loads((G.parent/'tai-san/chuan.json').read_text(encoding='utf-8'));PM={r['ma']:r for r in R};X=Workbook();a=X.active;a.title='Việc cần làm'
    V=sorted((x for x in TS if x['lo']),key=lambda x:(x['lo'],x['ma'][:2],x['ma']));hang=[]
    for x in V:
        c=C[x['ma'][:2]];g=c.get('giay');co=f"{g[0]}–{g[1]} giây" if g else '; '.join([f"{n} {c[k][0]}–{c[k][1]}" for k,n in(('rong','rộng'),('cao','cao'),('sau','sâu'),('khoi','số khối')) if k in c]) or 'xem tab Chuẩn từng nhóm'
        f=PM.get(x['phim'][0]);hang.append((x['lo'],x['ma'],x['nhom'],x['ten'],x['file'],f"{f['ma']}. {f['tua']}. {f['luat']}" if f else 'Dùng chung cho mọi phim',', '.join(x['phim']),co,x['dot'],x['trang_thai']))
    MM={k:v for k,v in zip(list(dict.fromkeys(x['nhom'] for x in V)),['FFE3D3','FFF1C9','D8F3EE','E9E1F7','FBD9D6','E3EFD3','DCE8F7']*4)}
    bang(a,['Lô','Mã','Nhóm','Tên món','File phải tạo','Dùng trong phim nào, luật gì','Mã phim','Cỡ cho phép (khối)','Đợt','Trạng thái'],hang,[7,9,24,34,32,62,16,44,7,15],to=lambda r:MM[r[2]]);a.freeze_panes='E2';a.auto_filter.ref=f'A1:J{a.max_row}'
    b=X.create_sheet('Tiến độ',0);b['A1']='Giao việc cho Muse: tài sản kênh Thu Hà';b['A1'].font=Font(name=F,size=16,bold=True,color='1F8F88');b['A2']='Đọc tai-san/GIAO-MUSE.md trước khi làm. Bảng này tự đếm theo cột Trạng thái.';b['A2'].font=Font(name=F,size=11,italic=True);b.append([]);q="'Việc cần làm'!";n=max(x['lo'] for x in V)
    bang(b,['Lô','Số món','Chưa dựng','Qua máy chấm','Đã duyệt','Đợt','Gồm nhóm'],[(k,f'=COUNTIF({q}$A:$A,A{4+k})',*[f'=COUNTIFS({q}$A:$A,$A{4+k},{q}$J:$J,"{z}")' for z in('Chưa dựng','Qua máy chấm','Đã duyệt')],min(x['dot'] for x in V if x['lo']==k),', '.join(dict.fromkeys(x['nhom'] for x in V if x['lo']==k))) for k in range(1,n+1)]+[('Tổng',*[f'=SUM({c}5:{c}{4+n})' for c in 'BCDE'],'','')],[9,11,13,16,12,8,70])
    for r_ in b.iter_rows(min_row=5,max_row=5+n,max_col=6):
        for c in r_:c.alignment=Alignment(horizontal='center',vertical='center')
    for c in b[5+n]:c.font=Font(name=F,size=11,bold=True)
    b.freeze_panes='A5';NN={v:k for k,v in t.MA.items()}
    bang(X.create_sheet('Chuẩn từng nhóm'),['Mã nhóm','Nhóm','Đuôi file','Phải nộp gì','Cỡ cho phép (khối hoặc giây)'],[(k,NN[k],'.'+v['duoi'],v['nop'],'; '.join(f"{n_} {v[z][0]}–{v[z][1]}" for z,n_ in(('rong','rộng'),('cao','cao'),('sau','sâu'),('khoi','số khối'),('giay','dài (giây)')) if z in v)) for k,v in C.items()],[10,26,10,80,60])
    bang(X.create_sheet('Đã có sẵn'),['Mã','Nhóm','Tên món','Trạng thái'],[(x['ma'],x['nhom'],x['ten'],x['trang_thai']) for x in TS if not x['lo']],[10,26,40,16])
    for w in X:w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
    X.save(G.parent/'tai-san/tai-san.xlsx');print('Muse:',len(V),'món,',n,'lô')
giao()
for w in W:
    if w.title not in('Tổng quan','50 chủ đề','Đếm tài sản'):w.freeze_panes='A2'
    w.sheet_view.zoomScale=100;w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
W.save(G/'ma-tran.xlsx');print(len(R),'chủ đề')
