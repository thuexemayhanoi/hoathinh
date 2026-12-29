// Cong chua dam hong dai, vuong mien vang, goi om, chu Z ngu: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM086',ten:'công chúa ngủ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#ffffff':'#e8a6d8';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.2],[32,5.4],[40,6.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,34,y=>11-(34-y)*.34,y=>8.80-(34-y)*.26,(x,y,z)=>(x+90)%6===0?'#f4d8f0':'#e88ac8',3);G.add(sk.ra());
  chan(G,{quan:'#d87ab8',giay:'#f2c14e',rong:2.7});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:7.4,day:2.2});
  const e=new K();e.cot(18,30,6,4,'#f4d8f0',2.6,-12,4);if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#6b4423',5);toc.hop(-7,-6,-16,10,-5,2,'#6b4423').hop(6,7,-16,10,-5,2,'#6b4423').hop(-6,6,-16,11,-7,-6,'#6b4423');
  const e2=new K();e2.hop(-5,-4,15,19,3,4,'#f2c14e');e2.hop(-2,-1,15,19,3,4,'#f2c14e');e2.hop(1,2,15,19,3,4,'#f2c14e');e2.hop(4,5,15,19,3,4,'#f2c14e');e2.hop(-6,6,14,15,3,5,'#e8a81c');e2.set(0,16,6,'#e83a1e');e2.hop(8,8,17,17,3,3,'#7a9cc9');e2.hop(9,9,17,17,3,3,'#7a9cc9');e2.hop(10,10,17,17,3,3,'#7a9cc9');e2.hop(11,11,17,17,3,3,'#7a9cc9');e2.hop(11,11,17,17,3,3,'#7a9cc9');e2.hop(10,10,16,16,3,3,'#7a9cc9');e2.hop(9,9,15,15,3,3,'#7a9cc9');e2.hop(8,8,14,14,3,3,'#7a9cc9');e2.hop(8,8,14,14,3,3,'#7a9cc9');e2.hop(9,9,14,14,3,3,'#7a9cc9');e2.hop(10,10,14,14,3,3,'#7a9cc9');e2.hop(11,11,14,14,3,3,'#7a9cc9');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#6b4423'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
