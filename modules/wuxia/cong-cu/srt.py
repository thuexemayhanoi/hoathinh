#!/usr/bin/env python3
"""Phụ đề khớp từng tiếng: python3 cong-cu/srt.py phim.json khau.json ra.srt"""
import sys,json,re
P=json.load(open(sys.argv[1]));K=json.load(open(sys.argv[2]));NG=re.compile(r'[.!?…:]["”\']?$');g=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,s%60,round(s%1*1000)%1000);M=[]
for e in sorted((e for e in P['am'] if e['k']=='LOI'),key=lambda e:e['t']):
    k=K[e['id']];w=k['tu'];chu=k['chu'].split();L=[];q=[]
    if len(chu)!=len(w):  # dấu ba chấm đứng riêng không có tiếng
        c2=[];
        for x in chu:
            if re.search(r'\w',x) or not c2:c2.append(x)
            else:c2[-1]+=' '+x
        if c2 and not re.search(r'\w',c2[0]) and len(c2)>1:c2[1]=c2[0]+' '+c2[1];c2=c2[1:]
        chu=c2
    for i,x in enumerate(w):
        t=chu[i] if i<len(chu) else x[2];q.append((x[0],x[1],t));d=len(' '.join(v[2] for v in q))
        con=next((len(' '.join(chu[i+1:j+1])) for j in range(i,len(chu)) if NG.search(chu[j])),99)  # còn một hai chữ nữa là hết câu thì giữ lại cho trọn
        if (NG.search(t) and d>=14) or (d>=30 and t.endswith(',')) or (d>=44 and (con>12 or d>=58)):L.append(q);q=[]
    if q:
        if L and (len(q)<3 or q[-1][1]-q[0][0]<.7) and len(' '.join(v[2] for v in L[-1]+q))<=56:L[-1]+=q
        else:L.append(q)
    M+=[(e['t']+q[0][0],e['t']+q[-1][1],' '.join(v[2] for v in q)) for q in L]
O=[]
for i,(a,b,t) in enumerate(M):
    b=min(b+.45,M[i+1][0]-.09) if i+1<len(M) else b+.6;  # câu sau hiện sớm 0,05 giây nên câu trước phải tắt trước nữa
    O.append(f"{i+1}\n{g(max(0,a-.05))} --> {g(b)}\n{t}\n")
open(sys.argv[3],'w',encoding='utf-8').write('\n'.join(O));print(len(O),'dòng phụ đề')
