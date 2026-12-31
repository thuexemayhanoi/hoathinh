import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK070',ten:'găng cao su',gan:'tayP',
 dung(){const k=new K();k.hop(-3,3,-4,5,-2,2,(x,y,z)=>(x+y+90)%5===0?'#e8c93c':'#f3d23c');
 for(const dx of[-3,-1,1,3])k.hop(dx,dx,-10-(dx===1?1:0),-5,-1,1,'#f3d23c');
 k.hop(4,6,-3,-1,0,1,'#e8c93c');k.hop(-4,4,6,13,-3,3,(x,y)=>y===13?'#c9a81c':y%3===0?'#e8c93c':'#f3d23c');
 k.hop(-3,3,2,3,3,3,'#fff3b0');return nh(null,k.ra());}};
