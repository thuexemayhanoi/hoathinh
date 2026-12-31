import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC164',ten:'sổ tự chê',cam:[0,9,0],
 dung(){const k=new K();k.hop(-7,7,0,18,-2,1,(x,y,z)=>z===1?(x===-7||x===7||y===0||y===18?'#5d3d5e':(x+y+90)%7===0?'#7a5a7e':'#6b4a6e'):'#f6f1e2');
 for(let y=1;y<18;y+=2)k.set(-8,y,0,'#c8d0d4');
 k.cot(11,15,3,1,'#f6e3a8',3,0,2);k.set(-1,13,3,'#23262f');k.set(1,13,3,'#23262f');
 for(let i=-2;i<=2;i++)k.set(i,10-Math.round(Math.abs(i)/2),2,'#f6e3a8');
 k.hop(-4,4,4,5,2,2,'#f2b8c6');k.hop(-3,3,7,7,2,2,'#a6efe4');return nh(null,k.ra());}};
