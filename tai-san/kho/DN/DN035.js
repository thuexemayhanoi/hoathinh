// nhà cao tầng xa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN035',ten:'nhà cao tầng xa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#a8b8c4', '#7c8f9e', '#ffe3a3', '#5a6b78', '#c9d4dc', '#e4572e'], ['#b8c4cc', '#8a9aa6', '#ffd98a', '#66757f', '#d8e0e6', '#f2c14e'], ['#9fb0bc', '#72848f', '#fff0b8', '#4e5c66', '#bcc9d2', '#159a97']][v];const r=n=>{const s=Math.sin(n*83.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const T=[[-58,26,80],[-30,20,58],[-4,30,94],[28,22,68],[56,26,84]];
for(const[cx,w,h]of T){H(cx-w/2,cx-w/2,0,h,-8,8,(x,y,z)=>y%8===0||Math.abs(z)===8?c2:undefined);H(cx+w/2,cx+w/2,0,h,-8,8,(x,y,z)=>y%8===0||Math.abs(z)===8?c2:undefined);H(cx-w/2,cx+w/2,0,h,8,8,(x,y)=>y%16===0||Math.abs(x-cx)>=w/2-1?c2:undefined);
 H(cx-w/2-1,cx+w/2+1,h,h+1,-9,9,(x,y,z)=>Math.abs(z)>7||Math.abs(x-cx)>w/2?c4:undefined);
 for(let y=8;y<h-4;y+=9)for(let x=cx-w/2+4;x<cx+w/2-2;x+=6)
  H(x,x+2,y,y+3,8,8,r(x*31+y*7+cx)<.38?c3:c1);
 H(cx-5,cx+5,h+3,h+9,-4,4,c5);L(cx,h+9,cx,h+18,0,c4,1);S(cx,h+19,0,c6);}
H(-72,72,0,10,14,20,(x,y,z)=>y===10&&(z===20||(x+90)%12===0)?'#8a5a34':(z===20?'#6b4426':undefined));
for(let x=-66;x<=66;x+=12)H(x,x+6,3,7,21,21,c3);
  return nh(null,k.ra());}};
