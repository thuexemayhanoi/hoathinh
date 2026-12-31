// mẹ siêu anh hùng Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM053',ten:'mẹ siêu anh hùng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.0],[33,5.8],[40,6.9],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#5e2a4a':((x,y,z)=>(Math.abs(x)<4&&y>32&&z>0)?'#ffffff':'#c93a5e')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.7-(y-17)*.06,y=>4.6-(y-17)*.08,'#8e2434',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#f0c8a0',4);G.add(co.ra());
  chan(G,{quan:'#5e2a4a',giay:'#8e2434',rong:2.8});tay(G,{da:'#f0c8a0',ao:(x,y,z)=>(Math.abs(x)<4&&y>32&&z>0)?'#ffffff':'#c93a5e',vien:'#8e2434',t:o.t||[XUOI(-1),XUOI(1)],vai:8.4,day:2.3});
  const ac=new K();ac.hop(-9,9,2,43,-8,-6,(x,y)=>(x+90)%6===0?'#7a4fa3':'#7a4fa3');ac.hop(-10,-8,10,40,-6,2,'#7a4fa3');ac.hop(8,10,10,40,-6,2,'#7a4fa3');G.add(ac.ra());
  const tl=new K();tl.cot(25,28,7.4,4.8,'#f2c67a',3.6);G.add(tl.ra());
  const h=hop('#f0c8a0');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a2620',5);
  toc.hop(-7,7,-16,9,-8,-5,(x,y)=>(x+90)%4===0?'#4a2620':'#4a2620');toc.hop(-8,-6,-10,8,-3,3,'#4a2620');toc.hop(6,8,-10,8,-3,3,'#4a2620');
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#4a2620'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
