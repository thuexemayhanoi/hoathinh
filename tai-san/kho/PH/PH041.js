// Phép chưởng bụng đói: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH041',ten:'chưởng bụng đói',dai:1.8,
 dung(t){const k=new K();
  const R=5+t*26;
  for(let ring=0;ring<3;ring++){const rr=R*(0.45+ring*.3);
   for(let i=0;i<36;i++){const a=i/36*6.283;
    k.set(Math.cos(a)*rr,30+Math.sin(a)*rr*.72,16+ring*7,ring?'#ffb02c':'#e86a1e');}}
  const food=[[-24,46],[24,48],[0,56],[-30,22],[30,20]];
  food.forEach(([fx,fy],idx)=>{const s=1-t*.55;
   k.cot(Math.round(fy-4*s),Math.round(fy+4*s),5*s,4*s,['#e8b45e','#c94f2e','#7fc8a9','#f2a8c8','#ffd23e'][idx],2.8,fx,12);});
  k.cot(24,38,y=>9-Math.abs(y-31)*.3,y=>6.4-Math.abs(y-31)*.2,'#f2c9a0',3,0,2);
  return nh(null,k.ra({phat:1,rung:0}));}};
