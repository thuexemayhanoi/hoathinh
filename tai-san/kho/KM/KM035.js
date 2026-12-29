import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM035',ten:'mẹ ác nhân',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8b98f',ao=(x,y,z)=>y<26?'#3a244d':(x*2+y+90)%8===0?'#5d3a7a':'#4a2f63';
  const th=new K();th.cot(3,45,y=>noi(y,[[3,8.2],[16,6.8],[29,5.7],[41,6.5],[45,3.3]]),y=>noi(y,[[3,5.4],[29,3.8],[41,3.6],[45,2.7]]),(x,y,z)=>y<6||y>42?'#f3b83a':ao(x,y,z),4);
  th.hop(-5,5,36,40,4,4,(x,y)=>Math.abs(x)===5?'#f3b83a':'#33254d');
  const gay=new K();gay.hop(11,11,0,34,4,4,'#4a2f1e');gay.cot(35,38,2.2,2.2,'#f3b83a',3,11,4);gay.set(11,39,4,'#8a5ab8');G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#33254d',giay:'#241f38',rong:2.5});tay(G,{da,ao:ao,vien:'#33254d',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.0});
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:15-y+6.4,y=>y<13?6.5:15-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:(x+y+90)%5===0?'#c8c4bc':'#2b2135',5);toc.cot(14,20,3.2,3,(x,y)=>(x+y+90)%3===0?'#c8c4bc':'#2b2135',3,0,-2);toc.hop(-1,1,19,20,1,2,'#f3b83a');
  const H=nh([0,46.6,.2],nguQuan({cx:o.cx,nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(H);G.add(gay.ra());G.userData.khop.dau=H;return gomTren(G);}};
