// đối thủ thiếu kiên nhẫn Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM090',ten:'đối thủ thiếu kiên nhẫn',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.2],[33,6.0],[40,7.1000000000000005],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#26303c':'#3f9e4d',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.9-(y-17)*.06,y=>4.6-(y-17)*.08,'#2e7a3a',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#26303c',giay:'#f4ead2',rong:2.9});tay(G,{da:'#eec39a',ao:()=>'#3f9e4d',vien:'#2e7a3a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.4,day:2.3});
  const dt2=new K();dt2.cot(20,32,7,2.4,'#f7f3e8',2.8,-14,5);dt2.hop(-14,-13,26,31,8,8,'#26303c');dt2.hop(-14,-9,26,27,8,8,'#c93a2a');G.add(dt2.ra());
  const dd=new K();dd.cot(26,29,7.2,4.7,'#26303c',3.6);G.add(dd.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a3226',5);
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#4a3226'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
