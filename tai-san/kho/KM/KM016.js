// bức tường biết nói: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM016',ten:'bức tường biết nói',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8dcc4',ao=(x,y,z)=>(y%4===0||(x+y*2+90)%8===0)?'#8f5438':'#b06a4a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,8.8],[33,8.4],[40,10.1],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#8a6a4a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#8a6a4a',giay:'#5d4630',rong:4.2});tay(G,{da,ao,vien:'#8f5438',t:o.t||[XUOI(-1),XUOI(1)],vai:10.5,day:2.4});
  const x0=new K();x0.hop(-13,13,22,44,-5,-4,'#8f5438');x0.hop(-13,-12,22,44,-4,5,'#a4633a');x0.hop(12,13,22,44,-4,5,'#a4633a');G.add(x0.ra());
  const x1=new K();x1.hop(-9,9,36,42,5,6,'#f6f1e3');for(let i=0;i<4;i++)x1.hop(-7+i*4,-5+i*4,38,40,6,6,'#b3202a');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,13,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#8f5438',5);
  
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#8f5438'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
