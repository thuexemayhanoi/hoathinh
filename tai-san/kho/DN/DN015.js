// ghế đá: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN015',ten:'ghế đá',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#9aa3a8', '#6e787e', '#c9cfd4', '#4e7a4e', '#8fd07a', '#f2c14e'], ['#a89f92', '#7c7264', '#d8d0c0', '#5c8a5c', '#a5d68f', '#e4572e'], ['#8d979e', '#626c73', '#bcc4ca', '#3e6b4e', '#6fce7e', '#ff8fab']][v];const r=n=>{const s=Math.sin(n*57.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
H(-30,30,15,17,-10,10,(x,y,z)=>(x+z+90)%7===0?c2:c3);
for(let y=24;y<42;y++){const z=-11-Math.round((y-24)*.22);H(-30,30,y,y,z,z+1,(x,yy)=>(x+yy)%8===0?c2:c1);}
H(-31,31,42,44,-16,-12,c3);
for(const s of[-1,1]){H(s*24-3,s*24+3,0,15,-7,7,(x,y,z)=>y<4?c4:c2);L(s*24,18,s*24,30,-8,c2,4);D(s*24,8,4,10,c3,1);}
for(let i=0;i<26;i++)S(-28+((i*23)%57),19,-8+((i*13)%17),i%3?c5:c6);
for(let i=0;i<14;i++)S(-26+((i*31)%53),0,14+((i*7)%6),c5);
  return nh(null,k.ra());}};
