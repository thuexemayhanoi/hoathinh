// bụng cá: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC076',ten:'bụng cá',
 cho:{thuHa:[-14,16],vaiPhu:[22,18]},
 may:[{ten:'toan canh',cam:[0,60,226],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-86,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[88,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-48,48,-1,-1,-30,26,(x,y,z)=>(Math.sin(x*.5)+Math.cos(z*.7))>1.2?'#e08a98':'#c96a7a');
  nen1.hop(-48,48,0,44,-31,-31,(x,y)=>y<13?'#8e3448':y===13?'#f4ead2':((Math.floor((x+90)/4)+Math.floor(y/3))%3===0?'#c96a7a':'#b04a5e'));
  nen1.hop(-49,-49,0,44,-31,4,(x,y)=>y<13?'#8e3448'.trim():y===13?'#f4ead2'.trim():((Math.floor((x+90)/4)+Math.floor(y/3))%3===0?'#c96a7a':'#b04a5e'));
  nen1.hop(49,49,0,44,-31,4,(x,y)=>y<13?'#8e3448'.trim():y===13?'#f4ead2'.trim():((Math.floor((x+90)/4)+Math.floor(y/3))%3===0?'#c96a7a':'#b04a5e'));
  nen1.hop(-49,49,45,46,-31,-27,'#f4ead2');
  for(let i=0;i<9;i++){const cx=-40+i*10;for(let j=0;j<26;j++){const yy=j*1.55,zz=-28+Math.round(Math.sin(j/25*Math.PI)*7);nen1.set(cx,Math.round(yy),zz,'#f4ead2');nen1.set(cx,Math.round(yy),zz+1,'#e3d3b8');}}
  G.add(nen1.ra({s:2}));
  const thung2=new K();
  thung2.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(15,18,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung2.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(15,18,5.6,5.6,'#f2c67a',2.8,10,0);
  thung2.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(31,34,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung2.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(31,34,5.6,5.6,'#f2c67a',2.8,10,0);
  {const m=thung2.ra();m.position.copy(nh([-64,0,-30]).position);G.add(m);}
  const thung3=new K();
  thung3.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(15,18,5.6,5.6,'#e8e2d2',2.8,-10,0);
  thung3.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(15,18,5.6,5.6,'#e8e2d2',2.8,10,0);
  thung3.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(31,34,5.6,5.6,'#e8e2d2',2.8,-10,0);
  {const m=thung3.ra();m.position.copy(nh([66,0,-28]).position);G.add(m);}
  const da4=new K();
  {const rxF=y=>14-(y)*.42,rzF=y=>11.200000000000001-y*.3;for(let y=0;y<=14;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#a04a5c':'#c96a7a')(x,y,z);if(cc!==undefined&&cc!==null)da4.set(x,y,z,cc);}}}
  da4.cot(14,14,y=>14-(y)*.42,y=>11.200000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#a04a5c':'#c96a7a',2.4,0,0);
  {const rxF=7.700000000000001,rzF=7.0;for(let y=0;y<=7;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#a04a5c';if(cc!==undefined&&cc!==null)da4.set(x,y,z,cc);}}}
  da4.cot(7,7,7.700000000000001,7.0,'#a04a5c',2.4,7,4);
  {const m=da4.ra();m.position.copy(nh([-78,0,8]).position);G.add(m);}
  const da5=new K();
  {const rxF=y=>12-(y)*.42,rzF=y=>9.600000000000001-y*.3;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#b04a5c':'#d47a8c')(x,y,z);if(cc!==undefined&&cc!==null)da5.set(x,y,z,cc);}}}
  da5.cot(12,12,y=>12-(y)*.42,y=>9.600000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#b04a5c':'#d47a8c',2.4,0,0);
  {const rxF=6.6000000000000005,rzF=6.0;for(let y=0;y<=6;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=6+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#b04a5c';if(cc!==undefined&&cc!==null)da5.set(x,y,z,cc);}}}
  da5.cot(6,6,6.6000000000000005,6.0,'#b04a5c',2.4,6,4);
  {const m=da5.ra();m.position.copy(nh([80,0,12]).position);G.add(m);}
  const be6=new K();
  be6.hop(-18,18,0,2,6,6,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#7fd4f2');
  be6.hop(-18,-18,0,2,-5,5,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#7fd4f2');
  be6.hop(18,18,0,2,-5,5,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#7fd4f2');
  be6.hop(-17,17,2,2,-5,5,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#7fd4f2');
  {const m=be6.ra({s:2});m.position.copy(nh([0,0,-44]).position);G.add(m);}
  const pha7=new K();
  for(let j=0;j<20;j++){const r=Math.max(1.2,4.2*(1-j/20)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#ffd8e0');}}
  for(let j=0;j<10;j++){const r=Math.max(1.2,4.2*(1-j/10)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(-5+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<13;j++){const r=Math.max(1.2,4.2*(1-j/13)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(5+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha7.ra();m.position.copy(nh([-52,0,-44]).position);G.add(m);}
  const nam8=new K();
  nam8.cot(0,10,3.4000000000000004,3.4000000000000004,'#f4ead2',3,0,0);
  {const rxF=y=>10-(y-10)*1.1,rzF=y=>10-(y-10)*1.1;for(let y=10;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i*i+k*k+90)%19===0?'#ffffff':'#e08a98')(x,y,z);if(cc!==undefined&&cc!==null)nam8.set(x,y,z,cc);}}}
  nam8.cot(17,17,y=>10-(y-10)*1.1,y=>10-(y-10)*1.1,(i,j,k)=>(i*i+k*k+90)%19===0?'#ffffff':'#e08a98',2.8,0,0);
  {const m=nam8.ra();m.position.copy(nh([56,0,-42]).position);G.add(m);}
  const long9=new K();
  for(let i=-52;i<=52;i++){const yy=74-Math.round(8*(1-Math.pow(i/52,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-42+t*14,cy=74-Math.round(8*(1-Math.pow((cx)/52,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#ffd8e0','#f2b83a','#7fd4f2'][t%3]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#ffd8e0','#f2b83a','#7fd4f2'][t%3],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-18]).position);G.add(m);}
  const xuong10=new K();
  for(let i=0;i<7;i++){const cx=-54+i*18;for(let j=0;j<20;j++){const a=j/19*Math.PI;xuong10.set(cx,Math.round(Math.sin(a)*30)+4,Math.round(Math.cos(a)*20)-34,'#f7f0dc');}}
  G.add(xuong10.ra());
  return G;}};
