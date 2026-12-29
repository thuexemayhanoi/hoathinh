// khăn sông phát sáng: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU011',ten:'khăn sông phát sáng',dai:1.5,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*52.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<56;i++){const p=i/55,x=-46+p*92,y=34+Math.sin(p*9-t*9.42)*6.5,z=Math.cos(p*7-t*9.42)*5;
 for(let w=-3;w<=3;w++)S(x,y+w,z,Math.abs(w)===3?'#a6efe4':(i+w+90)%7===0?'#e8fbf6':'#159a97');}
for(const s of[-1,1])for(let d=0;d<8;d++)S(s*(46+d*.7),34+Math.sin(s*4.5-t*9.42)*6.5-d*1.1,Math.cos(s*3.5-t*9.42)*5,d%2?'#a6efe4':'#159a97');
for(let i=0;i<28;i++){const p=r(i);S(-46+p*92,34+Math.sin(p*9-t*9.42)*6.5+6+r(i+4)*7,(r(i+8)-.5)*14,'#d8fff4');}
  return nh(null,k.ra({phat:1,rung:0}));}};
