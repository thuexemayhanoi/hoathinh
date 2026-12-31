// cao thủ dẻo lưng: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM007',ten:'cao thủ dẻo lưng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#0f6e6c':(x+y+90)%9===0?'#0f6e6c':'#159a97';
  const th=new K();th.cot(22,33,y=>noi(y,[[22,5.2],[33,5.0],[33,5.8]]),y=>noi(y,[[22,3.8],[33,3.7]]),(x,y,z)=>y<25?'#2e4a3d':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(32,42,y=>noi(y,[[32,5.8],[42,3.4]]),3.4,ao,4,0,3);G.add(th2.ra());
  const co=new K();co.cot(41,45,2.5,2.4,da,4,0,3);G.add(co.ra());
  chan(G,{quan:'#2e4a3d',giay:'#f2621b',rong:2.5});tay(G,{da,ao,vien:'#0f6e6c',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.cot(24,27,6.6,4.6,'#22262e',4);x0.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);for(let i=0;i<6;i++)toc.cot(8-i*3,11-i*3,2.6-i*.2,2.4,'#22201e',3,0,-7-i);
  const m0=new K();m0.cot(10,13,7.1,6.7,(x,y,z)=>z>3?'#f2621b':'#159a97',4);
  const H=nh([0,43.6,3.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
