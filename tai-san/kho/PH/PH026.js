import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH026',ten:'bay 10 phân',dai:1.8,
 dung(t){const k=new K();const cao=4+Math.sin(t*Math.PI)*7;
 for(let v=0;v<4;v++){const R=8+v*7+t*10,y=cao-v*3;
  for(let i=0;i<40;i++){const a=i/40*6.283+t*(2+v);k.set(Math.cos(a)*R,y+Math.sin(a*3)*1.2,Math.sin(a)*R*.55,['#a6efe4','#159a97','#ffffff','#f2a65a'][(i+v)%4]);}}
 for(let i=0;i<26;i++){const p=(r(i)+t)%1;k.set(-24+p*48,2+r(i+5)*16,-8+r(i+9)*16,i%4?'#ffffff':'#f2621b');}
 for(let i=0;i<10;i++)k.set(20,2+i*2,8,i<5?'#f3b83a':'#c8d0d4');
 k.hop(16,24,12,12,8,8,'#c93a2a');k.set(20,14,8,'#c93a2a');return nh(null,k.ra({phat:1,rung:0}));}};
