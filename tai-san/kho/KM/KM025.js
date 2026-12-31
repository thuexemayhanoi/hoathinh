// nhân viên biết bay: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM025',ten:'nhân viên biết bay',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26?'#c9d9e2':(x+y+90)%9===0?'#c9d9e2':'#e8f0f4';
  const th=new K();th.cot(22,34,y=>noi(y,[[22,5.7],[33,5.4],[34,6.2]]),y=>noi(y,[[22,3.8],[34,3.7]]),(x,y,z)=>y<25?'#33506e':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(33,43,y=>noi(y,[[33,6.2],[43,3.4]]),3.4,ao,4,0,-2);G.add(th2.ra());
  const co=new K();co.cot(42,46,2.5,2.4,da,4,0,-2);G.add(co.ra());
  chan(G,{quan:'#33506e',giay:'#3a2c22',rong:2.7});tay(G,{da,ao,vien:'#c9d9e2',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();for(const s of[-1,1])for(let i=0;i<5;i++)x0.hop(s>0?6+i*4:-10-i*4,s>0?10+i*4:-6-i*4,38+i*3,41+i*3,-7,-6,i%2?'#bfe3f2':'#e8f4f8');G.add(x0.ra());
  const x1=new K();x1.hop(-1,1,28,42,5,5,'#33506e');x1.hop(-2,2,26,29,5,5,'#33506e');G.add(x1.ra());
  const x2=new K();x2.hop(3,6,36,40,5,5,'#ffd23e');x2.hop(4,5,38,39,5,6,'#b3202a');G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2c22',5);
  
  const H=nh([0,44.6,-1.8],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#3a2c22'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
