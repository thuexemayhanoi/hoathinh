// bàn buffet: ban buffet khan do ba khay mon
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC154',ten:'bàn buffet',
 dung(){const G=nh(null);
  const ban1=new K();
  ban1.hop(-42,42,27,27,-18,18,'#f7f3e8');
  ban1.hop(-42,42,24,26,17,18,'#e8dcc4');
  ban1.hop(-42,42,24,26,-18,-17,'#e8dcc4');
  ban1.hop(-42,-41,24,26,-18,18,'#e8dcc4');
  ban1.hop(41,42,24,26,-18,18,'#e8dcc4');
  ban1.hop(-42,42,0,23,18,18,(i,j)=>(Math.floor((i+90)/8)%2)?'#a83242':'#8e2434');
  ban1.hop(-42,42,0,23,16,16,(i,j)=>(Math.floor((i+90)/8)%2)?'#a83242':'#8e2434');
  ban1.hop(-42,-42,0,23,17,17,(i,j)=>(Math.floor((i+90)/8)%2)?'#a83242':'#8e2434');
  ban1.hop(42,42,0,23,17,17,(i,j)=>(Math.floor((i+90)/8)%2)?'#a83242':'#8e2434');
  ban1.hop(-41,41,23,23,17,17,(i,j)=>(Math.floor((i+90)/8)%2)?'#a83242':'#8e2434');
  ban1.hop(-42,42,0,23,-16,-16,'#8e2434');
  ban1.hop(-42,42,0,23,-18,-18,'#8e2434');
  ban1.hop(-42,-42,0,23,-17,-17,'#8e2434');
  ban1.hop(42,42,0,23,-17,-17,'#8e2434');
  ban1.hop(-41,41,23,23,-17,-17,'#8e2434');
  ban1.hop(-38,-34,0,23,14,14,'#6e1e2a');
  ban1.hop(-38,-34,0,23,-14,-14,'#6e1e2a');
  ban1.hop(-38,-38,0,23,-13,13,'#6e1e2a');
  ban1.hop(-34,-34,0,23,-13,13,'#6e1e2a');
  ban1.hop(-37,-35,23,23,-13,13,'#6e1e2a');
  ban1.hop(34,38,0,23,14,14,'#6e1e2a');
  ban1.hop(34,38,0,23,-14,-14,'#6e1e2a');
  ban1.hop(34,34,0,23,-13,13,'#6e1e2a');
  ban1.hop(38,38,0,23,-13,13,'#6e1e2a');
  ban1.hop(35,37,23,23,-13,13,'#6e1e2a');
  G.add(ban1.ra());
  const khay2=new K();
  {const rxF=15,rzF=11;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-27+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c8d0d4';if(c2!==undefined&&c2!==null)khay2.set(x,y,z,c2);}}}
  khay2.cot(3,3,15,11,'#c8d0d4',3,-27,0);
  for(let i=0;i<6;i++){const a=i*2.4,rr=3+(i%3)*3.6;khay2.cot(4,7,3.2,3.2,i%2?'#f2621b':'#f2b83a',2.8,-27+Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.7));}
  {const m=khay2.ra();m.position.copy(nh([0,28,0]).position);G.add(m);}
  const khay3=new K();
  {const rxF=15,rzF=11;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c8d0d4';if(c2!==undefined&&c2!==null)khay3.set(x,y,z,c2);}}}
  khay3.cot(3,3,15,11,'#c8d0d4',3,0,0);
  for(let i=0;i<6;i++){const a=i*2.4,rr=3+(i%3)*3.6;khay3.cot(4,7,3.2,3.2,i%2?'#3f9e4d':'#a8d84a',2.8,0+Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.7));}
  {const m=khay3.ra();m.position.copy(nh([0,28,0]).position);G.add(m);}
  const khay4=new K();
  {const rxF=15,rzF=11;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=27+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c8d0d4';if(c2!==undefined&&c2!==null)khay4.set(x,y,z,c2);}}}
  khay4.cot(3,3,15,11,'#c8d0d4',3,27,0);
  for(let i=0;i<6;i++){const a=i*2.4,rr=3+(i%3)*3.6;khay4.cot(4,7,3.2,3.2,i%2?'#e84a6e':'#ffffff',2.8,27+Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.7));}
  {const m=khay4.ra();m.position.copy(nh([0,28,0]).position);G.add(m);}
  return G;}};
