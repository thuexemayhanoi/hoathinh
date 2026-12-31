// vạch qua đường: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN028',ten:'vạch qua đường',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#3a3f44', '#2b2f36', '#f7f2e2', '#ffd166', '#6e787e', '#e4572e'], ['#454b52', '#32373d', '#fdfaf0', '#ffe3a3', '#7c868d', '#f2c14e'], ['#33383e', '#262a2f', '#eee8d8', '#ffcf87', '#626c73', '#159a97']][v];const r=n=>{const s=Math.sin(n*74.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-50,50,0,2,-32,32,(x,y,z)=>y===2?((x*5+z*3+90)%17===0?c5:c1):(Math.abs(z)===35?c2:undefined));
for(let i=0;i<7;i++){const z=-30+i*10;H(-22,22,3,3,z,z+5,(x,y,zz)=>(x*7+zz+90)%11===0?c1:c3);}
H(-46,-32,3,3,-32,32,c4);
for(const s of[-1,1]){H(-50,50,0,5,s*33,s*38,(x,y,z)=>y===5?'#c9b8a0':(Math.abs(z)===38?'#a89478':undefined));
 for(let x=-52;x<=52;x+=14)H(x,x+6,6,6,s*35,s*36,c6);}
for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++)if(x*x+z*z<=49)S(44+x,3,-24+z,x*x+z*z>34?c2:c5);for(let i=0;i<12;i++)S(-58+((i*43)%116),3,-34+((i*29)%68),c5);
  return nh(null,k.ra());}};
