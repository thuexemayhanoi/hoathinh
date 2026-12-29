import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC055',ten:'phố dốc',
 cho:{thuHa:[-16,24],vaiPhu:[18,24],mam:[44,26]},
 may:[{ten:'toàn cảnh',cam:[0,62,205],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[72,54,112],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-74,58,100],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();for(let i=0;i<7;i++){const y=i*3,z0=18-i*7;
   s.hop(-16,16,y-1,y-1,z0-7,z0,(x,yy,z)=>(x+z+90)%6===0?'#8d9299':'#a8adb2');
   s.hop(-38,-17,y-1,y-1,z0-7,z0,(x,yy,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c9a877':'#dec09a');
   s.hop(17,38,y-1,y-1,z0-7,z0,(x,yy,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#dec09a':'#c9a877');
   s.hop(-16,16,y,y,z0,z0,'#f3b83a');}
  s.hop(-38,38,-1,-1,19,26,'#9aa0a6');G.add(s.ra({s:2}));
  const n=new K();const nha=[[-36,-19,0,26,'#f2c94c'],[-36,-19,9,24,'#f6e3b8'],[-36,-19,18,22,'#e8a87c'],[19,36,3,28,'#cfe0d8'],[19,36,12,24,'#f2d492'],[19,36,21,20,'#e8c9a0']];
  for(const[x0,x1,y0,h,c]of nha){const z=-24+Math.round(y0/3)*2;n.hop(x0,x1,y0,y0+h,z,z+8,(x,y)=>y%9===8?'#e0cfa8':c);
   for(let y=0;y<4;y++)n.hop(x0-1+y,x1+1-y,y0+h+y,y0+h+y,z-1+y,z+9-y,(x)=>x%3===0?'#8a3a2e':'#b5543e');
   for(let f=0;f<2;f++)for(let w=x0+3;w<x1-3;w+=6)n.hop(w,w+3,y0+7+f*10,y0+14+f*10,z+9,z+9,(x,y)=>y%2===0?'#2f7a6b':'#dceef2');
   n.hop(x0+2,x1-2,y0,y0+6,z+9,z+9,'#7a5c3e');}
  G.add(n.ra({s:2}));
  const d=new K();for(let i=0;i<14;i++){const z=18-i*3,y=Math.floor(i/2)*3;d.hop(-17,-17,y,y+6,z,z,'#3a6b62');d.hop(17,17,y,y+6,z,z,'#3a6b62');
   d.set(-17,y+7,z,'#2f4a44');d.set(17,y+7,z,'#2f4a44');}
  for(const[x,y,z]of[[-13,6,4],[13,12,-8],[-13,18,-20]]){d.cot(y,y+10,1.1,1.1,'#6b4a2f',3,x,z);d.cot(y+11,y+19,yy=>6.4-Math.abs(yy-(y+15))*1.1,yy=>5.8-Math.abs(yy-(y+15)),(a,b,c)=>(a+b+c+90)%3===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  d.hop(-6,6,10,13,-16,-16,'#c93a2a');for(let i=-4;i<=4;i+=2)d.set(i,11,-15,'#ffffff');
  d.cot(3,5,4,4,'#23262f',2,-8,22);d.cot(3,5,4,4,'#23262f',2,6,22);d.hop(-8,6,5,7,21,23,'#159a97');d.hop(-2,2,7,9,21,23,'#3a3f47');
  G.add(d.ra({s:2}));
  return G;}};
