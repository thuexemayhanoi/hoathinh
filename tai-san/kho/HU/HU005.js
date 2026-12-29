// vỡ thành khối: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU005',ten:'vỡ thành khối',dai:1.2,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*44.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#159a97','#f2621b','#8a93a0','#e8e2d4','#2a6fbf','#ffd166'];
for(let i=0;i<64;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+40)-1),sp=8+r(i+80)*30,d=sp*t;
 const x=Math.sin(b)*Math.cos(a)*d,y=30+Math.cos(b)*d-16*t*t,z=Math.sin(b)*Math.sin(a)*d,sz=i%5===0?3:2,c=cols[i%6];
 H(x,x+sz-1,y,y+sz-1,z,z+sz-1,(xx,yy)=>yy===y+sz-1?'#ffffff':c);}
if(t<.35)B(0,30,0,9*(1-t*1.6),9*(1-t*1.6),9*(1-t*1.6),(x,y,z)=>(x+y+z+90)%5===0?'#f2621b':'#159a97');
  return nh(null,k.ra({phat:1,rung:0}));}};
