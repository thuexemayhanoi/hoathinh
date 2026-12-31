// núi luyện công: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC093',ten:'núi luyện công',
 cho:{thuHa:[-16,16],vaiPhu:[24,18]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-36,30,(x,y,z)=>(x*7+z*13+90)%9===0?'#a8c496':'#8aa87a');
  nen1.hop(-54,54,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#7a9a6a':((x+z+90)%13===0?'#f4ead2':'#7a9a6a'));
  nen1.hop(-54,54,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nui2=new K();
  nui2.hop(-28,28,0,1,1,2,'#5a7a8c');
  nui2.hop(-28,-26,0,1,-4,1,'#5a7a8c');
  nui2.hop(26,28,0,1,-4,1,'#5a7a8c');
  nui2.hop(-26,26,2,2,1,2,'#6e8fa3');
  nui2.hop(-26,-25,2,2,-4,1,'#5a7a8c');
  nui2.hop(25,26,2,2,-4,1,'#5a7a8c');
  nui2.hop(-26,26,3,4,1,2,'#6e8fa3');
  nui2.hop(-26,-24,3,4,-4,1,'#5a7a8c');
  nui2.hop(24,26,3,4,-4,1,'#5a7a8c');
  nui2.hop(-25,25,4,6,1,2,'#5a7a8c');
  nui2.hop(-25,-24,4,6,-4,1,'#5a7a8c');
  nui2.hop(24,25,4,6,-4,1,'#5a7a8c');
  nui2.hop(-24,24,6,7,1,2,'#6e8fa3');
  nui2.hop(-24,-22,6,7,-4,1,'#5a7a8c');
  nui2.hop(22,24,6,7,-4,1,'#5a7a8c');
  nui2.hop(-23,23,8,8,1,2,'#6e8fa3');
  nui2.hop(-23,-22,8,8,-4,1,'#5a7a8c');
  nui2.hop(22,23,8,8,-4,1,'#5a7a8c');
  nui2.hop(-22,22,9,10,1,2,'#5a7a8c');
  nui2.hop(-22,-20,9,10,-4,1,'#5a7a8c');
  nui2.hop(20,22,9,10,-4,1,'#5a7a8c');
  nui2.hop(-21,21,10,12,1,2,'#6e8fa3');
  nui2.hop(-21,-20,10,12,-4,1,'#5a7a8c');
  nui2.hop(20,21,10,12,-4,1,'#5a7a8c');
  nui2.hop(-20,20,12,13,1,2,'#6e8fa3');
  nui2.hop(-20,-19,12,13,-4,1,'#5a7a8c');
  nui2.hop(19,20,12,13,-4,1,'#5a7a8c');
  nui2.hop(-20,20,14,14,1,2,'#5a7a8c');
  nui2.hop(-20,-18,14,14,-4,1,'#5a7a8c');
  nui2.hop(18,20,14,14,-4,1,'#5a7a8c');
  nui2.hop(-18,18,15,16,1,2,'#6e8fa3');
  nui2.hop(-18,-17,15,16,-4,1,'#5a7a8c');
  nui2.hop(17,18,15,16,-4,1,'#5a7a8c');
  nui2.hop(-18,18,16,18,1,2,'#6e8fa3');
  nui2.hop(-18,-16,16,18,-4,1,'#5a7a8c');
  nui2.hop(16,18,16,18,-4,1,'#5a7a8c');
  nui2.hop(-16,16,18,19,1,2,'#5a7a8c');
  nui2.hop(-16,-15,18,19,-4,1,'#5a7a8c');
  nui2.hop(15,16,18,19,-4,1,'#5a7a8c');
  nui2.hop(-16,16,20,20,1,2,'#6e8fa3');
  nui2.hop(-16,-14,20,20,-4,1,'#5a7a8c');
  nui2.hop(14,16,20,20,-4,1,'#5a7a8c');
  nui2.hop(-15,15,21,22,1,2,'#6e8fa3');
  nui2.hop(-15,-14,21,22,-4,1,'#5a7a8c');
  nui2.hop(14,15,21,22,-4,1,'#5a7a8c');
  nui2.hop(-14,14,22,24,1,2,'#5a7a8c');
  nui2.hop(-14,-12,22,24,-4,1,'#5a7a8c');
  nui2.hop(12,14,22,24,-4,1,'#5a7a8c');
  nui2.hop(-13,13,24,25,1,2,'#6e8fa3');
  nui2.hop(-13,-12,24,25,-4,1,'#5a7a8c');
  nui2.hop(12,13,24,25,-4,1,'#5a7a8c');
  nui2.hop(-12,12,26,26,1,2,'#6e8fa3');
  nui2.hop(-12,-11,26,26,-4,1,'#5a7a8c');
  nui2.hop(11,12,26,26,-4,1,'#5a7a8c');
  nui2.hop(-12,12,27,28,1,2,'#5a7a8c');
  nui2.hop(-12,-10,27,28,-4,1,'#5a7a8c');
  nui2.hop(10,12,27,28,-4,1,'#5a7a8c');
  nui2.hop(-10,10,28,30,1,2,'#6e8fa3');
  nui2.hop(-10,-9,28,30,-4,1,'#5a7a8c');
  nui2.hop(9,10,28,30,-4,1,'#5a7a8c');
  nui2.hop(-10,10,30,31,1,2,'#6e8fa3');
  nui2.hop(-10,-8,30,31,-4,1,'#5a7a8c');
  nui2.hop(8,10,30,31,-4,1,'#5a7a8c');
  nui2.hop(-8,8,32,32,1,2,'#5a7a8c');
  nui2.hop(-8,-7,32,32,-4,1,'#5a7a8c');
  nui2.hop(7,8,32,32,-4,1,'#5a7a8c');
  nui2.hop(-8,8,33,34,1,2,'#6e8fa3');
  nui2.hop(-8,-6,33,34,-4,1,'#5a7a8c');
  nui2.hop(6,8,33,34,-4,1,'#5a7a8c');
  nui2.hop(-7,7,34,36,1,2,'#6e8fa3');
  nui2.hop(-7,-6,34,36,-4,1,'#5a7a8c');
  nui2.hop(6,7,34,36,-4,1,'#5a7a8c');
  nui2.hop(-6,6,36,37,1,2,'#5a7a8c');
  nui2.hop(-6,-4,36,37,-4,1,'#5a7a8c');
  nui2.hop(4,6,36,37,-4,1,'#5a7a8c');
  nui2.hop(-5,5,38,38,1,2,'#6e8fa3');
  nui2.hop(-5,-4,38,38,-4,1,'#5a7a8c');
  nui2.hop(4,5,38,38,-4,1,'#5a7a8c');
  nui2.hop(-4,4,39,40,1,2,'#ffffff');
  nui2.hop(-4,-2,39,40,-4,1,'#5a7a8c');
  nui2.hop(2,4,39,40,-4,1,'#5a7a8c');
  nui2.hop(-4,4,40,42,1,2,'#ffffff');
  nui2.hop(-4,-2,40,42,-4,1,'#5a7a8c');
  nui2.hop(2,4,40,42,-4,1,'#5a7a8c');
  nui2.hop(-2,2,42,43,1,2,'#ffffff');
  nui2.hop(-2,-1,42,43,-4,1,'#5a7a8c');
  nui2.hop(1,2,42,43,-4,1,'#5a7a8c');
  nui2.hop(-2,2,44,44,1,2,'#ffffff');
  nui2.hop(-2,0,44,44,-4,1,'#5a7a8c');
  nui2.hop(0,2,44,44,-4,1,'#5a7a8c');
  nui2.hop(0,0,45,46,1,2,'#ffffff');
  nui2.hop(0,1,45,46,-4,1,'#5a7a8c');
  nui2.hop(-1,0,45,46,-4,1,'#5a7a8c');
  {const m=nui2.ra({s:2});m.position.copy(nh([-58,0,-66]).position);G.add(m);}
  const nui3=new K();
  nui3.hop(-30,30,0,1,1,2,'#4a6a7e');
  nui3.hop(-30,-28,0,1,-4,1,'#4a6a7e');
  nui3.hop(28,30,0,1,-4,1,'#4a6a7e');
  nui3.hop(-29,29,2,2,1,2,'#6e8fa3');
  nui3.hop(-29,-28,2,2,-4,1,'#4a6a7e');
  nui3.hop(28,29,2,2,-4,1,'#4a6a7e');
  nui3.hop(-28,28,3,4,1,2,'#6e8fa3');
  nui3.hop(-28,-27,3,4,-4,1,'#4a6a7e');
  nui3.hop(27,28,3,4,-4,1,'#4a6a7e');
  nui3.hop(-28,28,4,6,1,2,'#4a6a7e');
  nui3.hop(-28,-26,4,6,-4,1,'#4a6a7e');
  nui3.hop(26,28,4,6,-4,1,'#4a6a7e');
  nui3.hop(-26,26,6,7,1,2,'#6e8fa3');
  nui3.hop(-26,-25,6,7,-4,1,'#4a6a7e');
  nui3.hop(25,26,6,7,-4,1,'#4a6a7e');
  nui3.hop(-26,26,8,8,1,2,'#6e8fa3');
  nui3.hop(-26,-24,8,8,-4,1,'#4a6a7e');
  nui3.hop(24,26,8,8,-4,1,'#4a6a7e');
  nui3.hop(-25,25,9,10,1,2,'#4a6a7e');
  nui3.hop(-25,-24,9,10,-4,1,'#4a6a7e');
  nui3.hop(24,25,9,10,-4,1,'#4a6a7e');
  nui3.hop(-24,24,10,12,1,2,'#6e8fa3');
  nui3.hop(-24,-22,10,12,-4,1,'#4a6a7e');
  nui3.hop(22,24,10,12,-4,1,'#4a6a7e');
  nui3.hop(-23,23,12,13,1,2,'#6e8fa3');
  nui3.hop(-23,-22,12,13,-4,1,'#4a6a7e');
  nui3.hop(22,23,12,13,-4,1,'#4a6a7e');
  nui3.hop(-22,22,14,14,1,2,'#4a6a7e');
  nui3.hop(-22,-20,14,14,-4,1,'#4a6a7e');
  nui3.hop(20,22,14,14,-4,1,'#4a6a7e');
  nui3.hop(-22,22,15,16,1,2,'#6e8fa3');
  nui3.hop(-22,-20,15,16,-4,1,'#4a6a7e');
  nui3.hop(20,22,15,16,-4,1,'#4a6a7e');
  nui3.hop(-20,20,16,18,1,2,'#6e8fa3');
  nui3.hop(-20,-19,16,18,-4,1,'#4a6a7e');
  nui3.hop(19,20,16,18,-4,1,'#4a6a7e');
  nui3.hop(-20,20,18,19,1,2,'#4a6a7e');
  nui3.hop(-20,-18,18,19,-4,1,'#4a6a7e');
  nui3.hop(18,20,18,19,-4,1,'#4a6a7e');
  nui3.hop(-19,19,20,20,1,2,'#6e8fa3');
  nui3.hop(-19,-18,20,20,-4,1,'#4a6a7e');
  nui3.hop(18,19,20,20,-4,1,'#4a6a7e');
  nui3.hop(-18,18,21,22,1,2,'#6e8fa3');
  nui3.hop(-18,-16,21,22,-4,1,'#4a6a7e');
  nui3.hop(16,18,21,22,-4,1,'#4a6a7e');
  nui3.hop(-17,17,22,24,1,2,'#4a6a7e');
  nui3.hop(-17,-16,22,24,-4,1,'#4a6a7e');
  nui3.hop(16,17,22,24,-4,1,'#4a6a7e');
  nui3.hop(-16,16,24,25,1,2,'#6e8fa3');
  nui3.hop(-16,-14,24,25,-4,1,'#4a6a7e');
  nui3.hop(14,16,24,25,-4,1,'#4a6a7e');
  nui3.hop(-16,16,26,26,1,2,'#6e8fa3');
  nui3.hop(-16,-14,26,26,-4,1,'#4a6a7e');
  nui3.hop(14,16,26,26,-4,1,'#4a6a7e');
  nui3.hop(-14,14,27,28,1,2,'#4a6a7e');
  nui3.hop(-14,-13,27,28,-4,1,'#4a6a7e');
  nui3.hop(13,14,27,28,-4,1,'#4a6a7e');
  nui3.hop(-14,14,28,30,1,2,'#6e8fa3');
  nui3.hop(-14,-12,28,30,-4,1,'#4a6a7e');
  nui3.hop(12,14,28,30,-4,1,'#4a6a7e');
  nui3.hop(-12,12,30,31,1,2,'#6e8fa3');
  nui3.hop(-12,-11,30,31,-4,1,'#4a6a7e');
  nui3.hop(11,12,30,31,-4,1,'#4a6a7e');
  nui3.hop(-12,12,32,32,1,2,'#4a6a7e');
  nui3.hop(-12,-10,32,32,-4,1,'#4a6a7e');
  nui3.hop(10,12,32,32,-4,1,'#4a6a7e');
  nui3.hop(-11,11,33,34,1,2,'#6e8fa3');
  nui3.hop(-11,-10,33,34,-4,1,'#4a6a7e');
  nui3.hop(10,11,33,34,-4,1,'#4a6a7e');
  nui3.hop(-10,10,34,36,1,2,'#6e8fa3');
  nui3.hop(-10,-8,34,36,-4,1,'#4a6a7e');
  nui3.hop(8,10,34,36,-4,1,'#4a6a7e');
  nui3.hop(-9,9,36,37,1,2,'#4a6a7e');
  nui3.hop(-9,-8,36,37,-4,1,'#4a6a7e');
  nui3.hop(8,9,36,37,-4,1,'#4a6a7e');
  nui3.hop(-8,8,38,38,1,2,'#6e8fa3');
  nui3.hop(-8,-7,38,38,-4,1,'#4a6a7e');
  nui3.hop(7,8,38,38,-4,1,'#4a6a7e');
  nui3.hop(-8,8,39,40,1,2,'#6e8fa3');
  nui3.hop(-8,-6,39,40,-4,1,'#4a6a7e');
  nui3.hop(6,8,39,40,-4,1,'#4a6a7e');
  nui3.hop(-6,6,40,42,1,2,'#4a6a7e');
  nui3.hop(-6,-5,40,42,-4,1,'#4a6a7e');
  nui3.hop(5,6,40,42,-4,1,'#4a6a7e');
  nui3.hop(-6,6,42,43,1,2,'#6e8fa3');
  nui3.hop(-6,-4,42,43,-4,1,'#4a6a7e');
  nui3.hop(4,6,42,43,-4,1,'#4a6a7e');
  nui3.hop(-5,5,44,44,1,2,'#6e8fa3');
  nui3.hop(-5,-4,44,44,-4,1,'#4a6a7e');
  nui3.hop(4,5,44,44,-4,1,'#4a6a7e');
  nui3.hop(-4,4,45,46,1,2,'#ffffff');
  nui3.hop(-4,-2,45,46,-4,1,'#4a6a7e');
  nui3.hop(2,4,45,46,-4,1,'#4a6a7e');
  nui3.hop(-3,3,46,48,1,2,'#ffffff');
  nui3.hop(-3,-2,46,48,-4,1,'#4a6a7e');
  nui3.hop(2,3,46,48,-4,1,'#4a6a7e');
  nui3.hop(-2,2,48,49,1,2,'#ffffff');
  nui3.hop(-2,-1,48,49,-4,1,'#4a6a7e');
  nui3.hop(1,2,48,49,-4,1,'#4a6a7e');
  nui3.hop(-2,2,50,50,1,2,'#ffffff');
  nui3.hop(-2,0,50,50,-4,1,'#4a6a7e');
  nui3.hop(0,2,50,50,-4,1,'#4a6a7e');
  nui3.hop(0,0,51,52,1,2,'#ffffff');
  nui3.hop(0,1,51,52,-4,1,'#4a6a7e');
  nui3.hop(-1,0,51,52,-4,1,'#4a6a7e');
  {const m=nui3.ra({s:2});m.position.copy(nh([62,0,-70]).position);G.add(m);}
  const cong4=new K();
  cong4.hop(-19,-14,0,29,4,4,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(-19,-19,0,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(-14,-14,0,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(-18,-15,29,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.cot(30,33,3.5,3.5,'#f2c67a',3,-17,0);
  cong4.hop(14,19,0,29,4,4,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(14,14,0,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(19,19,0,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.hop(15,18,29,29,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#8e2434');
  cong4.cot(30,33,3.5,3.5,'#f2c67a',3,16,0);
  cong4.hop(-21,21,28,33,4,4,'#8e2434');
  cong4.hop(-21,-21,28,33,-3,3,'#8e2434');
  cong4.hop(21,21,28,33,-3,3,'#8e2434');
  cong4.hop(-20,20,33,33,-3,3,'#8e2434');
  cong4.hop(-10,10,29,32,4,4,'#f2c67a');
  cong4.hop(-24,24,34,34,-6,6,'#33404f');
  cong4.hop(-22,22,34,35,-6,6,'#33404f');
  cong4.hop(-21,21,36,36,-4,4,'#33404f');
  cong4.hop(-19,19,36,37,-4,4,'#33404f');
  cong4.hop(-18,18,38,38,-3,3,'#33404f');
  {const m=cong4.ra({s:2});m.position.copy(nh([0,0,-46]).position);G.add(m);}
  const cay5=new K();
  cay5.cot(0,34,2.7,2.7,'#6e4525',3.4,0,0);
  cay5.cot(22,40,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-48)*.62,rzF=y=>11-Math.abs(y-48)*.62;for(let y=43;y<=53;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(53,53,y=>11-Math.abs(y-48)*.62,y=>11-Math.abs(y-48)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-41)*.62,rzF=y=>7.5-Math.abs(y-41)*.62;for(let y=38.0;y<=44.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(44.0,44.0,y=>7.5-Math.abs(y-41)*.62,y=>7.5-Math.abs(y-41)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-42)*.62,rzF=y=>7.5-Math.abs(y-42)*.62;for(let y=39.0;y<=45.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(45.0,45.0,y=>7.5-Math.abs(y-42)*.62,y=>7.5-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-55)*.62,rzF=y=>7.5-Math.abs(y-55)*.62;for(let y=52.0;y<=58.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(58.0,58.0,y=>7.5-Math.abs(y-55)*.62,y=>7.5-Math.abs(y-55)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e7a3a',2.6,0,0);
  {const m=cay5.ra();m.position.copy(nh([-88,0,-14]).position);G.add(m);}
  const cay6=new K();
  cay6.cot(0,32,2.7,2.7,'#6e4525',3.4,0,0);
  cay6.cot(21,38,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-46)*.62,rzF=y=>11-Math.abs(y-46)*.62;for(let y=41;y<=51;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(51,51,y=>11-Math.abs(y-46)*.62,y=>11-Math.abs(y-46)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-40)*.62,rzF=y=>7.5-Math.abs(y-40)*.62;for(let y=37.0;y<=43.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(43.0,43.0,y=>7.5-Math.abs(y-40)*.62,y=>7.5-Math.abs(y-40)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-53)*.62,rzF=y=>7.5-Math.abs(y-53)*.62;for(let y=50.0;y<=56.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(56.0,56.0,y=>7.5-Math.abs(y-53)*.62,y=>7.5-Math.abs(y-53)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay6.ra();m.position.copy(nh([90,0,-10]).position);G.add(m);}
  const da7=new K();
  {const rxF=y=>16-(y)*.42,rzF=y=>12.8-y*.3;for(let y=0;y<=16;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#5a6a76':'#7e8fa0')(x,y,z);if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(16,16,y=>16-(y)*.42,y=>12.8-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#5a6a76':'#7e8fa0',2.4,0,0);
  {const rxF=8.8,rzF=8.0;for(let y=0;y<=8;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#5a6a76';if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(8,8,8.8,8.0,'#5a6a76',2.4,8,4);
  {const m=da7.ra();m.position.copy(nh([-64,0,24]).position);G.add(m);}
  const da8=new K();
  {const rxF=y=>14-(y)*.42,rzF=y=>11.200000000000001-y*.3;for(let y=0;y<=14;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#62707e':'#8d99a5')(x,y,z);if(cc!==undefined&&cc!==null)da8.set(x,y,z,cc);}}}
  da8.cot(14,14,y=>14-(y)*.42,y=>11.200000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#62707e':'#8d99a5',2.4,0,0);
  {const rxF=7.700000000000001,rzF=7.0;for(let y=0;y<=7;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#62707e';if(cc!==undefined&&cc!==null)da8.set(x,y,z,cc);}}}
  da8.cot(7,7,7.700000000000001,7.0,'#62707e',2.4,7,4);
  {const m=da8.ra();m.position.copy(nh([68,0,28]).position);G.add(m);}
  const chieu9=new K();
  chieu9.hop(-28,28,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#f2d8a0':'#e3c184');
  chieu9.hop(-28,28,2,2,-20,-17,'#2e7f5a');
  chieu9.hop(-28,28,2,2,17,20,'#2e7f5a');
  {const m=chieu9.ra();m.position.copy(nh([-58,0,38]).position);G.add(m);}
  const chieu10=new K();
  chieu10.hop(-28,28,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#f2d8a0':'#e3c184');
  chieu10.hop(-28,28,2,2,-20,-17,'#8e2434');
  chieu10.hop(-28,28,2,2,17,20,'#8e2434');
  {const m=chieu10.ra();m.position.copy(nh([62,0,40]).position);G.add(m);}
  const troi11=new K();
  troi11.cot(94,122,yy=>Math.sqrt(Math.max(1,196-(yy-108)*(yy-108))),2.4,'#ffd23a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=17;d<25;d+=2)troi11.set(Math.round(Math.cos(a)*d),108+Math.round(Math.sin(a)*d),0,'#ffa02c');}
  {const m=troi11.ra();m.position.copy(nh([84,0,-64]).position);G.add(m);}
  const may12=new K();
  {const rxF=yy=>11-Math.abs(yy-101)*.55,rzF=yy=>7.92-Math.abs(yy-101)*.4;for(let y=96;y<=107;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-103)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-103)*.4;for(let y=96;y<=111;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-101)*.55,rzF=yy=>7.92-Math.abs(yy-101)*.4;for(let y=96;y<=107;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-102)*.55,rzF=yy=>8.64-Math.abs(yy-102)*.4;for(let y=96;y<=108;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-102)*.55,rzF=yy=>8.64-Math.abs(yy-102)*.4;for(let y=96;y<=108;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const m=may12.ra();m.position.copy(nh([-70,0,-58]).position);G.add(m);}
  return G;}};
