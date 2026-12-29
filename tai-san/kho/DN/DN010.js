// xe đạp: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN010',ten:'xe đạp',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2a9d8f', '#1d7874', '#2b2f36', '#c8ccd2', '#8a5a34', '#f2c14e'], ['#e4572e', '#b23c1e', '#23262f', '#d5d9de', '#6b4a2f', '#8fd0c5'], ['#3a6ea5', '#2a5078', '#2f3338', '#bfc6cc', '#7a4a26', '#ffb3c1']][v];const r=n=>{const s=Math.sin(n*50.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const A=(cx,cy,rr,z,a0,a1,c,th=1)=>{for(let a=a0;a<=a1;a+=.8/Math.max(rr,1))for(let o=0;o<th;o++)S(cx+Math.cos(a)*(rr+o),cy+Math.sin(a)*(rr+o),z,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
W(-28,17,17,0);W(28,17,17,0);
L(-28,17,-8,38,0,c1,2);L(-8,38,18,40,0,c1,2);L(18,40,28,17,0,c1,2);L(-8,38,2,18,0,c2,2);L(2,18,18,40,0,c1,2);L(-28,17,2,18,0,c2,2);
H(-14,-2,40,43,-4,4,c5);L(-8,38,-8,42,0,c3,2);
L(18,40,20,48,0,c3,2);for(let i=0;i<=8;i++){const a=i/8*3.14;S(Math.round(20+Math.cos(a)*9),48+Math.round(Math.sin(a)*4),Math.round(Math.sin(a*2)*5),c3);}
D(2,18,5,2,c4,1);L(2,18,8,10,3,c3,2);H(6,12,8,9,2,5,c3);L(2,18,-4,26,-3,c3,2);H(-7,-1,26,27,-5,-2,c3);
A(-28,17,19,2,.4,2.7,c2,1);A(28,17,19,2,.5,2.8,c2,1);
H(30,42,32,42,-8,8,(x,y,z)=>y===42||Math.abs(z)===8||x===30||x===42?((x+y)%3===0?c5:c6):undefined);
for(let i=0;i<7;i++)B(32+i*1.6,44,-5+(i%3)*5,2.6,2.2,2.6,i%2?c6:c4);
L(-28,17,-34,4,-4,c3,2);S(20,44,5,c6);
  return nh(null,k.ra());}};
