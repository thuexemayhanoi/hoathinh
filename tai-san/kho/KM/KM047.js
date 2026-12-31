// Ban sao so 5: ao cam soc doc, toc duoi ngua, bang so 5: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM047',ten:'bản sao số 5',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+90)%4<2?'#ffd9b0':'#f2621b';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.7],[32,5.9],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#ffd9b0':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b4152',giay:'#f2621b',rong:2.7});tay(G,{da,ao,vien:'#ffd9b0',t:o.t||[XUOI(-1),XUOI(1)],vai:8.0,day:2.2});
  const e=new K();e.cot(42,45,4.6,4.2,'#159a97',3,0,0);e.hop(2,4,34,42,4,4,'#ffffff');e.hop(2,4,34,35,5,5,'#159a97');e.hop(-4,4,32,40,5,5,'#2f5d8a');e.hop(-3,-3,37,37,6,6,'#ffffff');e.hop(-2,-2,37,37,6,6,'#ffffff');e.hop(-1,-1,37,37,6,6,'#ffffff');e.hop(-3,-3,36,36,6,6,'#ffffff');e.hop(-3,-3,35,35,6,6,'#ffffff');e.hop(-2,-2,35,35,6,6,'#ffffff');e.hop(-1,-1,34,34,6,6,'#ffffff');e.hop(-3,-3,33,33,6,6,'#ffffff');e.hop(-2,-2,33,33,6,6,'#ffffff');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);toc.hop(-2,2,-14,12,-8,-6,'#2b2523');
  const e2=new K();e2.hop(5,7,13,14,4,4,'#f2621b');e2.hop(6,8,14,15,4,4,'#ffa02c');e2.set(8,16,4,'#f2621b');e2.hop(-7,-5,12,14,4,4,'#ffa02c');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
