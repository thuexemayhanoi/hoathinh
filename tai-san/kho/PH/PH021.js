// Phép mất sức khi bị nhìn: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH021',ten:'mất sức khi bị nhìn',dai:2.2,
 dung(t){const k=new K();
  const R=30-t*19;
  for(let i=0;i<200;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+400)-1);
   const d=R*(.8+r(i+800)*.35);
   k.set(d*Math.sin(b)*Math.cos(a),32+d*Math.cos(b)*.8,d*Math.sin(b)*Math.sin(a),
     i%3?'#9a7ab8':'#cfc4e8');}
  for(let s=0;s<6;s++){const a=s/6*6.283+t*.6;
   k.set(Math.cos(a)*38,44+Math.sin(s*2.1)*8,Math.sin(a)*38,'#22262e');
   k.set(Math.cos(a)*38,44+Math.sin(s*2.1)*8,Math.sin(a)*38+1,'#f6f1e3');}
  const c=new K();c.cot(26,42,6.4-t*2.4,4.6-t*1.6,'#cfd8dc',3.4);
  return nh(null,k.ra({phat:1,rung:0}),c.ra({rung:0}));}};
