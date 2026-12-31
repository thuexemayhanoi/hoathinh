// bậc thềm: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN024',ten:'bậc thềm',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#c9a86a', '#a88850', '#e3c98f', '#b5563c', '#3e9e5f', '#8a5a34'], ['#d4b478', '#b2945c', '#eed9a8', '#c96f4a', '#2f8f6e', '#7a4a26'], ['#bfae94', '#9c8a6e', '#ddd0b4', '#a34a3a', '#57c785', '#96683e']][v];const r=n=>{const s=Math.sin(n*69.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(let i=0;i<5;i++){const y=i*4,z=20-i*6;H(-26,26,0,y+3,z-5,z+5,(x,yy,zz)=>yy===y+3?((Math.floor((x+90)/6)+i)%2?c3:c1):(zz===z+5||Math.abs(x)===26?c2:undefined));}
H(-26,26,20,21,-14,0,(x,y,z)=>y===21?((Math.floor((x+90)/6)+Math.floor((z+90)/6))%2?c3:c1):undefined);
for(const s of[-1,1]){for(let i=0;i<5;i++)H(s*34-2,s*34+2,0,6+i*4,20-i*7,26-i*7,(x,y,z)=>Math.abs(x)===36||y===6+i*4?c2:undefined);
 for(let y=4;y<12;y++)k.cot(y,y,5,5,(x,yy,z)=>((x-s*46)/5)**2+((z-18)/5)**2<.66?undefined:c4,2.6,s*46,18);B(s*46,19,18,7,7,7,(x,y)=>y>22?'#6fce7e':c5);
 for(let y=20;y<27;y++)k.cot(y,y,4.4,4.4,(x,yy,z)=>((x-s*44)/4.4)**2+((z+8)/4.4)**2<.62?undefined:c4,2.6,s*44,-8);B(s*44,33,-8,6,6,6,c5);}
H(-14,14,22,22,-12,0,(x,y,z)=>(Math.abs(x)===14||Math.abs(z+6)===6)?c4:c6);
for(let i=0;i<16;i++)S(-32+((i*29)%65),4+(i%5)*4,26-(i%5)*7,c3);
  return nh(null,k.ra());}};
