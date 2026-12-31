#!/usr/bin/env python3
"""Phụ đề rời khớp từng cụm chữ chạy trên hình: python3 phim/may/srt.py H06 ra.srt"""
import sys,json,re,pathlib
G=pathlib.Path(__file__).resolve().parents[2];ma,ra=sys.argv[1:3];K=json.loads((G/'phim'/ma/'khau-hinh.json').read_text(encoding='utf-8'));NG=re.compile(r'[.!?…:]["”\']?$')
def cum(c):
    w=c['tu'];chu=c['chu'].split();L=[];q=[]
    for i,x in enumerate(w):
        t=chu[i] if i<len(chu) else x[2];q.append((x[0],x[1],t));d=len(' '.join(v[2] for v in q))
        if NG.search(t) or (d>=24 and t.endswith(',')) or d>=34:L.append(q);q=[]
    if q:
        if len(q)<2 and L:L[-1]+=q
        else:L.append(q)
    return L
g=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,s%60,round(s%1*1000)%1000)
def gop(L):
    # cụm quá ngắn (dưới 0.9 giây) nhập với cụm kế trong cùng câu cho kịp đọc
    i=0
    while i<len(L)-1:
        n=len(' '.join(v[2] for v in L[i]+L[i+1]))
        if (L[i][-1][1]-L[i][0][0]<.9 or L[i+1][-1][1]-L[i+1][0][0]<.6) and n<=46:L[i]=L[i]+L.pop(i+1)
        else:i+=1
    return L
M=[q for c in K for q in gop(cum(c))];O=[]
for i,q in enumerate(M):
    a=max(0,q[0][0]-.04);b=min(q[-1][1]+.35,M[i+1][0][0]-.05) if i+1<len(M) else q[-1][1]+.35
    O.append(f"{i+1}\n{g(a)} --> {g(max(b,q[-1][1]))}\n{' '.join(v[2] for v in q)}\n")
pathlib.Path(ra).write_text('\n'.join(O),encoding='utf-8');print(len(O),'cụm phụ đề')
