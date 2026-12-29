// thùng rác: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN016',ten:'thùng rác',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2e9e6b', '#1f7350', '#2b2f36', '#e8f4ec', '#ffd166', '#8a93a0'], ['#2a7fbf', '#1d5c8a', '#23262f', '#e3eef8', '#8fd07a', '#9aa3ad'], ['#e8a13a', '#b97a24', '#2f3338', '#fdf3e0', '#2e9e6b', '#a8a29a']][v];const r=n=>{const s=Math.sin(n*58.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let y=4;y<34;y++){const rr=10+(y-4)*.14;k.cot(y,y,rr,rr,(x,yy,z)=>(x/rr)**2+(z/rr)**2<.84?undefined:(Math.floor(Math.atan2(z,x)*6+90)%2?c1:c2),2.6);}
k.cot(0,4,10,10,c2,2.6);k.cot(34,36,14.5,14.5,c2,2.6);
for(let y=36;y<42;y++){const rr=14-(y-36)*1.7;k.cot(y,y,rr,rr,(x,yy,z)=>(x/rr)**2+(z/rr)**2<.72?undefined:c1,2.6);}
H(-8,8,28,32,12,13,c3);H(-6,6,29,31,14,14,c4);
D(0,18,5,13,c4,1);B(0,18,14,2.6,3.4,1,c5);
H(-6,6,2,4,11,14,c6);W(-8,4,4,-8);W(8,4,4,-8);
for(const s of[-1,1])H(s*13,s*15,24,30,-2,2,c2);
  return nh(null,k.ra());}};
