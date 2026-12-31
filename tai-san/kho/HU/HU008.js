// khói: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU008',ten:'khói',dai:1.8,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*48.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<9;i++){const p=((i/9)+t*.55)%1,cy=6+p*52,cx=Math.sin(p*7+i)*7*p,rr=4.5+p*13;
 B(cx,cy,(r(i)-.5)*8,rr,rr*.62,rr*.8,(x,y,z)=>y>cy+rr*.28?'#c9cfd4':(x+z+90)%5===0?'#6e787e':'#9aa3a8');}
for(let i=0;i<30;i++){const p=r(i+7);S(Math.sin(p*9+i)*12*p,6+p*50+t*6,(r(i)-.5)*16,'#7c868d');}
  return nh(null,k.ra({phat:1,rung:0}));}};
