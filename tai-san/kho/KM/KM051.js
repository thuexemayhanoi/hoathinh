// Dam ba le dai kin dao hong phan, bui toc, vong hoa: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM051',ten:'diễn viên ba lê',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x*x+y*3+90)%11===0?'#e88ab0':'#f7d8e4';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.0],[32,5.2],[40,5.8],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e88ab0':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const sk=new K();sk.cot(14,34,y=>11-(34-y)*.34,y=>8.80-(34-y)*.26,(x,y,z)=>(x+90)%6===0?'#ffffff':'#f2b8d0',3);G.add(sk.ra());
  chan(G,{quan:'#f7d8e4',giay:'#e88ab0',rong:2.7});tay(G,{da,ao,vien:'#e88ab0',t:o.t||[XUOI(-1),XUOI(1)],vai:7.2,day:1.9});
  const e=new K();e.hop(-5,5,36,38,5,5,'#f4a6c0');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2418',5);toc.cot(12,16,3.1,3,'#3a2418',3,0,-5);
  const e2=new K();e2.cot(13,15,1.8,1.8,'#f4a6c0',2.6,-5,4);e2.cot(13,15,1.8,1.8,'#f4a6c0',2.6,-3,4);e2.cot(13,15,1.8,1.8,'#f4a6c0',2.6,0,4);e2.cot(13,15,1.8,1.8,'#f4a6c0',2.6,3,4);e2.cot(13,15,1.8,1.8,'#f4a6c0',2.6,5,4);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#3a2418'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
