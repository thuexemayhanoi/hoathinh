// chớp sáng: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU012',ten:'chớp sáng',dai:0.6,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*53.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
const p=Math.sin(t*3.1416),len=8+p*34;
for(let i=0;i<12;i++){const a=i/12*6.283,ll=len*(i%2?.62:1);
 for(let d=0;d<ll;d++){const w=Math.max(0,Math.round((ll-d)*.09));
  for(let o=-w;o<=w;o++)S(Math.cos(a)*d-Math.sin(a)*o,34+Math.sin(a)*d+Math.cos(a)*o,0,d<ll*.3?'#ffffff':i%2?'#ffd166':'#ffa02c');}}
B(0,34,0,3+p*6,3+p*6,3+p*5,'#ffffff');
for(let i=0;i<24;i++){const a=r(i)*6.283,d=len*(0.8+r(i+3)*.5);S(Math.cos(a)*d,34+Math.sin(a)*d,2,'#ffe9a8');}
  return nh(null,k.ra({phat:1,rung:0}));}};
