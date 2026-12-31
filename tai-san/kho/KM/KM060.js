// Canh sat mu xanh la, bong nghi ly che: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM060',ten:'cảnh sát nghĩ chè',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#f2c14e':'#1f6b4a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.3],[32,6.5],[40,7.1],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f2c14e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#17452f',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#f2c14e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.2});
  const e=new K();e.hop(-6,-4,37,40,5,5,'#f2c14e');e.cot(63,65,2,1.8,'#ffffff',2.6,7,0);e.cot(66,68,3,2.6,'#ffffff',2.6,10,0);e.cot(66,74,8.5,4,'#ffffff',2.6,13,0);e.cot(67,72,3.4,2.6,'#bfe3f2',2.6,13,4);e.cot(69,72,3,2.2,'#f4a6c0',2.6,13,4);e.cot(70,71,1.6,1.4,'#39a353',2.6,13,4);e.hop(14,14,72,72,4,4,'#e83a1e');e.hop(15,15,73,73,4,4,'#e83a1e');e.hop(16,16,74,74,4,4,'#e83a1e');e.hop(17,17,75,75,4,4,'#e83a1e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const e2=new K();e2.cot(12,15,7.2,6.8,'#1f4d3a',3,0,0);e2.hop(-6,6,11,12,6,8,'#143326');e2.hop(0,0,12,12,7,7,'#f2c14e');e2.hop(0,0,13,13,7,7,'#f2c14e');e2.hop(0,0,14,14,7,7,'#f2c14e');e2.hop(0,0,15,15,7,7,'#f2c14e');e2.hop(0,0,16,16,7,7,'#f2c14e');e2.hop(-2,-2,14,14,7,7,'#f2c14e');e2.hop(-1,-1,14,14,7,7,'#f2c14e');e2.hop(0,0,14,14,7,7,'#f2c14e');e2.hop(1,1,14,14,7,7,'#f2c14e');e2.hop(2,2,14,14,7,7,'#f2c14e');e2.hop(-1,-1,13,13,7,7,'#f2c14e');e2.hop(0,0,14,14,7,7,'#f2c14e');e2.hop(1,1,15,15,7,7,'#f2c14e');e2.hop(-1,-1,15,15,7,7,'#f2c14e');e2.hop(0,0,14,14,7,7,'#f2c14e');e2.hop(1,1,13,13,7,7,'#f2c14e');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
