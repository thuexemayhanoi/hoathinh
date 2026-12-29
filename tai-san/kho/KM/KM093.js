// Ba mon phai ao do xanh xep hang doc phia sau: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM093',ten:'ba môn phái xếp hàng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#f4ead2':'#c93a2a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.0],[32,6.2],[40,6.8],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f4ead2':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const rb=new K();rb.cot(1,34,y=>9-(34-y)*.16,y=>7.02-(34-y)*.12,(x,y,z)=>(x+y+90)%9===0?'#a62b1f':'#a62b1f',3.4);G.add(rb.ra());
  chan(G,{quan:'#7a1420',giay:'#333333',rong:2.7});tay(G,{da,ao,vien:'#f4ead2',t:o.t||[XUOI(-1),XUOI(1)],vai:8.4,day:2.2});
  const e=new K();e.hop(-7,-5,0,20,-18,-14,'#1f3a5f');e.hop(-3,-1,0,20,-18,-14,'#1f3a5f');e.hop(-8,0,20,40,-19,-13,'#2f5d8a');e.hop(-11,-9,22,38,-18,-14,'#2f5d8a');e.hop(1,3,22,38,-18,-14,'#2f5d8a');e.hop(-9,1,42,54,-20,-12,'#e9b98f');e.hop(-9,1,52,55,-20,-12,'#2b2523');e.hop(-9,-8,42,54,-20,-12,'#2b2523');e.hop(0,1,42,54,-20,-12,'#2b2523');e.set(-6,48,-11,'#222222');e.set(-2,48,-11,'#222222');e.hop(-5,-3,45,45,-11,-11,'#a34a4a');e.hop(7,9,0,20,-32,-28,'#14532d');e.hop(11,13,0,20,-32,-28,'#14532d');e.hop(6,14,20,40,-33,-27,'#1f7a4d');e.hop(3,5,22,38,-32,-28,'#1f7a4d');e.hop(15,17,22,38,-32,-28,'#1f7a4d');e.hop(5,15,42,54,-34,-26,'#e9b98f');e.hop(5,15,52,55,-34,-26,'#3a2418');e.hop(5,6,42,54,-34,-26,'#3a2418');e.hop(14,15,42,54,-34,-26,'#3a2418');e.set(8,48,-25,'#222222');e.set(12,48,-25,'#222222');e.hop(9,11,45,45,-25,-25,'#a34a4a');e.hop(-5,5,36,38,5,5,'#f2c14e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);toc.cot(12,16,3.1,3,'#2b2523',3,0,-5);
  const e2=new K();e2.hop(-6,6,13,15,4,4,'#c93a2a');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
