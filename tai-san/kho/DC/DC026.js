// gói mì: goi mi vang cam, soi mi tho ra tren
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC026',ten:'gói mì',cam:[0,16,8],
 dung(){const G=nh(null);
  const mi1=new K();
  mi1.hop(-17,17,0,26,6,6,(i,j,k)=>j>19?'#e84a1b':(j<5?'#f2b83a':((i+j+90)%11===0?'#ffffff':'#ffd23a')));
  mi1.hop(-17,17,0,26,-6,-6,(i,j,k)=>j>19?'#e84a1b':(j<5?'#f2b83a':((i+j+90)%11===0?'#ffffff':'#ffd23a')));
  mi1.hop(-17,-17,0,26,-5,5,(i,j,k)=>j>19?'#e84a1b':(j<5?'#f2b83a':((i+j+90)%11===0?'#ffffff':'#ffd23a')));
  mi1.hop(17,17,0,26,-5,5,(i,j,k)=>j>19?'#e84a1b':(j<5?'#f2b83a':((i+j+90)%11===0?'#ffffff':'#ffd23a')));
  mi1.hop(-16,16,26,26,-5,5,(i,j,k)=>j>19?'#e84a1b':(j<5?'#f2b83a':((i+j+90)%11===0?'#ffffff':'#ffd23a')));
  mi1.cot(8,18,8.4,1.6,'#ffffff',2.8,0,7);
  for(let j=0;j<6;j++)for(let i=-6;i<=6;i++)if((i+j)%3===0)mi1.set(i,10+j,9,'#f2b83a');
  mi1.hop(-17,17,27,29,6,6,'#c93a2a');
  mi1.hop(-17,17,27,29,-6,-6,'#c93a2a');
  mi1.hop(-17,-17,27,29,-5,5,'#c93a2a');
  mi1.hop(17,17,27,29,-5,5,'#c93a2a');
  mi1.hop(-16,16,29,29,-5,5,'#c93a2a');
  mi1.hop(-15,-13,30,34,-2,2,'#f7e8b8');
  mi1.hop(-10,-8,30,36,-2,2,'#f7e8b8');
  mi1.hop(-5,-3,30,38,-2,2,'#f7e8b8');
  mi1.hop(0,2,30,34,-2,2,'#f7e8b8');
  mi1.hop(5,7,30,36,-2,2,'#f7e8b8');
  mi1.hop(10,12,30,38,-2,2,'#f7e8b8');
  mi1.hop(15,17,30,34,-2,2,'#f7e8b8');
  G.add(mi1.ra());
  return G;}};
