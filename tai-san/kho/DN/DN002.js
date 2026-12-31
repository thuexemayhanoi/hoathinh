// cây hoa sữa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN002',ten:'cây hoa sữa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#7c5a3a', '#2f7a4d', '#4da668', '#f5ead0', '#5e422a', '#ffd9a0'], ['#6e4f33', '#276749', '#3f9e63', '#fff3d6', '#4e3823', '#ffb3c1'], ['#86644a', '#35855a', '#63b87a', '#f7e8c3', '#63462e', '#cdeac0']][v];const r=n=>{const s=Math.sin(n*40.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
k.cot(0,58,y=>4.4-y*.045,y=>4-y*.04,(x,y,z)=>(y+90)%6===0?c5:c1,3);
for(const s of[-1,1]){L(0,44,s*16,66,0,c1,3);L(0,52,s*10,76,-5,c5,2);}
B(0,76,0,27,24,21,(x,y,z)=>y>90?c3:(x+z+90)%4===0?c3:c2);
B(-16,64,5,18,15,15,(x,y,z)=>(x+90)%3===0?c3:c2);B(17,66,-5,18,16,15,(x,y,z)=>(z+90)%3===0?c3:c2);
for(let i=0;i<130;i++){const a=r(i)*6.283,b=.5+r(i+9)*1.1,x=Math.round(Math.cos(a)*24*Math.sin(b)),y=Math.round(76-Math.cos(b)*22),z=Math.round(Math.sin(a)*18*Math.sin(b));S(x,y,z,c4);if(i%3===0)S(x,y-1,z,c6);}
for(let i=0;i<36;i++)S(-26+((i*29)%53),0,-18+((i*17)%37),c4);
H(-6,6,0,1,-6,6,c5);
  return nh(null,k.ra());}};
