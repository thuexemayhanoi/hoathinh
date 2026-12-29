// bồn hoa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN004',ten:'bồn hoa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#b5563c', '#8a3b28', '#4a3220', '#e4572e', '#ffd166', '#3e9e5f'], ['#c96f4a', '#9c4a2f', '#54381f', '#ff8fab', '#fff3b0', '#2f8f6e'], ['#a34a3a', '#7c3428', '#42301d', '#f2c14e', '#e4572e', '#57c785']][v];const r=n=>{const s=Math.sin(n*42.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
for(let y=0;y<10;y++){const w=30-Math.floor(y*.55);H(-w,w,y,y,-11+Math.floor(y*.3),11-Math.floor(y*.3),(x,yy,z)=>Math.abs(z)>9-Math.floor(yy*.3)||Math.abs(x)>w-2?(x+yy+90)%6===0?c2:c1:(yy===9?c3:undefined));}
H(-32,32,10,11,-13,13,c2);H(-29,29,11,11,-10,10,c3);
for(let i=0;i<15;i++){const x=-26+i*3.7,z=(i%3-1)*6,h=17+((i*7)%7);L(x,11,x,11+h,z,c6,1);
 B(x,13+h,z,3.4,2.6,3.4,(xx,yy)=>yy>13+h?c5:c6);
 D(Math.round(x),15+h,2.6,Math.round(z)+3,i%2?c4:c5,1);S(x,15+h,z+4,c5);}
for(let i=0;i<22;i++)B(-27+((i*23)%55),13,-8+((i*11)%17),3,2,3,c6);
L(20,0,20,16,14,c2,2);H(14,26,16,21,14,14,c5);H(16,24,18,18,15,15,c4);
  return nh(null,k.ra());}};
