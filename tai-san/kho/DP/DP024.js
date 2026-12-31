// cô bán vé số: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP024',ten:'cô bán vé số',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa76',ao=(x,y,z)=>z>3&&y<34?'#f2d492':(x+90)%5===0?'#7a5a8e':'#8e6ba3';const r=n=>{const s=Math.sin(n*69.1)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.57],[33,5.38],[40,6.62],[44,3.26]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f2d492':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#463a52',giay:'#5a4632',rong:2.5});tay(G,{da,ao,vien:'#f2d492',t:o.t||[XUOI(-1),XUOI(1)],vai:7.7,day:2.0});
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
for(let i=0;i<7;i++){const a=-.9+i*.3;L(12,26,12+Math.sin(a)*11,26+Math.cos(a)*11,6,'#f7ecd2',2);
 S(12+Math.sin(a)*12,26+Math.cos(a)*12,6,['#e4572e','#ffd166','#159a97'][i%3]);}
H(-16,-10,15,25,2,8,'#8e6ba3');H(-16,-10,23,25,2,8,'#f2d492');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b1f18',5);
toc.cot(11,12,11,10.2,(x,y,z)=>(Math.round(Math.hypot(x,z))%3===0)?'#c9a86a':'#e3c98f',2.2);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b1f18'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
