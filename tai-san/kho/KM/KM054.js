// ông nội phản diện Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM054',ten:'ông nội phản diện',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,6.6],[33,6.3999999999999995],[39,7.5],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#1e1830':((x,y,z)=>y%6<3?'#33264a':'#241a38')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.3-(y-17)*.06,y=>4.6-(y-17)*.08,'#7a4fa3',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#1e1830',giay:'#151024',rong:3.0});tay(G,{da:'#d9a878',ao:(x,y,z)=>y%6<3?'#33264a':'#241a38',vien:'#7a4fa3',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.5});
  const ac=new K();ac.hop(-9,9,2,43,-8,-6,(x,y)=>(x+90)%6===0?'#241a38':'#241a38');ac.hop(-10,-8,10,40,-6,2,'#241a38');ac.hop(8,10,10,40,-6,2,'#241a38');G.add(ac.ra());
  const gy=new K();gy.cot(0,34,1.7,1.7,'#8a5a34',3,13,4);gy.cot(34,38,2.8,2.8,'#c9a24a',2.8,13,4);G.add(gy.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#d8d8d8',5);
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#d8d8d8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const rau=new K();rau.cot(-3,3,5.6,4.6,(x,y,z)=>z>2?'#d8d8d8':undefined,4,0,2);H.add(rau.ra());
  return gomTren(G);}};
