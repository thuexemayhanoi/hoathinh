// Bối cảnh sân khấu văn nghệ: mặt trước trống cho máy quay, chỗ đứng hai bên chừa thoáng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC044',ten:'sân khấu văn nghệ',
 cho:{thuHa:[-20,14],vaiPhu:[20,14]},
 may:[{ten:'sân khấu văn nghệ',cam:[-58,54,196],nhin:[0,30,-8],fov:38},{ten:'rèm sân khấu',cam:[64,46,104],nhin:[-14,28,-16],fov:34},{ten:'đèn chiếu',cam:[-72,58,92],nhin:[16,26,-20],fov:36}],
 dung(){const G=nh(null);
  const k1=new K();k1.hop(-38,37,-1,-1,-22,14,(x,y,z)=>(Math.floor((x+200)/3)+Math.floor((z+200)/3))%2?'#c9a45e':'#b38c4a');G.add(k1.ra({s:2}));
  const k2=new K();k2.hop(-38,37,0,32,-22,-22,(x,y,z)=>(((x+200)/4|0)%2?'#7a1f3d':'#5d1830'));G.add(k2.ra({s:2}));
  const k3=new K();k3.hop(-44,44,7,8,-38,-12,'#ffd23e');G.add(k3.ra());
  const k4=new K();k4.hop(-44,44,0,7,-10,-10,'#a56b3e');G.add(k4.ra());
  const k5=new K();k5.hop(-44,-44,0,7,-40,-10,'#a56b3e');G.add(k5.ra());
  const k6=new K();k6.hop(44,44,0,7,-40,-10,'#a56b3e');G.add(k6.ra());
  const k7=new K();k7.hop(-44,-40,8,58,-38,-34,'#b3202a');G.add(k7.ra());
  const k8=new K();k8.hop(40,44,8,58,-38,-34,'#b3202a');G.add(k8.ra());
  const k9=new K();k9.hop(-44,44,54,60,-38,-34,(x,y,z)=>(((x+200)/5|0)%2?'#b3202a':'#ffd23e'));G.add(k9.ra());
  const k10=new K();k10.hop(-40,40,8,46,-40,-40,(x,y)=>(x+200)%6<3?'#8a1f3d':'#b3202a');G.add(k10.ra());
  const k11=new K();k11.cot(0,20,2,2,'#333a45',3,-62,-2);G.add(k11.ra());
  const k12=new K();k12.cot(20,27,5,5,'#333a45',2.6,-62,-2);G.add(k12.ra());
  const k13=new K();k13.cot(22,25,3.4,3.4,'#ffe9a8',2.6,-62,2);G.add(k13.ra({phat:1}));
  const k14=new K();k14.cot(0,20,2,2,'#333a45',3,62,-2);G.add(k14.ra());
  const k15=new K();k15.cot(20,27,5,5,'#333a45',2.6,62,-2);G.add(k15.ra());
  const k16=new K();k16.cot(22,25,3.4,3.4,'#ffe9a8',2.6,62,2);G.add(k16.ra({phat:1}));
  const k17=new K();k17.cot(0,38,1.3,1.3,'#333a45',3,-34,-8);G.add(k17.ra());
  const k18=new K();k18.cot(0,38,1.3,1.3,'#333a45',3,33,-8);G.add(k18.ra());
  const k19=new K();k19.set(-32,36,-8,'#b3202a');k19.set(-32,35,-8,'#b3202a');k19.set(-32,34,-8,'#b3202a');k19.set(-32,33,-8,'#b3202a');k19.set(-31,35,-8,'#b3202a');k19.set(-31,34,-8,'#b3202a');k19.set(-27,34,-8,'#8a1f3d');k19.set(-27,33,-8,'#8a1f3d');k19.set(-27,32,-8,'#8a1f3d');k19.set(-27,31,-8,'#8a1f3d');k19.set(-26,33,-8,'#8a1f3d');k19.set(-26,32,-8,'#8a1f3d');k19.set(-21,33,-8,'#ffd23e');k19.set(-21,32,-8,'#ffd23e');k19.set(-21,31,-8,'#ffd23e');k19.set(-21,30,-8,'#ffd23e');k19.set(-20,32,-8,'#ffd23e');k19.set(-20,31,-8,'#ffd23e');k19.set(-16,32,-8,'#e86aa8');k19.set(-16,31,-8,'#e86aa8');k19.set(-16,30,-8,'#e86aa8');k19.set(-16,29,-8,'#e86aa8');k19.set(-15,31,-8,'#e86aa8');k19.set(-15,30,-8,'#e86aa8');k19.set(-11,32,-8,'#f6f1e3');k19.set(-11,31,-8,'#f6f1e3');k19.set(-11,30,-8,'#f6f1e3');k19.set(-11,29,-8,'#f6f1e3');k19.set(-10,31,-8,'#f6f1e3');k19.set(-10,30,-8,'#f6f1e3');k19.set(-6,31,-8,'#b3202a');k19.set(-6,30,-8,'#b3202a');k19.set(-6,29,-8,'#b3202a');k19.set(-6,28,-8,'#b3202a');k19.set(-5,30,-8,'#b3202a');k19.set(-5,29,-8,'#b3202a');k19.set(0,31,-8,'#8a1f3d');k19.set(0,30,-8,'#8a1f3d');k19.set(0,29,-8,'#8a1f3d');k19.set(0,28,-8,'#8a1f3d');k19.set(1,30,-8,'#8a1f3d');k19.set(1,29,-8,'#8a1f3d');k19.set(5,31,-8,'#ffd23e');k19.set(5,30,-8,'#ffd23e');k19.set(5,29,-8,'#ffd23e');k19.set(5,28,-8,'#ffd23e');k19.set(6,30,-8,'#ffd23e');k19.set(6,29,-8,'#ffd23e');k19.set(10,32,-8,'#e86aa8');k19.set(10,31,-8,'#e86aa8');k19.set(10,30,-8,'#e86aa8');k19.set(10,29,-8,'#e86aa8');k19.set(11,31,-8,'#e86aa8');k19.set(11,30,-8,'#e86aa8');k19.set(16,32,-8,'#f6f1e3');k19.set(16,31,-8,'#f6f1e3');k19.set(16,30,-8,'#f6f1e3');k19.set(16,29,-8,'#f6f1e3');k19.set(17,31,-8,'#f6f1e3');k19.set(17,30,-8,'#f6f1e3');k19.set(21,33,-8,'#b3202a');k19.set(21,32,-8,'#b3202a');k19.set(21,31,-8,'#b3202a');k19.set(21,30,-8,'#b3202a');k19.set(22,32,-8,'#b3202a');k19.set(22,31,-8,'#b3202a');k19.set(26,34,-8,'#8a1f3d');k19.set(26,33,-8,'#8a1f3d');k19.set(26,32,-8,'#8a1f3d');k19.set(26,31,-8,'#8a1f3d');k19.set(27,33,-8,'#8a1f3d');k19.set(27,32,-8,'#8a1f3d');k19.set(32,36,-8,'#ffd23e');k19.set(32,35,-8,'#ffd23e');k19.set(32,34,-8,'#ffd23e');k19.set(32,33,-8,'#ffd23e');k19.set(33,35,-8,'#ffd23e');k19.set(33,34,-8,'#ffd23e');G.add(k19.ra());
  const k20=new K();k20.cot(0,8,4.2,4.2,'#ffd23e',2.6,-68,-24);G.add(k20.ra());
  const k21=new K();k21.cot(8,15,2.2,2,'#57ab72',2.6,-74,-24);G.add(k21.ra());
  const k22=new K();k22.cot(8,20,2.2,2,'#57ab72',2.6,-68,-24);G.add(k22.ra());
  const k23=new K();k23.cot(8,15,2.2,2,'#57ab72',2.6,-62,-24);G.add(k23.ra());
  const k24=new K();k24.cot(8,17,2.2,2,'#3e8e5a',2.6,-71,-24);G.add(k24.ra());
  const k25=new K();k25.cot(8,18,2.2,2,'#57ab72',2.6,-64,-24);G.add(k25.ra());
  const k26=new K();k26.cot(0,8,4.2,4.2,'#ffd23e',2.6,68,-24);G.add(k26.ra());
  const k27=new K();k27.cot(8,15,2.2,2,'#57ab72',2.6,62,-24);G.add(k27.ra());
  const k28=new K();k28.cot(8,20,2.2,2,'#57ab72',2.6,68,-24);G.add(k28.ra());
  const k29=new K();k29.cot(8,15,2.2,2,'#57ab72',2.6,74,-24);G.add(k29.ra());
  const k30=new K();k30.cot(8,17,2.2,2,'#3e8e5a',2.6,65,-24);G.add(k30.ra());
  const k31=new K();k31.cot(8,18,2.2,2,'#57ab72',2.6,72,-24);G.add(k31.ra());
  const k32=new K();k32.hop(-24,24,30,42,-41,-40,(x,y)=>y===30||y===42||x===-24||x===24?'#ffd23e':(y>34&&y<39&&(x+200)%6<4)?'#f6f1e3':'#b3202a');G.add(k32.ra());
  const k33=new K();k33.hop(-18,-17,0,30,-41,-40,'#333a45');G.add(k33.ra());
  const k34=new K();k34.hop(17,18,0,30,-41,-40,'#333a45');G.add(k34.ra());
  return G;}};
