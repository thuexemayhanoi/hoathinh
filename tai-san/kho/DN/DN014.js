// bàn nhựa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN014',ten:'bàn nhựa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2a6fbf', '#1d508a', '#e8f0f8', '#173f6b', '#ffd166', '#d92b2b'], ['#d92b2b', '#a31e1e', '#f8e8e8', '#7c1616', '#8fd0c5', '#f2c14e'], ['#2e9e6b', '#1f7350', '#e6f4ec', '#17573c', '#ffd166', '#e4572e']][v];const r=n=>{const s=Math.sin(n*56.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<7;i++)H(-24,24,25,26,-15+i*5,-12+i*5,i%2?c2:c1);
H(-25,25,24,24,-16,16,c2);D(0,27,4,0,c4,1);
for(const sx of[-1,1])for(const sz of[-1,1])L(sx*20,24,sx*23,0,sz*12,c1,3);
for(const s of[-1,1]){L(-21,8,21,8,s*12,c2,2);L(s*21,8,s*21,8,-12,c2,2);}
k.cot(27,31,3,3,c6,2.6,-14,-6);H(-16,-12,31,32,-8,-4,c3);k.cot(27,30,2.6,2.6,c5,2.6,13,6);
H(6,16,27,27,-9,-2,c3);H(8,14,28,28,-7,-4,c6);
  return nh(null,k.ra());}};
