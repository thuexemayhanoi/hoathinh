#!/usr/bin/env python3
"""python3 phim/dung.py H06 <thư mục lời>  → kich-ban.md, phu-de.srt, loi.mp3 của phim.
Nguồn sửa: phim/<mã>/kich-ban.json. Thư mục lời do giong/doc.py loi tạo ra."""
import json,shutil,sys
from pathlib import Path
R=Path(__file__).resolve().parent;ma=sys.argv[1];P=R/ma;V=Path(sys.argv[2])
K=json.loads((P/'kich-ban.json').read_text(encoding='utf-8'));D=json.loads((V/'loi-do.json').read_text(encoding='utf-8'))
assert [c['chu'] for c in K]==[d['chu'] for d in D],'Lời đã sửa mà chưa thu lại: chạy giong/doc.py loi trước'
cd=next(x for x in json.loads((R.parent/'chu-de/chu-de.json').read_text(encoding='utf-8')) if x['ma']==ma)
pg=lambda t:f'{int(t//60)}:{int(t%60):02d}';sr=lambda t:f'{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(round(t%1*1000))%1000:03d}'
het=D[-1]['bat_dau']+D[-1]['giay'];o=[f"# {ma}. {cd['tua']}",'',f"Video dọc 9:16, lời dài **{pg(het)}**, {len(D)} câu. Giọng TH-001. Nghe: [loi.mp3](loi.mp3).",'',f"- **Luật:** {cd['luat']}",f"- **Chữ thumbnail:** {cd['chu_thumbnail']}",''];canh=''
for c,d in zip(K,D):
    if c['canh']!=canh:canh=c['canh'];o+=[f'## {canh}','']
    o+=[f"**{pg(d['bat_dau'])}** {c['chu']}  ",f"*Hình:* {c['hinh']}"+(f"  \n*Tiếng:* {c['tieng']}" if c['tieng'] else ''),'']
g=P/'ghi-chu.md'
if g.exists():o+=[g.read_text(encoding='utf-8').strip(),'']
(P/'kich-ban.md').write_text('\n'.join(o),encoding='utf-8')
(P/'phu-de.srt').write_text('\n'.join(f"{i}\n{sr(d['bat_dau'])} --> {sr(d['bat_dau']+d['giay'])}\n{d['chu']}\n" for i,d in enumerate(D,1)),encoding='utf-8')
shutil.copy(V/'loi.mp3',P/'loi.mp3');print(ma,pg(het),'trong khung 2:30–2:55' if 150<=het<=175 else 'NGOÀI KHUNG 2:30–2:55')
