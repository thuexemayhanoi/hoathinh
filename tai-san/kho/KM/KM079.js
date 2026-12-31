// đầu bếp giỏi nhất Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM079',ten:'đầu bếp giỏi nhất',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.7],[33,6.5],[40,7.6000000000000005],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#33404f':((x,y,z)=>Math.abs(x)<1&&z>0?'#33404f':'#f7f9f7')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.4-(y-17)*.06,y=>4.6-(y-17)*.08,'#c93a2a',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#e9b98f',4);G.add(co.ra());
  chan(G,{quan:'#33404f',giay:'#26303c',rong:3.1});tay(G,{da:'#e9b98f',ao:(x,y,z)=>Math.abs(x)<1&&z>0?'#33404f':'#f7f9f7',vien:'#c93a2a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.5});
  const kc=new K();kc.cot(40,44,5.4,4.4,'#c93a2a',3.4);G.add(kc.ra());
  const mv=new K();mv.hop(11,13,18,40,5,7,'#c9a24a');mv.cot(40,47,5,3,'#f2c67a',2.8,12,6);G.add(mv.ra());
  const h=hop('#e9b98f');
  const toc=new K();toc.cot(11,15,7.2,6.8,'#26303c',4);toc.cot(15,22,8.6,8.2,'#ffffff',3);toc.cot(22,26,y=>8.6-(y-22)*1.2,y=>8.2-(y-22)*1.2,'#ffffff',3);
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
