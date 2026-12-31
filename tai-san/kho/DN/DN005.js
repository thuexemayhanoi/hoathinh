// đèn đường: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN005',ten:'đèn đường',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#2f5d5a', '#1f403e', '#ffd98a', '#fff3c4', '#c93a2a', '#8fd0c5'], ['#37506b', '#24384d', '#ffe3a3', '#fff8dd', '#e4572e', '#a8c8ec'], ['#4a4e69', '#32334a', '#ffcf87', '#ffeec2', '#f2c14e', '#c9ada7']][v];const r=n=>{const s=Math.sin(n*44.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
k.cot(0,5,5,5,c2,3);k.cot(5,9,3.4,3.4,c1,3);k.cot(9,72,1.9,1.9,(x,y)=>y%14===0?c6:c1,3);
for(let i=0;i<=10;i++){const a=i/10*1.5;S(Math.round(Math.sin(a)*24),72+Math.round((1-Math.cos(a))*9),0,c1);S(Math.round(Math.sin(a)*24),73+Math.round((1-Math.cos(a))*9),0,c1);}
H(20,34,78,81,-4,4,c2);H(22,32,76,77,-3,3,c3);B(27,74,0,5,3,4,c4);
H(-3,3,30,42,3,5,c2);S(0,38,6,c5);S(0,34,6,c6);
H(-1,13,52,66,2,2,c5);H(1,11,54,64,3,3,c4);for(let i=0;i<4;i++)H(2,10,56+i*2,56+i*2,4,4,c1);
for(let y=14;y<66;y+=8)S(3,y,0,c2);
  return nh(null,k.ra());}};
