// cô bán gói Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM013',ten:'cô bán gói',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,4.6],[33,4.3999999999999995],[39,5.5],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#5e3a6e':((x,y,z)=>Math.floor((x+90)/3)%2?'#d94f7a':'#f28ab0')(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#f0c8a0',4);G.add(co.ra());
  chan(G,{quan:'#5e3a6e',giay:'#8e2434',rong:2.1});tay(G,{da:'#f0c8a0',ao:(x,y,z)=>Math.floor((x+90)/3)%2?'#d94f7a':'#f28ab0',vien:'#b03a5e',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
  const kh=new K();kh.hop(-16,16,24,26,8,22,'#8a5a34');for(let i=0;i<6;i++)kh.cot(27,33,4.2,4.2,['#f2621b','#7fe8d8','#f2b83a','#d94f7a'][i%4],2.8,-12+i*5,15);G.add(kh.ra());
  const h=hop('#f0c8a0');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2620',5);
  toc.hop(-7,7,-16,9,-8,-5,(x,y)=>(x+90)%4===0?'#3a2620':'#3a2620');toc.hop(-8,-6,-10,8,-3,3,'#3a2620');toc.hop(6,8,-10,8,-3,3,'#3a2620');
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#3a2620'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const no=new K();no.cot(13,17,3.4,2.2,'#f2c67a',2.8,-6,3);no.cot(13,17,3.4,2.2,'#f2c67a',2.8,6,3);H.add(no.ra());
  return gomTren(G);}};
