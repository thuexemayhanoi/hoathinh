#!/usr/bin/env python3
"""Nghe lại bằng model lớn những câu model nhỏ nghi sai: ~/.vieneu-tts/venv/bin/python am-thanh/nghe_lai.py phim/P01 [clip/CL01 …]
Đọc lời trong tam/kho-loi, ghi điểm mới vào kho và vào khau.json của phim. Câu nào vẫn sai quá 6% thì in ra để thu lại hoặc sửa lời; --xoa thì xóa bản thu hỏng để lần chạy sau thu lại."""
import json,sys,os,time
from pathlib import Path
M=Path(__file__).resolve().parents[1];sys.path[:0]=[str(M.parents[1]/'giong')]
os.environ['ASR']=os.environ.get('ASR_LON') or str(Path.home()/'.vieneu-tts/models/whisper-large-v3-turbo')
import soundfile as sf,doc
kho=M/'tam/kho-loi';ban={}
for j in kho.glob('*.json'):
    d=json.loads(j.read_text(encoding='utf-8'));ban.setdefault((d['chu'],d['giay']),(j,d))
for p in [a for a in sys.argv[1:] if not a.startswith('--')]:
    kf=M/p/'khau.json';K=json.loads(kf.read_text(encoding='utf-8'));L=[k for k,c in K.items() if c.get('sai_loi',0)>.06];print(p,len(L),'câu cần nghe lại',flush=True);con=[]
    for i,k in enumerate(L):
        c=K[k];b=ban.get((c['chu'],c['giay']))
        if not b:print(k,'không còn bản thu trong kho');continue
        j,d=b;x,_=sf.read(j.with_suffix('.wav'));t=time.time();noi=doc.tp.to_spoken(c['chu'],doc.lex);s=round(float(doc.sai(x,noi)),3);nghe=doc.asr.transcribe(x,doc.SR) if s>.06 else ''
        c['sai_loi']=d['sai_loi']=s;j.write_text(json.dumps(d,ensure_ascii=False),encoding='utf-8');print(f"{i+1}/{len(L)} {c['nv']} {s} {time.time()-t:.0f}s {c['chu'][:80]}",('| NGHE RA: '+str(nghe)) if nghe else '',flush=True)
        if s>.06:
            con.append(k)
            if '--xoa' in sys.argv:j.unlink();j.with_suffix('.wav').unlink();K.pop(k)
    kf.write_text('{\n'+',\n'.join(f' "{k}": {json.dumps(v,ensure_ascii=False,separators=(",",":"))}' for k,v in K.items())+'\n}\n',encoding='utf-8');print(p,'còn sai',len(con),'câu',flush=True)
