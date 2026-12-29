// mưa phùn: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG008',ten:'mưa phùn',nen:['#a8b8c2', '#d8e2e8'],nang:{mau:'#e3edf2',manh:0.9,huong:[-1.4,4,3]},moi:{tren:'#c4d2da',duoi:'#93a5b0',manh:0.7},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*48.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<90;i++){const p=(r(i)+t*.55)%1,x=-84+((i*31)%169)+p*7,y=72-p*72,z=-44+((i*17)%88);
 S(x,y,z,'#eef6fa');S(x-.5,y+1.6,z,'#cfdee8');}
for(let i=0;i<12;i++){const p=(r(i+14)+t*.14)%1;B(-85+p*170,8+((i*11)%20),-42+((i*27)%84),16,3.4,8,'#e2ebf0');}
  return nh(null,k.ra({phat:1,rung:0}));}};
