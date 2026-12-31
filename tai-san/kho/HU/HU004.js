// bụi khối: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU004',ten:'bụi khối',dai:1.4,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*42.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<11;i++){const a=i/11*6.283,d=4+t*(16+r(i)*22),cx=Math.cos(a)*d,cz=Math.sin(a)*d*.72,cy=4+t*9+r(i+3)*5,rr=5+t*8+r(i+7)*4;
 B(cx,cy,cz,rr,rr*.55,rr*.8,(x,y,z)=>y>cy+rr*.25?'#d8c3a5':(x+z+90)%4===0?'#a98f6e':'#c2a982');}
B(0,5+t*6,0,9+t*10,5+t*4,8+t*8,(x,y)=>y>8+t*6?'#e3d0b0':'#bfa27c');
for(let i=0;i<40;i++){const a=r(i)*6.283,d=t*(20+r(i+4)*34);S(Math.cos(a)*d,2+r(i+9)*12*t,Math.sin(a)*d*.7,'#8a7355');}
  return nh(null,k.ra({phat:1,rung:0}));}};
