import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC064',ten:'hộp cơm',cam:[0,18,0],
 dung(){const k=new K();k.hop(-8,8,0,7,-6,6,(x,y,z)=>y===7?'#2f7fa8':y===0?'#256a8c':'#3590bc');
 k.hop(-8,8,8,8,-6,6,'#f6f1e2');k.hop(-8,8,9,15,-6,6,(x,y,z)=>y===15?'#e88ca0':(x+z+90)%6===0?'#f2c6d4':'#f6d8e2');
 k.hop(-9,9,16,17,-7,7,'#c95a7a');k.hop(-4,4,18,19,-1,1,'#8a3a52');k.hop(-4,-4,17,18,0,0,'#8a3a52');k.hop(4,4,17,18,0,0,'#8a3a52');
 k.hop(-2,2,7,10,7,7,'#f3b83a');k.set(0,13,7,'#c95a7a');return nh(null,k.ra());}};
