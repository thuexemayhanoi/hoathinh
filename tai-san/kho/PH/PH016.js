import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH016',ten:'trận đánh dừng hình',dai:2.2,
 dung(t){const k=new K();const R=34-t*10;
 for(let i=0;i<72;i++){const a=i/72*6.283;k.set(Math.cos(a)*R,32+Math.sin(a)*R,0,i%6===0?'#f3b83a':'#a8e0f0');
  if(i%6===0)k.set(Math.cos(a)*(R-3),32+Math.sin(a)*(R-3),0,'#f6f1e2');}
 const goc=-.6+t*2.4;
 for(let i=1;i<20;i++)k.set(Math.cos(goc)*i*1.4,32+Math.sin(goc)*i*1.4,1,'#20303c');
 for(let i=1;i<13;i++)k.set(Math.cos(2.2)*i*1.4,32+Math.sin(2.2)*i*1.4,1,'#c93a2a');
 k.cot(29,35,3.4,3.4,'#f3b83a',3,0,0);
 for(let i=0;i<90;i++){const a=r(i)*6.283,d=8+r(i+70)*(14+t*26);
  k.set(Math.cos(a)*d,32+Math.sin(a)*d*.8,-4+Math.round(r(i+9)*8),i%3?'#c4e4f2':'#ffffff');}
 for(const s of[-1,1])k.hop(s*5-2,s*5+2,14-t*4,26-t*4,3,3,'#20303c');return nh(null,k.ra({phat:1,rung:0}));}};
