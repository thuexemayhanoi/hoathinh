// Dam do dai kin dao, micro cam tay, kep sao vang: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM045',ten:'cô dẫn chương trình',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+y+90)%7<3?'#f2c14e':'#b3202a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.4],[32,5.6],[40,6.2],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f2c14e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,32,y=>9.4-(32-y)*.34,y=>7.52-(32-y)*.26,(x,y,z)=>(x+90)%6===0?'#f2c14e':'#8c1a28',3);G.add(sk.ra());
  chan(G,{quan:'#7a1420',giay:'#333333',rong:2.7});tay(G,{da,ao,vien:'#f2c14e',t:o.t||[XUOI(-1),XUOI(1)],vai:7.6,day:2.2});
  const e=new K();e.hop(10,11,26,38,5,5,'#333333');e.cot(38,42,3,3,'#222222',2.6,10,5);e.hop(9,12,40,41,8,8,'#c93a2a');e.hop(-5,-2,36,39,5,5,'#f2c14e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(8,16,y=>y<14?7.6:16-y+6.2,y=>y<14?7.2:16-y+5.8,(x,y,z)=>z>2&&y<11&&Math.abs(x)<5.6?undefined:h.co(x,y,z)?undefined:'#3a2418',2.2);
  const e2=new K();e2.hop(6,6,12,12,4,4,'#f2c14e');e2.hop(6,6,13,13,4,4,'#f2c14e');e2.hop(6,6,14,14,4,4,'#f2c14e');e2.hop(6,6,15,15,4,4,'#f2c14e');e2.hop(6,6,16,16,4,4,'#f2c14e');e2.hop(4,4,14,14,4,4,'#f2c14e');e2.hop(5,5,14,14,4,4,'#f2c14e');e2.hop(6,6,14,14,4,4,'#f2c14e');e2.hop(7,7,14,14,4,4,'#f2c14e');e2.hop(8,8,14,14,4,4,'#f2c14e');e2.hop(5,5,13,13,4,4,'#f2c14e');e2.hop(6,6,14,14,4,4,'#f2c14e');e2.hop(7,7,15,15,4,4,'#f2c14e');e2.hop(5,5,15,15,4,4,'#f2c14e');e2.hop(6,6,14,14,4,4,'#f2c14e');e2.hop(7,7,13,13,4,4,'#f2c14e');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#3a2418'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
