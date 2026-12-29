// dây điện: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN007',ten:'dây điện',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2b2f36', '#454b52', '#c93a2a', '#f2c14e', '#159a97', '#8a93a0'], ['#23262f', '#3a3f4a', '#e4572e', '#ffd166', '#2a9d8f', '#9aa3ad'], ['#33302b', '#4e4a42', '#b3202a', '#ffa02c', '#1d7874', '#a8a29a']][v];const r=n=>{const s=Math.sin(n*46.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);
for(let w=0;w<5;w++){const y0=86-w*6,z=-10+w*5,sag=13+w*2;
 for(let x=-78;x<=78;x+=2){const y=y0-Math.round(sag*(1-(x/78)*(x/78)));H(x,x+1,y,y,z,z,w%2?c2:c1);}}
for(let w=0;w<3;w++){const y0=58-w*5,z=8-w*7;for(let x=-70;x<=70;x+=2){const y=y0-Math.round(10*(1-(x/70)*(x/70)));S(x,y,z,c1);}}
for(const x of[-52,-18,24,58]){L(x,74-Math.abs(x)*.06,x,64-Math.abs(x)*.06,0,c2,1);S(x,62-Math.abs(x)*.06,0,[c3,c4,c5,c3][(x+90)%4]);}
for(const x of[-38,-6,34]){S(x,78-Math.round(13*(1-(x/78)**2))+2,-10,c1);S(x-2,79-Math.round(13*(1-(x/78)**2))+2,-10,c1);S(x+2,79-Math.round(13*(1-(x/78)**2))+2,-10,c1);S(x,80-Math.round(13*(1-(x/78)**2))+2,-10,c2);}
for(const s of[-1,1])for(let w=0;w<5;w++)k.cot(84-w*6,88-w*6,2,2,c6,2.4,s*79,-10+w*5);
  return nh(null,k.ra());}};
