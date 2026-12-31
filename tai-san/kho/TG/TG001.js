// sáng sớm: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG001',ten:'sáng sớm',nen:['#a8c8e8', '#ffd9c0'],nang:{mau:'#ffdfb0',manh:1.5,huong:[-4,1.6,3]},moi:{tren:'#ffe8d8',duoi:'#ffc9a8',manh:0.8},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*39.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<26;i++){const p=(r(i)+t*.25)%1;B(-80+p*160,3+r(i+4)*7,-40+((i*23)%80),13,2.6,7,'#f7e8dc');}
for(let i=0;i<30;i++){const p=(r(i+9)+t*.5)%1;S(-85+p*170,10+r(i)*34,-45+((i*19)%90),i%3?'#fff3d6':'#ffd9a0');}
for(let i=0;i<5;i++){const p=(r(i+20)+t*.35)%1,x=-80+p*160,y=52+((i*11)%16);
 S(x,y,-30,'#4a5a6b');S(x-3,y+2,-30,'#4a5a6b');S(x+3,y+2,-30,'#4a5a6b');}
  return nh(null,k.ra({phat:1,rung:0}));}};
