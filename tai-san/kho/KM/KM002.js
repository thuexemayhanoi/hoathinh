import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM002',ten:'bác bán phở',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a06b',ao=(x,y,z)=>y<25?'#5d4a36':(x+y+90)%5===0?'#d8cfc0':'#f1ece0';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.6],[33,6.8],[40,7.4],[44,3.6]]),y=>noi(y,[[22,4.4],[40,4.2],[44,3]]),ao,4);
  th.hop(-5,5,20,40,4,5,(x,y)=>y===40||y===20?'#159a97':(x+y+90)%6===0?'#e2ddd2':'#fbf8f0');
  th.hop(-5,5,38,38,-4,5,'#159a97');
  const mu=new K();for(let i=0;i<9;i++)mu.set(9+i,26+i,4,'#8a5a34');mu.cot(34,36,2.6,2.6,'#b9c2c8',3,18,4);mu.cot(35,35,1.8,1.8,'#e8c98a',3,18,4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a4238',giay:'#3f2f26',rong:3.0});tay(G,{da,ao:ao,vien:'#4a4238',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.4});
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:15-y+6.4,y=>y<13?6.5:15-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:y>12?'#c8c4bc':'#8a857c',5);toc.hop(-7,7,11,13,-6,6,(x,y,z)=>Math.abs(x)===7||Math.abs(z)===6?'#159a97':undefined);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(H);G.add(mu.ra());G.userData.khop.dau=H;return gomTren(G);}};
