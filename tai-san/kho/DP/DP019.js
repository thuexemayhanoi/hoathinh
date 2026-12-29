// chị bế con: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP019',ten:'chị bế con',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f2c9a4',ao=(x,y,z)=>z>3&&y<33?'#f7d8dc':(x+y+90)%6===0?'#c98a94':'#d99aa4';const r=n=>{const s=Math.sin(n*62.6)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.63],[33,5.43],[40,6.69],[44,3.30]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f7d8dc':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#6b5a6e',giay:'#5a4632',rong:2.5});tay(G,{da,ao,vien:'#f7d8dc',t:o.t||[XUOI(-1),XUOI(1)],vai:7.8,day:2.0});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);
B(0,29,9,8.5,7,5.4,(x,y,z)=>(x+y+90)%5===0?'#8fd0e8':'#bfe9f7');
B(0,36,10,4.6,4.4,4.2,'#f6cfae');B(0,38,11,4.8,2.6,4.4,'#8fd0e8');
S(-2,36,14,'#2b2523');S(2,36,14,'#2b2523');S(0,34,14,'#c96a72');
H(-13,-9,16,26,2,7,'#d99aa4');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#33241c',5);
toc.cot(13,17,3.5,3.5,'#33241c',3,0,-3);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#33241c'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
