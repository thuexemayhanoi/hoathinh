// tướng địch: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM004',ten:'tướng địch',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#e8452c':(x+y+90)%9===0?'#e8452c':'#3d3a4d';
  const th=new K();th.cot(22,46,y=>noi(y,[[22,6.7],[33,6.4],[42,7.7],[46,3.4]]),y=>noi(y,[[22,3.8],[42,3.7],[46,2.8]]),(x,y,z)=>y<25?'#2b2838':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(45,49,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#2b2838',giay:'#1c1a24',rong:3.2});tay(G,{da,ao,vien:'#e8452c',t:o.t||[XUOI(-1),XUOI(1)],vai:9.2,day:2.6});
  const x0=new K();x0.hop(-8,8,34,43,4,5,'#8d99a5');x0.hop(-8,8,38,39,5,5,'#e8452c');for(const dx of[-9,7])x0.cot(40,46,3.4,3.4,'#6e7a86',2.8,dx,0);G.add(x0.ra());
  const x1=new K();x1.hop(-9,9,8,43,-7,-6,(x,y)=>(x+90)%4===0?'#8a1f2b':'#b3202a');G.add(x1.ra());
  const x2=new K();x2.hop(11,12,18,44,3,4,'#cfd8dc');x2.hop(9,14,16,18,3,4,'#c9962e');x2.hop(11,12,10,16,3,4,'#5d3a26');G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#5d6470',5);const mu=new K();mu.cot(10,17,y=>7.6-(y-10)*.45,y=>7.2-(y-10)*.45,'#5d6470',2.6);mu.hop(-7,7,9,11,-7,7,'#4a5058');mu.hop(-1,1,16,21,-6,6,'#e8452c');
  
  const H=nh([0,47.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#5d6470'}),h.ra(),toc.ra(),mu.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
