import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH033',ten:'gội đầu quái vật',dai:2.4,
 dung(t){const k=new K();for(let i=0;i<130;i++){const a=r(i)*6.283,d=r(i+40)*(10+t*20),y=34+Math.sin(t*6+i)*3+r(i+80)*16*t;
  k.set(Math.cos(a)*d,y,Math.sin(a)*d*.7,['#ffffff','#c4e4f2','#a6efe4','#f2c6d4'][i%4]);}
 const R=8+t*13;
 for(let i=0;i<44;i++){const a=i/44*6.283;k.set(Math.cos(a)*R,40+Math.sin(a)*R*.62,4,i%5?'#ffffff':'#a8e0f0');}
 for(let i=0;i<7;i++){const x=-18+i*6;k.hop(x,x,44+t*10,52+t*10,-6,-6,'#8d99a5');k.set(x,42+t*10,-6,'#7fcbe8');}
 k.hop(-22,22,53+t*10,55+t*10,-8,-4,'#5a646c');
 for(let i=0;i<18;i++)k.set(-20+r(i)*40,20+r(i+3)*18*t,8,'#7fcbe8');return nh(null,k.ra({phat:1,rung:0}));}};
