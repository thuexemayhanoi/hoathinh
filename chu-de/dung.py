#!/usr/bin/env python3
"""Dựng ma-tran.xlsx, chu-de.json, CHU-DE.md từ du-lieu.py"""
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
bang(A,cot,[(r['ma'],r['nhom'],r['tua'],r['luat'],r['leo_thang'],r['chi_tiet_gai'],r['cu_lat'],r['chu_thumbnail'],r['vai_phu'],r['diem'],r['do_kho'],r['dot'],'Chưa làm',r['nguon'],r['y_gan_nhat']) for r in R],[7,15,38,38,52,40,48,20,16,10,9,7,12,20,42],to=lambda r:MAU[r[1]])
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
for w in W:
    if w.title not in('Tổng quan','50 chủ đề'):w.freeze_panes='A2'
    w.sheet_view.zoomScale=100;w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
W.save(G/'ma-tran.xlsx');print(len(R),'chủ đề')
