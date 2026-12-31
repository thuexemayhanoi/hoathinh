// trưa nắng: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG002',ten:'trưa nắng',nen:['#5cb8f0', '#d8f2fc'],nang:{mau:'#fff6da',manh:2.6,huong:[.6,6,2]},moi:{tren:'#ffffff',duoi:'#cdeef7',manh:1.1},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*40.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<6;i++){const p=(r(i)+t*.12)%1;B(-85+p*170,66+((i*13)%16),-42+((i*29)%84),17,5,10,(x,y)=>y>72?'#ffffff':'#e8f4fa');}
for(let i=0;i<24;i++){const p=(r(i+6)+t*.7)%1;S(-80+p*160,4+r(i)*16,-40+((i*17)%80),'#fff8dd');}
  return nh(null,k.ra({phat:1,rung:0}));}};
