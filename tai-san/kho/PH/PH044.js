import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH044',ten:'nạp công lực từ lời chê',dai:2.0,
 dung(t){const k=new K();const R=4+t*9;k.cot(30-R/2,30+R/2,R*.62,R*.62,(x,y,z)=>(x+y+z+90)%4===0?'#ffd23c':'#f2621b',2.6,0,0);
 for(let b=0;b<6;b++){const a=b/6*6.283+.5,d=42-t*30,x=Math.cos(a)*d,y=32+Math.sin(a)*d*.72;
  k.hop(x-7,x+7,y-4,y+4,-2,-2,(xx,yy)=>Math.abs(xx-x)===7||Math.abs(yy-y)===4?'#6b4a8a':'#f6f1e2');
  for(let i=-4;i<=4;i+=2)k.set(x+i,y,-1,'#9aa8b4');
  k.set(x-Math.sign(Math.cos(a))*8,y-5,-2,'#6b4a8a');}
 for(let i=0;i<70;i++){const a=r(i)*6.283,d=(1-t)*36+r(i+8)*8;
  k.set(Math.cos(a)*d,30+Math.sin(a)*d*.8,Math.sin(a*2)*6,['#f3b83a','#f2621b','#a6efe4'][i%3]);}return nh(null,k.ra({phat:1,rung:0}));}};
