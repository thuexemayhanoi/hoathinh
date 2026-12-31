import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'KM070',ten:'quái vật bụi',loai:'vat',
 dung(){const k=new K();
  for(const[dx,dy,dz,r]of[[0,25,0,13],[-10,15,2,8],[10,17,-2,9],[-7,37,-2,9],[8,39,2,8],[0,49,0,8],[-13,29,-4,7],[13,31,4,7]])
   k.cot(dy-r,dy+r,y=>Math.max(1.5,r-Math.abs(y-dy)*.92),y=>Math.max(1.5,(r-2)-Math.abs(y-dy)*.88),
    (x,y,z)=>(x*3+y*2+z+99)%7===0?'#8a7a68':(x+y+z+90)%4===0?'#b8a892':'#a3937d',2.4,dx,dz);
  for(const s of[-1,1]){k.cot(24,34,y=>4.0-Math.abs(y-29)*.5,y=>4-Math.abs(y-29)*.45,'#97876f',3,s*19,3);
   for(let i=0;i<4;i++)k.set(s*(22+i),22-i,5,'#8a7a68');}
  k.cot(42,48,4.6,2,'#ffffff',3,-6,10);k.cot(42,48,4.6,2,'#ffffff',3,6,10);
  k.set(-6,45,12,'#23262f');k.set(6,45,12,'#23262f');k.set(-5,46,12,'#ffffff');k.set(7,46,12,'#ffffff');
  for(let i=-6;i<=6;i++)k.set(i,34+Math.round(Math.sin(i/6*Math.PI)*2),11,'#4a3d30');
  for(const i of[-4,0,4])k.set(i,32,11,'#f6f1e2');
  k.cot(0,7,y=>15-y*.9,y=>11-y*.7,(x,y,z)=>(x+y+z+90)%4===0?'#8a7a68':'#a3937d',2.6,0,0);
  for(let i=0;i<30;i++){const a=i*2.4;k.set(Math.round(Math.cos(a)*(19+(i%5)*2)),8+((i*13)%48),Math.round(Math.sin(a)*13),i%3?'#c9bda6':'#8a7a68');}
  return nh(null,k.ra());}};
