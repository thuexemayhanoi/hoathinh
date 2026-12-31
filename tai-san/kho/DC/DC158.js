// nắp nồi méo: nap noi meo mot ben xep xuong
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC158',ten:'nắp nồi méo',cam:[-3,14,0],
 dung(){const G=nh(null);
  const nap1=new K();
  for(let i=-20;i<=20;i++)for(let k=-20;k<=20;k++){const r=Math.hypot(i,k);if(r>20)continue;const yy=Math.round(8-r*.28+(i>6?-4:0)+(Math.abs(i-8)<4&&Math.abs(k)<5?-3:0));nap1.set(i,Math.max(0,yy),k,(i>6&&Math.abs(k)<6)?'#8d99a5':'#c8d0d4');}
  nap1.cot(10,14,5,5,'#33404f',3,-3,0);
  nap1.hop(-22,22,0,1,-22,-20,'#9fb2c0');
  G.add(nap1.ra());
  return G;}};
