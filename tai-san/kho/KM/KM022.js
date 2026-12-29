// quái vật khổng lồ: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM022',ten:'quái vật khổng lồ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#a8b89a',ao=(x,y,z)=>y<26?'#4a3826':(x+y+90)%9===0?'#4a3826':'#5d4630';
  const th=new K();th.cot(22,47,y=>noi(y,[[22,9.2],[33,8.8],[43,10.6],[47,3.4]]),y=>noi(y,[[22,3.8],[43,3.7],[47,2.8]]),(x,y,z)=>y<25?'#4a3a2a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(46,50,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#4a3a2a',giay:'#33271c',rong:4.4});tay(G,{da,ao,vien:'#4a3826',t:o.t||[XUOI(-1),XUOI(1)],vai:11,day:3.2});
  const x0=new K();x0.cot(14,44,y=>2.2+(y-14)*.14,y=>2.2+(y-14)*.14,'#6e4426',3,15,3);G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,17,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3d5a2e',5);toc.hop(-1,1,13,20,-6,4,'#3d5a2e');
  const m0=new K();for(const s of[-1,1]){m0.cot(12,21,2.4,2.4,'#e8dcc4',3,s*7,-1);m0.cot(20,26,1.5,1.5,'#d9c8a8',3,s*9,-1);} 
  const r1=new K();for(const dx of[-4,3])r1.cot(-2,3,1,1,'#f6f1e3',3,dx,5);
  const H=nh([0,48.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#3d5a2e'}),h.ra(),toc.ra(),m0.ra(),r1.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
