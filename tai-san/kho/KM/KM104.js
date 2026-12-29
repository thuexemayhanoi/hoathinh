// Chu re vest den no co, hoa cai ao, hop nhan: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM104',ten:'chú rể',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#f4f4f4':'#1c1c24';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.2],[32,6.4],[40,7.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f4f4f4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#14141a',giay:'#111111',rong:2.7});tay(G,{da,ao,vien:'#f4f4f4',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.2});
  const e=new K();e.hop(-4,-1,40,43,6,6,'#111111');e.hop(1,4,40,43,6,6,'#111111');e.set(0,41,7,'#333333');e.cot(36,39,2,2,'#e83a1e',2.6,-5,6);e.hop(9,15,26,30,5,9,'#7a1420');e.hop(9,15,30,33,5,6,'#a62b1f');e.hop(12,12,30,30,8,8,'#f2c14e');e.hop(11,13,31,31,8,8,'#f2c14e');e.hop(10,11,32,32,8,8,'#f2c14e');e.hop(13,14,32,32,8,8,'#f2c14e');e.hop(11,13,33,33,8,8,'#f2c14e');e.hop(12,12,34,34,8,8,'#f2c14e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);toc.hop(-6,6,15,16,-6,5,'#2b2523');
  const e2=new K();
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
