// mặt trăng: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN032',ten:'mặt trăng',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#f7ecd2', '#e3d3ae', '#c9b888', '#fff8e6', '#2a3550', '#ffd166'], ['#fdf3da', '#e8d8b4', '#d0be94', '#fffaf0', '#232c44', '#ffe3a3'], ['#f2e4c4', '#dbc49c', '#bfa87c', '#fdf6e0', '#303a58', '#ffcf87']][v];const r=n=>{const s=Math.sin(n*79.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
for(let x=-26;x<=26;x++)for(let y=-26;y<=26;y++){const d=x*x+y*y,d2=(x-13)*(x-13)+(y-4)*(y-4);
 if(d<=676&&d2>484)for(let z=-2;z<=2;z++)S(x,36+y,z,(x*3+y*5+90)%11===0?c3:(x+y)%7===0?c2:c1);}
for(const p of[[-16,44,4],[-10,28,3],[-19,34,2.4],[-6,48,2]])D(p[0],p[1],p[2],3,c3,1);
for(let i=0;i<34;i++){const x=-58+((i*41)%117),y=8+((i*29)%62);if(Math.hypot(x,y-36)>32){S(x,y,-4,c4);if(i%4===0){S(x-2,y,-4,c6);S(x+2,y,-4,c6);S(x,y-2,-4,c6);S(x,y+2,-4,c6);}}}
  return nh(null,k.ra());}};
