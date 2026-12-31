// quạt điện: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN048',ten:'quạt điện',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#e8e2d4', '#c9bfa8', '#8a93a0', '#bfe3f2', '#d92b2b', '#5a6b78'], ['#f2ead8', '#d4c6a8', '#9aa3ad', '#d6f0fa', '#159a97', '#66757f'], ['#ddd3bc', '#b8a888', '#7c868d', '#a8d8ea', '#e4572e', '#4e5c66']][v];const r=n=>{const s=Math.sin(n*100.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
k.cot(0,3,13,13,c2,2.8);k.cot(3,6,9,9,c1,2.8);
k.cot(6,34,2.6,2.6,c6,3);H(-6,6,30,38,3,6,c1);
for(let i=0;i<4;i++)S(-4+i*3,34,7,i===0?c5:c6);
H(-7,7,42,56,-10,-4,c2);k.cot(44,54,5,5,c6,3,0,-12);
for(let i=0;i<3;i++){const a=i/3*6.283+.5;
 for(let d=4;d<20;d++){const w=Math.max(1,Math.round(Math.sin((d-4)/16*3.14)*5));
  for(let o=0;o<w;o++)S(Math.round(Math.cos(a)*d-Math.sin(a)*o),50+Math.round(Math.sin(a)*d+Math.cos(a)*o),-1,c4);}}
for(const rr of[8,13,18,22])R(0,50,rr,3,c3,1);
for(let i=0;i<24;i++){const a=i/24*6.283;L(0,50,Math.cos(a)*22,50+Math.sin(a)*22,3,c3,1);}
D(0,50,4.4,4,c5,2);
for(let i=0;i<=12;i++)S(10+Math.round(Math.sin(i*.9)*3),1,8+i,c6);
  return nh(null,k.ra());}};
