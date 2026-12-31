// Ba ngoai toc bac bui, ao tim cham, khan, gay va gio cam: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM044',ten:'bà ngoại',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#e8d8f0':'#6b4a7a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.6],[32,5.8],[40,6.4],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e8d8f0':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,30,y=>8.6-(30-y)*.34,y=>6.88-(30-y)*.26,(x,y,z)=>(x+90)%6===0?'#4a3a5c':'#4a3a5c',3);G.add(sk.ra());
  chan(G,{quan:'#3b2f4a',giay:'#5a3a26',rong:2.7});tay(G,{da,ao,vien:'#e8d8f0',t:o.t||[XUOI(-1),XUOI(1)],vai:7.4,day:2.2});
  const e=new K();e.cot(42,45,4.6,4.2,'#7a4a8c',3,0,0);e.hop(2,4,34,42,4,4,'#c9a6e0');e.hop(2,4,34,35,5,5,'#7a4a8c');e.hop(12,12,0,30,4,4,'#8a5a34');e.hop(10,13,30,31,4,4,'#6b4423');e.cot(8,16,6,5,'#c98f63',3,-13,3);e.hop(-18,-8,16,17,3,3,'#a56b3e');e.cot(17,19,2,2,'#f2621b',2.6,-15,3);e.cot(17,19,2,2,'#f2621b',2.6,-12,3);e.cot(17,19,2,2,'#f2621b',2.6,-9,3);if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#d8d8d8',5);toc.cot(12,16,3.1,3,'#d8d8d8',3,0,-5);
  const e2=new K();
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#d8d8d8'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
