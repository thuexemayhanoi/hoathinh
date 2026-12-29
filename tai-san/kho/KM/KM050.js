// Mu dau bep cao, tap de trang, khan do, khay mon an: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM050',ten:'đầu bếp nhà hàng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#d8d8d8':'#ffffff';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.8],[32,7.0],[40,7.6],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#d8d8d8':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b4152',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#d8d8d8',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.5});
  const e=new K();e.hop(-5,5,24,40,5,5,'#ffffff');e.hop(-5,5,39,40,6,6,'#c93a2a');e.hop(-3,3,27,31,6,6,'#c93a2a');e.cot(42,45,4.6,4.2,'#c93a2a',3,0,0);e.hop(2,4,34,42,4,4,'#f4a6a0');e.hop(2,4,34,35,5,5,'#c93a2a');e.cot(30,32,7,5,'#c8d0d4',2.6,13,5);e.cot(32,35,5,4,'#dfe5e8',2.6,13,5);if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const e2=new K();e2.cot(13,17,6.4,6,'#ffffff',3,0,0);e2.cot(17,21,7.6,7,'#f4f4f4',2.4,0,0);e2.hop(-6,6,12,13,6,6,'#e0e0e0');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
