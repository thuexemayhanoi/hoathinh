// chậu cây cảnh: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN039',ten:'chậu cây cảnh',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#b5563c', '#8a3b28', '#4a3220', '#2e9e5f', '#6fce7e', '#ff8fab'], ['#c96f4a', '#9c4a2f', '#54381f', '#2f8f6e', '#57c785', '#ffd166'], ['#a34a3a', '#7c3428', '#42301d', '#3e9e5f', '#8fd07a', '#e4572e']][v];const r=n=>{const s=Math.sin(n*88.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
k.cot(0,2,15,15,(x,y,z)=>(x/15)**2+(z/15)**2<.72?undefined:c2,2.6);for(let y=2;y<20;y++){const rr=10+(y-2)*.32;k.cot(y,y,rr,rr,(x,yy,z)=>(x/rr)**2+(z/rr)**2<.7?undefined:(Math.floor(Math.atan2(z,x)*5+90)%2?c1:c2),2.6);}
for(let y=20;y<24;y++)k.cot(y,y,17,17,(x,yy,z)=>(x/17)**2+(z/17)**2<.78?undefined:c2,2.6);k.cot(23,24,14.5,14.5,c3,2.6);
for(let i=0;i<9;i++){const a=i/9*6.283,x=Math.round(Math.cos(a)*10),z=Math.round(Math.sin(a)*9);
 L(0,24,x,40+((i*7)%12),z,c4,1);
 B(x,44+((i*7)%12),z,7,5,6,(xx,yy)=>yy>46+((i*7)%12)?c5:c4);
 if(i%3===0)D(x,48+((i*7)%12),2.6,z+5,c6,1);}
B(0,52,0,10,9,9,(x,y)=>y>56?c5:c4);
  return nh(null,k.ra());}};
