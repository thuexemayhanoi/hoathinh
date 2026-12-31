// tia lửa: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU007',ten:'tia lửa',dai:0.8,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*46.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<54;i++){const a=r(i)*6.283,sp=14+r(i+6)*30,up=22+r(i+12)*30;
 const x=Math.cos(a)*sp*t,z=Math.sin(a)*sp*t*.7,y=8+up*t-34*t*t;
 for(let d=0;d<4;d++)S(x-Math.cos(a)*d*.9,y-d*(up/26),z-Math.sin(a)*d*.6,['#fff3c4','#ffd166','#ffa02c','#e4572e'][d]);}
B(0,8,0,5*(1-t)+1.5,3.4*(1-t)+1,5*(1-t)+1.5,'#ffe9a8');
for(let i=0;i<20;i++)S((r(i+30)-.5)*44*t,3+r(i+44)*5,(r(i+60)-.5)*30*t,'#c93a2a');
  return nh(null,k.ra({phat:1,rung:0}));}};
