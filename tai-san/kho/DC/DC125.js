import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC125',ten:'xô chậu',
 dung(){const k=new K();k.cot(0,11,y=>5.4+y*.28,y=>5.4+y*.28,(x,y,z)=>y===11?'#7fcbe8':y%4===0?'#256a8c':'#3590bc',3,-8,0);
 for(let i=0;i<13;i++){const a=i/12*Math.PI;k.set(-8+Math.round(Math.cos(a)*8),11+Math.round(Math.sin(a)*6),0,'#5a646c');}
 k.cot(0,6,y=>6.4+y*.5,y=>6.4+y*.5,(x,y,z)=>y===6?'#f2c6d4':(x+z+90)%5===0?'#c95a7a':'#e88ca0',3,9,2);
 k.cot(6,7,8.6,8.6,'#a8e0f0',3,9,2);return nh(null,k.ra());}};
