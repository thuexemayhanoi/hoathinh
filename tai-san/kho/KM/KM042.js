// Vo phuc xanh ngoc, bang dau, goi om va chu Z ngu ma mat van mo: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM042',ten:'đấu thủ ngủ mở mắt',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#f4ead2':'#1f7a6d';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.6],[32,6.8],[40,7.4],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f2c14e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#1f7a6d',giay:'#e9b98f',rong:2.7});tay(G,{da,ao,vien:'#f4ead2',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.6});
  const e=new K();e.hop(-5,5,24,26,5,5,'#f2c14e');e.cot(18,30,5,3,'#f4ead2',2.6,-12,4);e.hop(-16,-8,29,30,2,6,'#e3b98c');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);toc.hop(-6,6,15,16,-6,5,'#2b2523');
  const e2=new K();e2.hop(-5,5,14,15,5,5,'#159a97');e2.hop(6,9,16,19,3,3,'#a6efe4');e2.hop(6,6,19,19,4,4,'#2b6cb0');e2.hop(7,7,19,19,4,4,'#2b6cb0');e2.hop(8,8,19,19,4,4,'#2b6cb0');e2.hop(9,9,19,19,4,4,'#2b6cb0');e2.hop(9,9,19,19,4,4,'#2b6cb0');e2.hop(8,8,18,18,4,4,'#2b6cb0');e2.hop(7,7,17,17,4,4,'#2b6cb0');e2.hop(6,6,16,16,4,4,'#2b6cb0');e2.hop(6,6,16,16,4,4,'#2b6cb0');e2.hop(7,7,16,16,4,4,'#2b6cb0');e2.hop(8,8,16,16,4,4,'#2b6cb0');e2.hop(9,9,16,16,4,4,'#2b6cb0');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
