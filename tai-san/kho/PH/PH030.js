// Phép tin đồn thành bóng khổng lồ: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH030',ten:'tin đồn thành bóng khổng lồ',dai:2.6,
 dung(t){const k=new K();
  const R=6+t*30;
  for(let i=0;i<340;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+500)-1);
   const d=R*(.92+r(i+900)*.16);
   if(b>2.5)continue;
   k.set(d*Math.sin(b)*Math.cos(a),16+R*.8+d*Math.cos(b),d*Math.sin(b)*Math.sin(a),
     i%4?'#3d3a4d':'#5d5878');}
  for(let s=0;s<5;s++){const a=s/5*6.283-t*2,bx=Math.cos(a)*(R+9),by=20+R*.8+Math.sin(s*1.7+t*5)*7;
   k.hop(Math.round(bx)-5,Math.round(bx)+5,Math.round(by),Math.round(by)+5,10,11,'#f6f1e3');
   for(let j=0;j<3;j++)k.set(bx-3+j*3,by+2,12,'#b3202a');}
  return nh(null,k.ra({phat:1,rung:0}));}};
