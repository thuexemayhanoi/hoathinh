// cô gọi về ấm trà Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM073',ten:'cô gọi về ấm trà',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.7],[33,5.5],[39,6.6000000000000005],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#2c4a5e':'#159a97',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.4-(y-17)*.06,y=>4.6-(y-17)*.08,'#0e6e6a',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#f0c8a0',4);G.add(co.ra());
  chan(G,{quan:'#2c4a5e',giay:'#26303c',rong:2.6});tay(G,{da:'#f0c8a0',ao:()=>'#159a97',vien:'#0e6e6a',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const at=new K();at.cot(16,27,7.4,7.4,'#2e7f86',3,14,6);at.cot(27,30,4.6,4.6,'#f2c67a',3,14,6);at.hop(20,26,22,25,4,8,'#2e7f86');G.add(at.ra());
  const h=hop('#f0c8a0');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2620',5);
  toc.cot(14,19,4.4,4.4,'#3a2620',3,0,-3);
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#3a2620'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const tn=new K();tn.hop(-8,-6,5,11,-2,2,'#26303c');tn.hop(6,8,5,11,-2,2,'#26303c');tn.hop(-7,7,14,16,-1,1,'#33404f');tn.hop(6,7,2,5,3,4,'#26303c');tn.hop(3,6,2,3,4,5,'#c93a2a');H.add(tn.ra());
  return gomTren(G);}};
