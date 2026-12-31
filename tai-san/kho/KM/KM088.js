// bình luận viên Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM088',ten:'bình luận viên',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.0],[33,5.8],[40,6.9],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#26303c':'#8e2434',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.7-(y-17)*.06,y=>4.6-(y-17)*.08,'#f2c67a',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#e9b98f',4);G.add(co.ra());
  chan(G,{quan:'#26303c',giay:'#151c24',rong:2.8});tay(G,{da:'#e9b98f',ao:()=>'#8e2434',vien:'#f2c67a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const mc=new K();mc.cot(20,34,1.9,1.9,'#26303c',3,12,6);mc.cot(34,41,4.4,4.4,'#4a5866',2.8,12,6);mc.hop(8,16,28,32,8,9,'#c93a2a');G.add(mc.ra());
  const h=hop('#e9b98f');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1e1a18',5);
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1a18'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const tn=new K();tn.hop(-8,-6,5,11,-2,2,'#26303c');tn.hop(6,8,5,11,-2,2,'#26303c');tn.hop(-7,7,14,16,-1,1,'#33404f');tn.hop(6,7,2,5,3,4,'#26303c');tn.hop(3,6,2,3,4,5,'#c93a2a');H.add(tn.ra());
  return gomTren(G);}};
