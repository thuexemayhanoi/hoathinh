import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM034',ten:'ác nhân sợ mẹ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>y<25?'#241f38':(x+y+90)%6===0?'#4a2f6b':'#33254d';
  const th=new K();th.cot(22,42,y=>noi(y,[[22,5.4],[32,5.2],[38,6.4],[42,3.2]]),y=>noi(y,[[22,3.6],[38,3.5],[42,2.6]]),ao,4);
  th.hop(-7,7,6,40,-5,-5,(x,y)=>y<11&&(x+90)%3===0?undefined:y%8===0?'#4a2f6b':'#241f38');
  th.hop(-4,4,34,38,4,4,(x,y)=>Math.abs(x)===4||y===34||y===38?'#f3b83a':'#6b1f2a');
  const mo=new K();for(const[dx,dy]of[[9,52],[12,47],[-10,50]]) {mo.set(dx,dy,3,'#7fcbe8');mo.set(dx,dy-1,3,'#a8e0f0');}G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#241f38',giay:'#1c1826',rong:2.5});tay(G,{da,ao:ao,vien:'#241f38',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.0});
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:15-y+6.4,y=>y<13?6.5:15-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1c1826',5);for(let i=-4;i<=4;i+=2)toc.hop(i,i,14,18+((i+4)%3),-2,0,'#241f38');
  const H=nh([0,43.4,.2],nguQuan({cx:o.cx,nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(H);G.add(mo.ra());G.userData.khop.dau=H;return gomTren(G);}};
