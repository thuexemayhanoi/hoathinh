// Phép khiên nắp nồi: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH042',ten:'khiên nắp nồi',dai:1.6,
 dung(t){const k=new K();
  const R=10+t*24;
  for(let x=-34;x<=34;x++)for(let y=-34;y<=34;y++){
   const d=Math.hypot(x,y);
   if(d<R&&d>R-4&&(x+y)%2===0)
    k.set(x,34+y,18,Math.round(d)%7<2?'#9aa7b1':'#cfd8dc');}
  for(let i=0;i<40;i++){const a=i/40*6.283;
   k.set(Math.cos(a)*R,34+Math.sin(a)*R,19,'#e86a1e');}
  k.cot(32,37,3.4,2,'#333a45',2.8,0,20);
  k.hop(-3,3,35,36,20,22,'#22262e');
  return nh(null,k.ra({phat:1,rung:0}));}};
