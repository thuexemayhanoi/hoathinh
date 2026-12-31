// cờ lê: co le ham mo va dau vong
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC143',ten:'cờ lê',cam:[0,22,3],
 dung(){const G=nh(null);
  const cole1=new K();
  cole1.hop(-4,4,10,36,2,2,(i,j)=>(j%8===0)?'#9fb2c0':'#c8d0d4');
  cole1.hop(-4,4,10,36,-2,-2,(i,j)=>(j%8===0)?'#9fb2c0':'#c8d0d4');
  cole1.hop(-4,-4,10,36,-1,1,(i,j)=>(j%8===0)?'#9fb2c0':'#c8d0d4');
  cole1.hop(4,4,10,36,-1,1,(i,j)=>(j%8===0)?'#9fb2c0':'#c8d0d4');
  cole1.hop(-3,3,36,36,-1,1,(i,j)=>(j%8===0)?'#9fb2c0':'#c8d0d4');
  cole1.hop(-11,11,44,50,3,3,'#b9c2c8');
  cole1.hop(-11,11,44,50,-3,-3,'#b9c2c8');
  cole1.hop(-11,-11,44,50,-2,2,'#b9c2c8');
  cole1.hop(11,11,44,50,-2,2,'#b9c2c8');
  cole1.hop(-10,10,50,50,-2,2,'#b9c2c8');
  cole1.hop(-11,-5,36,43,-3,3,'#b9c2c8');
  cole1.hop(5,11,36,43,-3,3,'#aebbc6');
  cole1.hop(-5,5,36,39,-3,3,'#9fb2c0');
  cole1.hop(-11,-8,47,50,4,4,'#e8ecee');
  cole1.hop(8,11,47,50,4,4,'#e8ecee');
  cole1.cot(0,11,8,3,'#9fb2c0',3,0,0);
  cole1.cot(3,8,3.8,3.4,'#5a6a76',2.8,0,0);
  G.add(cole1.ra());
  return G;}};
