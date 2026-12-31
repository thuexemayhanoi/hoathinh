// cây bàng: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN001',ten:'cây bàng',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#6b4a2f', '#2e7d46', '#43a35c', '#8fd07a', '#54381f', '#f2c14e'], ['#7a5233', '#256b4f', '#37936b', '#a5d68f', '#5d3d22', '#ff8a5c'], ['#5d3f2a', '#3d8b37', '#5cb85c', '#c4e39a', '#46301d', '#e4572e']][v];const r=n=>{const s=Math.sin(n*39.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);
k.cot(0,40,y=>4.2-y*.05,y=>3.8-y*.045,(x,y,z)=>(x+y+90)%5===0?c5:c1,3);
for(const s of[-1,1]){L(0,34,s*30,58,-2,c1,4);L(s*8,40,s*42,66,4,c1,3);L(0,26,s*20,50,8,c5,3);}
L(0,38,-6,72,-8,c1,3);L(0,38,10,76,8,c1,3);
for(const s of[-1,1])for(let i=0;i<7;i++)L(s*(14+i*4),62-i*2,s*(15+i*4),34+((i*7)%9),6-(i%3)*5,c5,1);
B(-30,74,0,31,16,21,(x,y,z)=>y>80?c4:(x+z+90)%4===0?c3:c2);
B(28,78,-4,33,18,22,(x,y,z)=>y>86?c4:(x-z+90)%4===0?c3:c2);
B(0,90,4,35,15,24,(x,y,z)=>y>96?c4:(x+2*z+90)%5===0?c3:c2);
for(let i=0;i<46;i++){const x=-52+((i*37)%105),z=-24+((i*23)%49);S(x,0,z,i%3?c6:c3);S(x+1,0,z,c3);}
for(const s of[-1,1])H(s*7-2,s*7+2,0,2,-3,3,c5);
  return nh(null,k.ra());}};
