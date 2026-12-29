// Co dau dam trang dai kin dao, voan, bo hoa cuoi: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM103',ten:'cô dâu',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#f4d8e4':'#ffffff';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.2],[32,5.4],[40,6.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f4d8e4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,34,y=>11.5-(34-y)*.34,y=>9.20-(34-y)*.26,(x,y,z)=>(x+90)%6===0?'#f4d8e4':'#fdf6f8',3);G.add(sk.ra());
  chan(G,{quan:'#ffffff',giay:'#f4a6c0',rong:2.7});tay(G,{da,ao,vien:'#f4d8e4',t:o.t||[XUOI(-1),XUOI(1)],vai:7.4,day:2.2});
  const e=new K();e.cot(28,33,2.6,2.6,'#e83a1e',2.6,-3,8);e.cot(28,33,2.6,2.6,'#f4a6c0',2.6,0,8);e.cot(28,33,2.6,2.6,'#ffffff',2.6,3,8);e.hop(-1,1,27,29,8,8,'#39a353');e.hop(-1,1,26,28,8,8,'#39a353');e.hop(-1,1,25,27,8,8,'#39a353');e.hop(-1,1,24,26,8,8,'#39a353');e.hop(-1,1,23,25,8,8,'#39a353');e.hop(-1,1,22,24,7,7,'#39a353');e.hop(-1,1,21,23,7,7,'#39a353');e.hop(-1,1,20,22,7,7,'#39a353');e.hop(-1,1,19,21,7,7,'#39a353');e.hop(-5,5,38,40,5,5,'#f4d8e4');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2418',5);toc.cot(12,16,3.1,3,'#3a2418',3,0,-5);
  const e2=new K();e2.hop(-8,-7,-18,14,-6,2,'#ffffff');e2.hop(7,8,-18,14,-6,2,'#ffffff');e2.hop(-7,7,-18,14,-8,-7,'#f4f4f4');e2.cot(14,16,2,2,'#f4a6c0',2.6,-4,4);e2.cot(14,16,2,2,'#f4a6c0',2.6,0,4);e2.cot(14,16,2,2,'#f4a6c0',2.6,4,4);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#3a2418'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
