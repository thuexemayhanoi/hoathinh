import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC007',ten:'bát phở',
 dung(){const k=new K();k.cot(0,2,4.6,4.6,'#2f6b8a',3);k.cot(2,8,y=>4.6+(y-2)*1.15,y=>4.6+(y-2)*1.15,(x,y,z)=>y===8?'#2f6b8a':(x+z+90)%5===0?'#dceef2':'#f6f8f4',3);
 k.cot(8,9,10.6,10.6,(x,y,z)=>(x*2+z+90)%6===0?'#f6e3a8':(x+z+90)%4===0?'#4f9a5a':'#e8b87c',3);
 for(let i=0;i<12;i++)k.set(-7+((i*5)%15),10,-6+((i*7)%13),i%3?'#fbf3d8':'#7a4a2e');
 for(let i=0;i<9;i++){k.set(4+i,10+i,2,'#8a5a34');k.set(5+i,10+i,4,'#a56b3e');}
 for(const[dx,dz]of[[-4,0],[2,-4],[5,4]])for(let i=0;i<4;i++)k.set(dx+((i%2)?1:-1),12+i,dz,'#c4e4f2');return nh(null,k.ra());}};
