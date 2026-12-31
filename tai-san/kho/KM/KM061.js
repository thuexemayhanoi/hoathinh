// Ac nhan mu bep den, tap de tim, noi soi do: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM061',ten:'ác nhân nấu ăn',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#e83a1e':'#241533';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[32,6.9],[40,7.5],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e83a1e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#1a1026',giay:'#111111',rong:2.7});tay(G,{da,ao,vien:'#e83a1e',t:o.t||[XUOI(-1),XUOI(1)],vai:9.0,day:2.2});
  const e=new K();e.hop(-5,5,24,40,5,5,'#3a2a4a');e.hop(-5,5,39,40,6,6,'#e83a1e');e.hop(-3,3,27,31,6,6,'#e83a1e');e.cot(0,12,9,7,'#333a44',2.8,16,2);e.cot(12,13,8,6,'#e83a1e',2.8,16,2);e.hop(9,11,29,31,6,6,'#c98f63');e.hop(9,11,28,30,6,6,'#c98f63');e.hop(10,12,27,29,6,6,'#c98f63');e.hop(10,12,26,28,6,6,'#c98f63');e.hop(10,12,25,27,6,6,'#c98f63');e.hop(11,13,24,26,6,6,'#c98f63');e.hop(11,13,23,25,6,6,'#c98f63');e.hop(11,13,22,24,6,6,'#c98f63');e.hop(12,14,21,23,6,6,'#c98f63');e.hop(12,14,20,22,6,6,'#c98f63');e.hop(13,15,19,21,6,6,'#c98f63');e.hop(13,15,18,20,6,6,'#c98f63');e.hop(13,15,17,19,6,6,'#c98f63');e.hop(14,16,16,18,6,6,'#c98f63');e.hop(14,16,15,17,6,6,'#c98f63');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#111111',5);toc.set(-4,16,-1,'#111111');toc.set(-4,17,-1,'#111111');toc.set(-2,16,-1,'#111111');toc.set(-2,17,-1,'#111111');toc.set(0,16,-1,'#111111');toc.set(0,17,-1,'#111111');toc.set(2,16,-1,'#111111');toc.set(2,17,-1,'#111111');toc.set(4,16,-1,'#111111');toc.set(4,17,-1,'#111111');
  const e2=new K();e2.cot(13,17,6.4,6,'#241533',3,0,0);e2.cot(17,20,7.4,6.8,'#2b1a3a',2.4,0,0);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#111111'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
