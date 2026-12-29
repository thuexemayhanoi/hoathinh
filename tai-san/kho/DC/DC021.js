// hộp bánh: hop banh hong that no vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC021',ten:'hộp bánh',cam:[0,24,0],
 dung(){const G=nh(null);
  const hop1=new K();
  hop1.hop(-20,20,0,16,15,15,(i,j,k)=>(j%6===0)?'#e8a8b8':'#f7d8e0');
  hop1.hop(-20,20,0,16,-15,-15,(i,j,k)=>(j%6===0)?'#e8a8b8':'#f7d8e0');
  hop1.hop(-20,-20,0,16,-14,14,(i,j,k)=>(j%6===0)?'#e8a8b8':'#f7d8e0');
  hop1.hop(20,20,0,16,-14,14,(i,j,k)=>(j%6===0)?'#e8a8b8':'#f7d8e0');
  hop1.hop(-19,19,16,16,-14,14,(i,j,k)=>(j%6===0)?'#e8a8b8':'#f7d8e0');
  hop1.hop(-22,22,17,21,17,17,'#d94f7a');
  hop1.hop(-22,22,17,21,-17,-17,'#d94f7a');
  hop1.hop(-22,-22,17,21,-16,16,'#d94f7a');
  hop1.hop(22,22,17,21,-16,16,'#d94f7a');
  hop1.hop(-21,21,21,21,-16,16,'#d94f7a');
  hop1.hop(-3,3,22,22,-17,17,'#f2c67a');
  hop1.hop(-22,22,22,22,-3,3,'#f2c67a');
  hop1.hop(-3,3,0,21,16,17,'#f2c67a');
  hop1.hop(-3,3,0,21,-17,-16,'#e8b83a');
  hop1.hop(21,22,0,21,-3,3,'#f2c67a');
  hop1.hop(-22,-21,0,21,-3,3,'#e8b83a');
  for(let i=0;i<8;i++){const a=i*Math.PI/4;hop1.cot(23,27,3.4,3.4,i%2?'#fff3d6':'#d94f7a',2.8,Math.round(Math.cos(a)*9),Math.round(Math.sin(a)*7));}
  hop1.cot(23,29,4.6,4.6,'#c93a5e',2.8,0,0);
  G.add(hop1.ra());
  return G;}};
