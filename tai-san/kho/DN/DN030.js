// mây khối: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN030',ten:'mây khối',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#ffffff', '#e8f2f8', '#c9dde8', '#fdf6e0', '#b8d4e8', '#f2c14e'], ['#fdfaf2', '#f0e8da', '#d8cbb2', '#fff3d6', '#c9b8a0', '#ff8fab'], ['#f2f6fa', '#dde8f0', '#b8c9d8', '#e8f2f8', '#9fb8cc', '#8fd0c5']][v];const r=n=>{const s=Math.sin(n*77.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
B(-34,26,0,30,15,20,(x,y,z)=>y<20?c3:y>34?c1:c2);
B(8,34,-4,36,19,23,(x,y,z)=>y<26?c3:y>44?c1:c2);
B(44,24,4,26,13,18,(x,y,z)=>y<18?c3:c2);
H(-52,58,14,15,-15,15,(x,y,z)=>(x*3+z*5+90)%2===0?undefined:((x+z+90)%7===0?c3:c2));
B(-62,44,-10,15,8,11,c2);B(66,48,8,13,7,10,c1);
for(let i=0;i<20;i++)S(-58+((i*37)%120),10+((i*13)%8),-18+((i*17)%37),c4);
  return nh(null,k.ra());}};
