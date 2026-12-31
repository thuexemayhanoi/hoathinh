#!/usr/bin/env python3
"""Bảng soát phim: mỗi phân cảnh một khung giữa. python3 cong-cu/bang.py phim.mp4 phim.json ra.jpg [số khung mỗi cảnh] [bề ngang]"""
import sys,json,subprocess
P=json.load(open(sys.argv[2]));k=int(sys.argv[4]) if len(sys.argv)>4 else 1;w=int(sys.argv[5]) if len(sys.argv)>5 else 240;F=sorted({round((p['luc']+p['dai']*(j+.5)/k)*P['fps']) for p in P['phanCanh'] for j in range(k)});cot=10;e='+'.join(f'eq(n,{x})' for x in F)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-map','0:v','-vf',f"select='{e}',scale={w}:-2,tile={cot}x{-(-len(F)//cot)}:padding=3",'-fps_mode','vfr','-frames:v','1','-q:v','3',sys.argv[3]],check=True);print('bảng soát:',sys.argv[3],len(F),'khung')
