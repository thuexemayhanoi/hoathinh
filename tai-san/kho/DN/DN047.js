// đèn bàn: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN047',ten:'đèn bàn',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2b2f36', '#454b52', '#ffd166', '#fff3c4', '#d92b2b', '#8a93a0'], ['#37506b', '#4a6b8a', '#ffe08a', '#fff8dd', '#159a97', '#9aa3ad'], ['#4a3a4a', '#63506b', '#ffcf5c', '#fff0b8', '#e4572e', '#a8a29a']][v];const r=n=>{const s=Math.sin(n*99.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
k.cot(0,3,11,11,c2,2.8);k.cot(3,6,8,8,c1,2.8);S(6,4,6,c5);
L(0,6,-8,30,0,c1,3);B(-8,31,0,4,4,4,c6);L(-8,31,10,46,0,c1,3);B(10,47,0,3.6,3.6,3.6,c6);
for(let y=38;y<52;y++){const rr=13-(y-38)*.62;k.cot(y,y,rr,rr,(x,yy,z)=>Math.floor(Math.atan2(z,x)*6+90)%2?c3:c1,2.6,14,0);}
B(14,37,0,5,3.6,5,c4);
for(let i=0;i<=14;i++){const x=8+Math.round(Math.sin(i*.8)*4),z=8+i;S(x,1,z,c1);}
  return nh(null,k.ra());}};
