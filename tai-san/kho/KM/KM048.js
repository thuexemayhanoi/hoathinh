// Ban sao so 10: ao xanh caro, hai bui toc, bang so 10: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM048',ten:'bản sao số 10',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(Math.floor((x+90)/3)+Math.floor(y/3))%2?'#bcd8f0':'#2f5d8a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.3],[32,5.5],[40,6.1],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#bcd8f0':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#f4ead2',giay:'#2f5d8a',rong:2.7});tay(G,{da,ao,vien:'#bcd8f0',t:o.t||[XUOI(-1),XUOI(1)],vai:7.6,day:2.2});
  const e=new K();e.cot(42,45,4.6,4.2,'#159a97',3,0,0);e.hop(2,4,34,42,4,4,'#a6efe4');e.hop(2,4,34,35,5,5,'#159a97');e.hop(-4,4,32,40,5,5,'#f2c14e');e.hop(-3,-3,37,37,6,6,'#2b2523');e.hop(-4,-4,36,36,6,6,'#2b2523');e.hop(-3,-3,36,36,6,6,'#2b2523');e.hop(-3,-3,35,35,6,6,'#2b2523');e.hop(-3,-3,34,34,6,6,'#2b2523');e.hop(-4,-4,33,33,6,6,'#2b2523');e.hop(-3,-3,33,33,6,6,'#2b2523');e.hop(-2,-2,33,33,6,6,'#2b2523');e.hop(0,0,37,37,6,6,'#2b2523');e.hop(1,1,37,37,6,6,'#2b2523');e.hop(2,2,37,37,6,6,'#2b2523');e.hop(0,0,36,36,6,6,'#2b2523');e.hop(2,2,36,36,6,6,'#2b2523');e.hop(0,0,35,35,6,6,'#2b2523');e.hop(2,2,35,35,6,6,'#2b2523');e.hop(0,0,34,34,6,6,'#2b2523');e.hop(2,2,34,34,6,6,'#2b2523');e.hop(0,0,33,33,6,6,'#2b2523');e.hop(1,1,33,33,6,6,'#2b2523');e.hop(2,2,33,33,6,6,'#2b2523');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);toc.cot(12,15,2.6,2.6,'#2b2523',3,-6,-2).cot(12,15,2.6,2.6,'#2b2523',3,6,-2);
  const e2=new K();e2.hop(5,7,13,14,4,4,'#f2621b');e2.hop(6,8,14,15,4,4,'#ffa02c');e2.set(8,16,4,'#f2621b');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
