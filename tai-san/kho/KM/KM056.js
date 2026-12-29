import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM056',ten:'giám đốc lau nhà',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<25?'#2f3340':z>2&&Math.abs(x)<2?'#c93a2a':z>2&&Math.abs(x)<4?'#f6f1e2':(x+y+90)%7===0?'#3d4356':'#2f3340';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.1],[33,5.9],[40,7.1],[44,3.5]]),y=>noi(y,[[22,4],[40,3.9],[44,2.9]]),ao,4);
  th.hop(-6,-5,36,38,4,4,'#f3b83a');
  const lau=new K();for(let i=0;i<16;i++)lau.set(10+Math.round(i*.45),8+i,5,'#8a5a34');
  for(let i=-4;i<=4;i++){lau.hop(10+i,10+i,0,7-Math.abs(i),4,6,(x,y)=>(x+y+90)%2?'#d8d2c4':'#b8b0a0');}
  lau.cot(0,9,4.6,4.2,(x,y)=>y===9?'#7fcbe8':'#2f7fa8',3,-13,6);lau.hop(-17,-9,10,10,6,6,'#5a646c');G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2b2f3a',giay:'#23262f',rong:2.8});tay(G,{da,ao:ao,vien:'#2b2f3a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.3});
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:15-y+6.4,y=>y<13?6.5:15-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#23262f',5);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx,nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(H);G.add(lau.ra());G.userData.khop.dau=H;return gomTren(G);}};
