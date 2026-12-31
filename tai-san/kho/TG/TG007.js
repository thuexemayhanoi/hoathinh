// mưa rào: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG007',ten:'mưa rào',nen:['#5a6b7d', '#93a5b5'],nang:{mau:'#b8c9d8',manh:0.7,huong:[-1,4,3]},moi:{tren:'#7d8fa0',duoi:'#4e5c6b',manh:0.6},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*46.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<120;i++){const p=(r(i)+t*1.7)%1,x=-86+((i*37)%173)+p*14,y=78-p*78,z=-46+((i*23)%92);
 for(let d=0;d<5;d++)S(x-d*.8,y+d*1.7,z,d<2?'#dff0fa':'#a8c8dd');}
for(let i=0;i<8;i++){const p=(r(i+30)+t*.18)%1;B(-85+p*170,72+((i*7)%12),-42+((i*31)%84),18,5.4,10,(x,y)=>y>76?'#7d8fa0':'#5a6b7d');}
for(let i=0;i<20;i++){const x=-78+((i*41)%157),z=-40+((i*19)%80);R(x,1,2.6+((i*7)%4),z,'#b8d8ea',1);}
  return nh(null,k.ra({phat:1,rung:0}));}};
