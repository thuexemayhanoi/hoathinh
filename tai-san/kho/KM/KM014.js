import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM014',ten:'mẹ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#eec39c',ao=(x,y,z)=>y<26?'#7a5c3e':(x*2+y+90)%7===0?'#2f7a6b':'#3d8a7a';
  const th=new K();th.cot(4,44,y=>noi(y,[[4,8.6],[16,7.2],[28,5.9],[40,6.7],[44,3.4]]),y=>noi(y,[[4,5.6],[28,3.9],[40,3.7],[44,2.8]]),(x,y,z)=>y<7?'#2f6b5e':ao(x,y,z),4);
  th.hop(-7,7,38,42,3,4,(x,y)=>y%2?'#f2d492':'#e8b87c');th.hop(-6,-4,24,38,4,4,'#f2d492');G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#5d4a36',giay:'#4a3626',rong:2.5});tay(G,{da,ao:ao,vien:'#5d4a36',t:o.t||[XUOI(-1),XUOI(1)],vai:7.6,day:2.0});
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:15-y+6.4,y=>y<13?6.5:15-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:(x+y+90)%4===0?'#9a958c':'#3a2f2a',5);toc.cot(14,18,3.6,3.4,(x,y)=>(x+y+90)%3===0?'#9a958c':'#3a2f2a',3,0,-3);toc.set(0,17,1,'#f3b83a');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
