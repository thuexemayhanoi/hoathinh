// chiều vàng: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG003',ten:'chiều vàng',nen:['#f2b879', '#ffe3b0'],nang:{mau:'#ffc98a',manh:2.0,huong:[-5,2.2,3]},moi:{tren:'#ffe0b8',duoi:'#ffb37a',manh:0.9},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*41.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<40;i++){const p=(r(i)+t*.4)%1;S(-85+p*170,5+r(i+3)*44,-45+((i*21)%90),i%4?'#ffd9a0':'#fff3d6');}
for(let i=0;i<8;i++){const p=(r(i+12)+t*.2)%1;B(-85+p*170,58+((i*9)%18),-40+((i*31)%80),15,4.4,9,'#f7cfa0');}
  return nh(null,k.ra({phat:1,rung:0}));}};
