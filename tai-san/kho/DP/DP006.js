// ông đánh cờ: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP006',ten:'ông đánh cờ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>(x+y+90)%6===0?'#7a8a6b':'#8fa07c';const r=n=>{const s=Math.sin(n*45.6)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.92],[33,5.71],[40,7.04],[44,3.47]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#5d6b4e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#5a5148',giay:'#4a3a2c',rong:2.6});tay(G,{da,ao,vien:'#5d6b4e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.1});
  const k=new K();const H=(...a)=>k.hop(...a);
H(-16,16,15,17,8,24,'#8a5a34');
for(let i=0;i<8;i++)for(let j=0;j<8;j++)H(-14+i*3.6,-11.4+i*3.6,18,18,10+j*1.7,11.4+j*1.7,(i+j)%2?'#5d4028':'#e8d5ae');
for(let i=0;i<6;i++)k.cot(19,20,1.3,1.3,i%2?'#2b2f36':'#c93a2a',2.4,-11+i*4.4,13+(i%3)*4);
for(const s of[-1,1])H(s*13-1,s*13+1,0,15,10,22,'#6b4426');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,14,y=>6.8-(y-10)*.7,y=>6.4-(y-10)*.7,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:(y>12&&Math.abs(x)<4?undefined:'#c9c2b4'),5);
toc.cot(1,5,5.6,5.2,(x,y,z)=>z>2&&y<5?'#d8d2c4':undefined,3);
for(const s of[-1,1]){toc.hop(s*3-2,s*3+2,7,10,7,7,'#3a3f44');}toc.hop(-1,1,9,9,7,7,'#3a3f44');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#c9c2b4'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
