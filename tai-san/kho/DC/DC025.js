// hóa đơn dài: hoa don dai hon ca nguoi, cuon o chan
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC025',ten:'hóa đơn dài',cam:[0,58,0],
 dung(){const G=nh(null);
  const hd1=new K();
  for(let j=0;j<64;j++){const zz=Math.round(Math.sin(j*.32)*3);hd1.hop(-13,13,j,j,zz,zz+1,j>56?'#f2b83a':(j%4===0?'#9fb2c0':'#f7f3e8'));}
  for(let j=4;j<56;j+=4)for(let i=-10;i<8;i+=3)if((i+j+90)%7<5)hd1.set(i,j,Math.round(Math.sin(j*.32)*3)+2,'#33404f');
  {const rxF=13,rzF=7;for(let y=0;y<=4;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=14+Math.round(Math.sin(a)*Rz);const c2='#e8dcc4';if(c2!==undefined&&c2!==null)hd1.set(x,y,z,c2);}}}
  hd1.cot(4,4,13,7,'#e8dcc4',3,0,14);
  hd1.hop(-13,13,0,1,8,20,'#f7f3e8');
  G.add(hd1.ra());
  return G;}};
