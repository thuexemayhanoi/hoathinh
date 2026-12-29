// đồng hồ treo tường: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN044',ten:'đồng hồ treo tường',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#5d4028', '#3f2c1c', '#f7ecd2', '#2b2f36', '#d92b2b', '#c9972e'], ['#6b4a2f', '#4a3520', '#fdf6e0', '#23262f', '#e4572e', '#e0aa3e'], ['#4e3520', '#33241a', '#f2e4c4', '#2f3338', '#c93a5c', '#b8862e']][v];const r=n=>{const s=Math.sin(n*95.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};
D(0,26,25,-2,c2,3);R(0,26,25,1,c1,2);D(0,26,21,1,c3,1);
for(let i=0;i<12;i++){const a=i/12*6.283,x=Math.round(Math.sin(a)*17),y=26+Math.round(Math.cos(a)*17);
 S(x,y,3,i%3===0?c5:c4);if(i%3===0){S(x+1,y,3,c4);S(x,y+1,3,c4);}}
L(0,26,7,35,4,c4,2);L(0,26,-11,20,4,c4,3);L(0,26,3,12,4,c5,1);D(0,26,2.6,4,c6,1);
B(0,52,0,4,3,3,c6);
  return nh(null,k.ra());}};
