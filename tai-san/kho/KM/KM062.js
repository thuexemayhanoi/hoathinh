// Me ao hong dam dai, khan, not nhac hat ru bay quanh: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM062',ten:'mẹ hát ru',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#f4d8e4':'#a64a6b';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.8],[32,6.0],[40,6.6],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f4d8e4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,32,y=>9.6-(32-y)*.34,y=>7.68-(32-y)*.26,(x,y,z)=>(x+90)%6===0?'#8c3a5c':'#8c3a5c',3);G.add(sk.ra());
  chan(G,{quan:'#6b2f47',giay:'#5a3a26',rong:2.7});tay(G,{da,ao,vien:'#f4d8e4',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.2});
  const e=new K();e.cot(42,45,4.6,4.2,'#c95a7a',3,0,0);e.hop(2,4,34,42,4,4,'#f4c0d0');e.hop(2,4,34,35,5,5,'#c95a7a');e.cot(52,54,2,1.6,'#7a4a8c',2.6,11,4);e.hop(13,13,52,58,4,4,'#7a4a8c');e.hop(13,15,57,58,4,4,'#7a4a8c');e.cot(58,60,2,1.6,'#7a4a8c',2.6,15,4);e.hop(17,17,58,64,4,4,'#7a4a8c');e.hop(17,19,63,64,4,4,'#7a4a8c');e.cot(55,57,2,1.6,'#7a4a8c',2.6,-12,4);e.hop(-10,-10,55,61,4,4,'#7a4a8c');e.hop(-10,-8,60,61,4,4,'#7a4a8c');e.cot(20,32,6,4,'#f4d8e4',2.6,0,7);if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2418',5);toc.cot(12,16,3.1,3,'#3a2418',3,0,-5);
  const e2=new K();
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#3a2418'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
