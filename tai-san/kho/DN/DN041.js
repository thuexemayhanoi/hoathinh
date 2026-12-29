// tủ quần áo: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN041',ten:'tủ quần áo',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#a87c50', '#86603a', '#e8dcc4', '#d92b2b', '#2a6fbf', '#f2c14e'], ['#b08a5e', '#93704a', '#f2ead8', '#159a97', '#e4572e', '#ffd166'], ['#9c7250', '#7c5a3e', '#e3d5bc', '#7b5ea7', '#2f8f6e', '#ff8fab']][v];const r=n=>{const s=Math.sin(n*91.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-28,28,0,78,-12,-12,(x,y)=>(x+90)%2===0?undefined:c2);for(const s of[-1,1])H(s*28-1,s*28+1,0,78,-12,12,(x,y,z)=>Math.abs(z)===12||y%14===0?c2:undefined);
H(-30,30,78,80,-13,13,(x,y,z)=>y===80||Math.abs(z)===13?c1:undefined);H(-30,30,0,4,-13,13,(x,y,z)=>z===13?c2:undefined);
H(-28,-2,16,76,12,12,(x,y)=>(x+90)%9===0?c2:c1);H(-24,-6,22,70,13,13,(x,y)=>x===-24||x===-6||y===22||y===70?c2:undefined);
for(let i=0;i<=12;i+=3){const x=4+i*2.4,z=12+i*1.1;H(Math.round(x),Math.round(x)+5,16,76,Math.round(z),Math.round(z),(xx,y)=>(xx+90)%9===0?c2:c1);}
H(0,26,71,71,-8,8,c2);
for(let i=0;i<5;i++){const x=3+i*5;L(x,71,x,65,0,c2,1);
 H(x-2,x+2,42,65,1,1,[c4,c5,c6,c3,c4][i]);}
H(-28,28,6,15,12,12,c1);for(const x of[-18,14])H(x-6,x+6,10,11,13,13,c2);
S(-5,48,14,c2);H(-22,8,80,90,-9,9,(x,y,z)=>y===90||Math.abs(z)===9||x===-22||x===8?c4:undefined);H(-22,8,84,86,-10,10,(x,y,z)=>Math.abs(z)===10?c2:undefined);H(-12,-2,90,93,-3,3,c2);
  return nh(null,k.ra());}};
