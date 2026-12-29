// biển sơ tán: bien so tan xanh mui ten trang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC116',ten:'biển sơ tán',
 dung(){const G=nh(null);
  const bien1=new K();
  bien1.hop(-3,3,0,44,3,3,'#4a5866');
  bien1.hop(-3,3,0,44,-3,-3,'#4a5866');
  bien1.hop(-3,-3,0,44,-2,2,'#4a5866');
  bien1.hop(3,3,0,44,-2,2,'#4a5866');
  bien1.hop(-2,2,44,44,-2,2,'#4a5866');
  bien1.hop(-26,26,45,74,2,2,'#2e7f5a');
  bien1.hop(-26,26,45,74,-2,-2,'#2e7f5a');
  bien1.hop(-26,-26,45,74,-1,1,'#2e7f5a');
  bien1.hop(26,26,45,74,-1,1,'#2e7f5a');
  bien1.hop(-25,25,74,74,-1,1,'#2e7f5a');
  bien1.hop(-23,23,48,71,3,3,'#f7f9f7');
  for(let i=0;i<18;i++){const yy=60+Math.round(Math.sin(i*.3)*2);bien1.hop(-20+i,-20+i,yy,yy+3,4,4,'#2e7f5a');}
  for(let j=0;j<9;j++)bien1.hop(6+j,8+j,64-j,65-j,4,4,'#2e7f5a');
  for(let j=0;j<9;j++)bien1.hop(6+j,8+j,52+j,53+j,4,4,'#2e7f5a');
  bien1.cot(52,58,3.4,1.2,'#c93a2a',2.8,-14,4);
  G.add(bien1.ra());
  return G;}};
