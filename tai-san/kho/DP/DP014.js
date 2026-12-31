// chú sửa xe: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP014',ten:'chú sửa xe',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#c98a5a',ao=(x,y,z)=>z>3&&y<36?'#4a5560':(y%5<2?'#6b7a6b':'#5d6b5d');const r=n=>{const s=Math.sin(n*56.0)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.26],[33,6.05],[40,7.45],[44,3.67]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#e8a13a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3a3f44',giay:'#2b241c',rong:2.9});tay(G,{da,ao,vien:'#e8a13a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.4});
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-17,-8,8,18,2,9,'#c93a2a');H(-17,-8,16,18,2,9,'#8a1f24');L(-15,18,-10,18,5,'#5d4028',2);
L(12,26,16,18,6,'#8a93a0',2);R(17,16,3,6,'#6e787e',2);
for(let i=0;i<3;i++)S(-5+i*5,30,6,'#c8ccd2');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,14,y=>6.9-(y-11)*.5,y=>6.5-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#3a3f44',5);
toc.cot(10,10,7.8,7.4,(x,y,z)=>z<-3?'#e8a13a':undefined,2.6);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1812'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
