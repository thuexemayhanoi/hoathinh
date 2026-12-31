// lồng đèn: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN037',ten:'lồng đèn',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#d92b2b', '#a31e1e', '#ffd166', '#fff3c4', '#c9972e', '#2e8b6e'], ['#e4572e', '#b23c1e', '#ffe08a', '#fff8dd', '#e0aa3e', '#159a97'], ['#c93a5c', '#96284a', '#ffd98a', '#fdf0d8', '#b8862e', '#3a6ea5']][v];const r=n=>{const s=Math.sin(n*86.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
L(0,78,0,64,0,c5,1);k.cot(60,64,6,6,c5,2.6);
for(let y=22;y<60;y++){const rr=7+Math.sin((y-22)/38*3.14)*13;k.cot(y,y,rr,rr*.86,(x,yy,z)=>(x/rr)**2+(z/(rr*.86))**2<.85?undefined:(Math.floor(Math.atan2(z,x)*7+90)%2?c1:c2),2.4);}
for(const y of[30,41,52]){const rr=8+Math.sin((y-22)/38*3.14)*13;k.cot(y,y,rr+.6,(rr+.6)*.86,c3,2.4);}
D(0,41,6,16,c4,1);B(0,41,17,3,4,1,c6);
k.cot(18,22,6,6,c5,2.6);for(let i=-4;i<=4;i++){L(i,18,i*1.6,4,0,c3,1);S(Math.round(i*1.6),3,0,c6);}
B(0,41,0,8,12,7,c4);
  return nh(null,k.ra());}};
