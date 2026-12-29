import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK054',ten:'ba lô nhỏ',gan:'than',
 dung(){const k=new K();k.cot(24,40,y=>7.4-Math.abs(y-32)*.28,y=>4.4-Math.abs(y-32)*.16,(x,y,z)=>y>37?'#f2621b':(x+y+90)%6===0?'#e88ca0':'#f2a65a',3.4,0,-8);
 k.hop(-5,5,26,33,-13,-12,(x,y)=>y===33?'#c95a7a':'#f2c6d4');k.set(0,30,-14,'#f3b83a');
 k.hop(-4,4,41,42,-9,-7,'#c95a7a');k.hop(-4,-4,38,41,-8,-8,'#c95a7a');k.hop(4,4,38,41,-8,-8,'#c95a7a');
 for(const s of[-1,1]){k.hop(s*6,s*6,28,38,-5,-4,'#c95a7a');k.hop(s*7,s*7,30,36,-6,-6,'#e88ca0');}return nh(null,k.ra());}};
