// ghế nhựa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN013',ten:'ghế nhựa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#d92b2b', '#a31e1e', '#f2ead8', '#8a1f24', '#ffd166', '#ffffff'], ['#1d9e8e', '#14756a', '#e8f4f2', '#0f5c54', '#ffd166', '#ffffff'], ['#2a6fbf', '#1d508a', '#e3eef8', '#173f6b', '#ffb3c1', '#ffffff']][v];const r=n=>{const s=Math.sin(n*54.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);
for(let i=0;i<5;i++)H(-11,11,16,17,-10+i*5,-8+i*5,i%2?c2:c1);
for(const s of[-1,1]){L(s*10,16,s*13,0,9,c1,3);L(s*10,16,s*13,0,-9,c1,3);L(s*11,8,s*12,8,0,c2,2);}
for(let i=0;i<6;i++){const x=-10+i*4;for(let y=18;y<40;y++){const z=-11-Math.round(Math.sin((y-18)/22*1.4)*3);H(x,x+2,y,y,z,z,y>36?c2:c1);}}
H(-12,12,39,42,-14,-14,c1);H(-12,12,30,32,-13,-13,c2);
for(const s of[-1,1]){H(s*12-1,s*12+1,24,25,-10,10,c1);L(s*12,16,s*12,24,8,c2,2);}
S(0,20,11,c5);
  return nh(null,k.ra());}};
