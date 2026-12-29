import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC166',ten:'máy pha cà phê',
 dung(){const k=new K();k.hop(-9,9,0,20,-7,5,(x,y,z)=>y===20?'#454e56':z===5&&y>8&&y<17?'#2b2f36':(x+y+90)%8===0?'#8d99a5':'#b9c2c8');
 k.hop(-9,9,0,2,-7,7,'#454e56');k.hop(-6,6,2,3,3,7,'#5a646c');
 k.hop(-4,4,12,15,6,7,'#6b4a2f');k.hop(3,9,11,12,7,7,'#23262f');
 k.cot(3,8,3,3,'#f6f1e2',3,0,6);k.cot(8,8,2.4,2.4,'#4a2c1a',3,0,6);k.set(0,11,6,'#6b4a2f');
 for(let i=0;i<4;i++)k.set(-6+i*4,18,6,['#ff3b30','#2ecc71','#f3b83a','#7fcbe8'][i]);
 k.cot(15,19,3.4,3.4,'#8d99a5',3,-6,-4);
 for(let i=0;i<5;i++)k.set(10,14-i,4,'#c8d0d4');return nh(null,k.ra());}};
