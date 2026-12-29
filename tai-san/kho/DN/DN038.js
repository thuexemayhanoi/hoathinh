// cờ dây: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN038',ten:'cờ dây',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#d92b2b', '#ffd166', '#159a97', '#ff8fab', '#3a6ea5', '#8a5a34'], ['#e4572e', '#ffe08a', '#2a9d8f', '#ffb3c1', '#4a90b8', '#7a4a26'], ['#c93a5c', '#ffcf5c', '#1d7874', '#f2a0b5', '#2a5078', '#96683e']][v];const r=n=>{const s=Math.sin(n*87.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(const s of[-1,1]){H(s*62-1,s*62+1,0,66,-1,1,c6);B(s*62,69,0,4,4,4,c6);k.cot(0,3,5,5,c6,3,s*62,0);}
for(let row=0;row<2;row++){const y0=64-row*18,z=row*8-4;
 for(let x=-62;x<=62;x+=2)S(x,y0-Math.round(11*(1-(x/62)**2)),z,'#5a4632');
 for(let i=0;i<11;i++){const x=-55+i*11,y=y0-Math.round(11*(1-(x/62)**2));
  for(let d=0;d<10;d++){const w=Math.max(0,4-Math.floor(d*.45));H(x-w,x+w,y-d,y-d,z,z,[c1,c2,c3,c4,c5][(i+row*2)%5]);}}}
  return nh(null,k.ra());}};
