// thợ ống nước Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM082',ten:'thợ ống nước',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,6.4],[33,6.2],[39,7.300000000000001],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#2c4a6e':((x,y,z)=>y>36?'#f2621b':'#2e6fb7')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.1000000000000005-(y-17)*.06,y=>4.6-(y-17)*.08,'#f2621b',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#2c4a6e',giay:'#4a3226',rong:2.9});tay(G,{da:'#d9a878',ao:(x,y,z)=>y>36?'#f2621b':'#2e6fb7',vien:'#f2621b',t:o.t||[XUOI(-1),XUOI(1)],vai:8.5,day:2.4});
  const cl=new K();cl.hop(10,14,16,36,4,6,'#c8d0d4');cl.cot(36,44,5.6,2.4,'#b9c2c8',2.8,12,5);G.add(cl.ra());
  const hd=new K();hd.hop(-26,-12,0,14,5,7,'#c93a2a');hd.hop(-26,-12,0,14,-7,-5,'#a83226');hd.hop(-26,-24,0,14,-7,7,'#a83226');hd.hop(-14,-12,0,14,-7,7,'#c93a2a');hd.hop(-26,-12,14,17,-7,7,'#8e2434');hd.hop(-21,-17,17,21,-2,2,'#33404f');G.add(hd.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const mu=new K();mu.cot(12,16,y=>7.4-(y-12)*.5,y=>7-(y-12)*.5,'#2e6fb7',3.4);mu.hop(-6,6,11,12,6,13,'#1e4a7a');H.add(mu.ra());
  return gomTren(G);}};
