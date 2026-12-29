// chị bán trà đá: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP013',ten:'chị bán trà đá',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d99e6b',ao=(x,y,z)=>z>3&&y<34?'#f2d492':(x+y+90)%5===0?'#c96f4a':'#b5563c';const r=n=>{const s=Math.sin(n*54.7)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.57],[33,5.38],[40,6.62],[44,3.26]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f2d492':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a3a30',giay:'#5a4632',rong:2.5});tay(G,{da,ao,vien:'#f2d492',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.0});
  const k=new K();const H=(...a)=>k.hop(...a);
H(-14,14,24,25,7,14,'#8a93a0');H(-14,14,25,26,7,14,'#c8ccd2');
for(let i=0;i<4;i++){const x=-10+i*6.6;k.cot(26,32,2.5,2.5,'#dff4fb',2.6,x,10);k.cot(30,32,2.1,2.1,'#c98a3a',2.6,x,10);}
k.cot(26,31,3,3,'#e8a13a',2.6,0,12);
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#33241c',5);
toc.cot(13,16,3.2,3.2,'#33241c',3,0,-4);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#33241c'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
