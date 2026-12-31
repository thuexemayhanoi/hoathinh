// kẻ thù già Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM009',ten:'kẻ thù già',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,41,y=>noi(y,[[22,6.4],[33,6.2],[37,7.300000000000001],[41,3.4]]),y=>noi(y,[[22,3.9],[37,3.8],[41,2.9]]),(x,y,z)=>y<25?'#33404f':'#4a3a5e',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.1000000000000005-(y-17)*.06,y=>4.6-(y-17)*.08,'#2c2238',4);G.add(va.ra());
  const co=new K();co.cot(40,44,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#33404f',giay:'#26303c',rong:2.9});tay(G,{da:'#d9a878',ao:()=>'#4a3a5e',vien:'#2c2238',t:o.t||[XUOI(-1),XUOI(1)],vai:8.4,day:2.3});
  const gy=new K();gy.cot(0,34,1.7,1.7,'#8a5a34',3,13,4);gy.cot(34,38,2.8,2.8,'#c9a24a',2.8,13,4);G.add(gy.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#c8c8c8',5);
  const H=nh([0,43,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#c8c8c8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const rau=new K();rau.cot(-3,3,5.6,4.6,(x,y,z)=>z>2?'#d8d8d8':undefined,4,0,2);H.add(rau.ra());
  const kg=new K();kg.hop(-7,-2,7,10,6,7,'#26303c');kg.hop(2,7,7,10,6,7,'#26303c');kg.hop(-6,-3,8,9,7,7,'#bfe8fa');kg.hop(3,6,8,9,7,7,'#bfe8fa');kg.hop(-2,2,9,9,6,7,'#26303c');H.add(kg.ra());
  return gomTren(G);}};
