import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC003',ten:'phố cổ ban ngày',
 cho:{thuHa:[-14,26],vaiPhu:[18,26],mam:[44,28]},
 may:[{ten:'toàn cảnh',cam:[0,58,205],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[70,50,110],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-76,54,96],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-38,38,-1,-1,-28,24,(x,y,z)=>z>8?(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c9a877':'#dec09a':z>4?'#a89880':(x+z+90)%6===0?'#8d9299':'#9aa0a6');
  s.hop(-38,38,0,0,5,8,'#e8dcc2');G.add(s.ra({s:2}));
  const n=new K();const nha=[[-34,-20,34,'#f2c94c','#2f7a6b'],[-18,-4,42,'#f6e3b8','#2f6b8a'],[-2,12,30,'#e8a87c','#7a4a6b'],[14,28,38,'#f2d492','#3a7a4f'],[30,37,28,'#e8c9a0','#a83a32']];
  for(const[x0,x1,h,c,ch]of nha){n.hop(x0,x1,0,h,-28,-21,(x,y)=>y%9===8?'#e0cfa8':(x*2+y+99)%19===0?'#d8c49c':c);
   for(let y=0;y<5;y++)n.hop(x0-1+y,x1+1-y,h+y,h+y,-29+y,-20-y,(x)=>x%3===0?'#8a3a2e':'#b5543e');
   for(let f=0;f<Math.floor(h/13);f++)for(let w=x0+3;w<x1-2;w+=7){n.hop(w,w+3,8+f*13,16+f*13,-20,-20,(x,y)=>y%2===0?ch:'#dceef2');}
   n.hop(x0+2,x1-2,0,7,-20,-20,(x,y)=>x%4===0?'#5a4632':'#7a5c3e');}
  G.add(n.ra({s:2}));
  const d=new K();const bien=[[-27,'#c93a2a'],[-11,'#159a97'],[5,'#f3b83a'],[21,'#2f6b8a']];
  for(const[x,c]of bien){d.hop(x-6,x+6,10,13,-19,-19,(a,b)=>b===10||b===13||Math.abs(a-x)===6?'#f6f1e2':c);for(let i=-4;i<=4;i+=2)d.set(x+i,11+(i%4===0?1:0),-18,'#ffffff');}
  for(const x of[-31,0,33]){d.cot(0,12,1.2,1.2,'#6b4a2f',3,x,6);d.cot(13,24,y=>8-Math.abs(y-19)*1.1,y=>7-Math.abs(y-19), (a,b,c)=>(a+b+c+90)%4===0?'#2f6b3a':'#4f9a5a',3,x,6);d.cot(0,3,3.4,3.4,'#b56a42',3,x,6);}
  for(const x of[-20,16]){d.cot(3,5,4.6,4.6,'#2b2f36',2,x-7,14);d.cot(3,5,4.6,4.6,'#2b2f36',2,x+7,14);d.hop(x-7,x+7,5,7,13,15,x<0?'#c93a2a':'#2f6b8a');d.hop(x-2,x+3,7,9,13,15,'#3a3f47');d.hop(x+6,x+8,7,13,14,14,'#8d99a5');d.hop(x-9,x-7,8,10,13,15,'#e8e2d2');}
  for(let i=0;i<9;i++){const x=-32+i*8;d.set(x,26-Math.round(Math.sin(i/8*Math.PI)*2),-8,['#f2621b','#f3b83a','#c93a2a','#159a97'][i%4]);d.set(x,25-Math.round(Math.sin(i/8*Math.PI)*2),-8,'#8a5a34');}
  G.add(d.ra({s:2}));
  return G;}};
