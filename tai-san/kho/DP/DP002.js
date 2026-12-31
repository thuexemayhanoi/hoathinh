// cô bán hoa: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP002',ten:'cô bán hoa',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f0c297',ao=(x,y,z)=>z>3&&y<36?'#f7ecd2':(x+y+90)%5===0?'#ff8fab':'#e4577e';const r=n=>{const s=Math.sin(n*40.3)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.45],[33,5.26],[40,6.49],[44,3.20]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f7ecd2':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#5a4a7a',giay:'#7c4a3a',rong:2.5});tay(G,{da,ao,vien:'#f7ecd2',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.0});
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
for(let y=14;y<24;y++){const rr=6+(y-14)*.55;k.cot(y,y,rr,rr*.8,(x,yy,z)=>(Math.floor(Math.atan2(z,x)*6+90)%2?'#a87c50':'#86603a'),2.6,12,6);}
L(6,24,12,32,6,'#86603a',1);L(18,24,12,32,6,'#86603a',1);
for(let i=0;i<9;i++){const x=7+(i%3)*5,z=2+Math.floor(i/3)*4;L(x,23,x,29,z,'#2e7d46',1);B(x,31,z,2.8,2.6,2.8,['#e4577e','#ffd166','#ff8fab','#ffffff'][i%4]);}
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#33241c',5);
toc.cot(13,17,3.6,3.6,'#33241c',3,0,-3);S(4,14,5,'#ff8fab');S(5,15,4,'#ffd166');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#33241c'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
