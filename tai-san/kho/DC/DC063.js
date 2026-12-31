import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC063',ten:'giấy phép phụ huynh',cam:[0,7,0],
 dung(){const k=new K();k.hop(-10,10,0,14,0,0,(x,y)=>Math.abs(x)===10||y===0||y===14?'#f3b83a':Math.abs(x)===8||y===2||y===12?'#c93a2a':y>9?'#f6e8c6':y%3===0&&x>-7&&x<6?'#9aa8b4':'#fbf8f0');
 k.cot(3,7,2.6,1,'#b3202a',3,-5,1);k.hop(-6,-5,0,3,1,1,'#2f6b8a');k.hop(-5,-4,0,3,1,1,'#c93a2a');
 for(let i=0;i<5;i++)k.set(3+i,4+Math.round(Math.sin(i)*1.2),1,'#2f4a6b');return nh(null,k.ra());}};
