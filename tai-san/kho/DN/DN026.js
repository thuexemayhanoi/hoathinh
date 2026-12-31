// vỉa hè gạch: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN026',ten:'vỉa hè gạch',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#c9b8a0', '#a89478', '#e3d3b8', '#8d979e', '#e4572e', '#3e9e5f'], ['#d4c2a8', '#b39c7e', '#eeddc0', '#9aa3a8', '#f2c14e', '#2f8f6e'], ['#bfae94', '#9c8a6e', '#ddd0b4', '#7c868d', '#159a97', '#57c785']][v];const r=n=>{const s=Math.sin(n*71.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-56,56,0,2,-28,23,(x,y,z)=>y===2?((Math.floor((x+90)/8)+Math.floor((z+90)/8))%2?c3:c1):(z===23||Math.abs(x)===56?c2:undefined));
H(-56,56,0,4,24,29,(x,y,z)=>y===4?c4:(z===29?c2:undefined));
for(let x=-56;x<=56;x+=8)H(x,x+4,3,3,14,18,c5);
for(let x=-54;x<=54;x+=6)for(let z=15;z<=17;z+=2)S(x,4,z,c3);
H(28,52,3,3,-22,2,'#5a4632');H(26,54,3,4,-24,-22,c4);H(26,54,3,4,2,4,c4);H(26,28,3,4,-24,4,c4);H(52,54,3,4,-24,4,c4);
for(let x=30;x<=50;x+=4)H(x,x,4,4,-20,0,c4);
k.cot(3,26,3.4,2.8,c2,3,40,-10);B(40,36,-10,17,12,13,(x,y,z)=>y>42?'#6fce7e':'#3e9e5f');
for(let i=0;i<24;i++)S(-58+((i*41)%116),3,-26+((i*19)%48),i%3?c6:c5);
  return nh(null,k.ra());}};
