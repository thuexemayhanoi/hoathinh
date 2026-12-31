// hàng rào: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN025',ten:'hàng rào',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#e8e2d4', '#c9bfa8', '#8a5a34', '#3e9e5f', '#e4572e', '#ffd166'], ['#f2ead8', '#d4c6a8', '#7a4a26', '#2f8f6e', '#f2c14e', '#ff8fab'], ['#ddd3bc', '#b8a888', '#96683e', '#57c785', '#159a97', '#ffd166']][v];const r=n=>{const s=Math.sin(n*70.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let x=-56;x<=56;x+=7){if(x>-8&&x<22)continue;const h=34+((x+90)%3)*2;
 H(x,x+4,4,h,0,0,(xx,y)=>(xx+y)%7===0?c2:c1);S(x+2,h+2,0,c1);S(x+1,h+1,0,c1);S(x+3,h+1,0,c1);}
H(-58,58,10,12,-2,-2,c3);H(-58,58,26,28,-2,-2,c3);
for(const x of[-58,-10,24,58]){H(x-1,x+1,0,42,-1,1,c3);B(x,45,0,4,4,4,c3);}
for(let x=-6;x<=20;x+=6){H(x,x+3,4,32,3,3,(xx,y)=>(xx+y)%6===0?c2:c1);S(x+1,34,3,c1);}
H(-8,22,12,14,5,5,c3);H(-8,22,26,28,5,5,c3);L(-6,8,20,30,6,c3,2);R(18,20,3,7,c3,1);
for(let i=0;i<30;i++){const x=-54+((i*37)%110),y=8+((i*17)%26);B(x,y,3,2.6,2.4,1.6,i%4===0?c5:c4);}
H(-58,58,0,2,-6,8,(x,y,z)=>y===2?((x+z+90)%9===0?'#a8c686':'#cdeac0'):undefined);
  return nh(null,k.ra());}};
