// Phép tàng hình còn mùi: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH037',ten:'tàng hình còn mùi',dai:2.4,
 dung(t){const k=new K();
  for(let s=0;s<4;s++){const ph=t*6.283+s*1.57;
   for(let i=0;i<46;i++){const yy=4+i*1.15;
    k.set(Math.sin(ph+i*.32)*(6+s*2.4),yy,Math.cos(ph+i*.32)*(5+s*2),
      ['#bfe8c8','#7fc8a9','#e8f4c8','#a6efe4'][s]);}}
  for(let i=0;i<7;i++){const fx=-18+i*6+Math.round(t*10);
   k.hop(fx,fx+3,0,1,16-(i%2)*4,19-(i%2)*4,'#8a6a42');}
  k.set(0,54,6,'#e86aa8');k.set(-3,52,6,'#f2a8c8');k.set(3,52,6,'#f2a8c8');
  return nh(null,k.ra({phat:1,rung:0}));}};
