// Bối cảnh sân khấu ba lê: mặt trước trống cho máy quay, chỗ đứng hai bên chừa thoáng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC050',ten:'sân khấu ba lê',
 cho:{thuHa:[-20,14],vaiPhu:[20,14]},
 may:[{ten:'sân khấu ba lê',cam:[52,54,196],nhin:[0,30,-8],fov:38},{ten:'thanh tập ba lê',cam:[64,46,104],nhin:[-14,28,-16],fov:34},{ten:'gương phòng tập',cam:[-72,58,92],nhin:[16,26,-20],fov:36}],
 dung(){const G=nh(null);
  const k1=new K();k1.hop(-38,37,-1,-1,-22,14,(x,y,z)=>(Math.floor((x+200)/3)+Math.floor((z+200)/3))%2?'#e8d8e0':'#d4bcc8');G.add(k1.ra({s:2}));
  const k2=new K();k2.hop(-38,37,0,32,-22,-22,(x,y,z)=>(((x+200)/4|0)%2?'#f6eef2':'#eadce4'));G.add(k2.ra({s:2}));
  const k3=new K();k3.hop(-44,44,7,8,-40,-14,'#ffd23e');G.add(k3.ra());
  const k4=new K();k4.hop(-44,44,0,7,-12,-12,'#a56b3e');G.add(k4.ra());
  const k5=new K();k5.hop(-44,-44,0,7,-42,-12,'#a56b3e');G.add(k5.ra());
  const k6=new K();k6.hop(44,44,0,7,-42,-12,'#a56b3e');G.add(k6.ra());
  const k7=new K();k7.hop(-44,-40,8,58,-40,-36,'#c94f7c');G.add(k7.ra());
  const k8=new K();k8.hop(40,44,8,58,-40,-36,'#c94f7c');G.add(k8.ra());
  const k9=new K();k9.hop(-44,44,54,60,-40,-36,(x,y,z)=>(((x+200)/5|0)%2?'#c94f7c':'#ffd23e'));G.add(k9.ra());
  const k10=new K();k10.hop(-40,40,8,46,-42,-42,(x,y)=>(x+200)%6<3?'#8a3a5e':'#c94f7c');G.add(k10.ra());
  const k11=new K();k11.hop(-38,38,26,28,-8,-7,'#a56b3e');G.add(k11.ra());
  const k12=new K();k12.hop(-34,-33,0,26,-8,-7,'#9aa7b1');G.add(k12.ra());
  const k13=new K();k13.hop(0,1,0,26,-8,-7,'#9aa7b1');G.add(k13.ra());
  const k14=new K();k14.hop(34,35,0,26,-8,-7,'#9aa7b1');G.add(k14.ra());
  const k15=new K();k15.hop(-70,-26,12,46,-41,-40,'#9aa7b1');G.add(k15.ra());
  const k16=new K();k16.hop(-68,-28,14,44,-40,-40,(x,y)=>(x-y+200)%18<3?'#ffffff':'#cfe8f2');G.add(k16.ra());
  const k17=new K();k17.hop(26,70,12,46,-41,-40,'#9aa7b1');G.add(k17.ra());
  const k18=new K();k18.hop(28,68,14,44,-40,-40,(x,y)=>(x-y+200)%18<3?'#ffffff':'#cfe8f2');G.add(k18.ra());
  const k19=new K();k19.cot(0,20,2,2,'#333a45',3,-64,-4);G.add(k19.ra());
  const k20=new K();k20.cot(20,27,5,5,'#333a45',2.6,-64,-4);G.add(k20.ra());
  const k21=new K();k21.cot(22,25,3.4,3.4,'#ffe9a8',2.6,-64,0);G.add(k21.ra({phat:1}));
  const k22=new K();k22.cot(0,20,2,2,'#333a45',3,64,-4);G.add(k22.ra());
  const k23=new K();k23.cot(20,27,5,5,'#333a45',2.6,64,-4);G.add(k23.ra());
  const k24=new K();k24.cot(22,25,3.4,3.4,'#ffe9a8',2.6,64,0);G.add(k24.ra({phat:1}));
  const k25=new K();k25.cot(0,38,1.3,1.3,'#333a45',3,-34,-14);G.add(k25.ra());
  const k26=new K();k26.cot(0,38,1.3,1.3,'#333a45',3,33,-14);G.add(k26.ra());
  const k27=new K();k27.set(-32,36,-14,'#c94f7c');k27.set(-32,35,-14,'#c94f7c');k27.set(-32,34,-14,'#c94f7c');k27.set(-32,33,-14,'#c94f7c');k27.set(-31,35,-14,'#c94f7c');k27.set(-31,34,-14,'#c94f7c');k27.set(-27,34,-14,'#8a3a5e');k27.set(-27,33,-14,'#8a3a5e');k27.set(-27,32,-14,'#8a3a5e');k27.set(-27,31,-14,'#8a3a5e');k27.set(-26,33,-14,'#8a3a5e');k27.set(-26,32,-14,'#8a3a5e');k27.set(-21,33,-14,'#ffd23e');k27.set(-21,32,-14,'#ffd23e');k27.set(-21,31,-14,'#ffd23e');k27.set(-21,30,-14,'#ffd23e');k27.set(-20,32,-14,'#ffd23e');k27.set(-20,31,-14,'#ffd23e');k27.set(-16,32,-14,'#e86aa8');k27.set(-16,31,-14,'#e86aa8');k27.set(-16,30,-14,'#e86aa8');k27.set(-16,29,-14,'#e86aa8');k27.set(-15,31,-14,'#e86aa8');k27.set(-15,30,-14,'#e86aa8');k27.set(-11,32,-14,'#ffffff');k27.set(-11,31,-14,'#ffffff');k27.set(-11,30,-14,'#ffffff');k27.set(-11,29,-14,'#ffffff');k27.set(-10,31,-14,'#ffffff');k27.set(-10,30,-14,'#ffffff');k27.set(-6,31,-14,'#c94f7c');k27.set(-6,30,-14,'#c94f7c');k27.set(-6,29,-14,'#c94f7c');k27.set(-6,28,-14,'#c94f7c');k27.set(-5,30,-14,'#c94f7c');k27.set(-5,29,-14,'#c94f7c');k27.set(0,31,-14,'#8a3a5e');k27.set(0,30,-14,'#8a3a5e');k27.set(0,29,-14,'#8a3a5e');k27.set(0,28,-14,'#8a3a5e');k27.set(1,30,-14,'#8a3a5e');k27.set(1,29,-14,'#8a3a5e');k27.set(5,31,-14,'#ffd23e');k27.set(5,30,-14,'#ffd23e');k27.set(5,29,-14,'#ffd23e');k27.set(5,28,-14,'#ffd23e');k27.set(6,30,-14,'#ffd23e');k27.set(6,29,-14,'#ffd23e');k27.set(10,32,-14,'#e86aa8');k27.set(10,31,-14,'#e86aa8');k27.set(10,30,-14,'#e86aa8');k27.set(10,29,-14,'#e86aa8');k27.set(11,31,-14,'#e86aa8');k27.set(11,30,-14,'#e86aa8');k27.set(16,32,-14,'#ffffff');k27.set(16,31,-14,'#ffffff');k27.set(16,30,-14,'#ffffff');k27.set(16,29,-14,'#ffffff');k27.set(17,31,-14,'#ffffff');k27.set(17,30,-14,'#ffffff');k27.set(21,33,-14,'#c94f7c');k27.set(21,32,-14,'#c94f7c');k27.set(21,31,-14,'#c94f7c');k27.set(21,30,-14,'#c94f7c');k27.set(22,32,-14,'#c94f7c');k27.set(22,31,-14,'#c94f7c');k27.set(26,34,-14,'#8a3a5e');k27.set(26,33,-14,'#8a3a5e');k27.set(26,32,-14,'#8a3a5e');k27.set(26,31,-14,'#8a3a5e');k27.set(27,33,-14,'#8a3a5e');k27.set(27,32,-14,'#8a3a5e');k27.set(32,36,-14,'#ffd23e');k27.set(32,35,-14,'#ffd23e');k27.set(32,34,-14,'#ffd23e');k27.set(32,33,-14,'#ffd23e');k27.set(33,35,-14,'#ffd23e');k27.set(33,34,-14,'#ffd23e');G.add(k27.ra());
  return G;}};
