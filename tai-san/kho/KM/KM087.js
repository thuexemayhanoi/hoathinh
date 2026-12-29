// Khach ao nau bi vong day nguyen tim quanh nguoi: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM087',ten:'khách bị nguyền',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(Math.floor((x+90)/3)+Math.floor(y/3))%2?'#4a3a2a':'#7a6a52';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.9],[32,6.1],[40,6.7],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#4a3a2a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a3a2a',giay:'#333333',rong:2.7});tay(G,{da,ao,vien:'#4a3a2a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const e=new K();e.set(11,30,6,'#7a3aff');e.set(10,34,6,'#7a3aff');e.set(7,37,6,'#7a3aff');e.set(2,39,6,'#7a3aff');e.set(-2,39,6,'#7a3aff');e.set(-7,37,6,'#7a3aff');e.set(-10,34,6,'#7a3aff');e.set(-11,30,6,'#7a3aff');e.set(-10,26,6,'#7a3aff');e.set(-7,23,6,'#7a3aff');e.set(-2,21,6,'#7a3aff');e.set(2,21,6,'#7a3aff');e.set(7,23,6,'#7a3aff');e.set(10,26,6,'#7a3aff');e.hop(8,16,20,30,6,6,'#f4ead2');e.hop(9,15,28,28,7,7,'#7a3aff');e.hop(9,13,25,25,7,7,'#7a3aff');e.hop(9,11,22,22,7,7,'#7a3aff');e.hop(-5,5,36,38,5,5,'#7a3aff');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(8,16,y=>y<14?7.6:16-y+6.2,y=>y<14?7.2:16-y+5.8,(x,y,z)=>z>2&&y<11&&Math.abs(x)<5.6?undefined:h.co(x,y,z)?undefined:'#2b2523',2.2);
  const e2=new K();e2.hop(-6,6,12,14,4,4,'#5a4a3a');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
