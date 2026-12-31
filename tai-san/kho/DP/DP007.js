// bà đi chợ: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP007',ten:'bà đi chợ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8b98a',ao=(x,y,z)=>z>3&&y<35?'#6b4a6e':(x+90)%5===0?'#8a6b8e':'#7a5a7e';const r=n=>{const s=Math.sin(n*46.9)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.68],[33,5.49],[40,6.76],[44,3.33]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#d8c3d8':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3f3548',giay:'#5a4632',rong:2.5});tay(G,{da,ao,vien:'#d8c3d8',t:o.t||[XUOI(-1),XUOI(1)],vai:7.7,day:2.0});
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let y=12;y<22;y++){const rr=5.5+(y-12)*.5;k.cot(y,y,rr,rr*.78,'#a87c50',2.6,-12,5);}
L(-17,22,-12,30,5,'#86603a',1);L(-7,22,-12,30,5,'#86603a',1);
B(-14,24,4,4,3.4,3.6,'#57c785');B(-9,25,7,3.6,3,3.2,'#e4572e');k.cot(22,27,2.2,2.2,'#f2c14e',2.4,-12,2);

  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#b8b0a4',5);
toc.cot(12,16,3.4,3.4,'#b8b0a4',3,0,-4);toc.cot(14,15,11,10.4,(x,y,z)=>(Math.round(Math.hypot(x,z))%3===0)?'#c9a86a':'#e3c98f',2.2);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#b8b0a4'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
