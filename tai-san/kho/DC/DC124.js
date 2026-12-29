import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC124',ten:'đũa thần gỗ',cam:[-9,1,0],
 dung(){const k=new K();for(let i=0;i<22;i++){const x=-11+i,y=Math.round(i*.75);k.set(x,y,0,i%5===0?'#6b4a2f':'#8a5a34');k.set(x,y,1,'#7a5230');}
 k.cot(1,3,2,2,'#5d3d24',3,-11,0);
 for(const[dx,dy]of[[12,17],[15,20],[10,21],[16,15],[13,13]])k.set(dx,dy,0,'#ffd23c');
 k.set(13,17,0,'#fff3b0');k.set(13,18,0,'#ffd23c');k.set(12,18,0,'#ffd23c');k.set(14,18,0,'#ffd23c');
 for(let i=0;i<8;i++)k.set(6+i*2,10+((i*3)%9),2,'#a6efe4');return nh(null,k.ra());}};
