// phóng viên Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM064',ten:'phóng viên',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.7],[33,5.5],[39,6.6000000000000005],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#33404f':'#f4f0e8',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.4-(y-17)*.06,y=>4.6-(y-17)*.08,'#c93a2a',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#33404f',giay:'#26303c',rong:2.6});tay(G,{da:'#eec39a',ao:()=>'#f4f0e8',vien:'#c93a2a',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const mc=new K();mc.cot(20,34,1.9,1.9,'#26303c',3,12,6);mc.cot(34,41,4.4,4.4,'#4a5866',2.8,12,6);mc.hop(8,16,28,32,8,9,'#c93a2a');G.add(mc.ra());
  const tb=new K();tb.hop(-4,4,28,36,5,6,'#ffffff');tb.hop(-3,3,31,35,7,7,'#2e6fb7');G.add(tb.ra());
  const ma2=new K();ma2.hop(-20,-9,18,27,4,10,'#26303c');ma2.cot(20,25,3.4,2.4,'#7fc4e8',2.8,-14,11);G.add(ma2.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
  for(let i=0;i<12;i++)toc.cot(10-i,11-i,2.6-i*.1,2.6-i*.1,'#26303c',2.8,0,-7-Math.round(Math.sin(i*.4)*2));
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
