// bong bóng: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU014',ten:'bong bóng',dai:2.2,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*56.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#bfe9f7','#ffd9ec','#d8f7d0','#fff3c4','#e3dcff'];
for(let i=0;i<16;i++){const p=(r(i)+t*.8)%1,cx=-40+((i*29)%81)+Math.sin(p*8+i)*5,cy=4+p*56,cz=-20+((i*13)%41),rr=3.4+((i*7)%5);
 for(let a=0;a<6.283;a+=.42){S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,cz,cols[i%5]);S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.4,cz+Math.sin(a)*rr*.7,cols[i%5]);}
 S(cx-rr*.4,cy+rr*.45,cz+rr*.6,'#ffffff');}
  return nh(null,k.ra({phat:1,rung:0}));}};
