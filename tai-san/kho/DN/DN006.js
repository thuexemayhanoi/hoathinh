// cột điện: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN006',ten:'cột điện',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#9aa3a8', '#6e787e', '#3a3f44', '#c93a2a', '#e8e2d4', '#7a4a26'], ['#a8b0b5', '#7c868d', '#2f3338', '#e4572e', '#f2ead8', '#8a5a34'], ['#8d979e', '#626c73', '#454b52', '#b3202a', '#ddd3bc', '#6b4a2f']][v];const r=n=>{const s=Math.sin(n*45.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
k.cot(0,96,y=>3.4-y*.014,y=>3.4-y*.014,(x,y,z)=>(y+90)%9===0?c2:c1,4);
H(-22,22,88,90,-2,2,c6);H(-17,17,78,80,-2,2,c6);
for(const x of[-20,-10,0,10,20]){k.cot(90,94,1.6,1.6,c5,2.4,x,0);S(x,95,0,c3);}
for(const x of[-15,0,15]){k.cot(80,83,1.4,1.4,c5,2.4,x,0);S(x,84,0,c3);}
for(const x of[-20,0,20])for(let i=0;i<=16;i++){const xx=x-24+i*3;S(xx,93-Math.round(Math.sin(i/16*3.14)*4),0,c3);}
k.cot(58,74,6.5,6.5,(x,y,z)=>y%5===0?c2:c3,3,10,0);H(4,16,74,75,-6,6,c2);
for(let i=0;i<5;i++)S(7+i*2,76,0,c5);
H(-4,4,34,44,4,4,c4);H(-2,2,37,41,5,5,c5);
for(let y=12;y<76;y+=7)S(4,y,2,c2);
  return nh(null,k.ra());}};
