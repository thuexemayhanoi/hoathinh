import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM071',ten:'ác nhân trượt chân',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>y<25?'#1c2b26':(x+y+90)%6===0?'#2f6b4f':'#24473a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.5],[40,6.8],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),ao,4);
  th.hop(-7,7,8,40,-5,-5,(x,y)=>y<13&&(x+90)%3===0?undefined:'#1c2b26');
  th.hop(-4,4,35,39,4,4,(x,y)=>Math.abs(x)===4||y===35||y===39?'#f3b83a':'#6b1f2a');G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#1c2b26',giay:'#3a2f26',rong:2.6});tay(G,{da,ao,vien:'#f3b83a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.1,day:2.1});
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#14100e',5);
  for(let i=-4;i<=4;i+=2)toc.hop(i,i,14,17+((i+6)%3),-2,0,'#14100e');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx,nam:1,mauMay:'#14100e'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const vo=new K();for(let i=0;i<5;i++){const a=-1.1+i*.55;for(let j=1;j<6;j++)vo.set(Math.round(Math.sin(a)*j*1.6),Math.round(3-Math.abs(j-3)*.7),6+Math.round(Math.cos(a)*j*1.4),'#f3d23c');}
  vo.set(0,4,6,'#8a6b2a');
  for(let i=0;i<8;i++)vo.set(-14+i*2,1,12-Math.round(i*.7),'#a8e0f0');
  G.add(vo.ra());G.rotation.z=.16;return gomTren(G);}};
