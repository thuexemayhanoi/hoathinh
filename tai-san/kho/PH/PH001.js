import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH001',ten:'chưởng tắt đèn',dai:1.6,
 dung(t){const k=new K(),R=4+t*26;for(let i=0;i<260;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+500)-1),d=R*(.75+r(i+900)*.3);if(r(i+40)<t*t)continue;k.set(d*Math.sin(b)*Math.cos(a),30+d*Math.cos(b),d*Math.sin(b)*Math.sin(a),['#1c2350','#33408a','#6f7fd8','#c9d2ff'][i%4]);}
  const l=new K();if(t<.8)l.cot(28,32,3*(1-t)+.6,3*(1-t)+.6,'#eef1ff',2);return nh(null,k.ra({phat:1,rung:0}),l.m.size?l.ra({phat:1,rung:0}):nh(null));}};
