// Phép chưởng trễ 10 phút: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH043',ten:'chưởng trễ 10 phút',dai:3.0,
 dung(t){const k=new K();
  const blast=Math.max(0,(t-.62)/.38);
  for(let i=0;i<12;i++){const a=i/12*6.283;
   k.set(Math.cos(a)*17,46+Math.sin(a)*17,6,'#f6f1e3');}
  const ha=-1.57+t*6.283*1.5;
  for(let i=1;i<8;i++)k.set(Math.cos(ha)*i*2,46+Math.sin(ha)*i*2,7,'#22262e');
  k.set(0,46,7,'#b3202a');
  if(blast>0){for(let i=0;i<220;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+400)-1);
    const d=4+blast*30*(.6+r(i+800)*.6);
    k.set(d*Math.sin(b)*Math.cos(a),28+d*Math.cos(b)*.7,14+blast*22+d*Math.sin(b)*Math.sin(a)*.5,
      ['#159a97','#a6efe4','#ffd23e'][i%3]);}}
  else k.cot(25,31,4.4,4.4,'#a6efe4',2.8,0,10);
  return nh(null,k.ra({phat:1,rung:0}));}};
