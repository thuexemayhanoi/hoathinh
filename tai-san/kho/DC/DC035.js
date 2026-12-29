// điện thoại chấm sao: dien thoai cham nam sao
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC035',ten:'điện thoại chấm sao',cam:[0,16,4],
 dung(){const G=nh(null);
  const dt1=new K();
  dt1.hop(-10,10,0,34,2,2,'#26303c');
  dt1.hop(-10,10,0,34,-2,-2,'#26303c');
  dt1.hop(-10,-10,0,34,-1,1,'#26303c');
  dt1.hop(10,10,0,34,-1,1,'#26303c');
  dt1.hop(-9,9,34,34,-1,1,'#26303c');
  dt1.hop(-8,8,3,31,3,3,'#dff0fa');
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2-Math.abs(j-2))dt1.set(-6+i,20+j,4,'#f2b83a');
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2-Math.abs(j-2))dt1.set(-3+i,20+j,4,'#f2b83a');
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2-Math.abs(j-2))dt1.set(0+i,20+j,4,'#f2b83a');
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2-Math.abs(j-2))dt1.set(3+i,20+j,4,'#f2b83a');
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=2-Math.abs(j-2))dt1.set(6+i,20+j,4,'#f2b83a');
  dt1.hop(-6,6,12,15,4,4,'#2e6fb7');
  dt1.hop(-6,6,6,9,4,4,'#a6efe4');
  dt1.cot(32,33,1.4,1,'#7fc4e8',2.6,0,3);
  G.add(dt1.ra());
  return G;}};
