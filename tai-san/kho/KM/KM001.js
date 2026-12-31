import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM001',ten:'tên cướp lịch sự',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y%4<2?'#2f3340':'#f1ece0';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.8],[33,5.6],[40,6.9],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#7a4a26':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b4152',giay:'#5a3a26',rong:2.7});tay(G,{da,ao,vien:'#2f3340',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const bit=new K();bit.cot(5,7,6.3,5.9,(x,y,z)=>z>3&&Math.abs(Math.abs(x)-3)<2&&y>=5?undefined:'#23262f',8);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),bit.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
