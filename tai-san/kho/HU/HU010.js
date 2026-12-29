// lá thu bay: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU010',ten:'lá thu bay',dai:2.0,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*50.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#f2621b','#ffa02c','#e4572e','#ffd166'];
for(let i=0;i<30;i++){const p=(r(i)+t)%1,a=p*9+i*2.1,cx=-44+p*88+Math.sin(a)*9,cy=58-p*46+Math.cos(a*1.3)*5,cz=-22+((i*17)%45);
 const c=cols[i%4];S(cx,cy,cz,c);S(cx+1,cy,cz,c);S(cx-1,cy,cz,c);S(cx,cy+1,cz,'#ffd166');S(cx,cy-1,cz,c);S(cx+2,cy+1,cz,c);S(cx-2,cy+1,cz,c);}
  return nh(null,k.ra({phat:1,rung:0}));}};
