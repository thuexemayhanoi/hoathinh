// sương mù: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG010',ten:'sương mù',nen:['#b8c2c9', '#e2e8ec'],nang:{mau:'#e8eef2',manh:0.6,huong:[-1,3.4,3]},moi:{tren:'#cdd6dc',duoi:'#9fb0ba',manh:0.65},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*50.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<14;i++){const p=(r(i)+t*.16)%1;B(-90+p*180,4+((i*13)%22),-44+((i*29)%88),24,4.6,11,(x,y)=>y>12?'#eef3f6':'#c9d4da');}
for(let i=0;i<30;i++){const p=(r(i+8)+t*.3)%1;S(-84+p*168,6+r(i)*26,-44+((i*21)%88),'#f2f6f8');}
  return nh(null,k.ra({phat:1,rung:0}));}};
