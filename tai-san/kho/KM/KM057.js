// Ac nhan ao choang den tim cam dieu khien, robot nho ben canh: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM057',ten:'ác nhân lái robot',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+y+90)%7<3?'#7a3aff':'#241533';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.4],[32,6.6],[40,7.2],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#7a3aff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const rb=new K();rb.cot(1,34,y=>9-(34-y)*.16,y=>7.02-(34-y)*.12,(x,y,z)=>(x+y+90)%9===0?'#7a3aff':'#2b1a3a',3.4);G.add(rb.ra());
  chan(G,{quan:'#1a1026',giay:'#111111',rong:2.7});tay(G,{da,ao,vien:'#7a3aff',t:o.t||[XUOI(-1),XUOI(1)],vai:9.0,day:2.2});
  const e=new K();e.hop(9,15,28,34,6,7,'#333a44');e.set(11,32,8,'#e83a1e');e.set(13,30,8,'#39d353');e.hop(12,12,34,34,7,7,'#c8d0d4');e.hop(13,13,35,35,7,7,'#c8d0d4');e.hop(13,13,36,36,7,7,'#c8d0d4');e.hop(14,14,37,37,7,7,'#c8d0d4');e.hop(15,15,38,38,7,7,'#c8d0d4');e.hop(15,15,39,39,7,7,'#c8d0d4');e.hop(16,16,40,40,7,7,'#c8d0d4');e.hop(-19,-11,0,6,0,6,'#5a6470');e.hop(-18,-12,6,20,0,6,'#8d99a5');e.hop(-17,-13,20,28,0,6,'#aab4bb');e.set(-16,25,7,'#e83a1e');e.set(-14,25,7,'#e83a1e');e.hop(-20,-19,8,18,2,4,'#5a6470');e.hop(-11,-10,8,18,2,4,'#5a6470');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.hop(-1,1,10,18,-6,4,'#7a3aff');toc.cot(9,12,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#7a3aff',5);
  const e2=new K();e2.hop(-6,6,13,15,4,4,'#2b1a3a');e2.hop(-1,1,15,18,2,3,'#7a3aff');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#7a3aff'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
