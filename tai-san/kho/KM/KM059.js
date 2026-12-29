// Sep vest xam, bong nghi bat bun cha: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM059',ten:'sếp nghĩ bún chả',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+90)%4<2?'#e8eef4':'#3b4152';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.0],[32,7.2],[40,7.8],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e8eef4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2b2f38',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#e8eef4',t:o.t||[XUOI(-1),XUOI(1)],vai:9.0,day:2.2});
  const e=new K();e.hop(-1,1,36,43,5,5,'#7a1420');e.hop(-2,2,30,36,5,5,'#7a1420');e.cot(63,65,2,1.8,'#ffffff',2.6,7,0);e.cot(66,68,3,2.6,'#ffffff',2.6,10,0);e.cot(66,74,8.5,4,'#ffffff',2.6,13,0);e.cot(67,69,5,3,'#2f5d8a',2.6,13,4);e.cot(69,70,4.4,2.6,'#f4ead2',2.6,13,4);e.cot(70,71,2.4,1.8,'#a56b3e',2.6,11,4);e.cot(70,71,2,1.6,'#7a4a26',2.6,15,4);e.hop(9,10,70,73,4,4,'#39a353');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a4a4a',5);toc.hop(-6,6,15,16,-6,5,'#4a4a4a');
  const e2=new K();
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#4a4a4a'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
