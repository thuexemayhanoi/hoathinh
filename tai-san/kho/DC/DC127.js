import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC127',ten:'lá thư của bà',cam:[0,6,0],
 dung(){const k=new K();k.hop(-9,9,0,12,0,0,(x,y)=>Math.abs(x)===9||y===0||y===12?'#d8b98a':'#f6ead2');
 for(let i=0;i<10;i++){k.set(-9+i,12-Math.round(i*.6),1,'#c9a86b');k.set(9-i,12-Math.round(i*.6),1,'#c9a86b');}
 k.hop(-2,2,4,7,1,1,'#c93a2a');k.set(-2,8,1,'#c93a2a');k.set(2,8,1,'#c93a2a');k.set(0,3,1,'#a82f24');
 k.hop(5,8,9,11,1,1,(x,y)=>x===5||x===8||y===9||y===11?'#2f7a6b':'#a6efe4');
 for(let i=0;i<4;i++)k.set(-7+i*2,2,1,'#9aa8b4');return nh(null,k.ra());}};
