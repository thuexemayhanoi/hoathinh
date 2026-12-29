import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC005',ten:'thiên thạch',lo:true,
 dung(){const k=new K();for(const[dx,dy,dz,r]of[[0,12,0,10],[-8,7,3,6],[8,8,-3,7],[-4,18,-3,6],[6,17,4,6],[0,6,5,6]])
 k.cot(dy-r,dy+r,y=>Math.max(1.4,r-Math.abs(y-dy)*.94),y=>Math.max(1.4,(r-2)-Math.abs(y-dy)*.9),
  (x,y,z)=>(x*3+y+z+99)%8===0?'#ff7a1a':(x+y*2+z+90)%5===0?'#4a3a36':'#6b5548',2.2,dx,dz);
 for(const[dx,dy]of[[-6,16],[5,11],[1,22]])k.cot(dy-2,dy+2,3,1.4,'#332825',3,dx,9);
 for(let i=0;i<14;i++)k.set(-16+((i*7)%32),2+((i*11)%24),10+(i%4),i%3?'#ffb03a':'#ff7a1a');return nh(null,k.ra());}};
