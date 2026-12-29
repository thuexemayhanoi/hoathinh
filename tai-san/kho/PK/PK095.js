import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK095',ten:'ba lô công sở',gan:'than',
 dung(){const k=new K();k.cot(22,42,y=>8.1-Math.abs(y-32)*.3,y=>4.4-Math.abs(y-32)*.16,(x,y,z)=>y>39?'#2f4a6b':(x+y+90)%7===0?'#3d5a7a':'#2f4a6b',3.6,0,-9);
 k.hop(-6,6,24,32,-14,-13,(x,y)=>y===32?'#159a97':'#3d5a7a');k.hop(-3,3,27,30,-15,-15,'#f6f1e2');k.set(0,29,-16,'#159a97');
 k.hop(-5,5,43,44,-10,-8,'#232f42');k.hop(-5,-5,40,43,-9,-9,'#232f42');k.hop(5,5,40,43,-9,-9,'#232f42');
 for(const s of[-1,1]){k.hop(s*7,s*7,26,40,-5,-4,'#232f42');k.cot(24,30,2.6,2.6,'#7fcbe8',3,s*9,-8);}
 k.hop(-7,7,36,37,-13,-13,'#f3b83a');return nh(null,k.ra());}};
