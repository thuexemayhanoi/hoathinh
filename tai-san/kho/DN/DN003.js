// cây liễu: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN003',ten:'cây liễu',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#6a4a30', '#3e9e5f', '#6fce7e', '#b7e6a2', '#4e3520', '#2e7d46'], ['#7a5638', '#2f8f6e', '#57c785', '#cdeac0', '#5a3d24', '#256b4f'], ['#5d4028', '#4da668', '#8fd07a', '#e3f2c0', '#42301d', '#35855a']][v];const r=n=>{const s=Math.sin(n*41.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
for(let i=0;i<9;i++)H(-4+Math.round(i*i*.09),3+Math.round(i*i*.09),i*5,i*5+4,-3,3,i%2?c1:c5);
for(const s of[-1,1])L(6,40,6+s*24,62,s*4,c1,3);
B(4,72,0,34,15,24,(x,y,z)=>y>80?c4:(x+z+90)%4===0?c3:c2);
for(let i=0;i<64;i++){const a=i/64*6.283,x=Math.round(4+Math.cos(a)*(24+((i*13)%13))),z=Math.round(Math.sin(a)*(16+((i*7)%9))),top=70-Math.abs(Math.cos(a))*5,len=30+((i*17)%24);
 for(let y=0;y<len;y+=2){S(x+Math.round(Math.sin(y*.32+i)*1.6),top-y,z,(y+i)%5===0?c4:(y%4<2?c3:c2));}}
for(let i=0;i<28;i++)S(-34+((i*31)%72),0,-22+((i*19)%45),c3);
  return nh(null,k.ra());}};
