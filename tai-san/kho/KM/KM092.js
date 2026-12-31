// Quan ly sieu thi ghi le do, mu do, gio hang day do: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM092',ten:'quản lý siêu thị',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#ffffff':'#2f5d8a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.8],[32,6.0],[40,6.6],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2b2f38',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const e=new K();e.hop(-6,-2,24,42,5,5,'#e83a1e');e.hop(2,6,24,42,5,5,'#e83a1e');e.hop(-4,-1,36,39,6,6,'#ffffff');e.hop(9,19,10,22,0,8,'#c8d0d4');e.hop(10,10,10,22,8,8,'#8d99a5');e.hop(12,12,10,22,8,8,'#8d99a5');e.hop(14,14,10,22,8,8,'#8d99a5');e.hop(16,16,10,22,8,8,'#8d99a5');e.hop(18,18,10,22,8,8,'#8d99a5');e.hop(10,18,22,24,3,5,'#e83a1e');e.cot(23,27,3,3,'#39a353',2.6,12,4);e.hop(15,17,23,27,3,5,'#f2c14e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(5,15,y=>y<13?7.1:13-y+6.6,y=>y<13?6.7:13-y+6.2,(x,y,z)=>z>2&&y<11&&Math.abs(x)<5.4?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const e2=new K();e2.cot(12,15,7,6.6,'#e83a1e',3,0,0);e2.hop(-6,6,11,12,6,9,'#b3202a');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
